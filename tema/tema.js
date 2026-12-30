{
const $=i=>document.getElementById(i),E=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S=(d,f='currentColor')=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'" fill="'+f+'"/></svg>',L=(d,c='currentColor')=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PLAY='M8 5l12 7-12 7z',COR='M12 20.500S3.500 15.400 3.500 9.300A4.600 4.600 0 0 1 12 6.800a4.600 4.600 0 0 1 8.500 2.500c0 6.100-8.500 11.200-8.500 11.200z',COM='M12 4c5 0 9 3.200 9 7.400s-4 7.400-9 7.400c-1 0-2-.1-2.900-.4L4.500 20.500l1.100-3.900C4 15.300 3 13.500 3 11.400 3 7.200 7 4 12 4z',SAL='M6.500 4h11v16l-5.500-4-5.500 4z',ENV='M4 12l16-8-5 16-3.500-6.500z',OK='M5 12.500l4.500 4.500L19 7.500',CASA='M3 11.500L12 4l9 7.500V20h-6v-5.500H9V20H3z',PES='M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-5 3.500-8 8-8s8 3 8 8z';
const Q=new URLSearchParams(location.search),ID=parseInt(Q.get('t'),10)||0,COMO=['pres','online'].includes(Q.get('como'))?Q.get('como'):null;
const PONTOS={aula:20,redacao:50,jogo:10,comentar:5,curtir:2},LIMITE=30,PARADO=60000;
const NIVEIS=[['Bronze',0,0],['Prata',400,5],['Ouro',1000,12],['Mestre da Redação',1600,20]];
const ET=[['ler','Ler'],['ver','Assistir'],['escolher','Escolher'],['jogar','Jogar'],['escrever','Escrever']];
const FALTA={ler:'Falta ler a proposta',ver:'Falta assistir a um vídeo',escolher:'Falta escolher o caminho',jogar:'Falta jogar',escrever:'Falta escrever'};
const ROM=['I','II','III','IV','V','VI'];
/* temas no modelo de cards (tema/modelo.js): ct é a página em cards; sem ela, vale a página em três abas */
const CT=(window.CARTAS||[]).includes(ID);let ct=null;if(CT)FALTA.escolher='Falta escolher a causa';const CAM=t=>ct?t.replace(/caminho/g,'causa').replace(/Caminho/g,'Causa'):t;
let D,VIDEOS=[],presencial=false,prof=false,meu=()=>Banco.meu;
/* aviso curto: aparece por cima, mesmo com uma folha ou vídeo aberto */
let tA;const aviso=t=>{const a=$('aviso');([...document.querySelectorAll('dialog[open]')].pop()||document.body).append(a);a.textContent=t;void a.offsetWidth;a.classList.add('on');clearTimeout(tA);tA=setTimeout(()=>a.classList.remove('on'),2600)};

/* ---------- folhas: o botão "voltar" do celular fecha a folha, não a página ---------- */
let pula=null;try{history.scrollRestoration='manual'}catch(_){}
const abreD=d=>{if(d.open)return;d.showModal();history.pushState({folha:1},'')};
const fechaD=(d,depois)=>{if(!d.open)return;d.close();if(history.state&&history.state.folha){pula=depois||(()=>{});history.back()}else if(depois)depois()};
addEventListener('popstate',()=>{if(pula){const f=pula;pula=null;f();return}const a=[...document.querySelectorAll('dialog[open]')].pop();if(a)a.close()});
document.addEventListener('click',x=>{const b=x.target.closest('[data-fecha]');if(b)fechaD(b.closest('dialog'))});
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('cancel',x=>{x.preventDefault();fechaD(d)}));
function folha(t,h){$('fT').textContent=t;$('fC').innerHTML=h;abreD($('folha'));$('folha').scrollTop=0}
$('folha').onclick=x=>{if(x.target===$('folha'))fechaD($('folha'))};

/* ---------- caminhos para a plataforma ---------- */
const fora=p=>'/aluno#'+(COMO?'aluno-'+COMO+'/':prof?'aluno-pres/':'')+p;
const VOLTA=['inicio','cursos','ltemas','temas'].includes(Q.get('v'))?Q.get('v'):null;
const casa=()=>prof&&!COMO?'/aluno#temas':fora(VOLTA&&VOLTA!=='temas'?VOLTA:'ltemas');

/* ---------- etapas, pontos e nível: quem calcula é o banco ---------- */
const feita=k=>({ler:meu().leu,ver:VIDEOS.some(v=>Banco.visto(v.id)),escolher:!!meu().caminho,jogar:meu().jogou,escrever:meu().escreveu}[k]);
const falta=()=>ET.find(([k])=>!feita(k)),pts=()=>(Banco.quadro&&Banco.quadro.eu?Banco.quadro.eu.pontos:0),niv=()=>(Banco.quadro&&Banco.quadro.eu?Banco.quadro.eu.nivel:0);
async function soma(msg){const p=pts(),n=niv();await Banco.pontos();pinta();const d=pts()-p;
 if(niv()>n)aviso('Você subiu para '+NIVEIS[niv()][0]+'!');else if(d>0)aviso('+'+d+(d>1?' pontos':' ponto')+(msg?' · '+msg:''));else if(msg)aviso(msg)}
async function marca(k,v,msg){const antes=ET.filter(([x])=>feita(x)).length;if(!await Banco.marca(k,v))return false;if(ET.filter(([x])=>feita(x)).length>antes)pulo();await soma(msg);return true}
const pulo=()=>{const x=$('encosta');x.classList.remove('pulo');void x.offsetWidth;x.classList.add('pulo')};

