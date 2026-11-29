"""Read-only LAN status for the floating control panel."""

import json
import os
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class MonitorServer:
    def __init__(self, host=None, port=8765):
        if host is None:
            host = os.environ.get("CTDT_MONITOR_HOST", "127.0.0.1")
        page = Path(__file__).with_name("mobile_monitor.html").read_bytes()
        self._status = b"{}"

        class Handler(BaseHTTPRequestHandler):
            def do_GET(request):
                if request.path == "/":
                    content_type, body = "text/html; charset=utf-8", page
                elif request.path == "/status.json":
                    content_type, body = "application/json; charset=utf-8", self._status
                else:
                    request.send_error(404)
                    return
                request.send_response(200)
                request.send_header("Content-Type", content_type)
                request.send_header("Content-Length", str(len(body)))
                request.send_header("Cache-Control", "no-store")
                request.end_headers()
                request.wfile.write(body)

            def log_message(self, format, *args):
                pass

        self._server = ThreadingHTTPServer((host, port), Handler)
        self.port = self._server.server_port
        self._thread = threading.Thread(target=self._server.serve_forever, daemon=True)
        self._thread.start()

    def publish(self, status):
        snapshot = {**status, "updated_at": time.time()}
        self._status = json.dumps(snapshot, ensure_ascii=False).encode("utf-8")

    def close(self):
        self._server.shutdown()
        self._server.server_close()
        self._thread.join()

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        self.close()
