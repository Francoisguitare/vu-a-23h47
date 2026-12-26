// Rend les scènes de scenes.html en JPEG. Usage : node photos.js <sortie png> [clés...]
const{chromium}=require('playwright'),path=require('path');(async()=>{const out=process.argv[2],b=await chromium.launch();const keys0=process.argv.slice(3);
const pg=await b.newPage();await pg.goto('file://'+path.resolve(__dirname,'scenes.html'));const keys=keys0.length?keys0:await pg.evaluate(()=>keys);
await Promise.all([0,1,2,3].map(async i=>{const p=await b.newPage();await p.goto('file://'+path.resolve(__dirname,'scenes.html'));
for(const k of keys.filter((_,j)=>j%4==i)){const[w,h]=await p.evaluate(k=>draw(k),k);await p.setViewportSize({width:w,height:h});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(250);await p.screenshot({path:`${out}/${k}.png`})}}));await b.close()})();
