from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path
import webbrowser,threading
class Public(SimpleHTTPRequestHandler):
 def __init__(self,*a,**kw):super().__init__(*a,directory=str(Path(__file__).resolve().parent/'web'),**kw)
 def list_directory(self,path):self.send_error(404)
 def end_headers(self):self.send_header('Cache-Control','no-store');super().end_headers()
 def guess_type(self,path):return 'text/javascript' if path.endswith('.mjs') else super().guess_type(path)
if __name__=='__main__':
 import sys
 try: server=ThreadingHTTPServer(('127.0.0.1',8174),Public)
 except OSError: server=None
 if '--quiet' not in sys.argv:webbrowser.open('http://127.0.0.1:8174/')
 if server: server.serve_forever()

