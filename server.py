#!/usr/bin/env python3
import http.server
import socketserver
import sys

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_error(self, format, *args):
        # Suppress broken pipe errors and other non-critical errors
        if "Broken pipe" not in format and "Connection reset" not in format:
            super().log_error(format, *args)

PORT = 8000
Handler = QuietHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Serving on http://localhost:{PORT}/")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
        sys.exit(0)
