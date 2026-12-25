// Tempel URL Realtime Database Firebase di antara tanda kutip. Kosong = data hanya di browser ini.
const FIREBASE_URL='https://sipera-6e470-default-rtdb.firebaseio.com';
(()=>{
if(!FIREBASE_URL){console.warn('Sinkron belum aktif: FIREBASE_URL kosong.');return}
const URL_DB=FIREBASE_URL.replace(/\/+$/,'')+'/sipera.json',TABEL=['mhs','alat','pinjam','denda'];
const stabil=o=>JSON.stringify(o,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort()):v);
// bentuk datar: {"mhs/k1":{...}}
const datar=d=>Object.fromEntries(TABEL.flatMap(t=>d[t].map(x=>[t+'/k'+x.id,JSON.parse(JSON.stringify(x))])));
const jauh=r=>Object.fromEntries(TABEL.flatMap(t=>Object.entries(r?.[t]||{}).map(([k,v])=>[t+'/'+k,v])));
const beda=(a,b)=>Object.fromEntries([...new Set([...Object.keys(a),...Object.keys(b)])].filter(k=>stabil(a[k])!==stabil(b[k])).map(k=>[k,b[k]??null]));
const terapkan=(a,d)=>{const h={...a};for(const[k,v]of Object.entries(d))v===null?delete h[k]:h[k]=v;return h};
let dasar=null;try{dasar=JSON.parse(localStorage.siperaDasar)}catch{}
const catat=()=>{try{localStorage.siperaDasar=JSON.stringify(dasar)}catch{}};
const minta=async(method,body)=>{const r=await fetch(URL_DB,{method,body:body&&JSON.stringify(body),cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);return r.json()};
async function sekali(){
 if(dasar){const d=beda(dasar,datar(db));if(Object.keys(d).length){await minta('PATCH',d);dasar=terapkan(dasar,d);catat()}}
 let r=jauh(await minta('GET'));
 if(!Object.keys(r).length){r=datar(db);await minta('PATCH',r)} // database masih kosong: unggah data perangkat ini
 const tunda=dasar?beda(dasar,datar(db)):{},lama=stabil(datar(db)),baru=terapkan(r,tunda);
 for(const t of TABEL)db[t]=Object.entries(baru).filter(([k])=>k.startsWith(t+'/')).map(([,v])=>structuredClone(v)).sort((a,b)=>a.id-b.id);
 dasar=r;catat();
 if(db.sesi?.role==='mhs'&&!saya())db.sesi=null;
 simpanLokal();
 const sibuk=document.activeElement?.matches('input,select,textarea')||[...document.querySelectorAll('video')].some(v=>v.srcObject);
 if(stabil(datar(db))!==lama&&!sibuk)tampil();
}
let antre=Promise.resolve();
const sinkron=()=>antre=antre.then(sekali).catch(e=>{console.error(e);info('Gagal sinkron, periksa internet atau pengaturan Firebase.')});
const simpanLokal=simpan;
simpan=()=>{simpanLokal();sinkron()};
sinkron();
const s=new EventSource(URL_DB);s.addEventListener('put',sinkron);s.addEventListener('patch',sinkron);
})();