/* ---------- tempo online: a página conta 60 s ativos e avisa; quem soma é o banco (1 por minuto, até 30 pontos por dia) ---------- */
let mexeu=Date.now(),seg=0,mandando=false;['pointerdown','pointermove','keydown','wheel','touchstart','scroll'].forEach(n=>addEventListener(n,()=>{mexeu=Date.now()},{passive:true,capture:true}));
const ativo=()=>!document.hidden&&(!$('vid').paused||Date.now()-mexeu<PARADO);
async function segundo(){const a=ativo();if(a&&++seg>=60&&!mandando){seg=0;mandando=true;const n=niv();if(await Banco.minuto()){await Banco.pontos();rank();if(niv()>n)aviso('Você subiu para '+NIVEIS[niv()][0]+'!')}mandando=false}online(a)}
function online(a){const m=meu().online||0,t=m<60?m+' min':Math.floor(m/60)+' h '+m%60+' min';$('onT').className=a?'':'pa';$('onT').lastChild.innerHTML='<s>'+(a?'online ':'parado ')+'</s>'+t;const l=$('onL');if(l)l.textContent=Math.min(m,LIMITE)+' de '+LIMITE+' hoje'}

/* ---------- abas ---------- */
const ABAS=['antes','aula','depois'],GA='rc-tema-aba-'+ID;
function aba(n,alvo){if(ct)return ct.vai(n,alvo);for(const a of ABAS){$(a).hidden=a!==n;$('ab-'+a).setAttribute('aria-selected',a===n)}try{sessionStorage.setItem(GA,n)}catch(_){}
 if(alvo)requestAnimationFrame(()=>$(alvo).scrollIntoView({block:'center'}))}
document.querySelectorAll('[data-aba]').forEach(b=>b.onclick=()=>{aba(b.dataset.aba);scrollTo({top:document.querySelector('.painel:not([hidden])').offsetTop-document.querySelector('.topo').offsetHeight-8})});
function vai(k){if(k==='ler')return proposta();if(k==='ver'){aba('antes');return toca(VIDEOS.find(v=>!Banco.visto(v.id))||VIDEOS[0])}if(k==='escolher')return aba('aula','caminhos');if(k==='jogar')return jogos();aba('depois','btEscr')}

/* ---------- o que não muda ---------- */
function cabeTit(){const h=$('tit');if(!h)return;h.style.fontSize='';const w=h.clientWidth,s=h.scrollWidth;if(w&&s>w+1)h.style.fontSize=Math.floor(parseFloat(getComputedStyle(h).fontSize)*w/s)+'px'}
function monta(){
 document.title='Tema '+(Banco.tema.ordem||'')+' · '+D.titulo;$('volta').href=casa();if(prof&&!COMO)$('ini').href=$('casa').href='/aluno#painel';else $('ini').href=$('casa').href=fora('inicio');
 $('selos').innerHTML=D.selos.map((s,i)=>'<span class="selo '+(i?'':'lar')+'">'+(i||presencial?s:'Tema comentado')+'</span>').join('');
 $('tit').textContent=D.titulo;window.ResizeObserver&&new ResizeObserver(cabeTit).observe($('tit').parentElement);document.fonts&&document.fonts.load('100px Anton').then(cabeTit,()=>{});$('frase').innerHTML=D.frase;$('encosta').setAttribute('aria-label',D.arte);
 for(let n=0;n<6;n++){const i=E('img');i.src=ID+'/i/enc'+n+'.webp';i.alt='';$('encosta').append(i)}
 ET.forEach(([k,t])=>{const b=E('button','','<i></i>'+t);b.onclick=()=>vai(k);$('passos').append(b)});
 $('seguir').onclick=()=>{const f=falta();f?vai(f[0]):aba('depois','secRank')};
 const A=presencial?meu().aulas||[]:[],TN={dourados:'Dourados','campo-grande':'Campo Grande'},DS=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'],dia=i=>{const d=new Date(i+'T12:00:00');return DS[d.getDay()]+', '+i.slice(8,10)+'/'+i.slice(5,7)};
 if(A.length){$('datas').hidden=false;$('datas').innerHTML=A.map(a=>'<span><small>'+TN[a.turma]+'</small>'+dia(a.dia)+'</span>').join('')}
 if(A.length){$('sAula').hidden=false;const u=A.length===1&&!prof?A[0]:null,ja=u&&u.dia<=meu().hoje;$('aulaP').textContent=ja?'Vale '+PONTOS.aula+' pontos.':u?'Vale '+PONTOS.aula+' pontos. O botão abre no dia da sua aula: '+dia(u.dia).toLowerCase()+'.':'Vale '+PONTOS.aula+' pontos. O botão abre para cada turma no dia da aula dela.';$('btAula').dataset.pode=ja?1:''}
 $('btAula').onclick=async()=>{if(!meu().aula&&$('btAula').dataset.pode)marca('aula',null,'aula assistida')};
 VIDEOS.forEach(v=>{const b=E('button','vd','<span class="q"><img class="cheia" src="/por-partes/'+v.capa+'" alt=""><span class="pl">'+S(PLAY)+'</span></span><span class="no">'+v.t+'</span><span class="es ok" data-v="'+v.id+'"></span>');b.onclick=()=>toca(v);$('videos').append(b)});
 $('numeros').innerHTML=D.numeros.map(n=>'<div class="num"><b class="g'+(n[3]?' lj':'')+'">'+n[0]+'</b>'+(n[4]?'<div class="ic">'+[...Array(n[6]||10)].map((_,i)=>S(n[4]==='casa'?CASA:PES,i<n[5]?(n[3]?'#FF4103':'#4A5057'):'#dcd4cb')).join('')+'</div>':'')+'<p>'+n[1]+'</p><small>Fonte: '+n[2]+'</small></div>').join('');
 const X=Banco.textos&&Banco.textos.textos||[];$('secProp').hidden=!X.length;X.forEach((_,i)=>{const b=E('button','','<span class="g">'+(i+1)+'</span><span>'+(D.textos[i]||'Texto '+ROM[i])+'</span>');b.onclick=()=>umTexto(i);$('textos').append(b)});$('abrirProp').onclick=()=>proposta();
 $('lenteF').innerHTML=D.lenteFrase;$('lentes').innerHTML=D.lentes.map((l,i)=>'<div class="l'+(i+1)+'"><small>'+l[0]+'</small><b>'+l[1]+'</b><p>'+l[2]+'</p></div>').join('');
 $('lados').innerHTML=D.lados.map((l,i)=>'<div'+(i?' class="esc"':'')+'><span class="selo">Lado '+(i+1)+'</span><b>'+l+'</b></div>').join('');
 D.autores.forEach((a,i)=>{const b=E('button','au '+a.c,'<img src="'+ID+'/i/'+a.o+'.webp" alt="" loading="lazy"><span class="selo">'+a.p+'</span><b>'+a.a+'</b><small>'+a.b+'</small><span class="r">'+a.r+'</span>');b.dataset.i=i;
  b.onclick=()=>folha(a.a,'<img src="'+ID+'/i/'+a.o+'.webp" alt="" class="auI"><p><b>'+a.b+'</b></p><p>'+a.m+'</p><p class="rel"><b>Relação com o tema</b><br>'+a.r+'</p><p class="nota">Onde entra: '+CAM(a.p)+'.</p>');$('autores').append(b)});
 if(D.fecho)$('camP').textContent='Toque em um. O autor e o fecho vêm junto.';
 paragrafo();$('btJogo').onclick=jogos;$('btEscr').onclick=()=>{if(meu().escreveu)return location.href=fora('minhas');try{sessionStorage.setItem('tema-enviar',ID)}catch(_){}location.href=fora('enviar')};
 $('xpBt').onclick=()=>aba('depois','secRank');$('sugere').hidden=false;$('sugere').onclick=sugestao;
 $('pe').innerHTML='<nav aria-label="Plataforma">'+[['inicio','Minha área'],['ltemas','Temas'],['minhas','Redações']].map(m=>'<a href="'+fora(m[0])+'">'+m[1]+'</a>').join('')+'<a href="/por-partes/">Por Partes</a>'+(prof?'<a href="/aluno#painel">Painel</a>':'')+'</nav>'}

