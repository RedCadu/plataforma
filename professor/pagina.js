/* Página de abertura do professor. Só entra na conta dele: quem carrega este arquivo é o painel() do professor, no index.html.
   Aqui só se lê do banco. O que grava (semana, correção, matrícula) continua nas funções de sempre, emprestadas em x. */
import {titulo,esc} from '/entrada/entrada.js';import {CAPAS} from '/entrada/capas.js';import {AULAS} from './aulas.js';
const s=(p,x='')=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" '+x+'>'+p+'</svg>';
const OLHO=s('<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>'),MIC=s('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>','style="color:#FF4103;stroke-width:2.2"'),LUA=s('<path d="M20 14.500A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500z"/>'),SAI=s('<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>'),SETA=d=>s('<path d="'+(d<0?'M15 5l-7 7 7 7':'M9 5l7 7-7 7')+'"/>');
const TUDO=[['alunos','Alunos','alunos'],['agenda','Calendário','calendario'],['aluno','Como o aluno vê','olho'],['__cz','Conversas','conversas'],['fila','Correções','pilha-ic'],['cursos','Cursos','cursos'],['empresa','Empresa','empresa'],['equipe','Equipe','equipe'],['fin','Financeiro','financeiro'],['mat','Matrículas','matriculasb'],['ment','Mentorias','mentorias'],['__pp','Por Partes','porpartes'],['presets','Presets','presets'],['relatorios','Relatórios','relatorios'],['sim','Simulados','simulados'],['temas','Temas','temas']];
const CUR=[['enem','ENEM'],['ufgd','UFGD'],['ufms','UFMS e PASSE'],['uems','UEMS'],['unirv','Uni-RV']],I='/professor/i/';
/* ---------- datas, sempre no dia de quem olha ---------- */
const dia=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),hoje=()=>dia(new Date()),entre=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
const ha=iso=>{const n=entre(dia(new Date(iso)),hoje());return n<1?'hoje':n===1?'ontem':'há '+n+' dias'};
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],SEMANA=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
const ext=d=>{const [,m,n]=d.split('-');return (+n===1?'1º':+n)+' de '+MES[m-1]},dm=d=>d.slice(8,10)+'/'+d.slice(5,7),dsem=d=>SEMANA[new Date(d+'T12:00:00').getDay()];
const CID={dourados:'Dourados','campo-grande':'Campo Grande'},nome1=a=>{const n=String((a&&(a.nome||a.email))||'Aluno').trim().split(/[\s@]+/)[0].toLowerCase();return n.charAt(0).toUpperCase()+n.slice(1)};
const lista=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' e '+L[L.length-1],pl=(n,a,b)=>n+' '+(n===1?a:b);
/* parte um texto em até duas linhas parecidas, no formato do titulo() */
function duas(t){t=String(t||'').trim();if(t.length>44)t=t.slice(0,t.lastIndexOf(' ',42))+'…';if(t.length<=18)return t;const P=t.split(' ');let k=0,m=1e9;for(let i=1;i<P.length;i++){const x=Math.max(P.slice(0,i).join(' ').length,P.slice(i).join(' ').length);if(x<m){m=x;k=i}}return k?P.slice(0,k).join(' ')+'|'+P.slice(k).join(' '):t}
const cauda=t=>{const P=String(t||'').replace(/[:,].*$/,'').split(' ');const g=P.pop()||'Aula';return[duas(P.join(' ')),g,'']};
/* ---------- leitura ---------- */
const ok=r=>{if(r.error)throw r.error;return r};
async function le(x){
 const sb=x.sb,mudo=p=>Promise.resolve(p).then(ok).catch(()=>null);
 const [R,mat,sem,AL,EQ,CO,TM,DU,SM]=await Promise.all([
  sb.from('redacoes').select('id,criterio,status,corretor_id,enviada_em,genero,proposta_tema,curso_id,tema_id,tema:temas(titulo,curto,ordem,curso_id),aluno:perfis!redacoes_aluno_id_fkey(nome,email,tipo,turma_id)').neq('status','corrigida').then(ok),
  mudo(sb.from('matriculas').select('id',{count:'exact',head:true}).eq('status','pendente')),
  mudo(sb.from('correcoes').select('redacao_id',{count:'exact',head:true}).gte('corrigida_em',new Date(Date.now()-7*864e5).toISOString())),
  mudo(sb.from('perfis').select('id,tipo').eq('papel','aluno').eq('teste',false)),
  mudo(sb.from('perfis').select('id,nome,email').eq('papel','corretor')),
  mudo(sb.from('correcoes').select('corretor_id').is('acerto_id',null)),
  mudo(sb.from('temas').select('id,titulo,ordem,publicado,curto,curso_id').order('ordem',{nullsFirst:false})),
  mudo(sb.from('duvidas').select('id,texto,criada_em,redacao_id,aluno_id').is('resposta_audio',null).order('id').limit(20)),
  x.semLe().catch(()=>null)]);
 const T=TM&&TM.data||[],ap=T.filter(t=>t.curso_id==='p-2027'||t.curso_id==='p-casa').sort((a,b)=>(a.ordem||0)-(b.ordem||0)||(a.curso_id==='p-2027'?-1:1)),D=DU&&DU.data||[];
 const [MA,NO]=await Promise.all([ap.length?mudo(sb.from('materiais').select('tema_id,tipo').in('tema_id',ap.map(t=>t.id))):null,D.length?mudo(sb.from('perfis').select('id,nome').in('id',[...new Set(D.map(d=>d.aluno_id))])):null]);
 const fila=(R.data||[]).filter(r=>!r.corretor_id||r.corretor_id===x.me.id).sort((a,b)=>(b.criterio==='generos')-(a.criterio==='generos')||(a.enviada_em<b.enviada_em?-1:1));
 const tem=new Set((MA&&MA.data||[]).map(m=>m.tema_id+m.tipo)),has=(id,...k)=>k.some(y=>tem.has(id+y)),nm=Object.fromEntries((NO&&NO.data||[]).map(p=>[p.id,p.nome]));
 return{quem:x.me.id,fila,mat:mat&&mat.count||0,matOk:!!mat,sem:sem?sem.count||0:null,alunos:AL?AL.data.length:null,pres:AL?AL.data.filter(a=>a.tipo==='presencial').length:null,
  eq:(EQ&&EQ.data||[]).map(q=>({nome:nome1(q),n:(CO&&CO.data||[]).filter(c=>c.corretor_id===q.id).length})),
  duv:D.map(d=>({...d,nome:nm[d.aluno_id]||'Aluno'})),duvOk:!!DU,prox:T.find(t=>!t.publicado&&t.curso_id!=='p-casa')||null,temT:!!TM,
  gravar:MA?ap.map(t=>({t,f:[!has(t.id,'bruto_intro','video_intro')&&'introdução',!has(t.id,'bruto_repertorio','video_repertorio')&&'repertórios',!has(t.id,'audio')&&'explicação'].filter(Boolean)})).filter(g=>g.f.length).slice(0,10):null,S:SM}}
