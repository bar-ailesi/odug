// Uygulama dosyalarını www klasörüne kopyalar. Android paketinde service worker gerekmez.
const fs=require('fs'),path=require('path');
const kaynak=path.join(__dirname,'..'),hedef=path.join(__dirname,'www');
fs.rmSync(hedef,{recursive:true,force:true});
for(const ad of ['index.html','manifest.webmanifest','css','js','paketler','yazi','ikon'])
  fs.cpSync(path.join(kaynak,ad),path.join(hedef,ad),{recursive:true});
console.log('www hazır');
