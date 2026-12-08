#!/bin/bash
# PHOINEXES - likes for the winners gallery (phoinexes.com, Winners tab)
# Installs a tiny separate service: 127.0.0.1:8790, SQLite in /srv/phoinexes/likes,
# and adds  https://api.phoinexes.app/likes/  to nginx. The game (TAP), its database and port 8787 are not touched.
# Safe order: backup -> files -> service -> nginx -t -> reload (on any nginx error the old config is restored).
set -e
TS=$(date +%Y%m%d-%H%M%S)
SITE=/etc/nginx/sites-available/phoinexes-api-https
echo "== 1. backup nginx -> /root/nginx-backup-$TS"
cp -a /etc/nginx "/root/nginx-backup-$TS"
[ -f "$SITE" ] || { echo "!! $SITE not found - stop, nothing changed"; exit 1; }

echo "== 2. service files"
mkdir -p /srv/phoinexes/likes
cat > /srv/phoinexes/likes/likes.py <<'PYEOF'
# PHOINEXES winners likes - stdlib only (http.server + sqlite3)
import json, re, sqlite3, time, threading
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler

DB = '/srv/phoinexes/likes/likes.db'
ORIGINS = {'https://phoinexes.com', 'https://www.phoinexes.com'}
CARD = re.compile(r'^[0-9]{1,3}$')
DEV = re.compile(r'^[A-Za-z0-9_-]{8,64}$')
LOCK = threading.Lock()
PER_IP_DAY = 80          # likes from one IP per 24 h (all cards)
DEV_PER_IP_CARD = 3      # different devices from one IP on one card

def db():
    c = sqlite3.connect(DB, timeout=10)
    c.execute('CREATE TABLE IF NOT EXISTS likes (card TEXT, dev TEXT, ip TEXT, ts INTEGER, PRIMARY KEY (card, dev))')
    c.execute('CREATE INDEX IF NOT EXISTS li_ip ON likes (ip, ts)')
    return c

def counts(c):
    return {k: n for k, n in c.execute('SELECT card, COUNT(*) FROM likes GROUP BY card')}

class H(BaseHTTPRequestHandler):
    server_version = 'phx-likes'
    def log_message(self, *a): pass
    def cors(self):
        o = self.headers.get('Origin', '')
        if o in ORIGINS:
            self.send_header('Access-Control-Allow-Origin', o)
            self.send_header('Vary', 'Origin')
            self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
            self.send_header('Access-Control-Allow-Headers', 'Content-Type')
            self.send_header('Access-Control-Max-Age', '86400')
    def out(self, code, obj):
        b = json.dumps(obj).encode()
        self.send_response(code); self.cors()
        self.send_header('Content-Type', 'application/json'); self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)
    def do_OPTIONS(self):
        self.send_response(204); self.cors(); self.end_headers()
    def do_GET(self):
        p = self.path.split('?')[0].rstrip('/')
        if p in ('', '/all'):
            dev = ''
            m = re.search(r'[?&]dev=([A-Za-z0-9_-]{8,64})', self.path)
            if m: dev = m.group(1)
            with LOCK:
                c = db(); n = counts(c)
                mine = [r[0] for r in c.execute('SELECT card FROM likes WHERE dev=?', (dev,))] if dev else []
                c.close()
            return self.out(200, {'n': n, 'mine': mine})
        if p == '/health': return self.out(200, {'ok': True})
        self.out(404, {'err': 'nf'})
    def do_POST(self):
        if self.path.split('?')[0].rstrip('/') != '/like': return self.out(404, {'err': 'nf'})
        if self.headers.get('Origin', '') not in ORIGINS: return self.out(403, {'err': 'origin'})
        try:
            ln = min(int(self.headers.get('Content-Length', '0') or 0), 512)
            d = json.loads(self.rfile.read(ln) or b'{}')
            card, dev, on = str(d.get('card', '')), str(d.get('dev', '')), bool(d.get('on', True))
        except Exception:
            return self.out(400, {'err': 'bad'})
        if not CARD.match(card) or not DEV.match(dev): return self.out(400, {'err': 'bad'})
        ip = (self.headers.get('X-Real-IP') or self.client_address[0])[:64]
        now = int(time.time())
        with LOCK:
            c = db()
            try:
                if on:
                    day = c.execute('SELECT COUNT(*) FROM likes WHERE ip=? AND ts>?', (ip, now - 86400)).fetchone()[0]
                    same = c.execute('SELECT COUNT(*) FROM likes WHERE ip=? AND card=?', (ip, card)).fetchone()[0]
                    if day >= PER_IP_DAY or same >= DEV_PER_IP_CARD:
                        n = c.execute('SELECT COUNT(*) FROM likes WHERE card=?', (card,)).fetchone()[0]
                        return self.out(429, {'err': 'limit', 'card': card, 'n': n})
                    c.execute('INSERT OR IGNORE INTO likes (card, dev, ip, ts) VALUES (?,?,?,?)', (card, dev, ip, now))
                else:
                    c.execute('DELETE FROM likes WHERE card=? AND dev=?', (card, dev))
                c.commit()
                n = c.execute('SELECT COUNT(*) FROM likes WHERE card=?', (card,)).fetchone()[0]
            finally:
                c.close()
        self.out(200, {'card': card, 'n': n, 'on': on})

if __name__ == '__main__':
    db().close()
    ThreadingHTTPServer(('127.0.0.1', 8790), H).serve_forever()
PYEOF
chown -R www-data:www-data /srv/phoinexes/likes

cat > /etc/systemd/system/phx-likes.service <<'UNIT'
[Unit]
Description=PHOINEXES winners likes (127.0.0.1:8790)
After=network.target

[Service]
User=www-data
Group=www-data
WorkingDirectory=/srv/phoinexes/likes
ExecStart=/usr/bin/python3 /srv/phoinexes/likes/likes.py
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
UNIT

echo "== 3. start service"
systemctl daemon-reload
systemctl enable --now phx-likes.service
sleep 2
curl -fsS http://127.0.0.1:8790/health && echo

echo "== 4. nginx: /likes/ on api.phoinexes.app"
cat > /etc/nginx/snippets/phx-likes.conf <<'NG'
# PHOINEXES winners likes -> 127.0.0.1:8790
location /likes/ {
    proxy_pass http://127.0.0.1:8790/;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header Host $host;
    client_max_body_size 1k;
}
NG
if ! grep -q 'snippets/phx-likes.conf' "$SITE"; then
  sed -i '0,/server_name api\.phoinexes\.app;/s//server_name api.phoinexes.app;\n    include snippets\/phx-likes.conf;/' "$SITE"
fi
if nginx -t; then
  systemctl reload nginx
  echo "== 5. check through https"
  sleep 1
  curl -fsS https://api.phoinexes.app/likes/health && echo
  echo "DONE - likes are working"
else
  echo "!! nginx -t failed - restoring the old config, nginx NOT reloaded"
  cp -a "/root/nginx-backup-$TS/sites-available/phoinexes-api-https" "$SITE"
  rm -f /etc/nginx/snippets/phx-likes.conf
  nginx -t
  exit 1
fi
