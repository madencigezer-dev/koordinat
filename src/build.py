# Kullanım: python3 src/build.py  -> index.html (tek dosya)
import pathlib,sys
s=pathlib.Path(__file__).parent;r=lambda n:(s/n).read_text(encoding='utf-8')
h='<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#1a2224"><title>Saha Koordinat</title><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><style>'+r('leaflet.css')+r('font.css')+r('app.css')+'</style></head><body>'+r('body.html')+'<script>'+r('leaflet.js').replace('//# sourceMappingURL=leaflet.js.map','')+'</script><script>'+r('core.js')+r('app.js')+'</script></body></html>'
(s.parent/'index.html').write_text(h,encoding='utf-8');print(len(h))