/* ---------- desenho ---------- */
const bt=(ac,t,c='bB')=>'<button type="button" class="'+c+'" data-ac="'+ac+'">'+t+'</button>';
const fun=(t,f,ic,ac,sub)=>'<button type="button" class="it" data-ac="'+ac+'" aria-label="'+esc(t.join(' ').replace(/\|/g,' '))+'"><span class="cp '+f+'"><span class="in">'+titulo(t,86,'cqw',26)+'</span><img class="ic" loading="lazy" src="'+I+ic+'.webp" alt=""></span><small>'+esc(sub||'')+'</small></button>';
const fi=(id,n,sub,mais,h)=>'<section class="fi" id="'+id+'"><h2>'+n+(sub?'<small>'+sub+'</small>':'')+(mais?'<em>'+mais+'</em>':'')+'</h2>'+h+'</section>';
const capa=x=>x.tb==='aula_paginas'?(AULAS[x.id]||cauda(x.tit)):(CAPAS[x.id]||cauda(x.tit));
const local=w=>{const X=w.dias.find(e=>e.turma==='todas');if(X)return ext(X.data)+', online, para as duas cidades';const o=e=>/-online$/.test(e.tipo)?', online,':'';return ['dourados','campo-grande'].map(t=>w.dias.find(e=>e.turma===t)).filter(Boolean).map(e=>ext(e.data)+' em '+CID[e.turma]+o(e)).join(' e ').replace(/,$/,'')};
/* ---------- a página ---------- */
let host=null,cx=null,av=null,x=null,D=null,vez=0,sI=-1,arma='',tArma=0,msg='',menu=false,cO='enem',quando=0,larg=0,ult='',ocupado=false,dlg=null,obs=null,tA=0,tR=0;
const desk=()=>innerWidth>=900,$=q=>cx.querySelector(q);
const diz=t=>{av.textContent=t;av.classList.add('on');clearTimeout(tA);tA=setTimeout(()=>av.classList.remove('on'),3600)};
function semIni(){const S=D.S||[],h=hoje();let i=S.findIndex(w=>w.fim>=h);return i<0?S.length-1:i}
function topo(n){return '<div class="eT"><img class="lg" src="/logo.png" alt="Professor Cadu"><nav aria-label="Atalhos">'+bt('topo','Painel','on')+bt('fila','Correções'+(n?'<sup>'+n+'</sup>':''),'')+bt('alunos','Alunos','')+bt('temas','Temas','')+bt('agenda','Calendário','')+bt('rola:tudo','Tudo','')+'</nav><button type="button" class="alv" data-ac="aluno">'+OLHO+(desk()?'Como o aluno vê':'Ver como aluno')+'</button><button type="button" class="lua" data-ac="modo" aria-label="Modo escuro nas outras telas" title="Modo escuro nas outras telas">'+LUA+'</button><button type="button" class="av" data-ac="conta" aria-haspopup="true" aria-label="Sua conta"><i style="background-image:url(/cadu-rosto.jpg)"></i></button></div>'}
/* o alto: a fila escrita do que fazer, na ordem de prioridade. Primeiro quem está esperando, depois o que tem dia marcado */
function prioridades(){const F=D.fila,n=F.length,S=D.S||[],i=semIni(),w=S[i],T=hoje(),px=w&&w.dias.filter(e=>e.data>=T).sort((a,b)=>a.data<b.data?-1:1)[0],k=px?entre(T,px.data):99,h=new Date().getDay(),ini=S[0]&&S[0].dias[0],L=[];
 const q=(d,j)=>j===0?'hoje':j===1?'amanhã':j<7?'na '+dsem(d):'em '+ext(d),cid=px&&CID[px.turma]&&k<7?', em '+CID[px.turma]:'';
 if(n){const g=F.filter(r=>r.criterio==='generos').length;L.push(['r:'+F[0].id,n===1?'Corrigir 1 redação':'Corrigir '+n+' redações',(n===1?'Chegou ':'A mais antiga chegou ')+ha(F.reduce((m,r)=>r.enviada_em<m?r.enviada_em:m,F[0].enviada_em))+(g?n===1?'. É de gênero, só sua':'. '+(g===1?'1 é de gênero, só sua':g+' são de gêneros, só suas'):''),1])}
 if(D.duv.length)L.push(['duv','Responder '+(D.duv.length===20?'20 dúvidas ou mais':pl(D.duv.length,'dúvida','dúvidas')),(D.duv.length===1?'Chegou ':'A mais antiga chegou ')+ha(D.duv[0].criada_em),1]);
 if(D.mat)L.push(['mat','Aprovar '+pl(D.mat,'ficha de matrícula','fichas de matrícula'),'Esperando o seu ok',1]);
 /* preparar a aula só vira prioridade perto dela */
 if(px&&k<=7){const p=plano(w);L.push(['rola:sm',p.vz?'Definir a aula da semana de '+dm(px.data):'Preparar a aula: '+(p.T?p.t:p.t.split(':')[0]),'Aula '+q(px.data,k)+cid,k<=1]);if(p.T&&!p.T.ab)L.push(['rola:sala','Abrir '+p.T.tit+' para os alunos','Tema '+p.T.n+' de sala, ainda fechado',k<=1])}
 if(ini&&ini.data<=T&&(h===2||h===3))L.push(['relatorios','Preparar o PDF dos erros','Hoje, para '+(h===2?'Dourados':'Campo Grande'),1]);
 for(const g of (D.gravar||[]).slice(0,L.length>3?1:3))L.push(['g:'+g.t.id,'Gravar '+(g.t.curto||g.t.titulo),'Tema '+(g.t.ordem??'')+(g.t.curso_id==='p-casa'?' de casa':' de sala')+'. Falta '+(g.f.length===3?'gravar tudo':lista(g.f))]);
 const tag=!px?ext(T):k<7?'Aula '+q(px.data,k)+cid:'Próxima aula em '+ext(px.data);
 return '<section class="pr" aria-label="O que fazer agora"><p class="tg"><b>'+(n?pl(n,'redação esperando','redações esperando'):'Fila em dia')+'</b>'+esc(tag)+'</p><h1>O que fazer agora</h1>'+(L.length?'<ol>'+L.map((a,j)=>'<li><button type="button" data-ac="'+a[0]+'"'+(a[3]?' class="ja"':'')+'><i>'+(j+1)+'</i><span><b>'+esc(a[1])+'</b><small>'+esc(a[2])+'</small></span>'+SETA(1)+'</button></li>').join('')+'</ol>':'<p class="nd">Nada esperando você. Está tudo em dia.</p>')+'</section>'}
