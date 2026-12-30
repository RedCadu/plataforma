/* Página da aula do curso online. O conteúdo de cada aula fica em <curso>-<n>/dados.js; o vídeo é o que já está no curso.
   Quem pode ver: o professor sempre; o aluno, só depois que a página for liberada (tabela aula_paginas) e se a aula estiver aberta para ele. */
{
const $=i=>document.getElementById(i),E=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'" fill="currentColor"/></svg>',PLAY='M8 5l12 7-12 7z',PAUSA='M7 5h4v14H7zM13 5h4v14h-4z';
const Q=new URLSearchParams(location.search),P=/^[a-z]+-\d+$/.test(Q.get('p')||'')?Q.get('p'):'',COMO=Q.get('como')==='aluno';
const ET=[['ver','Assistir'],['escolher','Escolher'],['ler','Ler'],['jogar','Jogar'],['escrever','Escrever']];
const FALTA={ver:'Falta assistir à aula',escolher:'Falta escolher onde você trava',ler:'Falta ler o parágrafo',jogar:'Falta jogar',escrever:'Falta a sua tarefa'};
let sb,eu,D,PG,AU,M={},viu=false,VD=[];
/* a entrada nova está ligada para os alunos: o vídeo volta de onde parou */
const enOn=()=>{try{return localStorage.getItem('en-on')==='1'}catch(_){return false}};
let tA;const aviso=t=>{const a=$('aviso');a.textContent=t;void a.offsetWidth;a.classList.add('on');clearTimeout(tA);tA=setTimeout(()=>a.classList.remove('on'),2600)};
const dado=r=>{if(r.error)throw r.error;return r.data};

const feita=k=>({ver:viu,escolher:!!M.caminho,ler:!!M.leu,jogar:!!M.jogou,escrever:!!M.tarefa}[k]),falta=()=>ET.find(([k])=>!feita(k));
let fila=Promise.resolve();
function guarda(o,msg){const antes=ET.filter(([k])=>feita(k)).length,velho={...M};Object.assign(M,o);const p=fila.then(async()=>{dado(await sb.from('aula_aluno').upsert({aluno_id:eu.id,pagina:P,...M,mudou_em:new Date().toISOString()},{onConflict:'aluno_id,pagina'}));if(ET.filter(([k])=>feita(k)).length>antes)pulo();pinta();if(msg)aviso(msg);return true}).catch(()=>{M=velho;pinta();aviso('Não gravou. Confira a internet e toque de novo.');return false});fila=p;return p}
const pulo=()=>{const x=$('encosta');x.classList.remove('pulo');void x.offsetWidth;x.classList.add('pulo')};

const ABAS=['antes','aula','depois'],GA='rc-aula-aba-'+P;
function aba(n,alvo){for(const a of ABAS){$(a).hidden=a!==n;$('ab-'+a).setAttribute('aria-selected',a===n)}try{sessionStorage.setItem(GA,n)}catch(_){}
 if(alvo)requestAnimationFrame(()=>$(alvo).scrollIntoView({block:'center'}))}
document.querySelectorAll('[data-aba]').forEach(b=>b.onclick=()=>{aba(b.dataset.aba);scrollTo({top:document.querySelector('.painel:not([hidden])').offsetTop-document.querySelector('.topo').offsetHeight-8})});
const vai=k=>k==='ver'?aba('antes','tela'):k==='escolher'?aba('aula','caminhos'):aba('depois',{ler:'parBt',jogar:'jgo',escrever:'tarT'}[k]);

function cabeTit(){const h=$('tit');if(!h)return;h.style.fontSize='';const w=h.clientWidth,s=h.scrollWidth;if(w&&s>w+1)h.style.fontSize=Math.floor(parseFloat(getComputedStyle(h).fontSize)*w/s)+'px'}
function monta(){
 document.title=D.curso+' · Aula '+D.n+' · '+D.titulo;if(eu.prof)$('ini').href=$('casa').href=COMO?'/aluno#aluno-pres/inicio':'/aluno#painel';$('cursoT').textContent=D.curso;
 $('selos').innerHTML='<span class="selo lar">Aula '+D.n+'</span><span class="selo">Curso online '+esc(D.curso)+'</span>';$('tit').textContent=D.titulo;window.ResizeObserver&&new ResizeObserver(cabeTit).observe($('tit').parentElement);document.fonts&&document.fonts.load('100px Anton').then(cabeTit,()=>{});$('frase').innerHTML=D.frase;$('encosta').setAttribute('aria-label',D.arte);
 for(let n=0;n<6;n++){const i=E('img');i.src=P+'/i/enc'+n+'.webp';i.alt='';$('encosta').append(i)}
 ET.forEach(([k,t])=>{const b=E('button','','<i></i>'+t);b.onclick=()=>vai(k);$('passos').append(b)});$('seguir').onclick=()=>{const f=falta();vai(f?f[0]:'escrever')};
 $('tela').innerHTML='<button aria-label="Tocar a aula"><span class="tt"><small>'+esc(D.curso)+' · Aula '+D.n+'</small><b>'+esc(D.titulo)+'</b><em>Vídeo do curso: '+esc(AU.titulo)+'</em></span><img src="/caduzinho/caneta.webp" alt="" class="cz"><span class="toc"><i>'+S(PLAY)+'</i>Tocar a aula</span></button>';
 $('tela').firstChild.onclick=()=>{const y=AU.youtube_id||'';$('tela').innerHTML='<iframe allow="autoplay; fullscreen" allowfullscreen title="'+esc(D.titulo)+'" src="'+(y.startsWith('drive:')?'https://drive.google.com/file/d/'+encodeURIComponent(y.slice(6))+'/preview':'https://www.youtube-nocookie.com/embed/'+encodeURIComponent(y)+'?rel=0&autoplay=1')+'"></iframe>';if(eu.prof||enOn())import('/entrada/ponto.js').then(m=>m.aula(sb,$('tela'),AU)).catch(()=>{})};
 $('ver').innerHTML=D.ver.map(v=>'<li><span>'+esc(v)+'</span></li>').join('');
 $('btVi').onclick=async()=>{if(viu)return;const {error}=await sb.from('progresso').insert({aluno_id:eu.id,aula_id:AU.id});if(error&&error.code!=='23505')return aviso('Não gravou. Confira a internet e toque de novo.');viu=true;pulo();pinta();aviso('Aula assistida')};
 $('numeros').innerHTML=D.numeros.map((n,i)=>'<div class="num"><b class="g'+(i%3?'':' lj')+'">'+esc(n[0])+'</b><p>'+esc(n[1])+'</p><small>Fonte: '+esc(n[2])+'</small></div>').join('');
 VD=(D.videos||[]).map(i=>window.PP.VIDEOS.find(x=>x.id===i&&x.src)).filter(Boolean);$('sVid').hidden=!VD.length;
 VD.forEach(v=>{const b=E('button','vd','<span class="q"><img class="cheia" src="/por-partes/'+v.capa+'" alt=""><span class="pl">'+S(PLAY)+'</span></span><span class="no">'+v.t+'</span>');b.onclick=()=>{$('vid').src='/por-partes/'+v.src;if(eu.prof||enOn()){const jv=new Set();$('vid').ontimeupdate=()=>jv.add(Math.floor($('vid').currentTime));import('/entrada/ponto.js').then(m=>m.video(sb,$('vid'),v.id,()=>jv)).catch(()=>{})}$('tocador').showModal();$('vid').play().catch(()=>{})};$('videos').append(b)});
 const fecha=()=>{$('vid').pause();$('vid').removeAttribute('src')};$('fecha').onclick=()=>$('tocador').close();$('tocador').addEventListener('close',fecha);
 $('lenteF').innerHTML=D.temaFrase;$('lentes').innerHTML=D.lentes.map((l,i)=>'<div class="l'+(i+1)+'"><small>'+['Cognitivo','Social','Emocional'][i]+'</small><b>'+['O que a frase pede','Quem está nela','Que valor ela toca'][i]+'</b><p>'+esc(l)+'</p></div>').join('');
 $('lados').innerHTML=D.lados.map((l,i)=>'<div'+(i?' class="esc"':'')+'><span class="selo">Lado '+(i+1)+'</span><b>'+esc(l)+'</b></div>').join('');
 $('rec').textContent=D.repare;
 $('quem').innerHTML=D.autores.map(a=>'<div>'+(a.img?'<img src="'+a.img+'" alt="">':'')+'<div><b>'+esc(a.a)+'</b>'+(a.b?'<small>'+esc(a.b)+'</small>':'')+'<p>'+esc(a.r)+'</p></div></div>').join('');
 $('tarP').textContent=D.tarefa;$('tarT').value=M.tarefa||'';$('tarE').onclick=async()=>{const t=$('tarT').value.trim();if(!t)return $('tarT').focus();$('tarE').disabled=true;await guarda({tarefa:t},'Tarefa guardada');$('tarE').disabled=false};
 paragrafo();jogo();
 $('pe').innerHTML='<nav aria-label="Plataforma">'+[['inicio','Minha área'],['cursos','Meus cursos'],['minhas','Redações']].map(m=>'<a href="/aluno#'+m[0]+'">'+m[1]+'</a>').join('')+'<a href="/por-partes/">Por Partes</a></nav>'}

function caminhos(){$('caminhos').innerHTML='';D.caminhos.forEach((c,i)=>{const k='ABC'[i],on=M.caminho===k,d=E('div','cam'+(on?' on':''));
 d.innerHTML='<button aria-expanded="'+on+'"><span class="g">'+k+'</span><span><b>'+esc(c[0])+'</b><small>'+esc(c[1])+'</small></span></button>'+(on?'<div class="dn"><div class="fz"><em>Faça</em><b>'+esc(c[2])+'</b></div><div class="pr"><em>Você ganha</em><b>'+esc(c[3])+'</b></div></div>':'');
 d.firstChild.onclick=()=>{if(!on)guarda({caminho:k})};$('caminhos').append(d)})}

function paragrafo(){let n=0,tm=null;const w=[];D.paragrafo.forEach(([c,t])=>t.split(' ').forEach(p=>{const s=E('span',c==='g'?'gr':c);s.textContent=p+' ';s.dataset.c=c;w.push(s);$('parTx').append(s)}));
 const NOME={k:'Tópico frasal',v:'Argumento',a:'Repertório',g:'Desfecho'},bt=$('parBt');bt.innerHTML=S(PLAY);
 const para=()=>{clearInterval(tm);tm=null;bt.innerHTML=S(PLAY)};
 bt.onclick=()=>{if(tm)return para();if(n>=w.length){n=0;w.forEach(s=>s.className=s.className.split(' ')[0])}$('parTx').className='toca';bt.innerHTML=S(PAUSA);
  tm=setInterval(()=>{if(n>=w.length){w.forEach(s=>s.classList.remove('ag'));$('parLeg').textContent='Parágrafo completo';para();if(!M.leu)guarda({leu:true});return}const c=w[n].dataset.c;w.forEach((s,i)=>s.classList.toggle('ag',s.dataset.c===c&&i<=n));w[n].classList.add('li');$('parLeg').textContent=NOME[c];n++},210)}}

function jogo(){const J=D.jogo,OP=[...new Set(J.map(j=>j[1]))];let k=0,ac=0,errou=false;
 const mostra=()=>{if(k>=J.length){$('jgo').innerHTML='<div class="fim"><img src="/caduzinho/joinha.webp" alt=""><div><b>'+ac+' de '+J.length+' de primeira</b><button class="bt cl" id="jgD">Jogar de novo</button></div></div>';$('jgD').onclick=()=>{k=ac=0;mostra()};if(!M.jogou)guarda({jogou:true});return}
  errou=false;$('jgo').innerHTML='<p class="cont">Frase '+(k+1)+' de '+J.length+'</p><p class="fr">'+esc(J[k][0])+'</p><div class="op">'+OP.map((o,i)=>'<button class="chip" data-o="'+i+'">'+esc(o)+'</button>').join('')+'</div><div id="jgX"></div>'};
 $('jgo').addEventListener('click',x=>{const b=x.target.closest('[data-o]');if(!b||b.disabled||k>=J.length)return;const certo=OP[b.dataset.o]===J[k][1];
  if(!certo){errou=true;b.classList.add('errou');b.disabled=true;return aviso('Leia a frase de novo.')}
  if(!errou)ac++;b.classList.add('certa');$('jgo').querySelectorAll('[data-o]').forEach(c=>c.disabled=true);$('jgX').innerHTML='<div class="ex"><b>'+esc(J[k][1])+'</b>'+esc(J[k][2])+'</div><button class="bt" id="jgP">'+(k+1<J.length?'Próxima frase':'Terminar')+'</button>';$('jgP').onclick=()=>{k++;mostra()}});
 mostra()}

function pinta(){const q=ET.filter(([k])=>feita(k)).length,f=falta();[...$('encosta').children].forEach((i,n)=>i.className=n===q?'on':'');[...$('passos').children].forEach((b,i)=>b.className=feita(ET[i][0])?'ok':'');
 $('prT').textContent=q+' de 5 etapas';$('prF').textContent=f?FALTA[f[0]]:D.fim;$('seguir').textContent=f?(q?'Continuar':'Começar'):'Rever a aula';
 $('btVi').textContent=viu?'Aula assistida':'Já assisti';$('btVi').disabled=viu;$('tarE').textContent=M.tarefa?'Guardar de novo':'Guardar';caminhos()}

/* professor: vê fechada e libera quando quiser */
function doProf(){$('prof').hidden=false;const d=()=>{$('prof').innerHTML='<div class="larg pfV"><div class="pfA"><i class="luz'+(PG.liberada?' on':'')+'"></i><div><b>'+(PG.liberada?'Aberta para os alunos':'Fechada para os alunos')+'</b><small>'+(PG.liberada?'Quem tem o curso já vê esta página.':'Só você vê esta página.')+'</small></div></div><button class="chip'+(PG.liberada?'':' on')+'" id="pLib">'+(PG.liberada?'Fechar a página':'Liberar a página')+'</button></div>';
  $('pLib').onclick=async()=>{const b=$('pLib');if(!b.dataset.s){b.dataset.s=1;b.textContent=PG.liberada?'Fechar mesmo?':'Liberar mesmo?';return}b.disabled=true;const v=!PG.liberada,{error}=await sb.from('aula_paginas').update({liberada:v,liberada_em:v?new Date().toISOString():null}).eq('pagina',P);if(error){b.disabled=false;return aviso('Não gravou. Toque de novo.')}PG.liberada=v;d()}};d()}

const para=(t,b,h)=>{$('espera').hidden=false;$('tudo').hidden=true;$('espera').innerHTML='<p>'+t+'</p>'+(b?'<a class="bt" href="'+h+'">'+b+'</a>':'')};
const dados=()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=P+'/dados.js';s.onload=ok;s.onerror=no;document.head.append(s)});
async function comeca(){
 try{const {createClient}=await import('https://esm.sh/@supabase/supabase-js@2');
  sb=createClient('https://bdccqqxdxtnlisranqpn.supabase.co','sb_publishable_b2xnEQAgIxQCyKGUThmE_w_EYLo8jpV');
  const {data:{session}}=await sb.auth.getSession();if(!session){location.replace('/aluno');return}let quem=session.user.id;
  /* o professor em "Ver como aluno": o aluno de exemplo, sem gravar nada */
  let ex=false;try{ex=sessionStorage.getItem('ver-exemplo')==='1'}catch(_){}if(ex){const t=await (await import('/entrada/exemplo.js')).troca(sb,session);sb=t.sb;quem=t.id}
  const p=dado(await sb.from('perfis').select('id,papel').eq('id',quem).single());eu={id:p.id,prof:p.papel==='professor',aluno:p.papel==='aluno'};
  PG=P?dado(await sb.from('aula_paginas').select('*').eq('pagina',P).maybeSingle()):null;
  if(!PG||(!PG.liberada&&(eu.aluno||COMO)))return para('Esta aula ainda não foi liberada.','Voltar para os cursos','/aluno#cursos');
  AU=dado(await sb.from('aulas').select('id,youtube_id,titulo').eq('id',PG.aula_id).maybeSingle());
  if(!AU)return para('Esta aula ainda não abriu para você.','Voltar para os cursos','/aluno#cursos');
  const [m,v]=await Promise.all([sb.from('aula_aluno').select('caminho,leu,jogou,tarefa').eq('aluno_id',eu.id).eq('pagina',P).maybeSingle(),sb.from('progresso').select('aula_id').eq('aluno_id',eu.id).eq('aula_id',AU.id)]);M=dado(m)||{};viu=dado(v).length>0;
 }catch(_){return para('A página não abriu. Confira a internet.','Tentar de novo',location.href)}
 try{await dados()}catch(_){return para('Esta aula ainda não tem a página nova.','Voltar para os cursos','/aluno#cursos')}
 D=window.AULA;monta();pinta();let g=null;try{g=sessionStorage.getItem(GA)}catch(_){}aba(ABAS.includes(g)?g:'antes');
 $('espera').hidden=true;$('tudo').hidden=false;document.body.classList.remove('abrindo');if(eu.prof&&!COMO)doProf();
 /* o tema do treino só aparece para quem já pode abrir esse tema */
 if(D.tema){const {data}=await sb.from('temas').select('id,publicado').eq('id',D.tema).maybeSingle();if(data&&(data.publicado||eu.prof)){$('sTreino').hidden=false;$('treP').textContent=D.temaTitulo;$('btTre').href='/tema/?t='+D.tema+'&v=cursos'}}}
comeca();
}