/* o que o professor grava ou envia para o tema só aparece quando existe */
async function midias(){const M=Banco.materiais,mp=await Banco.link(M.mapa);$('mapa').hidden=!mp;if(mp){$('mapa').href=mp;$('mapaI').src=ID+'/i/'+D.mapaImg+'.webp'}
 const ga=await Banco.link(M.gabarito);$('sGab').hidden=!ga;if(ga)$('gab').href=ga;
 const um=async(x,t)=>{if(!x)return'';if(x.youtube_id)return'<div><b>'+t+'</b><iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(x.youtube_id)+'?rel=0" allowfullscreen title="'+t+'"></iframe></div>';const u=await Banco.link(x);if(!u)return'';return'<div><b>'+t+'</b>'+(/\.(mp3|m4a|wav|ogg|webm)$/i.test(x.path)&&!/video/.test(x.path)?'<audio controls preload="none" src="'+esc(u)+'"></audio>':'<video controls playsinline preload="metadata" src="'+esc(u)+'"></video>')+'</div>'};
 const a=await um(M.video_intro,'Introdução ao tema'),r=await um(M.video_repertorio,'Repertórios do tema'),au=await um(M.audio,'Dicas para escrever este tema');
 $('sIntro').hidden=!a;$('mIntro').innerHTML=a;$('sRep').hidden=!(r||au);$('mRep').innerHTML=r+au;if(ct)ct.pinta()}

/* ---------- proposta ---------- */
const artigo=(t,k)=>'<article class="tx" id="tx'+k+'"><h3>Texto '+ROM[k]+'</h3>'+t.html+(t.fonte?'<small>('+esc(t.fonte)+')</small>':'')+'</article>';
/* uma ideia abre só o texto dela; o botão abre todos, com o comando da proposta */
function umTexto(k){const X=Banco.textos.textos,t=X[k];folha(D.textos[k]||'Texto '+ROM[k],artigo(t,k)+'<div class="fBt"><button class="bt" id="verTodos">Abrir todos os textos</button>'+(X[k+1]?'<button class="bt cl" id="proxT">Próximo texto</button>':'')+'</div>');$('verTodos').onclick=()=>proposta();if($('proxT'))$('proxT').onclick=()=>umTexto(k+1)}
function proposta(){const x=Banco.textos;if(!x)return aviso('A proposta ainda não abriu.');
 folha('Proposta, '+(x.estilo||'').replace(/^E/,'e'),(ct?'<div class="cx lista indice">'+(x.textos||[]).map((_,i)=>'<button type="button" data-tx="'+i+'"><span class="g">'+(i+1)+'</span><span>'+(D.textos[i]||'Texto '+ROM[i])+'</span></button>').join('')+'</div>':'')+(x.textos||[]).map(artigo).join('')+'<article class="tx"><h3>Proposta de redação</h3><p>'+esc(x.comando)+'</p><p class="temaP">'+esc(x.tema||Banco.tema.titulo)+'</p></article><div class="fBt"><button class="bt" id="jaLi">'+(feita('ler')?'Fechar':'Já li')+'</button><button class="bt cl" id="impr">Imprimir</button></div>');
 $('jaLi').onclick=()=>{fechaD($('folha'));if(!feita('ler'))marca('leu',null,D.ganhos.leu)};$('impr').onclick=()=>print();$('fC').querySelectorAll('[data-tx]').forEach(b=>b.onclick=()=>$('tx'+b.dataset.tx).scrollIntoView({block:'start'}))}

/* ---------- na aula ---------- */
let ocupado=false;
function caminhos(){$('caminhos').innerHTML='';for(const k in D.caminhos){const c=D.caminhos[k],on=meu().caminho===k,a=D.autores[c.a],d=E('div','cam'+(on?' on':''));
 d.innerHTML='<button aria-expanded="'+on+'"><span class="g">'+k+'</span><span><b>'+c.t+'</b><small>'+c.d+'</small></span></button>'+(on?'<div class="dn"><img src="'+ID+'/i/'+a.o+'.webp" alt=""><em>Autor</em><b>'+a.a+'</b><small>'+a.r+'</small><div class="pr"><em>'+(D.fecho?'Fecho':'Proposta')+' que combina</em><b>'+c.p+'</b></div></div>':'');
 d.firstChild.onclick=async()=>{if(on||ocupado)return;ocupado=true;await marca('caminho',k,CAM('Caminho ')+k+' no seu plano');ocupado=false};$('caminhos').append(d)}}
function plano(){const c=D.caminhos[meu().caminho],nI=D.autores.filter(a=>a.p==='Introdução').length,it=(meu().intro||0)<nI?meu().intro||0:0,li=(ok,s,b,x='')=>'<div class="pl_ '+(ok?'ok':'')+'"><i>'+(ok?L(OK,'#fff'):'')+'</i><div><small>'+s+'</small><b>'+b+'</b>'+x+'</div></div>';
 return li(1,'Introdução',D.autores[it].b+(D.autores[it].semDe?'':', de '+D.autores[it].a),nI<2?'':'<div class="op">'+[0,1].map(i=>'<button class="chip '+(it===i?'on':'')+'" data-in="'+i+'">'+D.autores[i].b+'</button>').join('')+'</div>')+li(1,'Lado 1',D.lado1)+li(c,'Lado 2',c?c.t+' + '+D.autores[c.a].a:ct?'Escolha a causa do problema':'Escolha um caminho')+li(c,D.fecho?'Fecho':'Proposta',c?c.p:ct?'Vem junto com a causa':'Vem junto com o caminho',c?'<details><summary>'+(D.fecho?'O que o fecho pede':'Ver a proposta completa')+'</summary><dl>'+c.e.map(x=>'<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>').join('')+'</dl></details>':'')}
$('plano').onclick=async x=>{const b=x.target.closest('[data-in]');if(b&&!ocupado){ocupado=true;if(await Banco.marca('intro',b.dataset.in))pinta();ocupado=false}};

/* ---------- parágrafo que acende ---------- */
function paragrafo(){let n=0,tm=null;const w=[];D.paragrafo.forEach(([c,t])=>t.split(' ').forEach(p=>{const s=E('span',c==='g'?'gr':c);s.textContent=p+' ';s.dataset.c=c;w.push(s);$('parTx').append(s)}));
 const NOME={k:'Tópico frasal',v:'Argumento',a:'Repertório',g:'Desfecho'},P2='M7 5h4v14H7zM13 5h4v14h-4z',bt=$('parBt');bt.innerHTML=S(PLAY);
 const para=()=>{clearInterval(tm);tm=null;bt.innerHTML=S(PLAY)};
 bt.onclick=()=>{if(tm)return para();if(n>=w.length){n=0;w.forEach(s=>s.className=s.className.split(' ')[0])}$('parTx').className='toca';bt.innerHTML=S(P2);
  tm=setInterval(()=>{if(n>=w.length){w.forEach(s=>s.classList.remove('ag'));$('parLeg').textContent='Parágrafo completo';return para()}const c=w[n].dataset.c;w.forEach((s,i)=>s.classList.toggle('ag',s.dataset.c===c&&i<=n));w[n].classList.add('li');$('parLeg').textContent=NOME[c];n++},210)}}

/* ---------- ranking ---------- */
const cara=(a,n)=>a&&AVS[a]?avSVG(a):'<i class="ini">'+esc((n||'?')[0])+'</i>',minha=()=>(Banco.eu.foto||'').startsWith('av:')?Banco.eu.foto.slice(3):null;
function rank(){const q=Banco.quadro;$('secRank').hidden=!q;$('xpBt').hidden=!q;if(!q)return;const p=pts(),n=niv(),r=q.eu.redacoes,px=NIVEIS[n+1],b=NIVEIS[n];
 const fp=px?Math.max(0,px[1]-p):0,fr=px?Math.max(0,px[2]-r):0,pct=px?Math.round(100*(Math.min(1,(p-b[1])/(px[1]-b[1]))+Math.min(1,r/px[2]))/2):100;
 $('nivel').innerHTML='<div class="nvT"><button class="av" id="trocaAv" aria-label="Trocar a carinha">'+cara(minha(),Banco.eu.nome)+'</button><div><small class="mu">Seu nível</small><b>'+NIVEIS[n][0]+'</b><button class="liso" id="trocaAv2">'+(minha()?'Trocar a carinha':'Escolher a carinha')+'</button></div></div><div class="nvB"><i style="width:'+Math.max(0,pct)+'%"></i></div><p><b>'+p+(p===1?' ponto.':' pontos.')+'</b> '+(px?'Para '+px[0]+(fp&&fr?', faltam ':(fp||fr)===1?', falta ':', faltam ')+[fp?fp+(fp>1?' pontos':' ponto'):'',fr?fr+(fr>1?' redações':' redação'):''].filter(Boolean).join(' e ')+'.':'Nível máximo.')+'</p>'+(prof?'<p class="nota">Você não entra no ranking. É assim que o aluno vê o nível dele.</p>':'')+'<div class="escada">'+NIVEIS.map((x,i)=>'<span class="'+(i===n?'on':'')+'"><b>'+(i===3?'Mestre':x[0])+'</b>'+(i?x[1]+' pontos<br>'+x[2]+' redações':'Início')+'</span>').join('')+'</div><div class="ganha">'+[['Entregar uma redação',50],['Assistir à aula',20],['Completar os joguinhos',10],['Comentar um vídeo',5],['Curtir um vídeo',2]].filter(x=>presencial||x[1]!==20).map(x=>'<div><span>'+x[0]+'</span><b>'+x[1]+'</b></div>').join('')+'<div><span>Cada minuto online<small id="onL"></small></span><b>1</b></div></div>';
 online(ativo());$('trocaAv').onclick=$('trocaAv2').onclick=carinhas;
 $('rank').innerHTML=q.lista.length?q.lista.map(x=>'<li class="'+(x.eu?'eu':'')+'"><span class="p">'+x.pos+'</span><span class="av">'+cara(x.a,x.n)+'</span><span class="n">'+(x.eu?'Você':esc(x.n))+'<small>'+NIVEIS[x.v][0]+'</small></span><span class="pt">'+x.p+'</span></li>').join(''):'<li class="vz">O ranking começa com os primeiros pontos da turma.</li>';
 $('xpAv').innerHTML=cara(minha(),Banco.eu.nome);$('xpN').textContent=p}
function carinhas(){folha('Escolha a sua carinha',(Banco.eu.foto&&!minha()?'<p>Ela entra no lugar da sua foto de perfil, na plataforma toda.</p>':'<p>É a mesma do seu perfil na plataforma.</p>')+'<div class="avG">'+Object.keys(AVS).map(k=>'<button data-av="'+k+'" class="'+(k===minha()?'on':'')+'">'+avSVG(k)+AVS[k][0]+'</button>').join('')+'</div>');
 $('fC').onclick=async x=>{const b=x.target.closest('[data-av]');if(!b)return;$('fC').onclick=null;const k=await Banco.carinha(b.dataset.av);fechaD($('folha'));if(!k)return aviso('Não gravou. Confira a internet e toque de novo.');await Banco.pontos();rank()}}

/* ---------- pesquisa e sugestão ---------- */
const CARA=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#fff"/><g fill="#4A5057"><circle cx="8.500" cy="10" r="1.400"/><circle cx="15.500" cy="10" r="1.400"/></g><path d="'+['M8 16.500c1.200-1.900 2.500-2.600 4-2.600s2.800.7 4 2.600','M8 15.500h8','M7.500 14c1.200 2.200 2.700 3 4.500 3s3.300-.8 4.500-3'][k]+'" fill="none" stroke="#4A5057" stroke-width="1.800" stroke-linecap="round"/></svg>';
let pes=null;
function pesq(){if(!pes)pes={a:meu().ajudou,b:meu().melhor,muda:false};const q=pes;$('pesq').innerHTML=q.a!=null&&q.b&&!q.muda?'<div class="valeu"><img src="/caduzinho/joinha.webp" alt=""><div><b>Valeu! A sua resposta ajuda a melhorar a página.</b><button class="liso" id="muda">Mudar a resposta</button></div></div>':'<b>Esta página ajudou você a escrever?</b><div class="caras">'+['Não','Um pouco','Muito'].map((t,i)=>'<button data-a="'+i+'" class="'+(q.a===i?'on':'')+'" aria-pressed="'+(q.a===i)+'">'+CARA(i)+t+'</button>').join('')+'</div>'+(ct&&q.a==null?'':'<b>O que mais ajudou?</b><div class="op">'+['Vídeos','Números','Caminhos','Autores','Parágrafo','Jogos'].map(t=>'<button class="chip '+(q.b===t?'on':'')+'" data-b="'+t+'">'+CAM(t)+'</button>').join('')+'</div>');
 if($('muda'))$('muda').onclick=()=>{pes={a:null,b:null,muda:true};pesq()}}
$('pesq').onclick=async x=>{const a=x.target.closest('[data-a]'),b=x.target.closest('[data-b]');if(!a&&!b)return;const g=a?await Banco.marca('ajudou',a.dataset.a):await Banco.marca('melhor',b.dataset.b);if(!g)return;if(a)pes.a=+a.dataset.a;else pes.b=b.dataset.b;if(pes.a!=null&&pes.b)pes.muda=false;pesq()};
function sugestao(){let k='Vídeos';folha('O que podia ser melhor?','<div class="op">'+['Vídeos','Autores','Correção','Jogos','Outra coisa'].map(t=>'<button class="chip '+(t===k?'on':'')+'" data-s="'+t+'">'+t+'</button>').join('')+'</div><textarea id="sgT" maxlength="500" aria-label="A sua ideia" placeholder="Escreva a sua ideia"></textarea><p class="nota" id="sgN">A ideia vai direto para o professor, com o seu nome. A turma não vê.</p><button class="bt" id="sgE">Enviar</button>');
 $('fC').onclick=x=>{const b=x.target.closest('[data-s]');if(b){k=b.dataset.s;$('fC').querySelectorAll('[data-s]').forEach(c=>c.classList.toggle('on',c===b))}};
 $('sgE').onclick=async()=>{const t=$('sgT').value.trim();if(!t)return $('sgT').focus();if(Filtro(t)==='ajuda'){$('fT').textContent='';$('fC').innerHTML=apoioH('A sua mensagem não foi enviada para a turma.');return}$('sgE').disabled=true;const r=await Banco.sugere(k,t);if(r==='ok'){fechaD($('folha'));return aviso('Ideia enviada. Obrigado!')}$('sgE').disabled=false;$('sgN').textContent=r==='muitos'?'Você já mandou cinco ideias hoje. Amanhã tem mais.':r==='fechado'?'As ideias abrem quando o seu curso for liberado.':'A internet falhou. O seu texto continua aqui.'}}

/* ---------- vídeo, curtir e comentar ---------- */
const V=$('vid');let v=null,barrado=null,resp=null,vistos=new Set();$('cor').innerHTML=S(COR);
function toca(x){v=x;barrado=null;resp=null;const src='/por-partes/'+x.src;if(!V.src.endsWith(src)){vistos=new Set();V.poster='/por-partes/'+x.capa;V.src=src;if(prof||(()=>{try{return localStorage.getItem('en-on')==='1'}catch(_){return false}})())import('/entrada/ponto.js').then(m=>{if(v===x)m.video(Banco.cliente(),V,x.id,()=>vistos)}).catch(()=>{})}$('vplay').innerHTML=S(PLAY);$('vT').textContent=x.t;$('coms').hidden=true;acoes();abreD($('tocador'));V.play().catch(()=>{});Banco.carrega(x.id).then(()=>{if(v===x){acoes();if(!$('coms').hidden)coms()}})}
const alterna=()=>V.paused?V.play().catch(()=>{}):V.pause();
V.onplay=()=>$('tocador').classList.add('tocando');V.onpause=()=>$('tocador').classList.remove('tocando');
V.onratechange=()=>{if(V.playbackRate!==1)V.playbackRate=1};V.defaultPlaybackRate=1;
async function viu(){const x=v;if(!x||Banco.visto(x.id))return;const antes=feita('ver');if(!await Banco.marcaVisto(x.id))return;if(!antes)pulo();pinta();aviso(antes?'Visto!':D.ganhos.visto)}
V.ontimeupdate=()=>{const p=V.duration?V.currentTime/V.duration:0;$('vbar').style.width=p*100+'%';vistos.add(Math.floor(V.currentTime));if(V.duration&&vistos.size>V.duration*.85)viu()};
V.onended=()=>{V.currentTime=0};V.onerror=()=>{if($('tocador').open)aviso('O vídeo não abriu. Confira a internet e toque de novo.')};$('vplay').onclick=alterna;
$('barra').onclick=x=>{const r=$('barra').getBoundingClientRect();if(V.duration)V.currentTime=V.duration*(x.clientX-r.left)/r.width};
let ult=0,tT;V.onclick=()=>{if(!$('coms').hidden){$('coms').hidden=true;return}const n=Date.now();clearTimeout(tT);if(n-ult<300){ult=0;if(Banco.curtiu(v.id))coracao();else curte()}else{ult=n;tT=setTimeout(alterna,300)}};
$('tocador').addEventListener('close',()=>V.pause());
async function curte(){const x=v,on=!Banco.curtiu(x.id),g=Banco.curte(x.id,on);if(on)coracao();acoes();if(await g)await soma('');if(v===x)acoes()}
function coracao(){const c=$('cor');c.classList.remove('vai');void c.offsetWidth;c.classList.add('vai')}
const todos=()=>Banco.conversa(v.id)?.lista||[];
function acoes(){const on=Banco.curtiu(v.id),sv=Banco.salvou(v.id);$('acoes').innerHTML='<button id="aC" class="'+(on?'on':'')+'" aria-pressed="'+on+'">'+(on?S(COR):L(COR))+'<span>'+(on?'Curtiu':'Curtir')+'</span></button><button id="aM">'+L(COM)+'<span>'+(todos().length||'Comentar')+'</span></button><button id="aS" class="'+(sv?'on':'')+'" aria-pressed="'+sv+'">'+(sv?S(SAL):L(SAL))+'<span>'+(sv?'Salvo':'Salvar')+'</span></button>';
 $('aC').onclick=curte;$('aM').onclick=()=>{$('coms').hidden=false;coms()};$('aS').onclick=async()=>{const g=Banco.salva(v.id,!sv);acoes();if(await g&&!sv)aviso('Salvo no Por Partes');acoes()}}
/* apagar pede dois toques */
const certeza=b=>{if(b.dataset.sim)return true;b.dataset.sim=1;b.textContent='Apagar mesmo?';b.classList.add('on');return false};
const caraC=c=>c.prof?'<img src="/caduzinho/rosto.webp" alt="">':cara(c.a,c.n);
function coms(){const C=$('coms'),x=v,cv=Banco.conversa(x.id),l=todos(),pais=l.filter(c=>!c.pai),n=l.length;
 const um=(c,r)=>'<div class="cm'+(r?' r':'')+'"><span class="av">'+caraC(c)+'</span><div><b>'+esc(c.n)+'</b>'+(c.prof?'<span class="selo lar">professor</span>':'')+'<p>'+esc(c.t)+'</p><div class="lks"><button class="lk'+(c.gostei?' on':'')+'" data-gosta="'+c.id+'" aria-label="Curtir o comentário" aria-pressed="'+c.gostei+'">'+(c.gostei?S(COR):L(COR))+(c.g||'')+'</button>'+(r?'':'<button class="lk" data-resp="'+c.id+'">Responder</button>')+(c.eu||prof?'<button class="lk" data-apaga="'+c.id+'">Apagar</button>':'')+'</div>'+(r?'':l.filter(y=>y.pai===c.id).map(y=>um(y,1)).join(''))+'</div></div>';
 const msg=barrado&&{contato:'Telefone, link e endereço ficam de fora, para proteger você.',ofensa:'Aqui a gente comenta o texto, nunca a pessoa.',muitos:'Foram muitos de uma vez. Espere uns minutos.',sumiu:'O comentário que você respondia foi apagado.',erro:'A internet falhou. O seu texto continua aqui.'}[barrado.m];
 const meio=cv===undefined?'<p class="nota">Carregando os comentários…</p>':cv===null?'<p class="nota">Os comentários não abriram.</p><button class="liso" id="cR">Tentar de novo</button>':!cv.pode?'<p class="nota">A conversa abre quando o seu curso for liberado.</p>':n?pais.map(c=>um(c)).join(''):'<div class="nada"><img src="/caduzinho/joinha.webp" alt=""><p><b>Ninguém comentou ainda.</b>Diga o que ficou em dúvida.</p></div>';
 C.innerHTML='<div class="fTopo"><h2>'+(n?n+(n>1?' comentários':' comentário'):'Comentários')+'</h2><button class="fechar" id="cX" aria-label="Fechar os comentários">×</button></div><div class="rol" id="rol">'+meio+(msg?'<div class="barrou" role="alert"><img src="/caduzinho/pensa.webp" alt=""><div><b>Esse não foi ao ar.</b>'+msg+'</div></div>':'')+'</div>'+(resp?'<p class="rp">Respondendo a '+esc(l.find(c=>c.id===resp)?.n||'')+'<button id="rX" aria-label="Cancelar a resposta">×</button></p>':'')+(cv&&cv.pode?'<form class="escreve" id="cF"><input id="cI" maxlength="300" autocomplete="off" placeholder="Escreva um comentário" aria-label="Escreva um comentário"><button aria-label="Enviar o comentário">'+L(ENV)+'</button></form>':'');
 const R=$('rol'),I=$('cI');$('cX').onclick=()=>C.hidden=true;if($('rX'))$('rX').onclick=()=>{resp=null;coms()};if($('cR'))$('cR').onclick=recarrega;if(!I)return;if(barrado){I.value=barrado.t;R.scrollTop=1e6}
 R.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,y=R.scrollTop,volta=()=>{if(v===x&&!C.hidden){const t=$('cI')?.value;coms();if(t)$('cI').value=t;$('rol').scrollTop=y}};
  if(d.gosta){const g=Banco.gosta(x.id,l.find(c=>c.id===+d.gosta));volta();g.then(volta)}
  else if(d.resp){resp=+d.resp;volta();$('cI').focus()}
  else if(d.apaga&&certeza(b)){b.disabled=true;if(await Banco.apaga(+d.apaga)){if(resp===+d.apaga)resp=null;await recarrega();await Banco.pontos();rank()}else{volta();aviso('Não apagou. Confira a internet e toque de novo.')}}};
 $('cF').onsubmit=async e=>{e.preventDefault();const t=I.value.trim(),B=$('cF').querySelector('button');if(!t)return I.focus();if(B.disabled)return;let r=Filtro(t);barrado=null;
  if(r==='ok'){B.disabled=true;I.readOnly=true;r=await Banco.comenta(x.id,t,resp)}if(v!==x)return;
  if(r==='ajuda')return apoio();if(r!=='ok'){if(r==='sumiu')resp=null;barrado={m:r==='fechado'?'erro':r,t};coms();$('cI')?.focus();return}
  const p=resp;resp=null;await recarrega();if(!p&&$('rol'))$('rol').scrollTop=1e6;await soma('Comentário no ar')}}
