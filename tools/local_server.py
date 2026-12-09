import http.server
import os
import re
import socket
import socketserver
import threading


class RangeRequestHandler(http.server.SimpleHTTPRequestHandler):
    def address_string(self):
        return self.client_address[0]

    def log_message(self, format, *args):
        return

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        super().end_headers()

    def send_head(self):
        path = self.translate_path(self.path)
        if os.path.isdir(path):
            return super().send_head()
        range_header = self.headers.get("Range")
        if not range_header or not os.path.isfile(path):
            return super().send_head()

        size = os.path.getsize(path)
        m = re.match(r"bytes=(\d+)-(\d*)", range_header)
        if not m:
            return super().send_head()

        start = int(m.group(1))
        end = int(m.group(2)) if m.group(2) else size - 1
        end = min(end, size - 1)
        if start > end or start >= size:
            self.send_error(416, "Requested Range Not Satisfiable")
            return None

        length = end - start + 1
        ctype = self.guess_type(path)
        f = open(path, "rb")
        f.seek(start)
        self.send_response(206)
        self.send_header("Content-type", ctype)
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(length))
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        self._range_remaining = length
        return f

    def copyfile(self, source, outputfile):
        remaining = getattr(self, "_range_remaining", None)
        if remaining is None:
            return super().copyfile(source, outputfile)
        self._range_remaining = None
        bufsize = 64 * 1024
        while remaining > 0:
            chunk = source.read(min(bufsize, remaining))
            if not chunk:
                break
            outputfile.write(chunk)
            remaining -= len(chunk)


class ReusableThreadingTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True
    request_queue_size = 256

    def server_bind(self):
        super().server_bind()
        try:
            self.socket.setsockopt(socket.IPPROTO_TCP, socket.TCP_NODELAY, 1)
        except OSError:
            pass


class ReusableThreadingTCPServerV6(ReusableThreadingTCPServer):
    address_family = socket.AF_INET6


if __name__ == "__main__":
    PORT = 8080
    httpd_v4 = ReusableThreadingTCPServer(("127.0.0.1", PORT), RangeRequestHandler)
    threads = [threading.Thread(target=httpd_v4.serve_forever, daemon=True)]
    try:
        httpd_v6 = ReusableThreadingTCPServerV6(("::1", PORT), RangeRequestHandler)
        threads.append(threading.Thread(target=httpd_v6.serve_forever, daemon=True))
    except OSError:
        httpd_v6 = None
    for t in threads:
        t.start()
    print(f"Agile Coach AI local portal running at http://localhost:{PORT} (IPv4 + IPv6 dual-stack)", flush=True)
    try:
        for t in threads:
            t.join()
    except KeyboardInterrupt:
        httpd_v4.shutdown()
        if httpd_v6:
            httpd_v6.shutdown()