/* o que ele vai dar em cada semana, pela data da aula de Dourados. O tema não vem preso à data: só entra aqui quando o Cadu define. */
const PLANO={'2027-02-24':{c:['Semana de','24/02','teoria'],ic:'cursos',t:'Teoria do dissertativo-argumentativo'},'2027-03-03':{c:['Semana de','03/03','exercício'],ic:'pilha-ic',t:'Exercício em sala: o aluno faz e sobe na hora para a plataforma'},'2027-03-10':{c:['Semana de','10/03','tema 1'],ic:'temas',tema:1}};
const PG=()=>(D.S||[]).flatMap(w=>w.L).map(a=>({...a,n:+(a.rot.match(/\d+$/)||[0])[0]})),deSala=()=>PG().filter(a=>a.tb==='temas').sort((a,b)=>a.n-b.n),deCasa=()=>PG().filter(a=>a.tb==='tema_paginas').sort((a,b)=>a.n-b.n);
function plano(w){const d=w.dias[0].data,p=PLANO[d],T=p&&p.tema&&deSala().find(a=>a.n===p.tema);if(w.sim)return{c:['Semana de',dm(d),'simulado'],ic:'simulados',t:w.tit};if(p)return{...p,T,t:p.t||'Tema '+p.tema+(T?', '+T.tit:'')};return{c:['Semana de',dm(d),'a definir'],ic:'calendario',t:'Aula ainda a definir',vz:1}}
function semana(){const S=D.S;if(!S)return '<section class="sm" id="sm"><p class="er">As semanas e os temas não carregaram agora. '+bt('novo','Tentar de novo','lk')+'</p></section>';if(!S.length)return'';
 if(sI<0||sI>=S.length)sI=semIni();const w=S[sI],p=plano(w);
 return '<section class="sm" id="sm" aria-label="Preparação de aula"><h2>Preparação de aula<small>semana de '+dm(w.dias[0].data)+'</small></h2><div class="hj"><p><b>'+esc(p.t)+'</b>'+esc(local(w))+'</p>'+(p.T?'<a class="bB s" href="'+esc(p.T.link)+'">Ver a aula</a>':'')+'</div><div class="tr" role="group" aria-label="Semanas do curso">'+S.map((a,i)=>{const q=plano(a);return '<button type="button" class="it'+(i===sI?' on':'')+(q.vz?' vz':'')+'" data-ac="s:'+i+'" aria-pressed="'+(i===sI)+'" aria-label="'+esc(q.c.join(' ')+'. '+q.t)+'"><span class="cp '+(i===sI?'w':'g')+(q.vz?' fe':'')+'"><span class="in">'+titulo(q.c,86,'cqw',30)+'</span><img class="ic ar" loading="lazy" src="'+I+q.ic+'.webp" alt=""></span></button>'}).join('')+'</div></section>'}
