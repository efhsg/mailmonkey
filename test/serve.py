#!/usr/bin/env python3
"""Serve inbox-app/index.html with a mocked window.claude for browser tests.

Usage: python3 -I test/serve.py [port] [host]   (default port 8765, host 127.0.0.1;
       the acceptance container passes 0.0.0.0 so its published port reaches the page)

GET /             -> inbox-app/index.html with fixtures.js, mock-claude.js and core.js injected
GET /?core        -> the same, and the core checks run on load
GET /<file>.js    -> files from test/
The app file itself is never modified.
"""
import http.server
import pathlib
import sys

TEST_DIR = pathlib.Path(__file__).resolve().parent
APP = TEST_DIR.parent / "inbox-app" / "index.html"
INJECT = ('<script src="/fixtures.js"></script>\n<script src="/mock-claude.js"></script>\n'
          '<script src="/core.js"></script>\n</head>')


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(TEST_DIR), **kwargs)

    def do_GET(self):
        path = self.path.split("?", 1)[0]
        if path in ("/", "/index.html"):
            html = APP.read_text(encoding="utf-8")
            if "</head>" not in html:
                self.send_error(500, "index.html has no </head>")
                return
            body = html.replace("</head>", INJECT, 1).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        if not path.endswith(".js"):
            self.send_error(404)
            return
        super().do_GET()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    host = sys.argv[2] if len(sys.argv) > 2 else "127.0.0.1"
    server = http.server.ThreadingHTTPServer((host, port), Handler)
    print(f"Mock test server on http://localhost:{port}/", flush=True)
    server.serve_forever()
