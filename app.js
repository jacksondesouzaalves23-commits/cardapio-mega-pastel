{
/* ====== EDITE AQUI: dados da pastelaria ====== */
const CONFIG={
  nome:'Mega Pastel',
  slogan:'Sabor que conquista!',
  frase:'Qualidade, sabor e muito mais para você!',
  whatsapp:'554896042078',            // só números, com 55 + DDD. Ex.: '5511912345678'. Vazio = o cliente escolhe o contato
  telefone:'',            // como aparece no rodapé. Ex.: '(11) 91234-5678'
  instagram:'',           // sem @. Ex.: 'pasteldourado'
  taxaEntrega:null,       // null = depende do bairro (combina no WhatsApp); 0 = grátis; ou valor fixo, ex.: 5
  tempo:'30 a 40 min',
  pagamentos:'Pix, cartão ou dinheiro',
  area:'Entregamos em até 5 km da loja.',
  horario:{0:[18,23],1:[18,23],2:null,3:[18,23],4:[18,23],5:[18,23],6:[18,23]}, // 0 = domingo ... 6 = sábado; null = fechado
  aviso:''
};
// p = preço em reais (use ponto: 16.99). f = foto do item (opcional), ex.: f:'fotos/carne.webp'. Para ter tamanhos, use p:{P:10,M:12,G:14}.
// aba = nome curto na barra de categorias. c = nome no pedido, se for diferente do nome no cardápio.
const MENU=[
 {id:'salgados',nome:'Pastéis Salgados',aba:'Salgados',sub:'Massa crocante, frita na hora do pedido.',foto:'cat-salgados.webp',alt:'Pastel salgado aberto com recheio',itens:[
  {id:'carne',f:'fotos/carne.webp',n:'Pastel de Carne',p:16.99},
  {id:'carnequeijo',f:'fotos/carnequeijo.webp',n:'Carne com Queijo',p:17.99},
  {id:'carnecheddar',f:'fotos/carnecheddar.webp',n:'Carne com Cheddar',p:17.99},
  {id:'carnecatupiry',f:'fotos/carnecatupiry.webp',n:'Carne com Catupiry',p:17.99},
  {id:'carneovo',f:'fotos/carneovo.webp',n:'Carne com Ovo',p:15.90},
  {id:'carnebacon',f:'fotos/carnebacon.webp',n:'Carne com Bacon',p:16.99},
  {id:'frango',f:'fotos/frango.webp',n:'Pastel de Frango',p:15.00},
  {id:'frangoqueijo',f:'fotos/frangoqueijo.webp',n:'Frango com Queijo',p:16.99},
  {id:'frangocheddar',f:'fotos/frangocheddar.webp',n:'Frango com Cheddar',p:17.00},
  {id:'frangocatupiry',f:'fotos/frangocatupiry.webp',n:'Frango com Catupiry',p:16.00},
  {id:'frangoovo',f:'fotos/frangoovo.webp',n:'Frango com Ovo',p:15.99},
  {id:'frangobacon',f:'fotos/frangobacon.webp',n:'Frango com Bacon',p:17.99},
  {id:'queijo',f:'fotos/queijo.webp',n:'Pastel de Queijo',p:16.90},
  {id:'queijocalabresa',f:'fotos/queijocalabresa.webp',n:'Queijo com Calabresa',p:17.90},
  {id:'queijocatupiry',f:'fotos/queijocatupiry.webp',n:'Queijo com Catupiry',p:17.00},
  {id:'queijocheddar',f:'fotos/queijocheddar.webp',n:'Queijo com Cheddar',p:17.90},
  {id:'calabresa',f:'fotos/calabresa.webp',n:'Pastel de Calabresa',p:16.00},
  {id:'calabresaqueijo',f:'fotos/calabresaqueijo.webp',n:'Calabresa com Queijo',p:17.00},
  {id:'calabresacheddar',f:'fotos/calabresacheddar.webp',n:'Calabresa com Queijo Cheddar',p:17.00},
  {id:'calabresacatupiry',f:'fotos/calabresacatupiry.webp',n:'Calabresa com Catupiry Cheddar',p:18.00}]},
 {id:'casa',nome:'Pastéis da Casa',aba:'Da Casa',sub:'As receitas que levam o nome da casa.',foto:'cat-casa-mistao.webp',alt:'Pastel Mistão aberto, com frango, carne, ovo e queijo',itens:[
  {id:'mistao',f:'fotos/mistao.webp',n:'Mistão',d:'Frango, carne, queijo, ovo e catupiry.',p:24.90},
  {id:'pizza',f:'fotos/pizza.webp',n:'Pizza',d:'Queijo, presunto, calabresa e orégano.',p:21.90},
  {id:'megasabor',f:'fotos/megasabor.webp',n:'Mega Sabor',d:'Calabresa, carne, queijo e milho.',p:21.90}]},
 {id:'doces',nome:'Pastéis Doces',aba:'Doces',sub:'Para fechar o pedido com sobremesa.',foto:'cat-prestigio.webp',alt:'Pastel de prestígio aberto, com chocolate e coco',itens:[
  {id:'chocbranco',f:'fotos/chocbranco.webp',n:'Chocolate Branco',p:15.00},
  {id:'chocpreto',f:'fotos/chocpreto.webp',n:'Chocolate Preto',p:15.00},
  {id:'prestigiopreto',f:'fotos/prestigiopreto.webp',n:'Prestígio',d:'Chocolate preto e coco.',c:'Prestígio (preto e coco)',p:15.00},
  {id:'prestigiobranco',f:'fotos/prestigiobranco.webp',n:'Prestígio Branco',d:'Chocolate branco e coco.',c:'Prestígio (branco e coco)',p:15.00},
  {id:'shot',f:'fotos/shot.webp',n:'Shot',d:'Chocolate preto e amendoim.',c:'Shot (preto e amendoim)',p:15.00}]},
 {id:'acai',nome:'Açaí',aba:'Açaí',sub:'Sabor em cada colher! Copo de 300 ml ou 500 ml.',foto:'cat-acai.webp',alt:'Copo de açaí com banana, granola e morango',itens:[
  {id:'acai-chocokids',f:'fotos/acai-chocokids.webp',n:'ChocoKids',c:'Açaí ChocoKids',d:'Leite Ninho, leite condensado, chocoboll, confetes e creme de avelã.',p:{'300 ml':22,'500 ml':26}},
  {id:'acai-mega',f:'fotos/acai-mega.webp',n:'Mega Açaí',c:'Açaí Mega Açaí',d:'Leite Ninho, leite condensado, banana, granola e paçoca.',p:{'300 ml':22,'500 ml':26}},
  {id:'acai-crocancia',f:'fotos/acai-crocancia.webp',n:'Mega Crocância',c:'Açaí Mega Crocância',d:'Amendoim, paçoca, granola, leite condensado e leite Ninho.',p:{'300 ml':22,'500 ml':26}},
  {id:'acai-sensacao',f:'fotos/acai-sensacao.webp',n:'Sensação',c:'Açaí Sensação',d:'Leite Ninho, leite condensado, morango e creme de Ninho.',p:{'300 ml':22,'500 ml':26}},
  {id:'acai-monte',f:'fotos/acai-monte.webp',n:'Monte do Seu Jeito',c:'Açaí Monte do Seu Jeito (500 ml)',d:'Copo de 500 ml com 4 complementos: banana, morango, leite Ninho, leite condensado, granola ou chocoboll. Escreva quais nas observações.',p:34.99},
  {id:'aa-pacoca',f:'fotos/aa-pacoca.webp',n:'Paçoca',c:'Adicional de paçoca (açaí)',d:'Adicional para o açaí.',p:3},
  {id:'aa-avela',f:'fotos/aa-avela.webp',n:'Creme de Avelã',c:'Adicional de creme de avelã (açaí)',d:'Adicional para o açaí.',p:3},
  {id:'aa-ninho',f:'fotos/aa-ninho.webp',n:'Creme de Ninho',c:'Adicional de creme de Ninho (açaí)',d:'Adicional para o açaí.',p:3},
  {id:'aa-kitkat',f:'fotos/aa-kitkat.webp',n:'KitKat',c:'Adicional de KitKat (açaí)',d:'Adicional para o açaí.',p:3},
  {id:'aa-confete',f:'fotos/aa-confete.webp',n:'Confete de Chocolate',c:'Adicional de confete de chocolate (açaí)',d:'Adicional para o açaí.',p:3}]},
 {id:'batatas',nome:'Batatas Fritas',aba:'Batatas',sub:'Porções de 150 g, 500 g e 800 g.',itens:[
  {id:'batata150',f:'fotos/batata150.webp',n:'Batata Frita 150 g',p:10.00},
  {id:'batata500',f:'fotos/batata500.webp',n:'Batata Frita 500 g',p:36.99},
  {id:'batata800',f:'fotos/batata800.webp',n:'Batata Frita 800 g',p:42.00},
  {id:'batata500cb',f:'fotos/batata500cb.webp',n:'Batata 500 g com Queijo, Cheddar e Bacon',p:49.99},
  {id:'batata800cb',f:'fotos/batata800cb.webp',n:'Batata 800 g com Queijo, Cheddar e Bacon',p:56.99},
  {id:'batata500qo',f:'fotos/batata500qo.webp',n:'Batata 500 g com Queijo e Orégano',p:37.00},
  {id:'batata800qo',f:'fotos/batata800qo.webp',n:'Batata 800 g com Queijo e Orégano',p:45.00}]},
 {id:'bebidas',nome:'Bebidas',sub:'Bem geladas. Venda de bebida alcoólica só para maiores de 18 anos.',itens:[
  {id:'coca2l',f:'fotos/coca2l.webp',n:'Coca-Cola 2 L',p:17.00},
  {id:'cocazero',f:'fotos/cocazero.webp',n:'Coca-Cola Zero 1,5 L',p:16.00},
  {id:'coca600',f:'fotos/coca600.webp',n:'Coca-Cola 600 ml',p:14.00},
  {id:'lata',f:'fotos/lata.webp',n:'Refri Lata',d:'Escreva o sabor nas observações.',p:8.00},
  {id:'pureza2l',f:'fotos/pureza2l.webp',n:'Pureza 2 L',p:15.00},
  {id:'pureza1l',f:'fotos/pureza1l.webp',n:'Pureza 1 L',p:12.00},
  {id:'fanta2l',f:'fotos/fanta2l.webp',n:'Fanta 2 L',p:15.00},
  {id:'delvalleuva',f:'fotos/delvalleuva.webp',n:'Del Valle Uva',p:6.00},
  {id:'delvallepessego',f:'fotos/delvallepessego.webp',n:'Del Valle Pêssego',p:6.00},
  {id:'amstel',f:'fotos/amstel.webp',n:'Amstel',d:'Cerveja.',p:8.00},
  {id:'heineken',f:'fotos/heineken.webp',n:'Heineken',d:'Cerveja.',p:10.00},
  {id:'brahma',f:'fotos/brahma.webp',n:'Brahma',d:'Cerveja.',p:7.99},
  {id:'original',f:'fotos/original.webp',n:'Original',d:'Cerveja.',p:8.99},
  {id:'agua',f:'fotos/agua.webp',n:'Água',p:5.00}]},
 {id:'adicionais',nome:'Adicionais',sub:'Para turbinar o pastel. Nas observações, diga em qual pastel vai cada adicional.',itens:[
  {id:'ad-queijo',f:'fotos/ad-queijo.webp',n:'Queijo',c:'Adicional de queijo',p:4.00},
  {id:'ad-catupiry',f:'fotos/ad-catupiry.webp',n:'Catupiry',c:'Adicional de catupiry',p:4.00},
  {id:'ad-cheddar',f:'fotos/ad-cheddar.webp',n:'Cheddar',c:'Adicional de cheddar',p:4.00},
  {id:'ad-carne',f:'fotos/ad-carne.webp',n:'Carne',c:'Adicional de carne',p:5.00},
  {id:'ad-frango',f:'fotos/ad-frango.webp',n:'Frango',c:'Adicional de frango',p:3.50},
  {id:'ad-ovo',f:'fotos/ad-ovo.webp',n:'Ovo',c:'Adicional de ovo',p:2.00},
  {id:'ad-calabresa',f:'fotos/ad-calabresa.webp',n:'Calabresa',c:'Adicional de calabresa',p:4.50},
  {id:'ad-presunto',f:'fotos/ad-presunto.webp',n:'Presunto',c:'Adicional de presunto',p:4.00},
  {id:'ad-bacon',f:'fotos/ad-bacon.webp',n:'Bacon',c:'Adicional de bacon',p:5.00},
  {id:'ad-molho',f:'fotos/ad-molho.webp',n:'Molho Verde',c:'Adicional de molho verde',p:3.00}]}
];
/* ====== fim da parte editável ====== */

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const BRL=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
const fmt=v=>BRL.format(v);
const COMBINAR=()=>CONFIG.taxaEntrega==null;
const taxa=v=>COMBINAR()?'A combinar':v?fmt(v):'Grátis';
const ITEM={};MENU.forEach(c=>c.itens.forEach(it=>{ITEM[it.id]=it}));
const SEL={};
const tams=it=>it.p&&typeof it.p==='object'?Object.keys(it.p):null;
const tamOf=it=>{const t=tams(it);return t?(t.includes(SEL[it.id])?SEL[it.id]:t[0]):''};
const keyOf=(it,t)=>t?it.id+'@'+t:it.id;
const preco=(it,t)=>t?it.p[t]:it.p;
const nome=(it,t)=>(it.c||it.n)+(t?' ('+t+')':'');
function parse(k){const [id,t='']=String(k).split('@'),it=ITEM[id];if(!it)return null;const ts=tams(it);if(ts?!ts.includes(t):t)return null;return{it,t,p:preco(it,t),n:nome(it,t)}}
const KEY='cardapio-pastel';
const S={cart:{},modo:'entrega',pag:'pix',nome:'',rua:'',bairro:'',ref:'',troco:'',obs:''};
const DIAS=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
const ORDEM=[1,2,3,4,5,6,0];
const PAG={pix:'Pix',cartao:'Cartão (maquininha)',dinheiro:'Dinheiro'};
const hh=h=>h>=24?'meia-noite':h+'h';
const desk=matchMedia('(min-width:1000px)');
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
const f=$('f'),cartEl=$('cart');

function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return{}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function totals(){
  const L=Object.keys(S.cart).map(k=>{const x=parse(k);return x&&S.cart[k]>0?Object.assign(x,{k,q:S.cart[k]}):null}).filter(Boolean);
  const q=L.reduce((a,x)=>a+x.q,0),sub=L.reduce((a,x)=>a+x.q*x.p,0),ent=S.modo==='entrega'&&q?(CONFIG.taxaEntrega||0):0;
  return{L,q,sub,ent,tot:sub+ent};
}
function troco(){let s=String(S.troco).replace(/[^\d,.]/g,'');if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');const t=parseFloat(s);return isFinite(t)?t:0}
function status(){
  const d=new Date(),w=d.getDay(),h=d.getHours()+d.getMinutes()/60,r=CONFIG.horario[w];
  if(r&&h>=r[0]&&h<r[1])return{on:true,t:'Aberto agora, até '+hh(r[1])};
  if(r&&h<r[0])return{on:false,t:'Fechado, abre hoje às '+hh(r[0])};
  for(let i=1;i<=7;i++){const x=(w+i)%7,y=CONFIG.horario[x];if(y)return{on:false,t:'Fechado, abre '+(i===1?'amanhã':DIAS[x])+' às '+hh(y[0])}}
  return{on:false,t:'Fechado'};
}
function tick(){const s=status();$('status').classList.toggle('on',s.on);$('st-t').textContent=s.t;$('closed').hidden=s.on}

function fill(){
  $('loja').querySelector('img').alt=CONFIG.nome;$('f-nome').textContent=CONFIG.nome;document.title='Cardápio '+CONFIG.nome;
  $('slogan').textContent=CONFIG.slogan;$('f-slogan').textContent=CONFIG.frase||CONFIG.slogan;$('f-area').textContent=CONFIG.area;
  $('i-tempo').textContent=CONFIG.tempo;$('i-taxa').textContent=COMBINAR()?'Conforme o bairro':taxa(CONFIG.taxaEntrega);$('i-pag').textContent=CONFIG.pagamentos;
  $('aviso').textContent=CONFIG.aviso;$('aviso').hidden=!CONFIG.aviso;
  $('f-wa').href=CONFIG.whatsapp?'https://wa.me/'+CONFIG.whatsapp:'https://wa.me/';
  $('f-fone').textContent=CONFIG.telefone?'WhatsApp: '+CONFIG.telefone:'';$('f-fone').hidden=!CONFIG.telefone;
  if(CONFIG.instagram){$('f-ig').innerHTML='<a href="https://instagram.com/'+encodeURIComponent(CONFIG.instagram)+'" target="_blank" rel="noopener">@'+esc(CONFIG.instagram)+'</a> no Instagram'}else $('f-ig').hidden=true;
  const hoje=new Date().getDay();
  $('hours').innerHTML=ORDEM.map(w=>{const r=CONFIG.horario[w];return '<li class="'+(w===hoje?'hoje':'')+'"><span>'+DIAS[w][0].toUpperCase()+DIAS[w].slice(1)+(w===hoje?' (hoje)':'')+'</span><span>'+(r?hh(r[0])+' às '+hh(r[1]):'Fechado')+'</span></li>'}).join('');
}
function act(k,nm,q,z){
  const n=esc(nm);
  return q?'<div class="step"><button type="button" data-op="-" data-id="'+k+'" data-z="'+z+'" aria-label="Tirar um '+n+'">−</button><output>'+q+'</output><button type="button" data-op="+" data-id="'+k+'" data-z="'+z+'" aria-label="Mais um '+n+'">+</button></div>'
   :'<button type="button" class="add" data-op="+" data-id="'+k+'" data-z="'+z+'" aria-label="Adicionar '+n+'">Adicionar</button>';
}
const tid=x=>String(x).replace(/[^a-z0-9]/gi,'');
function tamsHTML(it){
  const ts=tams(it);if(!ts)return '';const t=tamOf(it);
  return '<div class="tams" role="radiogroup" aria-label="Tamanho de '+esc(it.n)+'">'+ts.map(x=>{const q=S.cart[keyOf(it,x)]||0;
    return '<label><input type="radio" name="t-'+it.id+'" value="'+x+'" data-it="'+it.id+'"'+(x===t?' checked':'')+'><span>'+x+'</span><b class="tq" id="q-'+it.id+'-'+tid(x)+'" aria-hidden="true"'+(q?'':' hidden')+'>'+q+'</b></label>'}).join('')+'</div>';
}
function upItem(id){
  const it=ITEM[id],t=tamOf(it),k=keyOf(it,t);
  $('a-'+id).innerHTML=act(k,nome(it,t),S.cart[k]||0,'m');$('p-'+id).textContent=fmt(preco(it,t));
  (tams(it)||[]).forEach(x=>{const b=$('q-'+id+'-'+tid(x)),q=S.cart[keyOf(it,x)]||0;b.textContent=q;b.hidden=!q});
}
function menu(){
  $('tabs').innerHTML=MENU.map(c=>'<a href="#c-'+c.id+'" data-t="'+c.id+'">'+esc(c.aba||c.nome)+'</a>').join('');
  $('secs').innerHTML=MENU.map(c=>'<section class="sec" id="c-'+c.id+'" data-c="'+c.id+'" aria-labelledby="h-'+c.id+'"><div class="shead">'+(c.foto?'<img class="sfoto" src="'+esc(c.foto)+'" alt="'+esc(c.alt||'')+'" width="200" height="200" loading="lazy">':'')+'<div><h2 class="disp" id="h-'+c.id+'">'+esc(c.nome)+'</h2><p class="sub">'+esc(c.sub)+'</p></div></div><div class="items">'+
    c.itens.map(it=>'<article class="item'+(it.f?' cf':'')+'" data-k="'+esc(norm(it.n+' '+(it.d||'')+' '+c.nome))+'">'+(it.f?'<img class="ifoto" src="'+esc(it.f)+'" alt="" width="144" height="144" loading="lazy" decoding="async">':'')+'<div><h3>'+esc(it.n)+'</h3>'+(it.d?'<p>'+esc(it.d)+'</p>':'')+(it.v?'<span class="veg">Vegetariano</span>':'')+tamsHTML(it)+'</div><div class="side"><span class="price" id="p-'+it.id+'">'+fmt(preco(it,tamOf(it)))+'</span><div id="a-'+it.id+'">'+act(keyOf(it,tamOf(it)),nome(it,tamOf(it)),S.cart[keyOf(it,tamOf(it))]||0,'m')+'</div></div></article>').join('')+'</div></section>').join('');
}
function texto(){
  const T=totals(),ent=S.modo==='entrega',L=['*Pedido – '+CONFIG.nome+'*',''];
  MENU.forEach(c=>{
    const ls=[];
    c.itens.forEach(it=>(tams(it)||['']).forEach(t=>{const q=S.cart[keyOf(it,t)];if(q>0)ls.push(q+'x '+nome(it,t)+' – '+fmt(q*preco(it,t)))}));
    if(ls.length)L.push('*'+c.nome+'*',...ls,'');
  });
  L.push('Subtotal: '+fmt(T.sub));
  if(ent)L.push('Entrega: '+(COMBINAR()?'a combinar (conforme o bairro)':taxa(T.ent)));
  L.push('*Total: '+fmt(T.tot)+(ent&&COMBINAR()?' + entrega':'')+'*','',ent?'*Entrega*':'*Vou retirar no local*','Nome: '+S.nome.trim());
  if(ent){L.push('Endereço: '+S.rua.trim()+(S.bairro.trim()?', '+S.bairro.trim():''));if(S.ref.trim())L.push('Referência: '+S.ref.trim())}
  let p=PAG[S.pag];if(S.pag==='dinheiro')p+=S.troco.trim()?' (troco para '+fmt(troco())+')':' (sem troco)';
  L.push('Pagamento: '+p);
  if(S.obs.trim())L.push('Obs.: '+S.obs.trim());
  return L.join('\n');
}
function link(){$('send').href=(CONFIG.whatsapp?'https://wa.me/'+CONFIG.whatsapp:'https://wa.me/')+'?text='+encodeURIComponent(texto())}
function cart(){
  const T=totals(),open=cartEl.classList.contains('open');
  $('clist').innerHTML=T.L.map(x=>'<li><span class="cn">'+esc(x.n)+'</span>'+act(x.k,x.n,x.q,'c')+'<span class="ct">'+fmt(x.q*x.p)+'</span></li>').join('');
  $('cempty').hidden=!!T.q;
  $('t-sub').textContent=fmt(T.sub);$('t-ent-row').hidden=S.modo!=='entrega';$('t-ent').textContent=taxa(T.ent);$('t-tot').textContent=fmt(T.tot);$('t-tot-l').textContent=S.modo==='entrega'&&COMBINAR()?'Total sem a entrega':'Total';
  $('bar').hidden=!T.q||open;$('b-q').textContent=T.q;$('b-tot').textContent=fmt(T.tot);
  if(T.q)$('e-cart').textContent='';
  link();
}
function modes(){
  const ent=S.modo==='entrega';
  $('end').hidden=!ent;$('troco-f').hidden=S.pag!=='dinheiro';
  $('pag-hint').textContent=S.pag==='pix'?'A chave Pix vai na confirmação do pedido.':S.pag==='cartao'?(ent?'O entregador leva a maquininha. Crédito ou débito.':'Pague no balcão, crédito ou débito.'):'';
}
function setQty(id,d,src){
  const x=parse(id);if(!x)return;
  const q=Math.max(0,Math.min(99,(S.cart[id]||0)+d));
  if(q)S.cart[id]=q;else delete S.cart[id];
  upItem(x.it.id);
  cart();save();$('sent').textContent='';
  const z=src.dataset.z,sel='[data-z="'+z+'"][data-id="'+id+'"]';
  const t=document.querySelector(sel+'[data-op="'+src.dataset.op+'"]')||document.querySelector(sel);
  if(t)t.focus();else if(z==='c')$('ct').focus();
}
function check(){
  const T=totals(),bad=[];
  const set=(k,m)=>{const el=$(k);$('e-'+k).textContent=m;if(m){el.setAttribute('aria-invalid','true');bad.push(el)}else el.removeAttribute('aria-invalid')};
  const ent=S.modo==='entrega';
  set('nome',S.nome.trim()?'':'Diga seu nome.');
  set('rua',!ent||S.rua.trim()?'':'Falta a rua e o número.');
  set('bairro',!ent||S.bairro.trim()?'':'Falta o bairro.');
  set('troco',S.pag==='dinheiro'&&S.troco.trim()&&troco()<T.tot?'O troco tem que ser para um valor acima de '+fmt(T.tot)+'.':'');
  $('e-cart').textContent=T.q?'':'Seu pedido está vazio. Adicione pelo menos um item.';
  if(!T.q){$('ct').focus();return false}
  if(bad.length){bad[0].focus();return false}
  return true;
}
function openCart(){if(desk.matches)return;cartEl.classList.add('open');$('shade').hidden=false;$('bar').hidden=true;document.body.style.overflow='hidden';setTimeout(()=>$('ct').focus(),60)}
function closeCart(){if(!cartEl.classList.contains('open'))return;cartEl.classList.remove('open');$('shade').hidden=true;document.body.style.overflow='';cart();if(!$('bar').hidden)$('bar').focus()}
function setTab(id){
  const tb=$('tabs');
  tb.querySelectorAll('a').forEach(a=>{const on=a.dataset.t===id;a.classList.toggle('on',on);if(on){a.setAttribute('aria-current','true');tb.scrollTo({left:a.offsetLeft-tb.offsetLeft-8,behavior:reduce.matches?'auto':'smooth'})}else a.removeAttribute('aria-current')});
}

document.addEventListener('click',e=>{const b=e.target.closest('[data-op]');if(b)setQty(b.dataset.id,b.dataset.op==='+'?1:-1,b)});
$('secs').addEventListener('change',e=>{const r=e.target.closest('input[data-it]');if(!r)return;SEL[r.dataset.it]=r.value;upItem(r.dataset.it)});
$('tabs').addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();$('c-'+a.dataset.t).scrollIntoView({behavior:reduce.matches?'auto':'smooth',block:'start'})});
$('busca').addEventListener('input',e=>{
  const raw=e.target.value.trim(),q=norm(raw);let n=0;
  document.querySelectorAll('.sec').forEach(s=>{let k=0;s.querySelectorAll('.item').forEach(it=>{const ok=!q||it.dataset.k.includes(q);it.hidden=!ok;if(ok)k++});s.hidden=!k;n+=k});
  $('vazio').hidden=!!n;$('vazio').textContent=n?'':'Nenhum sabor encontrado para "'+raw+'".';
});
const onField=e=>{
  const el=e.target;if(!el.name||!(el.name in S))return;
  S[el.name]=el.value;
  if(el.getAttribute('aria-invalid')){el.removeAttribute('aria-invalid');const er=$('e-'+el.name);if(er)er.textContent=''}
  modes();cart();save();$('sent').textContent='';
};
f.addEventListener('input',onField);f.addEventListener('change',onField);
f.addEventListener('submit',e=>e.preventDefault());
$('send').addEventListener('click',e=>{link();if(!check()){e.preventDefault();return}$('sent').textContent='Abrimos o WhatsApp com o seu pedido. Se não abriu, toque em Copiar pedido e cole na conversa.'});
$('copy').addEventListener('click',async()=>{if(!check())return;try{await navigator.clipboard.writeText(texto());$('sent').textContent='Pedido copiado. Agora é só colar na conversa do WhatsApp.'}catch(err){$('sent').textContent='Não deu para copiar neste aparelho. Use o botão do WhatsApp.'}});
$('apagar').addEventListener('click',()=>{
  try{localStorage.removeItem(KEY)}catch(e){}
  Object.assign(S,{cart:{},modo:'entrega',pag:'pix',nome:'',rua:'',bairro:'',ref:'',troco:'',obs:''});
  ['nome','rua','bairro','ref','troco','obs'].forEach(k=>{$(k).value=''});
  f.elements.namedItem('modo').value='entrega';f.elements.namedItem('pag').value='pix';
  MENU.forEach(c=>c.itens.forEach(it=>upItem(it.id)));
  modes();cart();$('sent').textContent='';
  $('apagado').textContent='Pronto: seu nome, endereço e pedido foram apagados deste aparelho.';
});
$('bar').addEventListener('click',openCart);
$('fechar').addEventListener('click',closeCart);
$('shade').addEventListener('click',closeCart);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCart()});
desk.addEventListener('change',()=>{if(desk.matches&&cartEl.classList.contains('open')){cartEl.classList.remove('open');$('shade').hidden=true;document.body.style.overflow='';cart()}});
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setTab(e.target.dataset.c)}),{rootMargin:'-80px 0px -70% 0px'});

function start(d){
  const saved=Object.assign({},load(),d&&typeof d==='object'?d:{});
  for(const k in S){if(saved[k]!=null&&typeof saved[k]===typeof S[k])S[k]=saved[k]}
  for(const id in S.cart){if(!parse(id)||!(S.cart[id]>0))delete S.cart[id]}
  fill();menu();
  f.elements.namedItem('modo').value=S.modo;f.elements.namedItem('pag').value=S.pag;
  ['nome','rua','bairro','ref','troco','obs'].forEach(k=>{$(k).value=S[k]||''});
  modes();cart();tick();setTab(MENU[0].id);
  document.querySelectorAll('.sec').forEach(s=>spy.observe(s));
  const clock=setInterval(tick,60000);
}
window.claude?.hot?.snapshot?.(()=>S);
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