/* temas e aulas, sem data: a chave abre ou fecha a página para o aluno */
const pag=(a,i)=>{const c=capa(a),k=c[3]||(i%2?'w':'g'),id=a.tb+':'+a.id,ar=arma===id,nm=a.tit||c.slice(0,3).join(' ').replace(/\|/g,' ').trim(),r=(a.tb==='aula_paginas'?'Aula ':'Tema ')+a.n;return '<div class="it"><a href="'+esc(a.link)+'" aria-label="'+esc(r+', '+nm)+'"><span class="cp '+k+(a.ab?'':' fe')+(a.tb==='aula_paginas'?' a':'')+'"><span class="in">'+titulo(c,86,'cqw',40)+'</span><img class="ar" loading="lazy" src="'+a.img+'5.webp" alt=""></span></a><span class="leg"><small>'+(ar?'<u>de novo para '+(a.ab?'fechar':'abrir')+'</u>':'<b>'+r+'</b>'+(a.ab?'aberto':'fechado').replace(/o$/,a.tb==='aula_paginas'?'a':'o'))+'</small><button type="button" role="switch" aria-checked="'+a.ab+'" aria-label="'+(a.ab?'Fechar ':'Abrir ')+esc(r+', '+nm)+'" class="sw'+(a.ab?' on':'')+(ar?' ar':'')+'" data-ac="u:'+id+'"></button></span></div>'};
const conta2=(L,a,b)=>{const n=L.filter(q=>q.ab).length;return !n?'nenhum'+(a==='aberta'?'a ':' ')+a:n===L.length?'tod'+(a==='aberta'?'as abertas':'os abertos'):pl(n,a,a+'s')+' de '+L.length};
function temas(qual){if(!D.S||!D.S.length)return'';const A=deSala(),B=deCasa(),O=PG().filter(a=>a.tb==='aula_paginas'),C=CUR.filter(c=>O.some(a=>a.id.startsWith(c[0]+'-')));if(!C.some(c=>c[0]===cO))cO=C.length?C[0][0]:'';const L=O.filter(a=>a.id.startsWith(cO+'-'));
 if(qual)return L.length?fi('onl','Aulas dos cursos online',conta2(L,'aberta'),'','<div class="sch" role="group" aria-label="Cursos">'+C.map(c=>'<button type="button" data-ac="o:'+c[0]+'" aria-pressed="'+(c[0]===cO)+'"'+(c[0]===cO?' class="on"':'')+'>'+c[1]+'</button>').join('')+'</div><div class="tr">'+L.map(pag).join('')+'</div>'):'';
 return (msg?'<p class="fi er av2" role="status">'+msg+'</p>':'')+(A.length?fi('sala','Temas de sala',conta2(A,'aberto'),'','<div class="tr">'+A.map(pag).join('')+'</div>'):'')+(B.length?fi('casa','Temas para casa',conta2(B,'aberto'),'','<div class="tr">'+B.map(pag).join('')+'</div>'):'')}
