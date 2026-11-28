# -*- coding: utf-8 -*-
"""果果食光 · 本地小服务器
双击「启动服务器.bat」即可；手机和电脑连同一个 WiFi 后，用手机浏览器打开下面打印的地址。
"""
import http.server
import os
import socket
import socketserver
import sys
import webbrowser

try:
    sys.stdout.reconfigure(encoding='utf-8')
    sys.stderr.reconfigure(encoding='utf-8')
except Exception:
    pass

os.chdir(os.path.dirname(os.path.abspath(__file__)))


def lan_ips():
    ips = []
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(('8.8.8.8', 80))
        ips.append(s.getsockname()[0])
        s.close()
    except Exception:
        pass
    try:
        for info in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
            ip = info[4][0]
            if not ip.startswith('127.') and ip not in ips:
                ips.append(ip)
    except Exception:
        pass
    return ips


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        '.webmanifest': 'application/manifest+json',
        '.js': 'text/javascript; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.html': 'text/html; charset=utf-8',
        '.json': 'application/json; charset=utf-8',
        '.svg': 'image/svg+xml',
    }

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def log_message(self, fmt, *args):
        pass


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


def main():
    start_port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
    port = start_port
    httpd = None
    for p in range(start_port, start_port + 20):
        try:
            httpd = Server(('0.0.0.0', p), Handler)
            port = p
            break
        except OSError:
            continue
    if httpd is None:
        print('端口都被占用了，没法启动 :(')
        return

    print('\n  🍊 果果食光 · 点得到，吃不到\n')
    print('  电脑上打开： http://localhost:%d' % port)
    for ip in lan_ips():
        print('  手机上打开： http://%s:%d' % (ip, port))
    print('\n  手机和电脑要连同一个 WiFi。')
    print('  安卓 Chrome 右上角菜单 →「添加到主屏幕」，会更像一个 App。')
    print('  按 Ctrl+C 可以停止服务。\n')

    try:
        if not os.environ.get('GG_NO_BROWSER'):
            webbrowser.open('http://localhost:%d' % port)
    except Exception:
        pass
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print('\n  已停止。下次见～')
    finally:
        httpd.server_close()


if __name__ == '__main__':
    main()
