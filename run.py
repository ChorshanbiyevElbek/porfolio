import http.server
import socketserver
import webbrowser
import os
import threading
import time

PORT = 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

def start_server():
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print(f"🚀 Server http://localhost:{PORT} manzilida ishga tushdi...")
        print("To'xtatish uchun Ctrl+C bosing.")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 Server to'xtatildi.")
            httpd.server_close()

if __name__ == "__main__":
    # Serverni alohida oqimda (thread) ishga tushiramiz
    server_thread = threading.Thread(target=start_server)
    server_thread.daemon = True
    server_thread.start()

    # Brauzerni ochishdan oldin ozgina kutamiz
    time.sleep(1)
    url = f"http://localhost:{PORT}"
    print(f"🌐 Brauzer avtomatik tarzda ochilmoqda: {url}")
    webbrowser.open(url)

    # Asosiy oqim dastur yopilmasligi uchun kutib turadi
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\n🛑 Dastur yopilmoqda...")
