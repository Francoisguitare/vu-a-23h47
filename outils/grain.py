# Grain, vignettage et export JPEG. Usage : python3 grain.py <png> <sortie>
import sys,glob,os,numpy as np
from PIL import Image,ImageFilter
r=np.random.default_rng(1)
for f in glob.glob(sys.argv[1]+'/*.png'):
    k=os.path.basename(f)[:-4]; im=Image.open(f).convert('RGB'); a=np.asarray(im).astype(np.float32); h,w=a.shape[:2]
    if k!='fond_j':
        from scipy.ndimage import gaussian_filter; g=gaussian_filter(r.normal(size=(h,w)).astype(np.float32),.8)*2
        glow=np.asarray(im.filter(ImageFilter.GaussianBlur(14))).astype(np.float32); a=255-(255-a)*(255-glow*.16)/255
        y,x=np.mgrid[0:h,0:w]; d=((x/w-.5)**2+(y/h-.5)**2)*2; a=a*(1-.28*d[...,None])+g[...,None]*7
        a[...,0]=np.roll(a[...,0],1,1); a[...,2]=np.roll(a[...,2],-1,1)
    Image.fromarray(np.clip(a,0,255).astype('uint8')).save(f'{sys.argv[2]}/{k}.jpg',quality=80,optimize=True,progressive=True)
