// ===== Motor da lista de compras (comum às ferramentas) =====
// cfg: key, cats [[id,nome]] (categorias dos itens comprados prontos), read() -> v, calc(v,plano) -> itens,
//      title(v), sub(v), cards(v,ativos) -> [[valor,rótulo]], restore(obj), qtyInputs (seletor que recalcula),
//      fname(v), pdfTitle(v), cursos (etapas do cardápio com receitas), banquete(v,plano,ativos) -> [[etapa,texto]]
const ce=Math.ceil,M=1.1,pac=(q,s)=>ce(q/s),up=(q,s)=>ce(q/s)*s,half=x=>Math.max(0.5,ce(x*2)/2);
function itens(){const L=[];L.add=(c,id,n,q,u,o={})=>{if(q>0)L.push({c,id:c+'.'+id,n,q,u,s:o.s,l:o.l,d:o.d||'',st:o.st||1})};return L}
function Lista(cfg){
  const $=id=>document.getElementById(id);
  const fmt=n=>(Math.round(n*10)/10).toLocaleString('pt-BR');
  const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const uq=(i,q)=>unidade(i.u,q);
  const cursos=cfg.cursos||null;
  const allCats=cursos?[...ING_CATS,...cfg.cats]:cfg.cats;
  let sel={},cur=[],plano=[],saved=null;
  try{saved=JSON.parse(localStorage.getItem(cfg.key)||'null')}catch(e){}
  // escolha de receitas no formulário
  if(cursos){
    $('cursos').innerHTML=cursos.map(c=>`<fieldset data-curso="${c.id}"><legend>${c.n}</legend><div class="chips">${c.recs.map(r=>`<label><input type="checkbox" name="rec" value="${r}"${c.def.includes(r)?' checked':''}>${RECEITAS[r].n}</label>`).join('')}</div></fieldset>`).join('');
  }
  if(saved&&saved.v){
    const s=saved.v;
    if(cursos){
      const m=document.querySelector(`input[name=modo][value="${s.modo}"]`);if(m)m.checked=true;
      if(Array.isArray(s.rec))document.querySelectorAll('input[name=rec]').forEach(i=>i.checked=s.rec.includes(i.value));
    }
    try{cfg.restore(s)}catch(e){}
    sel=saved.sel||{};
  }
  function read(){
    const v=cfg.read();
    if(cursos){v.modo=(document.querySelector('input[name=modo]:checked')||{}).value||'casa';v.rec=[...document.querySelectorAll('input[name=rec]:checked')].map(i=>i.value)}
    return v;
  }
  function render(){
    const v=read();
    if(cursos){
      $('f').classList.toggle('pronto',v.modo!=='casa');
      cursos.forEach(c=>{const fs=document.querySelector(`fieldset[data-curso="${c.id}"]`);fs.hidden=(c.cat&&!v.on.includes(c.cat))||(c.quando&&!c.quando(v))||(v.modo!=='casa'&&!c.sempre)});
    }
    plano=cursos?planoReceitas(cursos,v):[];
    const base=[...(cursos?itensIngredientes(plano):[]),...cfg.calc(v,plano)];
    cur=base.map(i=>{const o=sel[i.id]||{};return {...i,sug:i.q,q:o.q??i.q,on:!o.x}});
    const at=cur.filter(i=>i.on);
    $('tit').textContent=cfg.title(v);
    // resumo do banquete
    const ban=cfg.banquete?cfg.banquete(v,plano,at):[];
    if($('ban'))$('ban').innerHTML=ban.length?`<h3>Seu banquete</h3><p>${esc(cfg.sub(v))}</p><dl>${ban.map(([k,t])=>`<div><dt>${esc(k)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>`:'';
    $('sum').innerHTML=cfg.cards(v,at).map(([b,s])=>`<div><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('');
    // receitas com modo de preparo
    if($('menu')){
      const abertos=new Set([...document.querySelectorAll('#menu details[open]')].map(d=>d.dataset.r));
      $('menu').innerHTML=plano.length?`<h3 class="sec">Receitas que você vai fazer</h3>`+plano.map(p=>{
        const vezes=nf(Math.round(p.f*10)/10);
        return `<details class="rc" data-r="${p.r}"${abertos.has(p.r)?' open':''}><summary><b>${p.R.n}</b><span>${p.c.n} · fazer ${vezes} ${p.f>1.05?'receitas':'receita'} · rende ${fmt(Math.round(p.need))} ${p.R.ru} · ${p.R.t}</span></summary>
          <div class="rb"><h4>Ingredientes <small>para ${vezes} ${p.f>1.05?'receitas':'receita'}</small></h4><ul>${Object.entries(p.R.i).map(([k,q])=>`<li>${ingTexto(k,q*p.f)}</li>`).join('')}</ul>
          <h4>Modo de preparo</h4><ol>${p.R.p.map(s=>`<li>${s}</li>`).join('')}</ol>
          <p class="mini">Uma receita rende ${p.R.rende} ${p.R.ru}.</p></div></details>`}).join(''):'';
    }
    $('list').innerHTML=(!cur.length?'<p class="note">Informe pelo menos uma pessoa e escolha o que entra na lista.</p>':(cursos?'<h3 class="sec">Lista de compras</h3>':'')+allCats.map(([k,n])=>{
      const it=cur.filter(i=>i.c===k);if(!it.length)return '';
      return `<div class="cat"><h3>${n} <small>${it.filter(i=>i.on).length} de ${it.length} itens</small></h3><ul>${it.map(i=>{
        const d=[i.s?`${fmt(i.q*i.s)} ${i.l}`:'',i.d,i.q!==i.sug?`<em>sugerido: ${fmt(i.sug)}</em>`:''].filter(Boolean).join(' · ');
        return `<li class="${i.on?'':'off'}"><input type="checkbox" id="c-${i.id}" data-id="${i.id}"${i.on?' checked':''}>
          <label for="c-${i.id}"><span class="n">${i.n}</span>${d?`<span class="d">${d}</span>`:''}</label>
          <div class="qty"><div class="qs"><button type="button" data-id="${i.id}" data-d="-1" aria-label="Diminuir ${i.n}"${!i.on||i.q<=i.st?' disabled':''}>−</button><b>${fmt(i.q)}</b><button type="button" data-id="${i.id}" data-d="1" aria-label="Aumentar ${i.n}"${i.on?'':' disabled'}>+</button></div><small>${uq(i,i.q)}</small></div></li>`}).join('')}</ul></div>`;
    }).join(''));
    const banTxt=ban.length?'\n'+ban.map(([k,t])=>`${k}: ${t}`).join('\n')+'\n':'';
    const txt=`*${cfg.pdfTitle(v)}*\n${cfg.sub(v)}\n${banTxt}`+allCats.map(([k,n])=>{const it=at.filter(i=>i.c===k);return it.length?`\n*${n}*\n`+it.map(i=>`• ${i.n}: ${fmt(i.q)} ${uq(i,i.q)}`).join('\n'):''}).join('')+'\n\nNovamix: lojanovamix.com.br';
    $('wa').href='https://wa.me/?text='+encodeURIComponent(txt);
    $('copy').dataset.txt=txt;
    try{localStorage.setItem(cfg.key,JSON.stringify({v,sel}))}catch(e){}
  }
  const resetQtd=()=>{for(const k in sel){delete sel[k].q;if(!sel[k].x)delete sel[k]}};
  const onForm=e=>{if(e.target.closest(cfg.qtyInputs+',#cursos,.modo'))resetQtd();render()};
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
      const v=read(),at=cur.filter(i=>i.on);
      const groups=allCats.map(([k,n])=>[n,at.filter(i=>i.c===k).map(i=>[i.n,`${fmt(i.q)} ${uq(i,i.q)}`])]).filter(g=>g[1].length);
      const extra={ban:cfg.banquete?cfg.banquete(v,plano,at):[],rec:plano.map(p=>{const vz=nf(Math.round(p.f*10)/10);return {n:p.R.n,info:`${p.c.n} · fazer ${vz} ${p.f>1.05?'receitas':'receita'} · rende ${fmt(Math.round(p.need))} ${p.R.ru} · ${p.R.t}`,ing:Object.entries(p.R.i).map(([k,q])=>ingTexto(k,q*p.f)),p:p.R.p}})};
      toast(await savePdf(await makePdf(cfg.pdfTitle(v),cfg.sub(v),groups,extra),cfg.fname(v)));
    }catch(e){toast('Não foi possível gerar o PDF')}
    b.disabled=false;b.textContent=lb;
  });
  render();
  return {render};
}
