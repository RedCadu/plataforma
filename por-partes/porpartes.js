{
const $=i=>document.getElementById(i),T=$('tela');
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S=(d,f='currentColor')=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'" fill="'+f+'"/></svg>',L=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PLAY='M8 5l12 7-12 7z',COR='M12 20.5S3.500 15.400 3.500 9.300A4.600 4.600 0 0 1 12 6.800a4.600 4.600 0 0 1 8.500 2.500c0 6.100-8.500 11.200-8.500 11.200z',COM='M12 4c5 0 9 3.200 9 7.400s-4 7.400-9 7.400c-1 0-2-.1-2.900-.4L4.500 20.500l1.100-3.900C4 15.300 3 13.500 3 11.400 3 7.200 7 4 12 4z',SAL='M6.500 4h11v16l-5.500-4-5.500 4z',ENV='M4 12l16-8-5 16-3.500-6.500z',OK='M5 12.500l4.500 4.500L19 7.500',VOL='M20 12H5M11 6l-6 6 6 6',SEG='M4 12h15M13 6l6 6-6 6';
const video=id=>VIDEOS.find(v=>v.id===id),pronto=v=>!!(v&&v.src),PRONTOS=VIDEOS.filter(pronto),da=p=>VIDEOS.filter(v=>v.p===p);
const proximo=(menos)=>PRONTOS.find(v=>v.id!==menos&&!Banco.visto(v.id)),nVistos=()=>PRONTOS.filter(v=>Banco.visto(v.id)).length;
const tempo=s=>Math.floor(s/60)+' min'+(s%60?' '+s%60+' s':'');
const largo=()=>matchMedia('(min-width:1040px)').matches;
let tA;const aviso=t=>{$('aviso').textContent=t;$('aviso').classList.add('on');clearTimeout(tA);tA=setTimeout(()=>$('aviso').classList.remove('on'),2600)};
const folha=(t,h)=>{$('fT').textContent=t;$('fC').innerHTML=h;if(!$('folha').open)$('folha').showModal()};
let ultimoVisto=null,parteSel='dev';

const ALUNO=()=>esc(Banco.eu.nome);
const cara=c=>c.prof?'<img src="c/rosto.webp" alt="">':c.a&&AVS[c.a]?avSVG(c.a):'<i class="ini">'+esc((c.n||'A')[0])+'</i>';
/* ---------- peças ---------- */
const capa=(v,x='')=>'<span class="capa '+v.c+(pronto(v)?'':' falta')+' '+x+'"><img src="i/o_'+v.o+'.webp" alt="" class="ob '+v.o+'">'+(pronto(v)?'<i class="'+(Banco.visto(v.id)?'vi':'')+'">'+(Banco.visto(v.id)?L(OK):S(PLAY))+'</i>':'')+'</span>';
const cartao=(v,n,est)=>'<'+(pronto(v)?'a href="#video-'+v.id+'"':'div')+' class="cart '+est+'">'+capa(v)+'<span class="tx"><span class="l1">'+(n?'<b class="g">'+n+'</b>':'')+({visto:'Visto',prox:'Agora este',falta:'Em breve','':v.seg?tempo(v.seg):''}[est])+'</span><b class="ti">'+v.t+'</b><span class="fr">'+v.f+'</span></span></'+(pronto(v)?'a':'div')+'>';
const estado=(v,prox)=>!pronto(v)?'falta':Banco.visto(v.id)?'visto':prox&&prox.id===v.id?'prox':'';
/* desenho 3D com os botões vivos por cima */
function desenho(nome,lista,campo,rot){const G=GEO[nome],px=proximo();
 return '<div class="des '+nome+'" style="aspect-ratio:'+G.w+'/'+G.h+'"><img src="i/'+nome+'.webp" alt="" width="'+G.w+'" height="'+G.h+'">'+rot+lista.map(v=>{const n=v[campo],b=G.b[n],q=pronto(v)?Banco.visto(v.id)?'visto':'toca':null;
  if(!q)return'';const c='left:'+b[0]+'%;top:'+b[1]+'%;width:'+b[2]+'%;height:'+b[3]+'%';
  return '<a class="bo '+(px&&px.id===v.id?'px':'')+(ultimoVisto===v.id&&q==='visto'?' acabou':'')+'" href="#video-'+v.id+'" style="'+c+'" aria-label="'+esc(v.t)+(q==='visto'?', já visto':'')+'"><img src="i/'+nome+'_'+q+n+'.webp" alt=""></a>'}).join('')+'</div>'}
/* cada parte do desenho é um botão, com o contorno exato da placa */
const zonas=()=>'<svg class="zs" viewBox="0 0 100 '+GEO.mapa.c.h+'">'+ORDEM.map(p=>'<a class="zo'+(largo()&&p===parteSel?' on':'')+'" data-parte="'+p+'" href="#parte-'+p+'" aria-label="'+PARTES[p].t+'"><path fill="#FF4103" fill-opacity="0" d="'+GEO.mapa.c.p[p]+'"/></a>').join('')+'</svg>';
const fala=(t,x='')=>'<div class="balao '+x+'">'+t+'</div>';
const erros=()=>'<div class="erros">'+VIDEOS.slice().sort((a,b)=>pronto(b)-pronto(a)).map(v=>pronto(v)?'<a href="#video-'+v.id+'">'+v.erro+'</a>':'<a class="fa" href="#parte-'+v.p+'">'+v.erro+'<small>em breve</small></a>').join('')+'</div>';

/* ---------- entrada: o mapa ---------- */
function mapa(){const n=nVistos(),px=proximo(),sv=PRONTOS.filter(v=>Banco.salvou(v.id)).length;
 const dito=!px?'<b>'+ALUNO()+', você viu tudo.</b><span>Vídeo novo aparece aqui.</span>':n?'<b>'+ALUNO()+', agora este:</b><a href="#video-'+px.id+'">'+px.t+'</a>':'<b>'+ALUNO()+', onde o seu texto trava?</b><span>Toque na parte.</span>';
 T.className='t-mapa';T.innerHTML='<div class="larg mp"><div class="mpA"><div class="cab"><h1>Por Partes</h1><div class="cts"><span class="ct">'+n+' de '+PRONTOS.length+' vistos</span>'+(sv?'<button class="ct" id="salvos">'+S(SAL)+sv+(sv>1?' salvos':' salvo')+'</button>':'')+(Banco.eu.prof?'<button class="ct" id="recentes">'+L(COM)+'Comentários</button>':'')+'</div></div><div class="cena"><img class="cz" src="c/explica.webp" alt="">'+fala(dito)+'</div></div><div class="mpM">'+desenho('mapa',VIDEOS,'b',zonas())+'</div><section class="mpE"><h2>Já sabe o que errou?</h2><p class="sub">Os nomes são os mesmos da sua correção.</p>'+erros()+'</section><aside class="mpP" id="painel" aria-live="polite">'+painel()+'</aside></div>';
 ultimoVisto=null;if($('salvos'))$('salvos').onclick=salvos;if($('recentes'))$('recentes').onclick=recentes;
 T.querySelectorAll('.zo').forEach(z=>z.onclick=x=>{x.preventDefault();const p=z.dataset.parte;if(largo()){parteSel=p;$('painel').innerHTML=painel();T.querySelectorAll('.zo').forEach(q=>q.classList.toggle('on',q===z));$('painel').classList.remove('troca');void $('painel').offsetWidth;$('painel').classList.add('troca')}else{const l=da(p);location.hash=l.length===1&&pronto(l[0])?'video-'+l[0].id:'parte-'+p}})}
function ditoParte(p){const l=da(p),pr=l.filter(pronto),px=pr.find(v=>!Banco.visto(v.id));
 if(!pr.length)return null;if(!px)return ['Você viu '+(pr.length>1?'os '+pr.length:'este')+'.',l.length>pr.length?'O próximo desta parte ainda não chegou.':'Reveja quando precisar.'];
 const i=l.indexOf(px)+1,ja=pr.filter(v=>Banco.visto(v.id)).map(v=>l.indexOf(v)+1);
 return l.length===1?['Comece por aqui.','É pouco mais de um minuto.']:ja.length?['O '+ja.join(' e o ')+' você já viu.','Vá para o '+i+'.']:['Comece pelo '+i+'.','É pouco mais de um minuto.']}
function lista(p){const px=da(p).find(v=>pronto(v)&&!Banco.visto(v.id)),l=da(p);return l.map((v,i)=>cartao(v,l.length>1?i+1:0,estado(v,px))).join('')}
function vazio(p){const s=proximo()||PRONTOS[0];return{s,h:'<b>O vídeo desta parte ainda não chegou.</b><span>'+PARTES[p].vazio+' Veja este primeiro.</span>'}}
function painel(){const p=parteSel,d=ditoParte(p),h='<h2>'+PARTES[p].t+'</h2>';
 if(d)return h+'<div class="dt"><img src="c/rosto.webp" alt=""><p><b>'+d[0]+'</b> '+d[1]+'</p></div>'+lista(p);
 const z=vazio(p);return h+'<div class="dt"><img src="c/rosto.webp" alt=""><p>'+z.h.replace('</b><span>','</b> ').replace('</span>','')+'</p></div>'+cartao(z.s,0,estado(z.s,null))+da(p).map(v=>cartao(v,0,'falta')).join('')}
function salvos(){folha('Salvos','<div class="pilha">'+PRONTOS.filter(v=>Banco.salvou(v.id)).map(v=>cartao(v,0,estado(v))).join('')+'</div>')}

/* só o professor: os últimos comentários de todos os vídeos, para responder ou apagar */
async function recentes(){folha('Comentários','<p class="nota">Carregando…</p>');let l;try{l=await Banco.recentes()}catch(_){$('fC').innerHTML='<p class="nota">Não abriu. Confira a internet e toque de novo.</p>';return}
 $('fC').innerHTML=l.length?l.map(c=>'<div class="cm"><span class="av">'+cara(c)+'</span><div><b>'+esc(c.n)+'</b><p>'+esc(c.t)+'</p><div class="lk"><a href="#video-'+esc(c.video)+'">'+(video(c.video)?video(c.video).t:'Vídeo')+'</a><button data-apaga="'+c.id+'">Apagar</button></div></div></div>').join(''):'<p class="nota">Ninguém comentou ainda.</p>';
 $('fC').onclick=async x=>{const b=x.target.closest('[data-apaga]');if(b&&certeza(b)){if(await Banco.apaga(+b.dataset.apaga))recentes();else aviso('Não apagou. Confira a internet e toque de novo.')}}}
/* apagar pede dois toques */
function certeza(b){if(b.dataset.sim)return true;b.dataset.sim=1;b.textContent='Apagar mesmo?';b.classList.add('on');return false}

/* ---------- uma parte ---------- */
function parte(p){parteSel=p;if(largo())return mapa();const d=ditoParte(p),i=ORDEM.indexOf(p),a=ORDEM[i-1],s=ORDEM[i+1];
 let m;if(d)m='<div class="dito"><img src="c/rosto.webp" alt="">'+fala('<p><b>'+d[0]+'</b> '+d[1]+'</p>','bx')+'</div><div class="pilha">'+lista(p)+'</div>';
 else{const z=vazio(p),em=da(p);m='<div class="cena vz"><img class="cz" src="c/pensa.webp" alt="">'+fala(z.h)+'</div><div class="pilha">'+cartao(z.s,0,'').replace('<b class="ti">','<span class="de">'+PARTES[z.s.p].t+'</span><b class="ti">')+(em.length?'<h2 class="vem">Vem aí</h2>'+em.map(v=>cartao(v,0,'falta')).join(''):'')+'</div>'}
 T.className='t-parte';T.innerHTML='<div class="larg estreito"><a class="volta" href="#mapa">'+L(VOL)+'Por Partes</a><h1 class="so-leitor">'+PARTES[p].t+'</h1>'+desenho('p_'+p,da(p),'pb','')+m+'<nav class="viz" aria-label="Outras partes">'+(a?'<a href="#parte-'+a+'">'+L(VOL)+PARTES[a].t+'</a>':'<span></span>')+(s?'<a href="#parte-'+s+'">'+PARTES[s].t+L(SEG)+'</a>':'')+'</nav></div>'}

/* ---------- vídeo ---------- */
let v=null,V=null,barrado=null,resp=null,visto=new Set(),fimEspera=false;
function passos(){return '<ol class="passos">'+v.passos.map(p=>'<li><div><b>'+p[0]+'</b><span>'+p[1]+'</span></div></li>').join('')+'</ol><a class="bt" href="'+fora('ltemas')+'">Abrir o tema da semana</a>'}
const depois=()=>{const s=proximo(v.id)||PRONTOS.find(x=>x.id!==v.id);return s?'<a class="dep" href="#video-'+s.id+'">'+capa(s)+'<span><small>Depois, veja este</small><b>'+s.t+'</b><em>'+PARTES[s.p].t+'</em></span></a>':''};
function assistir(id,rever){v=video(id);visto=new Set();barrado=null;resp=null;fimEspera=false;T.className='t-video';
 T.innerHTML='<div class="vj"><a class="volta lg" href="'+(da(v.p).length>1?'#parte-'+v.p:'#mapa')+'">'+L(VOL)+PARTES[v.p].t+'</a><div class="tq" id="tq"><video id="vid" playsinline disablepictureinpicture preload="metadata" poster="'+v.capa+'" src="'+v.src+'" aria-label="'+esc(v.t)+'"></video><a class="fechar cel" href="'+(da(v.p).length>1?'#parte-'+v.p:'#mapa')+'" aria-label="Voltar">'+L(VOL)+'</a><a class="iniV cel" href="'+$('ini').href+'">'+L('M4 11l8-7 8 7v9h-5.500v-6h-5v6H4z')+'Início</a><span class="selo cel">'+PARTES[v.p].t+'</span><button class="vplay" id="vplay" aria-label="Tocar o vídeo">'+S(PLAY)+'</button><span class="coracao" id="cor" aria-hidden="true">'+S(COR)+'</span><div class="fimL"><button class="bt" id="denovo">Ver de novo</button></div><div class="barra" id="barra"><i></i></div></div><div class="info"><h1>'+v.t+'</h1><div class="acoes" id="acoes"></div></div><section class="fim" id="fim"><div class="fimC"><a class="fechar cl cel" href="#mapa" aria-label="Voltar ao mapa">'+L(VOL)+'</a><h2>Agora,<br>no seu<br>texto</h2><img src="c/caneta.webp" alt=""></div><div class="fimB">'+passos()+'</div></section><div class="proxV"><h2 class="cel">Depois, veja este</h2>'+depois()+'<button class="liso cel" id="denovo2">Ver de novo</button></div><section class="coms" id="coms" aria-label="Comentários"></section></div>';
 V=$('vid');if(Banco.eu.prof||(()=>{try{return localStorage.getItem('en-on')==='1'}catch(_){return false}})()){const w=V;import('/entrada/ponto.js').then(m=>{if(V===w)m.video(Banco.cliente(),w,id,()=>visto)}).catch(()=>{})}acoes();coms();const toca=()=>{T.classList.remove('acabou');V&&V.play().catch(()=>{})},alterna=()=>{if(V)V.paused?toca():V.pause()};
 V.onplay=()=>{T.classList.add('tocando');$('vplay').setAttribute('aria-label','Pausar o vídeo')};V.onpause=()=>{T.classList.remove('tocando');$('vplay').setAttribute('aria-label','Tocar o vídeo')};
 const viu=()=>{if(!Banco.visto(v.id)){Banco.marcaVisto(v.id);ultimoVisto=v.id;aviso('Visto!')}};
 V.ontimeupdate=()=>{const p=V.duration?V.currentTime/V.duration:0;$('barra').firstChild.style.width=p*100+'%';visto.add(Math.floor(V.currentTime));if(V.duration&&visto.size>V.duration*.85)viu()};
 /* quem está nos comentários não é interrompido: a tela do fim espera a folha fechar */
 V.onended=()=>{if(visto.size>V.duration*.5)viu();if(T.classList.contains('com-aberto')&&!largo()){fimEspera=true;return}T.classList.add('acabou');T.querySelector('.proxV .dep')?.replaceWith(Object.assign(document.createElement('template'),{innerHTML:depois()}).content);scrollTo(0,0)};
 V.onerror=()=>aviso('O vídeo não abriu. Confira a internet e toque de novo.');
 $('vplay').onclick=alterna;$('denovo').onclick=$('denovo2').onclick=()=>{V.currentTime=0;visto=new Set();toca()};
 $('barra').onclick=x=>{const r=$('barra').getBoundingClientRect();if(V.duration)V.currentTime=V.duration*(x.clientX-r.left)/r.width};
 let ult=0,tT;V.onclick=()=>{if(T.classList.contains('com-aberto'))return fechaCom();const n=Date.now();clearTimeout(tT);if(n-ult<300){ult=0;if(!Banco.curtiu(v.id))curte();else coracao()}else{ult=n;tT=setTimeout(alterna,300)}};
 const deste=id;Banco.carrega(id).then(()=>{if(v&&v.id===deste&&$('coms')){acoes();coms()}});toca()}
const coracao=()=>{const c=$('cor');c.classList.remove('vai');void c.offsetWidth;c.classList.add('vai')};
function curte(){const on=!Banco.curtiu(v.id);Banco.curte(v.id,on);if(on)coracao();acoes()}
const todos=()=>Banco.conversa(v.id)?.lista||[],nCom=()=>todos().length;
function acoes(){const on=Banco.curtiu(v.id),sv=Banco.salvou(v.id);$('acoes').innerHTML='<button id="aC" class="'+(on?'on':'')+'" aria-pressed="'+on+'">'+(on?S(COR):L(COR))+'<span>'+(on?'Curtiu':'Curtir')+'</span></button><button id="aM">'+L(COM)+'<span>'+(nCom()||'Comentar')+'</span></button><button id="aS" class="'+(sv?'on':'')+'" aria-pressed="'+sv+'">'+(sv?S(SAL):L(SAL))+'<span>'+(sv?'Salvo':'Salvar')+'</span></button>';
 $('aC').onclick=curte;$('aS').onclick=()=>{Banco.salva(v.id,!sv);acoes();if(!sv)aviso('Salvo. Fica no topo do Por Partes.')};$('aM').onclick=()=>{if(largo())$('cI')?.focus();else{T.classList.add('com-aberto');coms()}}}
const fechaCom=()=>{T.classList.remove('com-aberto');if(fimEspera){fimEspera=false;if(V&&V.ended)V.onended()}};

/* ---------- comentários ---------- */
function coms(){const C=$('coms'),cv=Banco.conversa(v.id),l=todos(),pais=l.filter(c=>!c.pai),n=l.length;
 const um=(c,r)=>'<div class="cm'+(r?' r':'')+'"><span class="av">'+cara(c)+'</span><div><b>'+esc(c.n)+'</b>'+(c.prof?'<span class="selo lar">professor</span>':'')+'<p>'+esc(c.t)+'</p><div class="lk"><button data-gosta="'+c.id+'" class="'+(c.gostei?'on':'')+'" aria-label="Curtir o comentário" aria-pressed="'+c.gostei+'">'+(c.gostei?S(COR):L(COR))+(c.g||'')+'</button>'+(r?'':'<button data-resp="'+c.id+'">Responder</button>')+(c.eu||Banco.eu.prof?'<button data-apaga="'+c.id+'">Apagar</button>':'')+'</div>'+(r?'':l.filter(x=>x.pai===c.id).map(x=>um(x,1)).join(''))+'</div></div>';
 const msg=barrado&&{contato:'Telefone, link e endereço ficam de fora, para proteger você.',ofensa:'Aqui a gente comenta o texto, nunca a pessoa.',muitos:'Foram muitos de uma vez. Espere uns minutos.',sumiu:'O comentário que você respondia foi apagado.',erro:'A internet falhou. O seu texto continua aqui.'}[barrado];
 const meio=cv===undefined?'<p class="nota">Carregando os comentários…</p>':cv===null?'<p class="nota">Os comentários não abriram.</p><button class="liso" id="cR">Tentar de novo</button>':!cv.pode?'<div class="nada"><img src="c/explica.webp" alt=""><p><b>A conversa é da turma.</b>Ela abre quando o seu curso for liberado.</p></div>':n?pais.map(c=>um(c)).join(''):'<div class="nada"><img src="c/joinha.webp" alt=""><p><b>Ninguém comentou ainda.</b>Diga o que ficou em dúvida.</p></div>';
 C.innerHTML='<div class="fTopo"><h2>'+(n?n+(n>1?' comentários':' comentário'):'Comentários')+'</h2><button class="fechar cel" id="cX" aria-label="Fechar os comentários">×</button></div><div class="rol" id="rol">'+meio+'</div>'+(msg?'<div class="barrou" role="alert"><img src="c/pensa.webp" alt=""><p><b>Esse não foi ao ar.</b>'+msg+'</p></div>':'')+(resp?'<p class="rp">Respondendo a '+esc(l.find(c=>c.id===resp)?.n||'')+'<button id="rX" aria-label="Cancelar a resposta">×</button></p>':'')+(cv&&cv.pode?'<form class="escreve" id="cF"><input id="cI" maxlength="300" autocomplete="off" placeholder="Escreva um comentário" aria-label="Escreva um comentário"><button aria-label="Enviar o comentário">'+L(ENV)+'</button></form>':'');
 const I=$('cI'),R=$('rol'),este=v.id;$('cX').onclick=fechaCom;if(resp)$('rX').onclick=()=>{resp=null;coms()};if($('cR'))$('cR').onclick=()=>recarrega(este);if(!I)return;
 I.value=Banco.rascunho(este);I.oninput=()=>Banco.guardaRascunho(este,I.value);
 R.onclick=async x=>{const b=x.target.closest('button');if(!b)return;const d=b.dataset,y=R.scrollTop,volta=()=>{if(v&&v.id===este){coms();$('rol').scrollTop=y}};
  if(d.gosta){const g=Banco.gosta(este,l.find(c=>c.id===+d.gosta));volta();g.then(volta)}
  else if(d.resp){resp=+d.resp;volta();$('cI').focus()}
  else if(d.apaga&&certeza(b)){b.disabled=true;if(await Banco.apaga(+d.apaga)){if(resp===+d.apaga)resp=null;await recarrega(este);if(v&&v.id===este)$('rol').scrollTop=y}else{volta();aviso('Não apagou. Confira a internet e toque de novo.')}}};
 $('cF').onsubmit=async x=>{x.preventDefault();const t=I.value.trim(),B=$('cF').querySelector('button');if(!t)return I.focus();if(B.disabled)return;let r=Filtro(t);barrado=null;
  if(r==='ok'){B.disabled=true;I.readOnly=true;r=await Banco.comenta(este,t,resp)}
  if(r==='ok'||r==='ajuda')Banco.guardaRascunho(este,'');if(!v||v.id!==este||!$('coms'))return;
  if(r==='ajuda')return apoio();if(r!=='ok'){if(r==='fechado'||r==='sumiu'){resp=null;await Banco.carrega(este)}barrado=r;coms();$('cI')?.focus();return}
  const p=resp;resp=null;await recarrega(este);if(!p&&v&&v.id===este)$('rol').scrollTop=1e6}}
async function recarrega(id){await Banco.carrega(id);if(v&&v.id===id&&$('coms')){acoes();coms()}}
function apoio(){if(V)V.pause();const C=$('coms');C.innerHTML='<div class="fTopo"><span></span><button class="fechar" id="cX" aria-label="Fechar">×</button></div><div class="ajuda rol"><span class="cr">'+S(COR)+'</span><h2>Você não precisa segurar isso sem ajuda</h2><p>O seu comentário não apareceu para a turma.</p><div class="cvv"><span>Quer conversar agora? O CVV atende de graça, 24 horas.<br><strong>188</strong></span><a href="tel:188">Ligar</a></div></div>';$('cX').onclick=()=>{fechaCom();coms()}}

/* ---------- caminho ---------- */
/* as outras páginas são as da plataforma; o professor volta para "como o aluno vê" */
function fora(p){return '/aluno#'+(Banco.eu.prof?'aluno-pres/':'')+p}
const MENU=[['inicio','Minha área'],['cursos','Cursos'],['ltemas','Temas'],['','Por Partes'],['enviar','Enviar'],['minhas','Redações'],['mentoria','Agenda']];
const itens=()=>(Banco.eu.papel==='aluno'||Banco.eu.prof?MENU:[['','Por Partes']]).map(m=>m[0]?'<a href="'+fora(m[0])+'">'+m[1]+'</a>':'<a href="#mapa" class="on">'+m[1]+'</a>').join('')+(Banco.eu.papel==='aluno'?'':'<a href="/aluno#painel">Painel</a>');
function vai(){if(V){V.ontimeupdate=V.onended=V.onerror=null;V.pause();V=null}v=null;if($('folha').open)$('folha').close();const h=location.hash.slice(1),[a,b]=h.split('-');
 if(a==='video'&&pronto(video(b)))assistir(b);else if(a==='parte'&&Object.hasOwn(PARTES,b))parte(b);else mapa();
 /* Voltar sobe um degrau: do vídeo para a parte, da parte para o mapa, do mapa para o início */
 $('volta').href=v&&da(v.p).length>1?'#parte-'+v.p:v||a==='parte'?'#mapa':$('ini').href;
 document.body.classList.toggle('cheio',T.classList.contains('t-video'));scrollTo(0,0)}
document.addEventListener('click',x=>{if(x.target.closest('[data-fecha]'))$('folha').close()});
$('folha').addEventListener('click',x=>{if(x.target===$('folha'))$('folha').close()});
$('menuBt').onclick=()=>folha('Menu','<nav class="mn">'+itens()+'</nav>');
let eraLargo=largo();
async function comeca(){let ok;try{ok=await Banco.abre()}catch(_){T.innerHTML='<div class="espera"><p>O Por Partes não abriu. Confira a internet.</p><button class="bt" id="dn">Tentar de novo</button></div>';$('dn').onclick=()=>location.reload();return}
 if(!ok){try{sessionStorage.setItem('pp-volta',location.hash)}catch(_){}location.replace('/aluno');return}
 Banco.quandoFalhar(()=>{aviso('Não gravou. Confira a internet e toque de novo.');if(v&&$('acoes'))acoes()});
 $('nav').innerHTML=itens();$('nav').querySelector('a[href$="inicio"]')?.remove();if(Banco.eu.papel!=='aluno')$('ini').href=document.querySelector('.logo').href='/aluno#painel';
 addEventListener('hashchange',vai);addEventListener('resize',()=>{if(largo()!==eraLargo){eraLargo=largo();if(!T.classList.contains('t-video'))vai()}});vai()}
comeca();
}