function espera(){const n=D.duv.length,m=D.mat,h=new Date().getDay(),ini=(D.S&&D.S[0]||{dias:[]}).dias[0],p=ini&&entre(hoje(),ini.data)>7?['Toda terça|e quarta']:h===2?['Hoje, Dourados','hoje']:h===3?['Hoje, Campo Grande','hoje']:h===1?['Amanhã, Dourados','amanhã']:['Na terça, Dourados',''],tot=D.eq.reduce((a,q)=>a+q.n,0);
 const L=[!D.duvOk?['x',fun(['Dúvidas','Ver','na fila'],'g','duvidas','fila','não carregou agora')]:n?['o',fun(['Sem resposta',n===1?'1 dúvida':(n===20?'20 ou +':n+' dúvidas'),n===1?'de aluno':'de alunos'],'o','conversasb','duv','A mais antiga é de '+ha(D.duv[0].criada_em).replace(/^há (\d+ dias)$/,'$1 atrás'))]:['g',fun(['Dúvidas','Em dia',''],'g','duvidas','fila','Nenhuma sem resposta')],
  !D.matOk?['x',fun(['Fichas de','Matrícula',''],'g','matriculas','mat','não carregou agora')]:m?['o',fun(['Para aprovar',m===1?'1 ficha':m+' fichas','de matrícula'],'o','matriculasb','mat',m===1?'Esperando o seu ok':'Esperando o seu ok')]:['g',fun(['Matrículas','Em dia',''],'g','matriculas','mat','Nenhuma ficha esperando')],
  ['w',fun([p[0],'PDF','dos erros'],'w','folha','relatorios','Dourados na terça, Campo Grande na quarta')],
  ['g',fun(['Acerto da','Equipe',!D.eq.length?'ninguém ainda':pl(tot,'correção','correções')],'g','equipe','equipe',D.eq.length?D.eq.map(q=>q.nome+' '+q.n).join(', '):'Ninguém na equipe')],
  ['w',D.prox?fun(['Para liberar','Tema '+(D.prox.ordem??''),'o próximo'],'w','temas','temas',D.prox.curto||D.prox.titulo):fun(['Temas','Em dia','todos liberados'],'w','temas','temas','Nenhum para liberar')]];
 return fi('esp',n||m?'Espera você':'Para acompanhar','','','<div class="gr5">'+L.sort((a,b)=>(b[0]==='o')-(a[0]==='o')).map(a=>a[1]).join('')+'</div>')}
const nomeR=r=>r.tema?r.tema.titulo:(r.proposta_tema?(r.proposta_tema.length>70?r.proposta_tema.slice(0,70)+'…':r.proposta_tema)+' · ':'')+(r.criterio==='ufgd'?'UFGD':r.curso_id==='p-ufms'||r.curso_id==='fapec'?'UFMS':r.curso_id==='unioeste'?'Unioeste':((x.cursos.find(c=>c.id===r.curso_id)||{}).nome||'Tema livre'))+(r.genero?' · '+r.genero:'');
const cursoR=r=>r.criterio==='ufgd'?'UFGD':r.curso_id==='p-ufms'||r.curso_id==='fapec'?'UFMS':(x.cursos.find(c=>c.id===r.curso_id)||{}).nome||'Tema livre';
function naFila(){const F=D.fila;if(!F.length)return'';return fi('fila','Na sua fila',F.length>1?'da mais antiga para a mais nova, gêneros primeiro':'',bt('fila','Ver a fila','lk'),'<div class="tr">'+F.slice(0,12).map((r,i)=>{const ge=r.criterio==='generos',al=r.aluno||{},t=r.genero||(r.tema&&(r.tema.curto||r.tema.titulo))||r.proposta_tema||cursoR(r),q=ha(r.enviada_em);
  const a=ge?'Gênero textual':r.tema&&r.tema.curso_id==='p-2027'?'Sala, tema '+r.tema.ordem:r.tema&&r.tema.curso_id==='p-casa'?'Casa, tema '+r.tema.ordem:cursoR(r),b=al.tipo==='presencial'?'Presencial'+(CID[al.turma_id]?' · '+CID[al.turma_id]:''):'Online',et=r.status==='corrigindo'?'Com você':ge?'Só sua':'';
  return '<button type="button" class="it" data-ac="r:'+r.id+'" aria-label="Corrigir a redação de '+esc(nome1(al))+', '+esc(t)+', '+q+'"><span class="cp '+(i%2?'w':'g')+'"><span class="in">'+titulo([duas(t),nome1(al),q],86,'cqw',33)+'</span><img class="ar r" loading="lazy" src="/entrada/i/folha-3.webp" alt="">'+(et?'<span class="ge">'+et+'</span>':'')+'</span><small><b>'+esc(a)+'</b>'+esc(b)+'</small></button>'}).join('')+'</div>')}
