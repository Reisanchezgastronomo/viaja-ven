import pathlib, urllib.request, io, concurrent.futures
from PIL import Image, ImageOps, ImageDraw, ImageFont
out=pathlib.Path('/tmp/viaja-editorial')
out.mkdir(exist_ok=True)
ids={'charcuteria':59524,'agricultura':14807963,'fermentacion':1400255,'cafe':7091091,'bakery':4268507,'cocina':19963519,'despensa':10660384}
sources={k:f'https://images.pexels.com/photos/{v}/pexels-photo-{v}.jpeg?auto=compress&cs=tinysrgb&w=1800' for k,v in ids.items()}
sources.update({'cacao':'https://upload.wikimedia.org/wikipedia/commons/d/d6/Cacao_en_la_hacienda_de_Cacao_de_Chuao.jpg','senderos':'https://upload.wikimedia.org/wikipedia/commons/3/32/Selva_nublada_Colonia_Tovar.JPG','territorio':'https://upload.wikimedia.org/wikipedia/commons/3/36/Colonia-Tovar.jpg'})
def get(item):
 k,url=item
 with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'VIAJA editorial image retrieval/1.0 (licensed public photographs)'}),timeout=45) as f:
  raw=f.read(15_000_000)
 im=ImageOps.exif_transpose(Image.open(io.BytesIO(raw))).convert('RGB')
 if min(im.size)<600: raise ValueError(f'{k}: insufficient resolution {im.size}')
 # Keep source proportions, do not fabricate image detail.
 im.thumbnail((1800,1800))
 im.save(out/(k+'.webp'),'WEBP',quality=87,method=6)
 print(k,im.size,(out/(k+'.webp')).stat().st_size,flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
 list(pool.map(get,sources.items()))
sheet=Image.new('RGB',(1000,3*215),(249,245,237));d=ImageDraw.Draw(sheet)
for i,k in enumerate(sources):
 x=(i%4)*250;y=(i//4)*215
 im=ImageOps.fit(Image.open(out/(k+'.webp')),(238,178))
 sheet.paste(im,(x+6,y+5));d.text((x+8,y+187),k,fill=(38,38,38))
sheet.save(out/'contact.jpg',quality=90)