async function recarrega(){const x=v;await Banco.carrega(x.id);if(v===x){acoes();if(!$('coms').hidden)coms()}}
const apoioH=t=>'<div class="ajuda"><span class="cr">'+S(COR)+'</span><h2>Você não precisa segurar isso sem ajuda</h2><p>'+t+'</p><div class="cvv"><span>Quer conversar agora? O CVV atende de graça, 24 horas.<br><strong>188</strong></span><a href="tel:188">Ligar</a></div></div>';
function apoio(){V.pause();const b=$('coms');b.innerHTML='<div class="fTopo"><span></span><button class="fechar" id="cX" aria-label="Fechar">×</button></div><div class="rol">'+apoioH('O seu comentário não apareceu para a turma.')+'</div>';$('cX').onclick=()=>b.hidden=true}

/* ---------- joguinhos ---------- */
/* o quadro nasce e morre a cada vez, para não sobrar página no "voltar" do celular */
function jogos(){const f=E('iframe');f.id='jgF';f.title='Joguinhos do tema';f.src='/jogos/?t='+ID+'&a='+encodeURIComponent(Banco.eu.id)+(meu().escreveu?'&feita=1':'');$('jogo').append(f);abreD($('jogo'));f.focus()}
$('jogo').addEventListener('close',()=>{const f=$('jgF');if(f)f.remove()});
addEventListener('message',x=>{if(x.origin!==location.origin||!$('jgF')||x.source!==$('jgF').contentWindow||!x.data||!x.data.jogos)return;const j=x.data.jogos;if(j==='mexeu'){mexeu=Date.now();return}
 if(j==='completo'){if(!meu().jogou)marca('jogou',null,'joguinhos completos')}else if(j==='minhas')location.href=fora('minhas');else fechaD($('jogo'),j==='escrever'?()=>aba('depois','btEscr'):null)});

