// ===== PDF da lista (igual nas três ferramentas; PDFC muda as cores) =====
let dlP=null;try{if(window.claude&&claude.use)dlP=claude.use('downloads')}catch(e){}
const loadJs=src=>new Promise((r,j)=>{const s=document.createElement('script');s.src=src;s.onload=r;s.onerror=j;document.head.appendChild(s)});
const JSPDF='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
let jsP=null;const getJs=()=>jsP||(jsP=window.jspdf?Promise.resolve():loadJs(JSPDF));
setTimeout(()=>getJs().catch(()=>{jsP=null}),1500);
// groups: [[categoria,[[item,quantidade],...]],...]
async function makePdf(title,sub,groups){
  await getJs();
  const {jsPDF}=window.jspdf,d=new jsPDF({unit:'mm',format:'a4'}),W=210,m=16;let y=0;
  const head=()=>{d.setFillColor(...PDFC.a);d.rect(0,0,W,20,'F');d.setTextColor(...PDFC.ah);d.setFont('helvetica','bold');d.setFontSize(17);d.text(PDFC.brand,m,13);d.setFont('helvetica','normal');d.setFontSize(9);d.text('lojanovamix.com.br',W-m,13,{align:'right'});y=31};
  head();
  d.setTextColor(25);d.setFont('helvetica','bold');d.setFontSize(16);d.text(title,m,y);y+=6.5;
  d.setFont('helvetica','normal');d.setFontSize(10);d.setTextColor(95);d.text(sub,m,y);y+=10;
  for(const [cat,items] of groups){
    if(y>255){d.addPage();head()}
    d.setTextColor(...PDFC.b);d.setFont('helvetica','bold');d.setFontSize(12);d.text(cat,m,y);y+=2;
    d.setDrawColor(...PDFC.a);d.setLineWidth(.6);d.line(m,y,W-m,y);y+=6;d.setFontSize(10);
    for(const [n,q] of items){
      const ls=d.splitTextToSize(n,118);
      if(y+5*ls.length>282){d.addPage();head()}
      d.setDrawColor(150);d.setLineWidth(.3);d.rect(m,y-3.2,3.6,3.6);
      d.setTextColor(30);d.setFont('helvetica','normal');d.text(ls,m+7,y);
      d.setFont('helvetica','bold');d.text(q,W-m,y,{align:'right'});y+=5.4*ls.length+0.4;
    }
    y+=5;
  }
  const n=d.getNumberOfPages();
  for(let i=1;i<=n;i++){d.setPage(i);d.setFont('helvetica','normal');d.setFontSize(8);d.setTextColor(120);
    d.text('Quantidades de referência, ajuste conforme seus convidados. Novamix · (22) 99213-6767 · lojanovamix.com.br',m,289);
    d.text(i+'/'+n,W-m,289,{align:'right'})}
  return d.output('blob');
}
async function savePdf(blob,fname){
  const dl=dlP?await Promise.race([dlP,new Promise(r=>setTimeout(()=>r(null),2500))]):null;
  if(dl){try{await dl.save({filename:fname,data:blob});return 'Pronto, PDF salvo'}catch(e){if(e&&e.code==='declined')return 'Download cancelado';if(e&&e.code==='rate_limited')return 'Aguarde um instante e tente de novo'}}
  const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=fname;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(u),8000);return 'PDF gerado';
}
