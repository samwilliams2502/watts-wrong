"""Local preview server for the Watts Wrong site.

Run from this folder:   python serve.py
Then open:              http://localhost:8000

Like `python -m http.server`, but it also serves pages without the .html
ending (e.g. /hire loads hire.html), the same way GitHub Pages does.
"""
import http.server
import os
import sys


class Handler(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        path = self.translate_path(self.path)
        if not os.path.exists(path) and os.path.exists(path + ".html"):
            self.path = self.path.split("?", 1)[0].split("#", 1)[0] + ".html"
        return super().send_head()

    def end_headers(self):
        # Never cache during local preview, so edits always show on refresh
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    print(f"Previewing at http://localhost:{port}  (Ctrl+C to stop)")
    http.server.ThreadingHTTPServer(("", port), Handler).serve_forever()