/* ---------- pinta ---------- */
function pinta(){const n=ET.filter(([k])=>feita(k)).length,f=falta();[...$('encosta').children].forEach((i,k)=>i.classList.toggle('on',k===n));
 $('prT').textContent=n+' de 5 etapas';$('prF').textContent=f?FALTA[f[0]]:D.fim;[...$('passos').children].forEach((b,i)=>b.classList.toggle('ok',!!feita(ET[i][0])));
 $('seguir').textContent=n===0?'Começar':f?'Continuar':'Ver o ranking';
 document.querySelectorAll('[data-v]').forEach(s=>{const x=VIDEOS.find(q=>q.id===s.dataset.v);s.textContent=Banco.visto(x.id)?'Assistido':Math.floor(x.seg/60)+' min '+(x.seg%60)+' s'});
 caminhos();$('plano').innerHTML=plano();const a=meu().aula;$('btAula').disabled=a||!$('btAula').dataset.pode;$('btAula').textContent=a?'Aula assistida':'Assisti à aula';
 document.querySelectorAll('.au').forEach(b=>b.classList.toggle('meu',!!meu().caminho&&D.caminhos[meu().caminho].a===+b.dataset.i));
 $('jgS').textContent=meu().jogou?'Completos':'Três fases, 10 pontos';$('btEscr').textContent=meu().escreveu?'Ver a minha redação':'Enviar a redação';$('escP').textContent=meu().escreveu?'Você já enviou esta redação.':meu().caminho?'O seu plano já está na aba '+$('ab-aula').textContent+'.':'Escolha o caminho e o plano vem pronto.';rank();if(ct)ct.pinta()}

