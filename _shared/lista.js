// ===== Motor da lista de compras (comum às ferramentas de datas) =====
// cfg: key, cats [[id,nome]], read() -> v, calc(v) -> itens, title(v), sub(v), cards(v,ativos) -> [[valor,rótulo]],
//      save(v) -> objeto, restore(obj), qtyInputs (seletor dos campos que recalculam as quantidades), fname(v), pdfTitle(v)
function Lista(cfg){
  const $=id=>document.getElementById(id);
  const fmt=n=>(Math.round(n*10)/10).toLocaleString('pt-BR');
  let sel={},cur=[];
  try{const s=JSON.parse(localStorage.getItem(cfg.key)||'null');if(s){cfg.restore(s.v||{});sel=s.sel||{}}}catch(e){}
  const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function render(){
    const v=cfg.read();
    cur=cfg.calc(v).map(i=>{const o=sel[i.id]||{};return {...i,sug:i.q,q:o.q??i.q,on:!o.x}});
    const at=cur.filter(i=>i.on);
    $('tit').textContent=cfg.title(v);
    $('sum').innerHTML=cfg.cards(v,at).map(([b,s])=>`<div><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('');
    $('list').innerHTML=!cur.length?'<p class="note">Informe pelo menos uma pessoa e escolha o que entra na lista.</p>':cfg.cats.map(([k,n])=>{
      const it=cur.filter(i=>i.c===k);if(!it.length)return '';
      return `<div class="cat"><h3>${n} <small>${it.filter(i=>i.on).length} de ${it.length} itens</small></h3><ul>${it.map(i=>{
        const d=[i.s?`${fmt(i.q*i.s)} ${i.l}`:'',i.d,i.q!==i.sug?`<em>sugerido: ${fmt(i.sug)}</em>`:''].filter(Boolean).join(' · ');
        return `<li class="${i.on?'':'off'}"><input type="checkbox" id="c-${i.id}" data-id="${i.id}"${i.on?' checked':''}>
          <label for="c-${i.id}"><span class="n">${i.n}</span>${d?`<span class="d">${d}</span>`:''}</label>
          <div class="qty"><div class="qs"><button type="button" data-id="${i.id}" data-d="-1" aria-label="Diminuir ${i.n}"${!i.on||i.q<=i.st?' disabled':''}>−</button><b>${fmt(i.q)}</b><button type="button" data-id="${i.id}" data-d="1" aria-label="Aumentar ${i.n}"${i.on?'':' disabled'}>+</button></div><small>${i.u}</small></div></li>`}).join('')}</ul></div>`;
    }).join('');
    const txt=`*${cfg.pdfTitle(v)}*\n${cfg.sub(v)}\n`+cfg.cats.map(([k,n])=>{const it=at.filter(i=>i.c===k);return it.length?`\n*${n}*\n`+it.map(i=>`• ${i.n}: ${fmt(i.q)} ${i.u}`).join('\n'):''}).join('')+'\n\nNovamix: lojanovamix.com.br';
    $('wa').href='https://wa.me/?text='+encodeURIComponent(txt);
    $('copy').dataset.txt=txt;
    try{localStorage.setItem(cfg.key,JSON.stringify({v:cfg.save(v),sel}))}catch(e){}
  }
  const resetQtd=()=>{for(const k in sel){delete sel[k].q;if(!sel[k].x)delete sel[k]}};
  const onForm=e=>{if(e.target.closest(cfg.qtyInputs)){resetQtd()}render()};
  $('f').addEventListener('change',onForm);
  $('f').addEventListener('input',e=>{if(e.target.type==='number')onForm(e)});
  $('f').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;const i=$(b.dataset.t);i.value=Math.max(0,(parseInt(i.value)||0)+ +b.dataset.d);resetQtd();render()});
  $('list').addEventListener('change',e=>{const id=e.target.dataset.id;if(!id)return;const o=sel[id]||(sel[id]={});if(e.target.checked)delete o.x;else o.x=1;if(!o.x&&o.q==null)delete sel[id];render()});
  $('list').addEventListener('click',e=>{
    const b=e.target.closest('button[data-d]');if(!b)return;
    const it=cur.find(i=>i.id===b.dataset.id);if(!it)return;
    const q=Math.max(it.st,Math.round((it.q+ +b.dataset.d*it.st)*10)/10);
    const o=sel[it.id]||(sel[it.id]={});o.q=q;if(q===it.sug){delete o.q;if(!o.x)delete sel[it.id]}
    render();
    const nb=document.querySelector(`button[data-id="${it.id}"][data-d="${b.dataset.d}"]`);if(nb&&!nb.disabled)nb.focus();
  });
  $('rst').addEventListener('click',()=>{sel={};render()});
  const toast=m=>{$('toast').textContent=m;$('toast').classList.add('on');setTimeout(()=>$('toast').classList.remove('on'),2200)};
  $('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('copy').dataset.txt);toast('Lista copiada')}catch(e){toast('Não deu para copiar aqui')}});
  $('pdf').addEventListener('click',async()=>{
    const b=$('pdf'),lb=b.textContent;b.disabled=true;b.textContent='Gerando…';
    try{
      const v=cfg.read(),at=cur.filter(i=>i.on);
      const groups=cfg.cats.map(([k,n])=>[n,at.filter(i=>i.c===k).map(i=>[i.n,`${fmt(i.q)} ${i.u}`])]).filter(g=>g[1].length);
      toast(await savePdf(await makePdf(cfg.pdfTitle(v),cfg.sub(v),groups),cfg.fname(v)));
    }catch(e){toast('Não foi possível gerar o PDF')}
    b.disabled=false;b.textContent=lb;
  });
  render();
  return {render};
}
// helpers de cálculo
const ce=Math.ceil,M=1.1,pac=(q,s)=>ce(q/s),up=(q,s)=>ce(q/s)*s,half=x=>Math.max(0.5,ce(x*2)/2);
function itens(){const L=[];L.add=(c,id,n,q,u,o={})=>{if(q>0)L.push({c,id:c+'.'+id,n,q,u,s:o.s,l:o.l,d:o.d||'',st:o.st||1})};return L}
