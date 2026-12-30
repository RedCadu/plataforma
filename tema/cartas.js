/* A página do tema em cards. Só o jeito de abrir muda: cada card abre a parte que já existe na página, com os mesmos botões, pontos e respostas.
   Regra dos títulos: começam por verbo, dizem o que o aluno faz e não têm legenda embaixo. */
const Cartas={async monta({$,esc,D,ID,VIDEOS,meu,presencial,prof,como,feita,falta,FALTA,abreD,aviso,vai,proposta,toca,jogos,sugestao}){
 const {titulo}=await import('/entrada/entrada.js'),{CAPAS}=await import('/entrada/capas.js');
 await Promise.race([document.fonts.load('700 40px IS','AÇÃ'),new Promise(r=>setTimeout(r,2500))]);
 const PR='/professor/i/',PP='/por-partes/i/o_',T='/tema/'+ID+'/i/';
 const OK='<span class="ok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></span>',PL='<span class="pl"><svg viewBox="0 0 10 12" aria-hidden="true"><path d="M1 .8v10.400L9.600 6z"/></svg></span>',CAD='<span class="ok cad"><svg viewBox="0 0 14 14" aria-hidden="true"><rect x="2.4" y="6" width="9.2" height="6.4" rx="1.4"/><path d="M4.400 6V4.300a2.600 2.600 0 0 1 5.200 0V6"/></svg></span>';
 /* moldes: h deitado, v em pé, s short, a autor, l de ponta a ponta. [largura do título, teto do corpo], em centésimos da largura do card */
 const MO={h:[50,12],v:[80,22],s:[78,27],a:[82,21],l:[52,9]};
 const card=(ac,m,sp,t,f,img,o={})=>({ac,h:'<'+(o.href?'a target="_blank" rel="noopener" href="'+esc(o.href)+'"':'button type="button"')+' class="ct '+sp+'" data-c="'+ac+'" aria-label="'+esc((o.diz||t.filter(Boolean).join(' '))+(o.lk?', abre depois do seu envio':''))+'"><span class="cp '+m+' '+f+'"><span class="in">'+titulo(t,o.l||MO[m][0],'cqw',o.x||MO[m][1])+(o.ob?'<span class="ob">'+esc(o.ob)+'</span>':'')+'</span><img class="ar '+(o.k||'')+'" src="'+img+'" alt="" loading="lazy">'+(o.pl?PL:'')+(o.lk?CAD:OK)+'</span></'+(o.href?'a':'button')+'>'});
 /* título e peça de cada short; vídeo sem título próprio usa o nome dele */
 const SH={metade:['Leu só','Metade','do tema'],isso:['Frase','Vaga',''],citou:['Autor sem','Explicação',''],ademais:['Conectivo','Solto','']},ORD=['metade','isso','citou','ademais'];
 const shorts=[...VIDEOS].sort((a,b)=>(ORD.indexOf(a.id)+1||9)-(ORD.indexOf(b.id)+1||9));
 const nome=a=>{const p=a.split(' ');return[p.slice(0,-1).join(' '),p[p.length-1],'']};
 const sec=i=>$(i).closest('section'),PARTES={numeros:['O problema em números',sec('numeros')],intro:['O professor apresenta o tema',$('sIntro')],lentes:['Responda 3 perguntas',sec('lentes')],lados:['Os dois lados do tema',sec('lados')],caminhos:['Escolha a causa do problema',sec('caminhos')],plano:['Monte o seu plano',sec('plano')],aula:['Você assistiu à aula?',$('sAula')],rep:['O professor explica',$('sRep')],par:['Desenvolvimento 2 comentado',sec('parTx')],rank:['A sua posição na turma',$('secRank')]};
 const guarda=document.createElement('div');guarda.hidden=true;document.body.append(guarda);
 function parte(k){const [t,s]=PARTES[k];$('pT').textContent=t;guarda.append(...$('pC').children);$('pC').append(s);abreD($('parte'));$('parte').scrollTop=0}
 $('parte').onclick=x=>{if(x.target===$('parte'))$('parte').querySelector('[data-fecha]').click()};
 /* as três perguntas: o aluno pensa e toca para conferir */
 $('lentes').querySelectorAll('div').forEach(d=>{const p=d.querySelector('p'),b=document.createElement('button');b.type='button';b.className='conf';b.textContent='Ver a resposta';p.hidden=true;b.onclick=()=>{p.hidden=false;b.remove()};d.append(b)});
 $('camP').textContent=D.fecho?'Toque em uma. O autor e o fecho vêm junto.':'Toque em uma. O autor e a proposta vêm junto.';
 /* a lista do que aparece hoje, para este aluno */
 function lista(){const M=Banco.materiais,on=i=>!$(i).hidden,gab=on('sGab'),mapa=!$('mapa').hidden,X=!$('secProp').hidden,aula=presencial&&!prof&&!!$('btAula').dataset.pode,rk=!!Banco.quadro,G=[];
  G.push(['Interpretar','c6',[X&&card('ler','h','s3',['Leia os','Textos','motivadores'],'',PR+'pilha-ic.webp'),card('numeros','h',X?'s3':'s6',['Veja o','Problema','em números'],'w',PR+'relatorios.webp'),on('sIntro')&&card('intro','l','s6',['Assista à','Apresentação','do professor'],'',PR+'gravar.webp',{x:8})]]);
  if(shorts.length)G.push(['Shorts','c4',shorts.map((v,i)=>card('v-'+v.id,'s','',SH[v.id]||['',v.t,''],i%2?'':'w',PP+v.o+'.webp',{pl:1,diz:'Vídeo: '+(SH[v.id]||[v.t]).filter(Boolean).join(' ')}))]);
  G.push(['Planejar','c6',[card('lentes','v','s2',['Responda','3 perguntas',''],'',PR+'olho.webp'),card('lados','v','s2',['Veja os','Dois lados','do tema'],'w',PR+'equipe.webp'),card('caminhos','v','s2',['Escolha a','Causa','do problema'],'',PR+'mentorias.webp'),card('plano',mapa?'h':'l',mapa?'s3':'s6',['Monte o','Seu plano',''],'w',PR+'matriculasb.webp',mapa?{l:48}:{}),mapa&&card('mapa','h','s3',['Abra o','Mapa','mental'],'',PR+'porpartes.webp',{l:48,href:$('mapa').href}),aula&&card('aula','l','s6',['Marque que','Assistiu','à aula'],'','/caduzinho/explica.webp',{x:7})]]);
  G.push(['Repertório','c6',[...D.autores.map((a,i)=>card('a-'+i,'a','s2',nome(a.a),i%2?'w':'',T+a.o+'.webp',{ob:a.b,k:(D.escala||{})[a.o]||''})),on('sRep')&&card('rep','l','s6',['Veja o professor','Explicar','os autores'],'',PR+'gravar.webp',{x:8})]]);
  G.push(['Escrever','c6',[card('par','h','s4',['Veja o','Desenvolvimento 2','comentado'],'w',PR+'folha.webp',{l:60}),card('jogos','h','s2',['','Jogos','do tema'],'',PR+'simulados.webp',{l:66,x:20}),card('escrever','l','s6',meu().escreveu?['Veja a','Sua redação','']:['Envie a','Sua redação',''],'o','/caduzinho/caneta.webp',{l:55,x:13}),
   gab&&card('gab','h',rk?'s3':'s6',['Compare com o','Gabarito',''],'',PR+'presets.webp',meu().escreveu||prof&&!como?{href:$('gab').href}:{lk:1}),rk&&card('rank',gab?'h':'l',gab?'s3':'s6',['Veja a sua','Posição','na turma'],'w',PP+'escada.webp',gab?{l:48,k:'hb'}:{l:46,x:8.4})]]);
  return G}
 const C=document.createElement('div');C.id='cartas';$('prof').after(C);
 C.innerHTML='<button type="button" class="cab" id="cab"><span class="cp o"><span class="in">'+titulo(CAPAS[ID]||['',D.titulo,''],86,'cqw',40)+'</span><img class="ar e" id="cabI" alt=""></span><span class="cabT"><small>'+(presencial?'Tema '+(Banco.tema.ordem||''):'Tema comentado')+D.selos.slice(1).map(s=>' · '+esc(s)).join('')+'</small><strong role="heading" aria-level="1">'+esc(D.titulo)+'</strong><span class="fr">'+D.frase+'</span></span><span class="et"><b id="cN"></b><span id="cF"></span><span class="ps" id="cP">'+'<u></u>'.repeat(5)+'</span></span></button><div class="col" id="colA"></div><div class="col" id="colB"></div><div class="pq" id="pqT"></div>';
 $('pqT').append($('pesq'));const id=document.createElement('button');id.type='button';id.className='ideia';id.textContent='Dar uma ideia';id.onclick=sugestao;$('pqT').append(id);
 $('cab').onclick=()=>{const f=falta();f?vai(f[0]):parte('rank')};
 C.addEventListener('click',x=>{const b=x.target.closest('[data-c]');if(!b)return;const k=b.dataset.c;
  if(k==='ler')proposta();else if(k.startsWith('v-'))toca(VIDEOS.find(v=>v.id===k.slice(2)));else if(k.startsWith('a-'))$('autores').children[+k.slice(2)].click();else if(k==='jogos')jogos();else if(k==='escrever')$('btEscr').click();else if(k==='gab'){if(b.tagName!=='A')aviso('O gabarito abre depois que você enviar a redação.')}else if(k!=='mapa')parte(k)});
 /* foto do aluno no alto, quando ele tem uma */
 let foto=prof?'/cadu-rosto.jpg':'';const ft=Banco.eu.foto;if(!prof&&ft&&!ft.startsWith('av:'))Banco.cliente().storage.from('avatares').createSignedUrl(ft,3600).then(({data})=>{if(data){foto=data.signedUrl;rosto()}}).catch(()=>{});
 const rosto=()=>{if(foto)$('xpAv').innerHTML='<img src="'+esc(foto)+'" alt="">'};
 let ant='';
 function pinta(){const G=lista(),h=g=>'<section class="p"><h2>'+g[0]+'</h2><div class="gd '+g[1]+'">'+g[2].filter(Boolean).map(c=>c.h).join('')+'</div></section>',A=G.slice(0,-2).map(h).join(''),B=G.slice(-2).map(h).join('');
  if(A+B!==ant){ant=A+B;$('colA').innerHTML=A;$('colB').innerHTML=B}
  const q=(k,v)=>{const e=C.querySelector('[data-c="'+k+'"]');if(e)e.classList.toggle('feita',!!v)},m=meu();
  q('ler',m.leu);VIDEOS.forEach(v=>q('v-'+v.id,Banco.visto(v.id)));q('caminhos',m.caminho);q('jogos',m.jogou);q('escrever',m.escreveu);q('aula',m.aula);
  D.autores.forEach((a,i)=>C.querySelector('[data-c="a-'+i+'"]').classList.toggle('meu',!!m.caminho&&D.caminhos[m.caminho].a===i));
  const K=['ler','ver','escolher','jogar','escrever'],n=K.filter(feita).length,f=falta();$('cN').textContent=n+' de 5 etapas';$('cF').textContent=f?FALTA[f[0]]:D.fim;[...$('cP').children].forEach((u,i)=>u.className=i<n?'o':'');
  const im=T+'enc'+n+'.webp';if(!$('cabI').src.endsWith(im))$('cabI').src=im;rosto()}
 return{pinta,vai:(n,alvo)=>{if(alvo==='caminhos')parte('caminhos');else if(alvo==='secRank'){if(Banco.quadro)parte('rank')}else if(alvo==='btEscr'){const e=C.querySelector('[data-c=escrever]');if(e){e.scrollIntoView({block:'center'});e.focus({preventScroll:true})}}}}}};
