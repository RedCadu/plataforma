/* Entrada nova em teste, só na conta do professor. Abre por cima da página de hoje, que continua inteira embaixo.
   A aluna Ana é inventada: não lê nem grava nada no banco. */
import {monta} from './entrada.js';
import {CAPAS,CASA} from './capas.js';
/* [id, número, prova, nome, dia da aula em Dourados (2027)] */
const T=[[39,1,"ENEM","Moradia segura","02-24"],[61,2,"UFMS","Geração Z no trabalho","03-03"],[50,3,"UFGD","IA e deepfakes","03-10"],[40,4,"ENEM","Direito ao descanso","03-17"],[62,5,"UFMS","Solidão hiperconectada","03-24"],[56,6,"UEMS","Crise climática no Pantanal","03-31"],[41,7,"ENEM","Autismo na escola","04-07"],[63,8,"UFMS","Exposição infantil","04-14"],[51,9,"UFGD","Etarismo no trabalho","04-28"],[42,10,"ENEM","Leitura entre jovens","05-05"],[69,11,"UFMS","Algoritmos e consumo","05-12"],[57,12,"UEMS","Ecoturismo em MS","05-19"],[43,13,"ENEM","Apostas e famílias","06-02"],[65,14,"UFMS","Ultraprocessados","06-09"],[52,15,"UFGD","Celular na escola","06-16"],[44,16,"ENEM","Permanência escolar","06-23"],[66,17,"UFMS","Capacitismo","06-30"],[58,18,"UEMS","Povos indígenas em MS","07-07"],[45,19,"ENEM","Crianças hiperconectadas","07-14"],[67,20,"UFMS","Cigarro eletrônico","07-28"],[53,21,"UFGD","Doação de sangue e órgãos","08-04"],[46,22,"ENEM","Agricultura familiar","08-11"],[68,23,"UFMS","Cirurgia plástica jovem","08-18"],[59,24,"UEMS","Celulose em MS","09-01"],[47,25,"ENEM","População em situação de rua","09-08"],[64,26,"UFMS","Apostas e finanças","09-15"],[54,27,"UFGD","Professor e IA","09-22"],[48,28,"ENEM","Mobilidade acessível","09-29"],[55,33,"UFGD","Arte periférica","10-06"],[60,30,"UEMS","Polarização na escola","10-20"],[49,31,"ENEM","Trabalhadoras domésticas","10-27"],[71,32,"UFMS","Fast fashion","11-03"],[70,29,"UFMS","Desinformação","11-10"]];
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],dia=d=>{const [m,x]=d.split('-');return +x+' de '+MES[m-1]};
/* temas para casa: quantos abrem em cada semana (CASA_SEM, do index.html) e o dia dela em Dourados. No exemplo, os quatro primeiros já estão abertos */
const CS=[1,1,3,2,2,3,2,3,1,3,2,3,3,1,2,3,3,2,3,3,3,2,2,3,3,3,1,3,2,3,2,2,2,1,2,2,1,2,2,2,1],CD=CS.flatMap((n,w)=>Array(n).fill(new Date(Date.UTC(2027,1,24+7*w)).toISOString().slice(5,10)));
const AU=[['cortico','Aluísio','Azevedo','O Cortiço'],['carolina','Carolina Maria de','Jesus','Quarto de Despejo'],['cidade','Constituição','Federal','Política urbana'],['milton','Milton','Santos','O Espaço do Cidadão'],['dimenstein','Gilberto','Dimenstein','O Cidadão de Papel'],['krenak','Ailton','Krenak','Ideias para Adiar o Fim do Mundo']];
const video=(id,t,f,o,r,pc)=>({tipo:'video',t,f,img:'/por-partes/i/o_'+o+'.webp',pc,rot:[r,'Vídeo do Por Partes'],ac:'p:'+id});
const red=(t,f,n,a,b,ac)=>({tipo:'redacao',t,f,img:'/entrada/i/folha-'+n+'.webp',rot:[a,b],ac});
const D={nome:'Ana',
 menu:[['topo','Minha área',1],['v:cursos','Cursos'],['v:ltemas','Temas'],['pp','Por Partes'],['v:enviar','Enviar'],['v:minhas','Redações'],['v:mentoria','Agenda']],
 baixo:[['topo','Minha área','inicio'],['v:ltemas','Temas','temas'],['v:enviar','Enviar','enviar'],['v:minhas','Redações','red'],['v:mentoria','Agenda','ag']],
 extra:'<button type="button" class="vt" data-ac="fecha">Voltar à página de hoje</button>',
 topo:{t:CAPAS[39],img:'/tema/39/i/enc5.webp',sel:'ENEM · quarta, 24 de fevereiro',frase:'Caminhos para garantir o direito à moradia segura às populações periféricas diante dos desastres climáticos no Brasil',ac:'t:39',ac2:'v:enviar'},
 cz:['Falta só a redação da semana.','Bora entregar?','Entregar','v:enviar'],
 fileiras:[{nome:'Continue de onde parou',itens:[video('isso',['Isso é um problema.','Isso','o quê?'],'g','gaveta','Isso o quê?',62),{id:21,f:'w',pc:80,rot:['Gênero na política','4 de 5 etapas'],ac:'t:21'},video('citou',['Citou o','Autor','e daí?'],'o','livro','Citou o autor. E daí?',25),{t:['Para que servem os textos','Motivadores','na prova do ENEM'],f:'g',img:'/aula/enem-3/i/enc5.webp',pc:40,rot:['Aula 3 do curso ENEM','2 de 5 etapas'],ac:'a:enem-3'},video('quem',['Conscientizar','Quem?','diga quem age'],'w','carteira','Conscientizar quem?',15)]},
  {nome:'Suas redações',todos:'Ver todas',mais:'v:minhas',itens:[red(['Consumo sustentável','840','corrigida'],'g',1,'Com áudio do Cadu','20 de fevereiro','r'),red(['Sedentarismo','760','corrigida'],'w',2,'Com áudio do Cadu','12 de fevereiro','r'),red(['Saúde como mercadoria','Na fila','de correção'],'o',3,'Enviada','22 de fevereiro','r')]},
  {nome:'Temas',sub:'um por semana, na ordem das aulas',mais:'v:ltemas',itens:T.map((t,i)=>({id:t[0],nome:t[3],rot:['Tema '+t[1]+' · '+t[2],i?'Abre em '+dia(t[4]):'Aberto agora'],trava:i>0,ac:'t:'+t[0]}))},
  {nome:'Temas para casa',mais:'v:ltemas',itens:CASA.map((c,i)=>({id:c[0],nome:c[2],rot:['Tema '+(i+1)+' · '+c[1],i<4?'Aberto agora':'Abre em '+dia(CD[i])],trava:i>3,ac:'t:'+c[0]}))},
  {nome:'Repertório',sub:'para moradia segura',itens:AU.map((a,i)=>({tipo:'autor',t:[a[1],a[2],a[3]],f:i%2?'w':'g',img:'/tema/39/i/'+a[0]+'.webp',rot:[a[1]+' '+a[2],a[3]],ac:'u'}))}]};
