/* Entrada nova. Abre por cima da página antiga, que continua inteira embaixo. Os dados vêm do banco (dados.js, só leitura).
   Professor: uma barra no alto escolhe por quem olhar. Aluno (x.aluno): abre direto na entrada dele, sem barra; se falhar ou demorar, x.falhou() mostra a página antiga.
   A chave entrada_aluno, na tabela chaves do banco, liga e desliga a entrada dos alunos na hora. */
import {monta,esc} from './entrada.js';
const guardado=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(_){}return null};
const marca=v=>guardado('en-volta',v?'1':null);
let el=null,RZ=0,ALUNOS=null;
const DEMORA=9000,VELHA=3e5;/* ms: desiste e mostra a página antiga; dados velhos, lê de novo */
/* ir(tela,{tema,curso,aula,como}) leva às telas de hoje: 'painel' ou uma tela de "Como o aluno vê"; x = o que a página de hoje empresta: sb, me, cursos, CASA_SEM, SALA_SEM, corrige() */
export async function abre(ir,x){
 if(el)return;const al=!!x.aluno;if(!al)marca(0);
 el=document.createElement('div');el.id='entradaNova';if(al)el.setAttribute('role','main');else el.setAttribute('role','dialog');el.setAttribute('aria-label',al?'Minha área':'Entrada nova');el.style.cssText='position:fixed;inset:0;z-index:250;overflow:auto;background:#0C0D0F;-webkit-overflow-scrolling:touch';
 /* casca isolada: o estilo da página de hoje não entra aqui, nem o daqui sai */
 const R=el.attachShadow({mode:'open'}),css=document.createElement('link'),cx=document.createElement('div'),av=document.createElement('p'),bar=document.createElement('div');cx.className='en';av.className='enAv';av.setAttribute('role','status');bar.className='enVs';css.rel='stylesheet';css.href='/entrada/entrada.css';
 const estilo=new Promise(s=>{css.onload=css.onerror=s});R.append(css,...(al?[]:[bar]),cx,av);document.body.append(el);const app=document.getElementById('app');if(al&&app)app.inert=true;
 const antes=document.body.style.overflow;document.body.style.overflow='hidden';
 let L=innerWidth,tA=0,D=null,vez=0,lido=0,quem=al?'eu':guardado('en-quem')||'novo-dourados';
 const some=()=>{if(!el)return;el.remove();el=null;document.body.style.overflow=antes;if(al&&app)app.inert=false;removeEventListener('pageshow',volta);document.removeEventListener('visibilitychange',volta);removeEventListener('popstate',some2);removeEventListener('keydown',tecla);removeEventListener('resize',gira)},
  some2=()=>{some();marca(0);ir('painel')},fecha=()=>{if(history.state&&history.state.en)history.back();else some2()},
  tecla=e=>{if(e.key==='Escape'&&el&&el.style.visibility!=='hidden')fecha()},
  volta=e=>{if(!el||document.hidden||el.style.visibility==='hidden')return;if((e.type==='pageshow'&&e.persisted)||(lido&&Date.now()-lido>VELHA))renova()},
  diz=t=>{av.textContent=t;av.classList.add('on');clearTimeout(tA);tA=setTimeout(()=>av.classList.remove('on'),3200)},
  gira=()=>{clearTimeout(RZ);RZ=setTimeout(()=>{if(!el||!D||innerWidth===L)return;L=innerWidth;const y=el.scrollTop;monta(cx,D,toca).then(()=>{if(el)el.scrollTop=y})},200)};
 if(al)x.fechar=some;
 const sai=u=>{if(!al)marca(1);location.href=u},pessoa=()=>{if(al)return{id:x.me.id,tipo:x.me.tipo,turma:x.me.turma_id,nome:x.me.nome,meu:true,boas:!x.me.boas_vindas_em};const N={'novo-dourados':['presencial','dourados'],'novo-cg':['presencial','campo-grande'],'novo-online':['online',null]}[quem];if(N)return{id:x.me.id,tipo:N[0],turma:N[1],nome:'Aluno',meu:true,novo:true,boas:true};const a=(ALUNOS||[]).find(a=>a.id===quem);return a?{id:a.id,tipo:a.tipo,turma:a.turma_id,nome:a.nome,meu:false,boas:!a.boas_vindas_em}:null};
 const como=()=>{const p=pessoa();return p&&p.tipo==='online'?'online':'pres'};
 function toca(a){const i=a.indexOf(':'),k=i<0?a:a.slice(0,i),v=a.slice(i+1);
  if(k==='topo')return el.scrollTo({top:0,behavior:'smooth'});
  if(k==='x')return diz(v);
  if(k==='r')return corrige(v);
  if(k==='cz')return aviso();
  if(k==='sair')return x.sair();
  if((k==='t'||k==='u')&&x.temaAntigo&&x.temaAntigo(+v))return;
  if(k==='t')return sai('/tema/?t='+v);
  if(k==='u')return sai('/tema/?t='+v+'#depois');
  if(k==='a')return sai('/aula/?p='+v);
  if(k==='p')return sai('/por-partes/#video-'+v);
  if(k==='pp')return sai('/por-partes/');
  const vai=(t,o)=>{if(al)return ir(t,o||{});some();marca(1);ir(t,{como:como(),...o})};
  if(k==='bv')return vai('inicio',{boas:1});
  if(k==='e')return vai('enviar',{tema:+v});
  if(k==='k')return vai('cursos',{curso:v});
  if(k==='c'){const [c,n]=v.split(':');return vai('cursos',{curso:c,aula:+n})}
  if(k==='v')return vai(v)}
 /* a correção abre na tela clara de sempre; ao fechar, a entrada volta no mesmo lugar */
 async function corrige(id){const r=D.redacoes&&D.redacoes.find(r=>String(r.id)===id);if(r)porCima(()=>x.corrige(r,r.tema?r.tema.titulo:r.proposta_tema||'Redação'))}
 /* esconde a entrada enquanto a correção (ou o jogo) está aberta; no celular do aluno, o voltar do aparelho fecha a correção */
 async function porCima(abre){const c=document.getElementById('corr'),e=el;if(!c)return;e.style.visibility='hidden';
  const jogo=()=>document.getElementById('jogoTela'),mostrou=()=>{if(el!==e)return;e.style.visibility='';document.body.style.overflow='hidden';if(al)renova()},pop=()=>{if(!c.hidden)x.fechaCorr()};
  const o=new MutationObserver(()=>{if(!c.hidden||jogo())return;o.disconnect();if(al){removeEventListener('popstate',pop);if(history.state&&history.state.co)history.back()}mostrou()});
  try{await abre();for(let i=0;i<50&&c.hidden&&!jogo()&&el===e;i++)await new Promise(s=>setTimeout(s,100))}catch(_){}
  if(el!==e)return;if(c.hidden&&!jogo()){e.style.visibility='';return}
  if(al&&!c.hidden){history.pushState({co:1},'',location.href);addEventListener('popstate',pop)}
  o.observe(c,{attributes:true,attributeFilter:['hidden']});o.observe(document.body,{childList:true})}
 /* o aviso do Caduzinho é o mesmo da página antiga, com o mesmo botão */
 function aviso(){const b=document.querySelector('#tpCont .czBt button');if(!b)return;const g=b.dataset.go2,q=b.dataset.cz;if(g)return toca('v:'+g);if(/^(correcao|nota|jogo)$/.test(q))return porCima(()=>b.click());b.click();if(q==='mapa')setTimeout(renova,400)}
 async function dados(p){const m=await import('./dados.js');const [d,a]=await Promise.all([m.le(x,p),al&&x.aviso?x.aviso().catch(()=>null):null]);
  if(a){d.cz=[a.tit,a.tx,a.bt,'cz']}
  if(al)d.fim+='<p class="rd rs">'+(x.instala()?'<button type="button" data-ac="v:inicio">Pôr o RedCadu na tela do celular</button>':'')+'<button type="button" data-ac="sair">Sair da conta</button></p>';
  return d}
 /* lê de novo sem apagar a tela; se não der, fica como estava */
 async function renova(){const eu=++vez;lido=Date.now();try{if(!await x.confere())return;x.rele();const d=await dados(pessoa());if(eu!==vez||!el)return;const y=el.scrollTop,xs=[...cx.querySelectorAll('.tr')].map(t=>t.scrollLeft);D=d;await monta(cx,D,toca);if(!el)return;el.scrollTop=y;[...cx.querySelectorAll('.tr')].forEach((t,i)=>{if(xs[i]!=null)t.scrollLeft=xs[i]})}catch(_){}}
 async function mostra(){const eu=++vez;D=null;if(!al)guardado('en-quem',quem);cx.className='en';cx.innerHTML='<p class="esp">Abrindo a entrada…</p>';el.scrollTop=0;
  const h=al&&setTimeout(()=>{if(eu===vez&&el){vez++;some();x.falhou()}},DEMORA);
  let d;try{if(quem==='exemplo')d=(await import('./exemplo.js')).D;else{if(!ALUNOS&&quem.length>20)await lista();let p=pessoa();if(!p){quem='novo-dourados';p=pessoa()}d=await dados(p)}}
  catch(e){if(eu!==vez||!el)return;if(al){clearTimeout(h);some();return x.falhou()}cx.innerHTML='<p class="esp">A entrada não abriu agora. Confira a internet.<br><button type="button">Tentar de novo</button></p>';cx.onclick=e=>{if(e.target.closest('button'))mostra()};return}
  if(eu!==vez||!el)return;await estilo;if(eu!==vez||!el)return;D=d;try{await monta(cx,D,toca)}catch(e){if(!al)throw e;clearTimeout(h);some();return x.falhou()}clearTimeout(h);lido=Date.now();if(al)x.pronta();else barra()}
 async function lista(){const {data}=await x.sb.from('perfis').select('id,nome,tipo,turma_id,boas_vindas_em').eq('papel','aluno').order('nome');ALUNOS=data||[]}
 function barra(){const op=(v,t)=>'<option value="'+esc(v)+'"'+(v===quem?' selected':'')+'>'+esc(t)+'</option>',cid=a=>a.tipo==='online'?'online':a.turma_id==='campo-grande'?'Campo Grande':'Dourados';
  bar.innerHTML='<label><span>Ver como</span><select aria-label="Ver a entrada como">'+op('novo-dourados','Aluno novo, Dourados')+op('novo-cg','Aluno novo, Campo Grande')+op('novo-online','Aluno novo, só online')+op('exemplo','Aluno de exemplo, tudo cheio')+(ALUNOS&&ALUNOS.length?'<optgroup label="Alunos">'+ALUNOS.map(a=>op(a.id,(a.nome||'Sem nome')+', '+cid(a))).join('')+'</optgroup>':'')+'</select></label><button type="button" aria-label="Voltar à página de hoje">Voltar<i style="font-style:normal"> à página de hoje</i></button>';
  bar.querySelector('select').onchange=e=>{quem=e.target.value;mostra()};bar.querySelector('button').onclick=fecha}
 if(al){addEventListener('resize',gira);addEventListener('pageshow',volta);document.addEventListener('visibilitychange',volta);return mostra()}
 history.pushState({en:1},'',location.href);addEventListener('popstate',some2);addEventListener('keydown',tecla);addEventListener('resize',gira);
 barra();lista().then(()=>{if(el)barra()}).catch(()=>{});await mostra();if(el&&bar.querySelector('button'))bar.querySelector('button').focus({preventScroll:true})}