function gravar(){const G=D.gravar;if(!G)return'';if(!G.length)return fi('gra','Para gravar','tudo gravado, nada pendente','','');return fi('gra','Para gravar','do mais urgente ao menos',bt('temas','Ver os temas','lk'),'<div class="tr">'+G.map(({t,f},i)=>{const c=CAPAS[t.id]||cauda(t.curto||t.titulo),n=(t.curso_id==='p-casa'?'Casa ':'Sala ')+(t.ordem??'')+' · '+(t.curto||t.titulo);return '<button type="button" class="it" data-ac="g:'+t.id+'" aria-label="Gravar '+esc(n)+'. Falta: '+f.join(', ')+'"><span class="cp '+(c[3]||(i%2?'w':'g'))+'"><span class="in">'+titulo(c,86,'cqw',40)+'</span><img class="ar" loading="lazy" src="/tema/'+t.id+'/i/enc5.webp" alt=""><span class="mic">'+MIC+'</span></span><small><b>'+esc(n)+'</b>'+(f.length===3?'Falta gravar tudo':'Falta: '+f.join(', '))+'</small></button>'}).join('')+'</div>')}
const tudo=()=>{const N={fila:D.fila.length,mat:D.mat};return '<div class="tudo">'+TUDO.map(t=>'<button type="button" class="tl'+(N[t[0]]?' p':'')+'" data-ac="'+t[0]+'"><b>'+t[1]+'</b><img loading="lazy" src="'+I+(t[0]==='mat'&&!N.mat?'matriculas':t[2])+'.webp" alt="">'+(N[t[0]]?'<u>'+N[t[0]]+'</u>':'')+'</button>').join('')+'<button type="button" class="tl n so" data-ac="modo"><b>Modo escuro</b>'+LUA+'</button><button type="button" class="tl n so" data-ac="sair"><b>Sair</b>'+SAI+'</button></div>'};
const baixo=n=>'<div class="bx">'+bt('topo',s('<path d="M4 11l8-7 8 7v9h-5.500v-6h-5v6H4z"/>')+'Painel',menu?'':'on')+bt('fila',s('<path d="M4 20l1-4.500L16.500 4l3.500 3.500L8.500 19z"/><path d="M14 6.500l3.500 3.500"/>')+(n?'<sup>'+n+'</sup>':'')+'Correções','')+bt('rola:sm',s('<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M4 10h16M9 4v4M15 4v4"/>')+'Semana','')+bt('alunos',s('<circle cx="9" cy="9" r="3.300"/><path d="M3.500 19c.4-3.300 2.600-5 5.500-5s5.100 1.700 5.500 5M15.500 6.200a3 3 0 0 1 0 5.700M17 14.300c2 .6 3.200 2.200 3.500 4.700"/>')+'Alunos','')+bt('menu',s('<path d="M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z"/>')+'Tudo',menu?'on':'')+'</div>';
function pinta(){if(!cx||!D)return;const n=D.fila.length,q=(v,t)=>v==null?'':'<div><b>'+v+'</b><span>'+t+'</span></div>';larg=innerWidth;
 const h=topo(n)+prioridades()+'<div class="qt">'+q(D.sem,(D.sem===1?'correção':'correções')+'<br>em 7 dias')+q(D.alunos,(D.alunos===1?'aluno':'alunos')+'<br>ao todo')+q(D.pres,'no<br>presencial')+'</div>'+semana()+temas()+espera()+naFila()+gravar()+temas(1)+fi('tudo','Tudo da plataforma','','',tudo())+'<div class="fim"></div>'+baixo(n);
 cx.classList.toggle('mn',menu);if(h===ult)return;ult=h;
 const rol=[...cx.querySelectorAll('.tr,.sch,.gr5,.smg')].map(e=>[e.closest('[id]').id+e.className.split(' ')[0],e.scrollLeft]),y=scrollY,fo=cx.getRootNode().activeElement,fa=fo&&fo.dataset&&fo.dataset.ac;
 cx.innerHTML=h;for(const e of cx.querySelectorAll('.tr,.sch,.gr5,.smg')){const r=rol.find(a=>a[0]===e.closest('[id]').id+e.className.split(' ')[0]);if(r)e.scrollLeft=r[1]}
 if(!rol.length)centra();else scrollTo(0,y);if(fa){const e=[...cx.querySelectorAll('[data-ac]')].find(e=>e.dataset.ac===fa);if(e)e.focus({preventScroll:true})}}
