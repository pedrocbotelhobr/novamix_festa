// ===== PDF da lista (igual nas três ferramentas; PDFC muda as cores) =====
let dlP=null;try{if(window.claude&&claude.use)dlP=claude.use('downloads')}catch(e){}
const loadJs=src=>new Promise((r,j)=>{const s=document.createElement('script');s.src=src;s.onload=r;s.onerror=j;document.head.appendChild(s)});
const JSPDF='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
let jsP=null;const getJs=()=>jsP||(jsP=window.jspdf?Promise.resolve():loadJs(JSPDF));
setTimeout(()=>getJs().catch(()=>{jsP=null}),1500);
// groups: [[categoria,[[item,quantidade],...]],...]
async function makePdf(title,sub,groups,extra={}){
  await getJs();
  const {jsPDF}=window.jspdf,d=new jsPDF({unit:'mm',format:'a4'}),W=210,m=16;let y=0;
  const head=()=>{d.setFillColor(...PDFC.a);d.rect(0,0,W,20,'F');d.setTextColor(...PDFC.ah);d.setFont('helvetica','bold');d.setFontSize(17);d.text(PDFC.brand,m,13);d.setFont('helvetica','normal');d.setFontSize(9);d.text('lojanovamix.com.br',W-m,13,{align:'right'});y=31};
  head();
  d.setTextColor(25);d.setFont('helvetica','bold');d.setFontSize(16);d.text(title,m,y);y+=6.5;
  d.setFont('helvetica','normal');d.setFontSize(10);d.setTextColor(95);d.text(sub,m,y);y+=9;
  const need=h=>{if(y+h>282){d.addPage();head()}};
  if(extra.ban&&extra.ban.length){
    const lines=extra.ban.map(([k,t])=>[k,d.splitTextToSize(t,W-2*m-46)]);
    const h=8+lines.reduce((s,[,l])=>s+5*l.length+1.5,0);
    need(h+4);d.setFillColor(...(PDFC.soft||[245,245,245]));d.roundedRect(m,y-2,W-2*m,h,3,3,'F');
    d.setTextColor(...PDFC.b);d.setFont('helvetica','bold');d.setFontSize(12);d.text('Seu banquete',m+5,y+4);let yy=y+10;
    d.setFontSize(10);lines.forEach(([k,l])=>{d.setTextColor(30);d.setFont('helvetica','bold');d.text(k,m+5,yy);d.setFont('helvetica','normal');d.text(l,m+46,yy);yy+=5*l.length+1.5});
    y+=h+8;
  }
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
  if(extra.rec&&extra.rec.length){
    d.addPage();head();
    d.setTextColor(25);d.setFont('helvetica','bold');d.setFontSize(15);d.text('Receitas',m,y);y+=9;
    extra.rec.forEach(r=>{
      need(24);d.setTextColor(...PDFC.b);d.setFont('helvetica','bold');d.setFontSize(12);d.text(r.n,m,y);y+=5;
      d.setTextColor(110);d.setFont('helvetica','normal');d.setFontSize(9);d.splitTextToSize(r.info,W-2*m).forEach(l=>{d.text(l,m,y);y+=4.4});y+=2;
      d.setTextColor(30);d.setFont('helvetica','bold');d.setFontSize(10);d.text('Ingredientes',m,y);y+=5;d.setFont('helvetica','normal');
      r.ing.forEach(t=>{const ls=d.splitTextToSize(t,W-2*m-6);need(5*ls.length);d.text('•',m+1,y);d.text(ls,m+5,y);y+=5*ls.length});y+=2;
      need(10);d.setFont('helvetica','bold');d.text('Modo de preparo',m,y);y+=5;d.setFont('helvetica','normal');
      r.p.forEach((t,i)=>{const ls=d.splitTextToSize(t,W-2*m-7);need(5*ls.length);d.text((i+1)+'.',m+1,y);d.text(ls,m+6,y);y+=5*ls.length+0.6});
      y+=7;
    });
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
