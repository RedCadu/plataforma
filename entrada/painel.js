/* Entrada nova, ainda só na conta do professor. Abre por cima da página de hoje, que continua inteira embaixo.
   Os dados vêm do banco (dados.js, só leitura). No alto o professor escolhe por quem olhar. */
import {monta,esc} from './entrada.js';
const guardado=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(_){}return null};
const marca=v=>guardado('en-volta',v?'1':null);
let el=null,RZ=0,ALUNOS=null;
/* ir(tela,{tema,curso,aula,como}) leva às telas de hoje: 'painel' ou uma tela de "Como o aluno vê"; x = o que a página de hoje empresta: sb, me, cursos, CASA_SEM, SALA_SEM, corrige() */
export async function abre(ir,x){
 if(el)return;marca(0);
 el=document.createElement('div');el.id='entradaNova';el.setAttribute('role','dialog');el.setAttribute('aria-label','Entrada nova, em teste');el.style.cssText='position:fixed;inset:0;z-index:250;overflow:auto;background:#0C0D0F;-webkit-overflow-scrolling:touch';
 /* casca isolada: o estilo da página de hoje não entra aqui, nem o daqui sai */
 const R=el.attachShadow({mode:'open'}),css=document.createElement('link'),cx=document.createElement('div'),av=document.createElement('p'),bar=document.createElement('div');cx.className='en';av.className='enAv';av.setAttribute('role','status');bar.className='enVs';css.rel='stylesheet';css.href='/entrada/entrada.css';
 const estilo=new Promise(s=>{css.onload=css.onerror=s});R.append(css,bar,cx,av);document.body.append(el);
 const antes=document.body.style.overflow;document.body.style.overflow='hidden';
 let L=innerWidth,tA=0,D=null,vez=0,quem=guardado('en-quem')||'novo-dourados';
 const some=()=>{if(!el)return;el.remove();el=null;document.body.style.overflow=antes;removeEventListener('popstate',some2);removeEventListener('keydown',tecla);removeEventListener('resize',gira)},
  some2=()=>{some();marca(0);ir('painel')},fecha=()=>{if(history.state&&history.state.en)history.back();else some2()},
  tecla=e=>{if(e.key==='Escape'&&el&&el.style.visibility!=='hidden')fecha()},
  diz=t=>{av.textContent=t;av.classList.add('on');clearTimeout(tA);tA=setTimeout(()=>av.classList.remove('on'),3200)},
  gira=()=>{clearTimeout(RZ);RZ=setTimeout(()=>{if(!el||!D||innerWidth===L)return;L=innerWidth;const y=el.scrollTop;monta(cx,D,toca).then(()=>{if(el)el.scrollTop=y})},200)};
 const sai=u=>{marca(1);location.href=u},pessoa=()=>{const N={'novo-dourados':['presencial','dourados'],'novo-cg':['presencial','campo-grande'],'novo-online':['online',null]}[quem];if(N)return{id:x.me.id,tipo:N[0],turma:N[1],nome:'Aluno',meu:true,novo:true};const a=(ALUNOS||[]).find(a=>a.id===quem);return a?{id:a.id,tipo:a.tipo,turma:a.turma_id,nome:a.nome,meu:false}:null};
 const como=()=>{const p=pessoa();return p&&p.tipo==='online'?'online':'pres'};
 function toca(a){const i=a.indexOf(':'),k=i<0?a:a.slice(0,i),v=a.slice(i+1);
  if(k==='topo')return el.scrollTo({top:0,behavior:'smooth'});
  if(k==='x')return diz(v);
  if(k==='r')return corrige(v);
  if(k==='t')return sai('/tema/?t='+v);
  if(k==='u')return sai('/tema/?t='+v+'#depois');
  if(k==='a')return sai('/aula/?p='+v);
  if(k==='p')return sai('/por-partes/#video-'+v);
  if(k==='pp')return sai('/por-partes/');
  const vai=(t,o)=>{some();marca(1);ir(t,{como:como(),...o})};
  if(k==='e')return vai('enviar',{tema:+v});
  if(k==='k')return vai('cursos',{curso:v});
  if(k==='c'){const [c,n]=v.split(':');return vai('cursos',{curso:c,aula:+n})}
  if(k==='v')return vai(v)}
 /* a correção abre na tela clara de sempre; ao fechar, a entrada volta no mesmo lugar */
 async function corrige(id){const r=D.redacoes&&D.redacoes.find(r=>String(r.id)===id),c=document.getElementById('corr');if(!r||!c)return;const e=el;e.style.visibility='hidden';
  const o=new MutationObserver(()=>{if(c.hidden){o.disconnect();if(el===e){e.style.visibility='';document.body.style.overflow='hidden'}}});await x.corrige(r,r.tema?r.tema.titulo:r.proposta_tema||'Redação').catch(()=>{});if(c.hidden){if(el===e)e.style.visibility='';return}o.observe(c,{attributes:true,attributeFilter:['hidden']})}
 async function mostra(){const eu=++vez;D=null;guardado('en-quem',quem);cx.className='en';cx.innerHTML='<p class="esp">Abrindo a entrada…</p>';el.scrollTop=0;
  let d;try{if(quem==='exemplo')d=(await import('./exemplo.js')).D;else{if(!ALUNOS&&quem.length>20)await lista();let p=pessoa();if(!p){quem='novo-dourados';p=pessoa()}d=await(await import('./dados.js')).le(x,p)}}
  catch(e){if(eu!==vez||!el)return;cx.innerHTML='<p class="esp">A entrada não abriu agora. Confira a internet.<br><button type="button">Tentar de novo</button></p>';cx.onclick=e=>{if(e.target.closest('button'))mostra()};return}
  if(eu!==vez||!el)return;await estilo;D=d;await monta(cx,D,toca);barra()}
 async function lista(){const {data}=await x.sb.from('perfis').select('id,nome,tipo,turma_id,teste').eq('papel','aluno').order('nome');ALUNOS=data||[]}
 function barra(){const op=(v,t)=>'<option value="'+esc(v)+'"'+(v===quem?' selected':'')+'>'+esc(t)+'</option>',cid=a=>a.tipo==='online'?'online':a.turma_id==='campo-grande'?'Campo Grande':'Dourados';
  bar.innerHTML='<label><span>Ver como</span><select aria-label="Ver a entrada como">'+op('novo-dourados','Aluno novo, Dourados')+op('novo-cg','Aluno novo, Campo Grande')+op('novo-online','Aluno novo, só online')+op('exemplo','Aluno de exemplo, tudo cheio')+(ALUNOS&&ALUNOS.length?'<optgroup label="Alunos">'+ALUNOS.map(a=>op(a.id,(a.nome||'Sem nome')+', '+cid(a))).join('')+'</optgroup>':'')+'</select></label><button type="button" aria-label="Voltar à página de hoje">Voltar<i style="font-style:normal"> à página de hoje</i></button>';
  bar.querySelector('select').onchange=e=>{quem=e.target.value;mostra()};bar.querySelector('button').onclick=fecha}
 history.pushState({en:1},'',location.href);addEventListener('popstate',some2);addEventListener('keydown',tecla);addEventListener('resize',gira);
 barra();lista().then(()=>{if(el)barra()}).catch(()=>{});await mostra();if(el&&bar.querySelector('button'))bar.querySelector('button').focus({preventScroll:true})}
