"""Compare projections to front outlines traced by hand from the two visible catalogue references.
The reference outlines are approximate, with the holes left open. No colour or hidden-side claim.
"""
from PIL import Image
import numpy as np
from pathlib import Path
import json
y,x=np.mgrid[0:240,0:248]
def box(l,t,r,b):
 return (x>=l)&(y>=t)&(x<=r)&(y<=b)
def circle(cx,cy,r):
 return (x-cx)**2+(y-cy)**2<=r**2
def poly(points):
 inside=np.zeros_like(x,dtype=bool)
 for (a,b),(c,d) in zip(points,points[1:]+points[:1]):
  if b!=d:inside ^= ((b>y)!=(d>y))&(x<(c-a)*(y-b)/(d-b)+a)
 return inside
def bottle():
 return poly([(93,21),(124,18),(153,21),(153,56),(165,56),(175,60),(172,81),(189,97),(201,100),(202,123),(198,140),(193,166),(181,192),(152,218),(125,222),(76,211),(61,190),(52,167),(47,131),(29,129),(13,112),(11,88),(16,70),(28,48),(33,34),(52,37),(49,61),(78,77),(92,67),(87,61),(94,55)])
def gate():
 m=poly([(16,21),(239,21),(235,29),(227,32),(225,38),(215,43),(36,43),(26,37),(23,31),(16,29)])
 for u in [47,101,154,208]:m|=box(u-8,12,u+9,25)
 for u in [50,205]:m|=box(u-10,42,u+10,192)|box(u-13,189,u+13,200)|box(u-12,128,u+12,138)
 for u,h,w in [(34,164,8),(75,171,8),(181,166,9),(222,164,9)]:m|=box(u-w,h,u+w,193)
 m|=poly([(57,92),(66,71),(87,53),(110,43),(154,43),(179,53),(198,78),(196,106),(187,84),(176,72),(159,59),(143,52),(127,49),(105,54),(83,68),(66,93)])
 for p in [(53,60,15),(56,86,12),(46,111,8),(83,45,11),(177,45,19),(204,65,12),(205,109,10),(79,74,7),(97,62,7),(129,55,7),(159,62,7),(176,74,7)]:m|=circle(*p)
 return m
def scaled(mask):
 yy,xx=mask.nonzero()
 m=mask[yy.min():yy.max()+1,xx.min():xx.max()+1]
 n=max(m.shape)
 yy,xx=np.mgrid[0:512,0:512]
 return np.pad(m,[((n-d)//2,n-d-(n-d)//2) for d in m.shape])[yy*n//512,xx*n//512]
result={}
for name,ref in [('soda-pop-pop-lamp',bottle()),('sunflower-garden-arbor',gate())]:
 alpha=np.asarray(Image.open(Path('thumbs',name+'.webp')).convert('RGBA'))[:,:,3]
 a,b=scaled(ref),scaled(alpha>=128)
 result[name]=round(100*float((a&b).sum())/float((a|b).sum()),2)
print('Approximate outline IoU (%)',result)