/* ---------- começa ---------- */
const para=(t,b,h)=>{$('espera').hidden=false;$('tudo').hidden=true;$('espera').innerHTML='<p>'+t+'</p>'+(b?'<a class="bt" id="eB" href="'+h+'">'+b+'</a>':'')};
const dados=()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=ID+'/dados.js';s.onload=ok;s.onerror=no;document.head.append(s)});
async function comeca(){
 let dentro;try{dentro=await Banco.entra()}catch(_){return para('A página não abriu. Confira a internet.','Tentar de novo',location.href)}
 if(!dentro){try{sessionStorage.setItem('tema-volta',location.search+location.hash)}catch(_){}location.replace('/aluno');return}
 prof=Banco.eu.prof;const aberto=await Banco.abre(ID).catch(()=>null);
 if(aberto===null)return para('A página não abriu. Confira a internet.','Tentar de novo',location.href);
 if(!aberto||(!Banco.tema.publicado&&Banco.eu.papel==='aluno'))return para('Este tema ainda não foi liberado para você.','Voltar para os temas',fora('ltemas'));
 if(Banco.pagina&&!Banco.pagina.liberada&&!prof)return location.replace(fora('ltemas'));
 try{await dados()}catch(_){return para('Este tema ainda não tem a página nova.','Voltar para os temas',fora('ltemas'))}
 D=window.TEMA;VIDEOS=D.videos.map(i=>window.PP.VIDEOS.find(x=>x.id===i&&x.src)).filter(Boolean);presencial=COMO?COMO==='pres':Banco.eu.papel!=='aluno'||Banco.eu.tipo==='presencial';
 Banco.quandoFalhar(()=>{aviso('Não gravou. Confira a internet e toque de novo.');pinta();if(v&&$('tocador').open)acoes()});
 monta();if(CT)try{ct=await Cartas.monta({$,esc,D,ID,VIDEOS,meu,presencial,prof,como:COMO,feita,falta,FALTA,abreD,aviso,vai,proposta,toca,jogos,sugestao})}catch(_){console.error(_)}if(CT&&!ct){document.documentElement.classList.remove('cartas');const c=$('cartas');if(c)c.remove()}
 pesq();pinta();let g=null;try{g=sessionStorage.getItem(GA)}catch(_){}const h=location.hash.slice(1);aba(ABAS.includes(h)?h:ABAS.includes(g)?g:'antes');
 $('espera').hidden=true;$('tudo').hidden=false;document.body.classList.remove('abrindo');
 if(prof)Professor.monta({$,esc,folha,fechaD,aviso,midias,certeza,caraC,S,L,como:COMO,id:ID});
 segundo();setInterval(segundo,1000);midias().catch(()=>{});if(h==='proposta')proposta()}
comeca();
}
