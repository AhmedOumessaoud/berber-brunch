"""Generate final QR images only after the user supplies a confirmed public URL."""
import argparse,json
from pathlib import Path
from urllib.parse import urlsplit,urlunsplit,parse_qsl,urlencode
import qrcode
parser=argparse.ArgumentParser()
parser.add_argument('confirmed_public_url',help='Confirmed public HTTPS menu URL')
args=parser.parse_args()
u=urlsplit(args.confirmed_public_url)
if u.scheme!='https' or not u.netloc or u.hostname in ('localhost','127.0.0.1') or 'DOMAINE' in u.netloc.upper():
 parser.error('Provide the confirmed public HTTPS URL, without a placeholder.')
if u.username or u.password: parser.error('URL must not contain credentials.')
query=[(k,v) for k,v in parse_qsl(u.query,keep_blank_values=True) if k!='table']
base=urlunsplit((u.scheme,u.netloc,u.path or '/',urlencode(query),''))
links={'menu':base}
for i in range(1,11): links[f'table-{i}']=urlunsplit((u.scheme,u.netloc,u.path or '/',urlencode(query+[('table',str(i))]),''))
out=Path('output/qr');out.mkdir(parents=True,exist_ok=True)
for name,url in links.items():
 qr=qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M,box_size=12,border=4);qr.add_data(url);qr.make(fit=True);qr.make_image(fill_color='#30251e',back_color='white').save(out/f'{name}.png')
(out/'links.json').write_text(json.dumps(links,indent=2),encoding='utf8')
print('11 QR codes generated in',out.resolve())