const centra=()=>{const c=$('#sm .tr'),o=c&&c.querySelector('.on');if(o)c.scrollLeft=Math.max(0,o.offsetLeft-c.offsetLeft-20)};
const rola=id=>{const e=cx.querySelector('#'+id);if(e)scrollTo({top:e.getBoundingClientRect().top+scrollY-16,behavior:'smooth'})};
/* ---------- folha de confirmação e de lista ---------- */
function folha(html,rot,aoTocar){fechaF();const nasceu=Date.now(),de=cx.getRootNode().activeElement,e=document.createElement('div');e.className='dl';e.innerHTML='<div class="cxa" role="dialog" aria-modal="true" aria-label="'+esc(rot)+'" tabindex="-1">'+html+'</div>';
 const tecla=k=>{if(k.key==='Escape'){k.stopPropagation();if(!ocupado)fechaF();return}if(k.key!=='Tab')return;const B=[...e.querySelectorAll('button:not(:disabled),a')],a=e.getRootNode().activeElement;if(!B.length)return;if(k.shiftKey&&(a===B[0]||!B.includes(a))){k.preventDefault();B[B.length-1].focus()}else if(!k.shiftKey&&a===B[B.length-1]){k.preventDefault();B[0].focus()}};
 e.onclick=k=>{if(ocupado)return;if(k.target===e)return fechaF();const b=k.target.closest('[data-k]');if(b){if(b.dataset.k==='x')fechaF();else if(b.dataset.k!=='sim'||Date.now()-nasceu>700)aoTocar(b.dataset.k,b)}/* dois toques seguidos não confirmam sozinhos */};addEventListener('keydown',tecla,true);
 cx.append(e);const ov=document.body.style.overflow;document.body.style.overflow='hidden';dlg={fim(){removeEventListener('keydown',tecla,true);e.remove();document.body.style.overflow=ov;if(de&&de.isConnected)de.focus({preventScroll:true})},e};e.firstChild.focus({preventScroll:true})}
const fechaF=()=>{if(dlg){const d=dlg;dlg=null;d.fim()}};
async function grava(L,v){ocupado=true;try{msg=await x.semGrava(L,v)||''}catch(_){msg='Não gravou tudo. Confira a lista e toque de novo.'}try{const S=await x.semLe();if(D)D.S=S}catch(_){msg=msg||'Gravou, mas a lista não atualizou. Atualize a página.'}ocupado=false;pinta()}
function duvidas(){folha('<h3>'+(D.duv.length===1?'1 dúvida sem resposta':D.duv.length+' dúvidas sem resposta')+'</h3><div class="dv">'+D.duv.map(d=>'<button type="button" data-k="'+d.redacao_id+'"><b>'+esc(d.nome)+'<small>'+ha(d.criada_em)+'</small></b><span>'+esc(d.texto)+'</span></button>').join('')+'</div><div class="bt"><button type="button" class="bB s" data-k="x">Fechar</button></div>','Dúvidas sem resposta',k=>{fechaF();abreDuv(k)})}
async function abreDuv(id){try{const {data:r}=ok(await x.sb.from('redacoes').select('*,tema:temas(titulo)').eq('id',id).single());await x.verCorrecao(r,(r.tema&&r.tema.titulo)||r.proposta_tema||'Redação')}catch(_){diz('Não abriu agora. Confira a internet e toque de novo.')}}
let abrindo=false;
async function corrige(id){if(abrindo)return;abrindo=true;diz('Abrindo a redação…');
 try{const {data:r}=ok(await x.sb.from('redacoes').select('*,aluno:perfis!redacoes_aluno_id_fkey(nome,email,tipo,turma_id),tema:temas(titulo),correcao:correcoes(nota_total)').eq('id',id).single());
  if(r.status==='corrigida'||(r.corretor_id&&r.corretor_id!==x.me.id)){diz(r.status==='corrigida'?'Essa redação já foi corrigida.':'A equipe já pegou essa redação.');abrindo=false;return atualiza()}
  x.autoPre([r]);await x.corrigir(r,nomeR(r));av.classList.remove('on')}catch(_){diz('Não abriu agora. Confira a internet e toque de novo.')}abrindo=false}