const marca=v=>{try{v?sessionStorage.setItem('en-volta','1'):sessionStorage.removeItem('en-volta')}catch(_){}};
let el=null,RZ=0;
/* ir(tela) leva às telas de hoje: 'painel' ou uma tela de "Como o aluno vê" */
export async function abre(ir){
 if(el)return;marca(0);
 el=document.createElement('div');el.id='entradaNova';el.setAttribute('role','dialog');el.setAttribute('aria-label','Entrada nova, em teste');el.style.cssText='position:fixed;inset:0;z-index:250;overflow:auto;background:#0C0D0F;-webkit-overflow-scrolling:touch';
 /* casca isolada: o estilo da página de hoje não entra aqui, nem o daqui sai */
 const R=el.attachShadow({mode:'open'}),css=document.createElement('link'),cx=document.createElement('div'),av=document.createElement('p');cx.className='en';av.className='enAv';av.setAttribute('role','status');css.rel='stylesheet';css.href='/entrada/entrada.css';
 const estilo=new Promise(s=>{css.onload=css.onerror=s});R.append(css,cx,av);document.body.append(el);
 const antes=document.body.style.overflow;document.body.style.overflow='hidden';
 let L=innerWidth,tA=0;
 const some=()=>{if(!el)return;el.remove();el=null;document.body.style.overflow=antes;removeEventListener('popstate',some2);removeEventListener('keydown',tecla);removeEventListener('resize',gira)},
  some2=()=>{some();marca(0);ir('painel')},fecha=()=>{if(history.state&&history.state.en)history.back();else some2()},
  tecla=e=>{if(e.key==='Escape')fecha()},
  diz=t=>{av.textContent=t;av.classList.add('on');clearTimeout(tA);tA=setTimeout(()=>av.classList.remove('on'),3200)},
  gira=()=>{clearTimeout(RZ);RZ=setTimeout(()=>{if(!el||innerWidth===L)return;L=innerWidth;const y=el.scrollTop;monta(cx,D,toca).then(()=>{if(el)el.scrollTop=y})},200)};
 const sai=u=>{marca(1);location.href=u};
 function toca(a){const i=a.indexOf(':'),k=i<0?a:a.slice(0,i),x=a.slice(i+1);
  if(k==='fecha')return fecha();
  if(k==='topo')return el.scrollTo({top:0,behavior:'smooth'});
  if(k==='r')return diz('Redação de exemplo. Aqui o aluno abre a correção com o seu áudio.');
  if(k==='t')return sai('/tema/?t='+x);
  if(k==='u')return sai('/tema/?t=39#depois');
  if(k==='a')return sai('/aula/?p='+x);
  if(k==='p')return sai('/por-partes/#video-'+x);
  if(k==='pp')return sai('/por-partes/');
  if(k==='v'){some();marca(1);ir(x)}}
 history.pushState({en:1},'',location.href);addEventListener('popstate',some2);addEventListener('keydown',tecla);addEventListener('resize',gira);
 await estilo;await monta(cx,D,toca);const v=cx.querySelector('.vt');if(v)v.focus({preventScroll:true})}