function conta(){folha('<h3>Sua conta</h3><div class="mu2"><button type="button" data-k="modo">'+LUA+'Modo escuro nas outras telas</button><button type="button" data-k="sair">'+SAI+'Sair</button></div>','Sua conta',k=>{fechaF();toca(k)})}
/* ---------- toques ---------- */
function toca(a){const [k,v,o]=a.split(':');if(k!=='u'&&arma){arma='';clearTimeout(tArma);if(k!=='s')pinta()}
 if(k==='topo'){if(menu){menu=false;pinta()}return scrollTo({top:0,behavior:'smooth'})}
 if(k==='menu'){menu=!menu;pinta();return scrollTo(0,0)}
 if(k==='rola'){if(menu){menu=false;pinta()}return rola(v)}
 if(k==='s'){msg='';sI=+v;pinta();if(o){centra();rola('sm')}return}
 if(k==='o'){cO=v;pinta();const e=$('#onl .tr');if(e)e.scrollLeft=0;return}
 if(k==='u'){if(ocupado)return;const id=v+':'+o;clearTimeout(tArma);if(arma!==id){arma=id;msg='';pinta();tArma=setTimeout(()=>{arma='';if(cx)pinta()},6000);return}arma='';const p=(D.S||[]).flatMap(w=>w.L).find(a=>a.tb===v&&String(a.id)===o);if(!p)return pinta();const b=[...cx.querySelectorAll('.sw')].find(e=>e.dataset.ac===a);if(b)b.disabled=true;const para=!p.ab;return grava([p],para).then(()=>{if(cx)diz(msg||(para?'Página aberta para os alunos.':'Página fechada.'))})}
 if(k==='r')return corrige(v);
 if(k==='g')return x.gravar(+v);
 if(k==='duv')return D.duv.length===1?abreDuv(D.duv[0].redacao_id):duvidas();
 if(k==='conta')return conta();
 if(k==='modo')return diz(x.modo()?'Modo escuro ligado nas outras telas.':'Modo claro nas outras telas.');
 if(k==='sair')return x.sair();if(k==='novo')return atualiza();
 if(k==='aluno')return x.aluno().catch(()=>diz('Não abriu agora. Confira a internet e toque de novo.'));
 if(k==='__cz'){location.href='/conversas/';return}if(k==='__pp'){location.href='/por-partes/';return}
 x.go(k)}
/* ---------- entra, atualiza e sai ---------- */
async function atualiza(){const eu=++vez;let d;try{d=await le(x)}catch(e){if(eu!==vez||!cx)return;if(!D){ult='';cx.innerHTML='<p class="esp" role="status">A sua página não carregou agora. Confira a internet.<br><button type="button" data-ac="novo">Tentar de novo</button></p>'}return}
 if(eu!==vez||!cx)return;quando=Date.now();if(dlg||ocupado||arma)return;D=d;pinta()}
const volta=()=>{if(host&&document.visibilityState==='visible'&&Date.now()-quando>6e4&&!dlg&&!ocupado&&!arma&&document.getElementById('corr').hidden)atualiza()},gira=()=>{clearTimeout(tR);tR=setTimeout(()=>{if(cx&&D&&innerWidth!==larg)pinta()},200)};
export async function abre(emp){
 if(D&&D.quem!==emp.me.id){D=null;sI=-1}x=emp;
 if(host){atualiza();return}
 host=document.createElement('div');host.id='paginaProfessor';const R=host.attachShadow({mode:'open'});cx=document.createElement('div');cx.className='en pf';av=document.createElement('p');av.className='enAv';av.setAttribute('role','status');const css=['/entrada/entrada.css','/professor/pagina.css'].map(h=>{const l=document.createElement('link');l.rel='stylesheet';l.href=h;return l});
 const estilo=Promise.all(css.map(l=>new Promise((s,n)=>{l.onload=s;l.onerror=()=>n(new Error('estilo'))})));R.append(...css,cx,av);cx.style.visibility='hidden';document.body.append(host);const eu=host;menu=false;ult='';
 cx.innerHTML='<p class="esp">Abrindo a sua página…</p>';cx.onclick=e=>{const b=e.target.closest('[data-ac]');if(b&&!e.target.closest('.dl'))toca(b.dataset.ac)};
 const c=document.getElementById('corr');obs=new MutationObserver(()=>{if(c.hidden&&host){abrindo=false;atualiza()}});obs.observe(c,{attributes:true,attributeFilter:['hidden']});
 document.addEventListener('visibilitychange',volta);addEventListener('focus',volta);addEventListener('resize',gira);
 if(!document.getElementById('enCss')){const l=document.createElement('link');l.id='enCss';l.rel='stylesheet';l.href='/entrada/entrada.css';await new Promise(s=>{l.onload=l.onerror=s;document.head.append(l)})}/* as letras só valem se o estilo estiver também na página */
 await estilo;if(host!==eu)return;cx.style.visibility='';
 await Promise.race([Promise.all([document.fonts.load('700 40px IS','AÇÃ'),document.fonts.load('500 40px IS','AÇÃ')]).catch(()=>{}),new Promise(s=>setTimeout(s,3000))]);if(host!==eu)return;
 if(D)pinta();await atualiza()}
export function fecha(apaga){vez++;clearTimeout(tArma);clearTimeout(tA);arma='';msg='';if(apaga){D=null;sI=-1}if(!host)return;fechaF();obs.disconnect();document.removeEventListener('visibilitychange',volta);removeEventListener('focus',volta);removeEventListener('resize',gira);host.remove();host=cx=av=null;ocupado=false}
