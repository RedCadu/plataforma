/* Entrada nova: lê o banco e devolve os dados prontos para o desenho (entrada.js). Só lê, não grava nada.
   quem = {id,tipo:'presencial'|'online',turma,nome,meu,novo}. meu: é a conta de quem está logado (só nela o banco mostra vídeos e marcas de tema). novo: aluno recém-chegado, com os cursos de praxe. boas: ainda não viu o vídeo de boas-vindas. */
import {CAPAS,CASA} from './capas.js';
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],SEMANA=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
const dia=d=>(+d.slice(8,10)===1?'1º':+d.slice(8,10))+' de '+MES[+d.slice(5,7)-1],diaS=d=>SEMANA[new Date(d.slice(0,10)+'T12:00:00Z').getUTCDay()]+', '+dia(d),local=x=>{const d=new Date(x);return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const SALA={39:'ENEM',61:'UFMS',50:'UFGD',40:'ENEM',62:'UFMS',56:'UEMS',41:'ENEM',63:'UFMS',51:'UFGD',42:'ENEM',69:'UFMS',57:'UEMS',43:'ENEM',65:'UFMS',52:'UFGD',44:'ENEM',66:'UFMS',58:'UEMS',45:'ENEM',67:'UFMS',53:'UFGD',46:'ENEM',68:'UFMS',59:'UEMS',47:'ENEM',64:'UFMS',54:'UFGD',48:'ENEM',55:'UFGD',60:'UEMS',49:'ENEM',71:'UFMS',70:'UFMS'};
/* vídeos do Por Partes: título em três alturas, fundo e objeto */
const VID={metade:[['Você leu só','Metade','do tema'],'w','oculos','Você leu só metade do tema'],isso:[['Isso é um problema.','Isso','o quê?'],'g','gaveta','Isso o quê?'],citou:[['Citou o','Autor','e daí?'],'o','livro','Citou o autor. E daí?'],ademais:[['O conectivo','Ademais','não salva o texto'],'w','mochila','O “ademais” não salva'],quem:[['Conscientizar','Quem?','diga quem age'],'w','carteira','Conscientizar quem?'],virgula:[['Respirou?','Não é','vírgula'],'g','escada','Respirou? Não é vírgula']};
/* cursos: título em três alturas, arte (pasta em /aula/) e nome curto */
const CUR={enem:[['Curso','ENEM'],'enem-1','ENEM'],fapec:[['Curso','UFMS','e PASSE'],'ufms-1','UFMS'],ufgd:[['Curso','UFGD'],'ufgd-1','UFGD'],uems:[['Curso','UEMS'],'uems-1','UEMS'],unirv:[['Curso','Uni-RV'],'unirv-4','Uni-RV'],
 'analise-enem':[['Análise de textos','ENEM'],'enem-46','Análise ENEM'],'enem-l':[['ENEM','Linguagens'],'enem-41','ENEM Linguagens'],'analise-vest':[['Análise de textos','Vestibular'],'ufgd-20','Análise vestibular'],
 carta:[['Gênero','Carta'],'enem-23','Carta'],'carta-aberta':[['Carta','Aberta'],'enem-20','Carta aberta'],'carta-solicitacao':[['Carta de','Solicitação'],'uems-5','Carta de solicitação'],artigo:[['Artigo de','Opinião'],'ufms-21','Artigo de opinião'],narracao:[['Gênero','Narração'],'ufgd-21','Narração'],
 comentario:[['Comentário','Crítico'],'ufms-36','Comentário crítico'],'comentario-rede':[['Comentário de','Rede social'],'ufgd-2','Comentário de rede social'],resposta:[['Resposta','Argumentativa'],'ufms-3','Resposta argumentativa'],'resposta-interpretativa':[['Resposta','Interpretativa'],'ufms-5','Resposta interpretativa'],
 unioeste:[['Curso','Unioeste'],'enem-10','Unioeste'],espcex:[['Curso','EsPCEx'],'ufms-23','EsPCEx'],unesp:[['Curso','UNESP'],'enem-40','UNESP'],ufpr:[['Curso','UFPR'],'enem-34','UFPR'],uepg:[['PSS e vestibular','UEPG'],'ufms-41','UEPG'],unicentro:[['PAC e vestibular','Unicentro'],'enem-21','Unicentro']};
const FONTE=c=>c==='uems'?'fapec':c;/* o curso da UEMS usa as aulas da mesma banca */
const PG=(c,id)=>c==='enem'&&id>=2&&id<=48?'enem-'+(id-1):c==='ufgd'&&id>=105&&id<=127?'ufgd-'+(id-104):c==='fapec'&&id>=128&&id<=175?'ufms-'+(id-127):c==='uems'&&id>=128&&id<=175?'uems-'+(id-127):c==='unirv'&&id>=177&&id<=180?'unirv-'+(id-176):null;
const curto=(t,n)=>{t=String(t||'').trim();if(t.length<=n)return t;const c=t.slice(0,n);return c.slice(0,c.lastIndexOf(' ')>n*.5?c.lastIndexOf(' '):n)+'…'};
/* a primeira letra cai para minúscula no meio da frase, menos em sigla */
const meio=s=>/^\p{Lu}(\p{Lu}|\p{Ll}*\p{Lu}| )/u.test(s)?s:s[0].toLowerCase()+s.slice(1);
/* nome do autor ou da obra em duas alturas; o que vem antes da última palavra pode quebrar em duas linhas */
export function autor(a){const P=a.split(' ');if(P.length<2)return['',a];const g=P.pop();let p=P.join(' ');if(p.length>17){let k=0,m=1e9;for(let i=1;i<P.length;i++){const x=Math.max(P.slice(0,i).join(' ').length,P.slice(i).join(' ').length);if(x<m){m=x;k=i}}if(k)p=P.slice(0,k).join(' ')+'|'+P.slice(k).join(' ')}return[p,g]}
function aulaCapa(c,a,i){const cur=(CUR[c]||[[],'enem-1',c])[2],pg=PG(c,a.id),m=/^((?:Aula|Parte|Questão) \d+)(?: · (.+))?$/.exec(a.titulo||''),b=String(a.bloco||'').split(' · ')[0],ge=!b||/^(Aulas|Questões|Fundamentos|Módulo|Teoria|Prática|Primeiro|Segundo|Comece)/.test(b);let t;
 if(m)t=[ge&&!/^Módulo/.test(b)?cur:b,m[1],m[2]&&m[2].length<=26?m[2]:''];else{const y=(a.titulo||'').replace(/ · .*$/,'');if(!/ /.test(y))t=[ge?cur:b,y,''];else if(y.length<=26){const k=/^(.+) (\S+ \d+)$/.exec(y);t=k?[k[1],k[2],'']:[...autor(y),'']}else t=ge?[cur,y.split(' ')[0],'']:[...autor(b),'']}
 return{t,f:i%2?'w':'g',img:'/aula/'+(pg||'enem-'+(a.id*7%47+1))+'/i/enc5.webp',nome:a.titulo,pg}}
const cache=new Map(),texto=u=>{if(!cache.has(u))cache.set(u,fetch(u).then(r=>r.ok?r.text():'').catch(()=>''));return cache.get(u)};
async function autores(id){const m=/const AUTORES=(\[[\s\S]*?\]);\n/.exec(await texto('/tema/'+id+'/dados.js'));if(!m)return[];try{return Function('return '+m[1])()}catch(_){return[]}}
const videosDo=async id=>{const m=/\bvideos:\[([^\]]*)\]/.exec(await texto('/tema/'+id+'/dados.js'));return m?m[1].replace(/['"\s]/g,'').split(','):[]};

export async function le(x,quem){
 const {sb,cursos,CASA_SEM,SALA_SEM}=x,pres=quem.tipo!=='online',hoje=x.hoje||local(Date.now()),id=quem.id,q=async(p,v)=>{const r=await p;if(r.error)throw r.error;return r.data??v},nada=Promise.resolve([]);
 const [R,L,PAC,T,TP,AP,AG,SL,PR,AA,VI,VP,TC,PT,BN]=await Promise.all([
  quem.novo?nada:q(sb.from('redacoes').select('*,tema:temas(titulo,curto),correcao:correcoes(nota_total,corrigida_em)').eq('aluno_id',id).order('enviada_em',{ascending:false}),[]),
  quem.novo?nada:q(sb.from('liberacoes').select('curso_id,plano,liberado_em').eq('aluno_id',id),[]),
  quem.novo?nada:q(sb.from('pacotes').select('total,inicio').eq('aluno_id',id).order('id').limit(1),[]),
  q(sb.from('temas').select('id,curso_id,ordem,curto,titulo,publicado').in('curso_id',['p-2027','p-casa']).order('ordem'),[]),
  q(sb.from('tema_paginas').select('tema_id,liberada').eq('liberada',true),[]),
  q(sb.from('aula_paginas').select('pagina,liberada').eq('liberada',true),[]),
  pres?q(sb.from('agenda_eventos').select('data,turma,tipo,titulo').in('turma',['dourados','campo-grande','todas']).order('data'),[]):nada,
  pres?q(sb.rpc('cronograma_sala'),[]):nada,
  quem.novo?nada:q(sb.from('progresso').select('aula_id,assistida_em').eq('aluno_id',id),[]),
  quem.novo?nada:q(sb.from('aula_aluno').select('pagina,caminho,leu,jogou,tarefa,mudou_em').eq('aluno_id',id),[]),
  quem.meu?q(sb.from('pp_marcas').select('video').eq('aluno_id',id).eq('tipo','visto'),[]):nada,
  quem.meu?q(sb.from('video_ponto').select('video,seg,dur,mudou_em').eq('aluno_id',id),[]):nada,
  quem.meu?q(sb.rpc('temas_comecados'),[]):nada,
  quem.meu&&!quem.novo?q(sb.rpc('minhas_partes'),{}).catch(()=>({})):Promise.resolve({}),
  q(sb.from('banners').select('*').eq('ativo',true).order('fixo',{ascending:false}).order('id',{ascending:false}),[]).catch(()=>[])]);
 const pac=quem.novo&&pres?{total:140,inicio:'2026-12-25'}:PAC[0]||null;
 /* cursos da pessoa, com a mesma regra da página de hoje */
 const lib=new Map(L.map(l=>[l.curso_id,l]));
 if(quem.novo)(pres?['enem','fapec','ufgd']:['enem']).forEach(c=>lib.set(c,{curso_id:c,plano:'master',liberado_em:hoje}));
 else if(pres&&!pac)cursos.forEach(c=>{if(c.id!=='uems'&&!lib.has(c.id))lib.set(c.id,{curso_id:c.id,plano:'master'})});
 const MC=cursos.filter(c=>c.grupo==='online'&&lib.has(c.id)&&CUR[c.id]),ids=MC.map(c=>c.id),fontes=[...new Set(ids.map(FONTE))];
 const [AU,TX]=await Promise.all([fontes.length?q(sb.from('aulas').select('id,curso_id,bloco,titulo,duracao,ordem').in('curso_id',fontes).order('ordem'),[]):[],
  !pres&&ids.length?q(sb.from('tema_cursos').select('curso_id,nivel,libera_em,tema:temas(id,titulo,curto,ordem,publicado,etiquetas)').in('curso_id',ids).neq('nivel','presencial'),[]):[]]);
 const aulas=c=>AU.filter(a=>a.curso_id===FONTE(c)).sort((a,b)=>(a.ordem||0)-(b.ordem||0)||a.id-b.id),viu=new Map(PR.map(p=>[p.aula_id,p.assistida_em])),pgAb=new Set(AP.map(p=>p.pagina));
 const visto=new Set(VI.map(v=>v.video)),ponto=new Map(VP.map(v=>[v.video,v])),pct=p=>Math.max(4,Math.min(96,Math.round(100*p.seg/p.dur))),meioV=p=>p&&p.seg>=5&&p.seg<p.dur*.92;
 const st={};for(const r of R)if(r.tema_id&&st[r.tema_id]!=='corrigida')st[r.tema_id]=r.status;
 const feito=t=>st[t]==='corrigida'?'Redação corrigida':st[t]?'Redação enviada':'',nomeT=t=>(CASA.find(c=>c[0]===+t.id)||[])[2]||t.curto||t.titulo;
 /* calendário da turma: que dia cada tema de sala e de casa entra */
 const dS={},dC={};if(pres){const tur=quem.turma==='campo-grande'?'campo-grande':'dourados';let n=0,a=0,c=0;for(const e of AG){if(e.turma!==tur&&e.turma!=='todas')continue;const au=/^aula/.test(e.tipo);if(/^aula zero$/i.test((e.titulo||'').trim())||(!au&&!/^simulado/.test(e.tipo)))continue;for(let i=CASA_SEM[n++]||0;i--;)dC[++c]=e.data;if(au&&a<SALA_SEM.length)dS[SALA_SEM[a++]]=e.data}}
 const abre=d=>d&&d>hoje?'Abre em '+dia(d):'Abre em breve',marcaT=new Map(TC.map(t=>[+t.id,t]));
 const passos=async i=>{const m=marcaT.get(+i),v=(await videosDo(i)).some(k=>visto.has(k));return[m&&m.leu,v,m&&m.caminho,m&&m.jogou,!!st[i]].filter(Boolean).length};
 const F=[],aberto=new Set();let topo=null,rep=null,cz=null;
 const fSala=[],fCasa=[],fOn=[];
 if(pres){
  const S=SL.filter(t=>CAPAS[t.id]).sort((a,b)=>(dS[a.ordem]||'9').localeCompare(dS[b.ordem]||'9')||a.ordem-b.ordem);
  S.forEach((t,i)=>{if(t.publicado)aberto.add(+t.id);const f=feito(t.id);fSala.push({id:t.id,nome:t.curto||t.titulo,rot:['Tema '+(i+1)+' · '+(SALA[t.id]||''),t.publicado?f||'Aberto':abre(dS[t.ordem])],trava:!t.publicado,ac:t.publicado?'t:'+t.id:'x:'+abre(dS[t.ordem])+'.'})});
  /* tema da semana: o último que já abriu e já teve a aula; se nenhuma aula passou, o primeiro aberto */
  const ab=S.filter(t=>t.publicado),h=ab.filter(t=>(dS[t.ordem]||'9')<=hoje).pop()||ab[0];
  if(h){const d=dS[h.ordem];rep=h;topo={t:CAPAS[h.id],img:'/tema/'+h.id+'/i/enc5.webp',tag:'Tema da semana',sel:(SALA[h.id]||'')+(d?' · '+diaS(d):''),frase:h.titulo,bt:'Abrir o tema',ac:'t:'+h.id,ac2:'e:'+h.id};fSala.ini=S.indexOf(h)}
  const casa=T.filter(t=>t.curso_id==='p-casa'&&t.publicado&&CAPAS[t.id]),lb=new Set(TP.map(p=>+p.tema_id));
  casa.forEach((t,i)=>{const o=lb.has(+t.id),d=dC[t.ordem],f=feito(t.id);if(o)aberto.add(+t.id);const c=CASA.find(c=>c[0]===+t.id);fCasa.push({id:t.id,nome:nomeT(t),rot:['Tema '+(i+1)+(c?' · '+c[1]:''),o?f||'Aberto':abre(d)],trava:!o,ac:o?'t:'+t.id:'x:'+abre(d)+'.'})});
  let k=-1;casa.forEach((t,i)=>{if(lb.has(+t.id)&&(dC[t.ordem]||'9')<=hoje)k=i});if(k>0){const d=dC[casa[k].ordem];fCasa.ini=casa.findIndex(t=>dC[t.ordem]===d)}
  if(!h){const d=Object.values(dS).sort().find(d=>d>=hoje);topo={t:VID.metade[0],img:'/por-partes/i/o_oculos.webp',v:1,tag:'Comece por aqui',sel:'vídeo do Por Partes',frase:(d?'O primeiro tema abre em '+dia(d)+'. Enquanto isso, veja':'Veja')+' o erro que mais derruba redação boa: ler só metade da frase-tema.',bt:'Ver o vídeo',ac:'p:metade',bt2:'Ver a agenda',ac2:'v:mentoria'}}
 }else{
  /* só do online: um tema por semana em cada curso, contando do dia em que o curso abriu */
  for(const c of MC){const l=lib.get(c.id),pl=l.plano,P=PT[c.id],bo=P&&P.temas||{},ini=local(l.liberado_em||Date.now()),D=TX.filter(y=>y.curso_id===c.id&&y.tema&&(y.tema.publicado||c.id==='uems')&&CAPAS[y.tema.id]).sort((a,b)=>(a.tema.ordem||0)-(b.tema.ordem||0));
   const no=y=>pl==='master'||(pl==='premium'&&y.nivel==='premium'),meus=D.filter(no),I=[],sem=Math.max(0,Math.floor((Date.parse(hoje)-Date.parse(ini))/6048e5));
   meus.forEach((y,i)=>{const t=y.tema,ok=!bo[t.id]&&(!y.libera_em||y.libera_em<=hoje),d=new Date(Date.parse(ini)+6048e5*i).toISOString().slice(0,10),q2=ok?feito(t.id)||(i===sem?'Tema desta semana':'Semana de '+dia(d)):y.libera_em&&y.libera_em>hoje?'Abre em '+dia(y.libera_em):'Abre em breve';if(ok)aberto.add(+t.id);
    I.push({id:t.id,nome:nomeT(t),rot:['Tema '+(i+1)+' · '+nomeT(t),q2],trava:!ok,ac:ok?'t:'+t.id:'x:'+q2+'.'});if(ok&&!topo&&i===Math.min(sem,meus.length-1)){rep=t;topo={t:CAPAS[t.id],img:'/tema/'+t.id+'/i/enc5.webp',tag:'Tema da semana',sel:CUR[c.id][2]+' · semana '+(i+1),frase:t.titulo,bt:'Abrir o tema',ac:'t:'+t.id,ac2:'e:'+t.id}}});
   I.ini=Math.min(sem,meus.length-1);D.filter(y=>!no(y)).forEach(y=>I.push({id:y.tema.id,nome:nomeT(y.tema),rot:[nomeT(y.tema),'No plano '+(y.nivel==='premium'?'Premium':'Master')],trava:1,ac:'x:Este tema faz parte do plano '+(y.nivel==='premium'?'Premium':'Master')+'.'}));
   if(I.length)fOn.push({nome:'Temas para '+CUR[c.id][2],sub:meus.length?'um por semana, desde a sua matrícula':'',itens:I,ini:I.ini})}
 }
 /* aulas dos cursos: a próxima de cada um */
 const pv={},cont=[];
 for(const c of MC){const A=aulas(c.id),tr=new Set(((PT[c.id]||{}).aulas||[]).map(a=>a.id)),n=A.filter(a=>viu.has(a.id)).length,px=A.find(a=>!viu.has(a.id)&&!tr.has(a.id));pv[c.id]={A,n,px,tr};
  const lnk=(k,a)=>k.pg&&pgAb.has(k.pg)?'a:'+k.pg:'c:'+c.id+':'+a.id,tem=a=>cont.some(y=>y.px===a.id),nm=a=>CUR[c.id][2]+' · '+curto(a.titulo,30);let par=0;
  for(const a of A){const p=ponto.get('aula'+a.id);if(!meioV(p)||viu.has(a.id)||tr.has(a.id))continue;par=1;if(tem(a))continue;const k=aulaCapa(c.id,a,A.indexOf(a));cont.push({px:a.id,q:p.mudou_em,...k,pc:pct(p),play:1,rot:[nm(a),'Volta aos '+tempo(p.seg)],ac:lnk(k,a)})}
  if(px&&n&&!par&&!tem(px)){const k=aulaCapa(c.id,px,A.indexOf(px));cont.push({px:px.id,q:A.map(a=>viu.get(a.id)).filter(Boolean).sort().pop()||'',...k,pc:Math.round(100*n/A.length),play:1,rot:[nm(px),n+' de '+A.length+' aulas vistas'],ac:lnk(k,px)})}}
 for(const [k,p] of ponto)if(VID[k]&&!visto.has(k)&&meioV(p)){const v=VID[k];cont.push({q:p.mudou_em,tipo:'video',t:v[0],f:v[1],img:'/por-partes/i/o_'+v[2]+'.webp',pc:pct(p),rot:[v[3],'Volta aos '+tempo(p.seg)],ac:'p:'+k})}
 const ini=TC.filter(t=>aberto.has(+t.id)&&CAPAS[t.id]).slice(0,8),np=await Promise.all(ini.map(t=>passos(t.id)));
 ini.forEach((t,i)=>{if(np[i]>0&&np[i]<5)cont.push({q:t.quando||'',id:+t.id,pc:np[i]*20,rot:[nomeT(T.find(y=>+y.id===+t.id)||(TX.find(y=>y.tema&&+y.tema.id===+t.id)||{}).tema||{titulo:''}),np[i]+' de 5 etapas'],ac:'t:'+t.id})});
 cont.sort((a,b)=>String(b.q).localeCompare(String(a.q)));
 const vd=(k,s)=>{const v=VID[k];return{tipo:'video',t:v[0],f:v[1],img:'/por-partes/i/o_'+v[2]+'.webp',rot:[v[3],s],ac:'p:'+k}},novos=Object.keys(VID).filter(k=>!visto.has(k)&&!meioV(ponto.get(k)));
 const prim=MC.map(c=>[c.id,pv[c.id]]).find(([,p])=>p.px);
 const cAula=(c,a,i,r2)=>{const k=aulaCapa(c,a,i);return{...k,play:1,rot:[curto(a.titulo,34),r2],ac:k.pg&&pgAb.has(k.pg)?'a:'+k.pg:'c:'+c+':'+a.id}};
 if(!topo){if(prim){const [c,p]=prim,i=p.A.indexOf(p.px),k=aulaCapa(c,p.px,i);topo={t:k.t,img:k.img,tag:p.n?'Sua próxima aula':'Comece por aqui',sel:'Curso '+CUR[c][2],frase:(p.px.bloco?p.px.bloco+'. ':'')+(p.px.duracao?'A aula tem '+dura(p.px.duracao)+'.':''),bt:'Assistir',ac:k.pg&&pgAb.has(k.pg)?'a:'+k.pg:'c:'+c+':'+p.px.id,ac2:'v:enviar'}}
  else topo={t:VID.metade[0],img:'/por-partes/i/o_oculos.webp',v:1,tag:'Comece por aqui',sel:'vídeo do Por Partes',frase:MC.length?'Veja o erro que mais derruba redação boa: ler só metade da frase-tema.':'O seu curso aparece aqui assim que for liberado. Se você tem um código de turma, use em Cursos.',bt:'Ver o vídeo',ac:'p:metade',bt2:MC.length?'Enviar redação':'Usar o código',ac2:MC.length?'v:enviar':'v:cursos'}}
 /* o que chama primeiro */
 const nova=R.find(r=>r.status==='corrigida'&&(r.audio_path||(r.audios||[]).length)&&!r.audio_ouvido_em),fila=R.filter(r=>r.status!=='corrigida').length;
 if(nova)cz=['Sua correção chegou.','Tem áudio do Cadu para você.','Ouvir','r:'+nova.id];
 else if(rep&&!st[rep.id])cz=['Falta só a redação da semana.','Bora entregar?','Entregar','e:'+rep.id];
 else if(fila)cz=[fila===1?'Sua redação está com o professor.':'Suas '+fila+' redações estão com o professor.','A correção aparece aqui.','Ver','v:minhas'];
 else if(!R.length)cz=['Que bom ter você aqui.','A primeira redação pode ser de qualquer tema.','Enviar','v:enviar'];
 /* fileiras */
 if(cont.length){const n=novos[0];F.push({nome:'Continue de onde parou',itens:cont.slice(0,10).concat(n&&quem.meu?[vd(n,'Vídeo que você ainda não viu')]:[])})}
 else F.push({nome:'Comece por aqui',sub:'vídeos curtos do Por Partes',mais:'pp',itens:novos.slice(topo.v?1:0,topo.v?5:4).map(k=>vd(k,'Vídeo do Por Partes')).concat(prim&&!/^c:|^a:/.test(topo.ac)?[cAula(prim[0],prim[1].px,prim[1].A.indexOf(prim[1].px),'Primeira aula do curso '+CUR[prim[0]][2])]:[])});
 const us=pac?R.filter(r=>new Date(r.enviada_em)>=new Date(pac.inicio)).length:0,rest=pac?Math.max(0,pac.total-us):null;
 /* quem ainda não viu o vídeo de boas-vindas começa por ele */
 if(quem.boas)F[0].itens.unshift({tipo:'video',t:['Vídeo de','Boas-vindas','do Cadu'],f:'o',img:'/caduzinho/joinha.webp',rot:['Boas-vindas','Como tudo funciona'],ac:'bv'});
 /* recados do professor, com a regra da página antiga: o que tem menos de uma semana sobe para o alto */
 const rec=BN.filter(b=>(!b.inicio||b.inicio<=hoje)&&(!b.valido_ate||b.valido_ate>=hoje)&&(!b.turma_id||b.turma_id===quem.turma)).slice(0,4),nv=b=>b.inicio&&Date.parse(hoje)-Date.parse(b.inicio)<6048e5;
 F.push({nome:'Suas redações',sub:pac&&R.length?(rest===1?'resta 1':'restam '+rest)+' de '+pac.total+' no ano':'',todos:'Ver todas',mais:R.length?'v:minhas':'',itens:R.length?R.slice(0,14).map((r,i)=>redacao(r,i)):[{tipo:'redacao',t:['Envie a sua','Primeira','redação'],f:'g',img:'/entrada/i/folha-3.webp',nome:'Enviar a primeira redação',rot:['Nenhuma ainda',pac?'Você tem '+pac.total+' no ano':'Toque para enviar'],ac:'v:enviar'}]});
 if(pres){F.push({nome:'Temas',sub:'um por semana, na ordem das aulas',mais:'v:ltemas',itens:fSala,ini:fSala.ini},{nome:'Temas para casa',mais:'v:ltemas',itens:fCasa,ini:fCasa.ini})}
 else F.push(...fOn.map(f=>({...f,mais:'v:ltemas'})));
 if(rep){const A=await autores(rep.id);F.push({nome:'Repertório',sub:'para '+meio(nomeT(rep)),itens:A.map((a,i)=>{const [p,g]=autor(a.a);return{tipo:'autor',t:[p,g,a.b||''],f:i%2?'w':'g',img:'/tema/'+rep.id+'/i/'+a.o+'.webp',rot:[a.a,a.b||''],ac:'u:'+rep.id}})})}
 if(!pres)for(const c of MC){const p=pv[c.id];if(!p.A.length)continue;const i0=p.px?p.A.indexOf(p.px):0;F.push({nome:'Aulas do curso '+CUR[c.id][2],sub:p.n+' de '+p.A.length+' vistas',mais:'k:'+c.id,ini:i0,itens:p.A.map((a,i)=>p.tr.has(a.id)?{...cAula(c.id,a,i,'Abre em breve'),play:0,trava:1,ac:'x:Esta aula abre em breve.'}:{...cAula(c.id,a,i,viu.has(a.id)?'Assistida':dura(a.duracao)),pc:viu.has(a.id)?100:meioV(ponto.get('aula'+a.id))?pct(ponto.get('aula'+a.id)):null})})}
 F.push({nome:'Seus cursos',mais:MC.length?'v:cursos':'',itens:MC.map((c,i)=>{const k=CUR[c.id],p=pv[c.id];return{t:[k[0][0],k[0][1],k[0][2]||''],f:i%2?'w':'g',img:'/aula/'+k[1]+'/i/enc5.webp',nome:'Curso '+k[2],pc:p.A.length&&p.n?Math.round(100*p.n/p.A.length):null,rot:[k[2],p.A.length?(p.n?p.n+' de '+p.A.length+' aulas vistas':p.A.length+(p.A.length===1?' aula':' aulas')):'Temas para escrever'],ac:'k:'+c.id}})});
 return{nome:nomeB(quem.nome),redacoes:R,topo,cz,recados:rec.filter(nv),recadosFim:rec.filter(b=>!nv(b)),fileiras:F,
  menu:[['topo','Minha área',1],['v:cursos','Cursos'],['v:ltemas','Temas'],['pp','Por Partes'],['v:enviar','Enviar'],['v:minhas','Redações'],['v:mentoria','Agenda']],
  baixo:[['topo','Minha área','inicio'],['v:ltemas','Temas','temas'],['v:enviar','Enviar','enviar'],['v:minhas','Redações','red'],['v:mentoria','Agenda','ag']],
  fim:'<p class="rd"><button type="button" data-ac="v:inicio">Meu desempenho, medalhas e dados</button></p>'}}
export const nomeB=n=>(String(n||'').trim().split(/\s+/)[0]||'Aluno').toLowerCase().replace(/^./,x=>x.toUpperCase());
const tempo=s=>s<60?s+' s':Math.floor(s/60)+' min'+(s%60?' '+s%60+' s':'');
const dura=d=>{const m=/^(\d+):(\d\d)$/.exec(d||'');return!m?(d==='PDF'?'Em PDF':d||''):+m[1]?+m[1]+(+m[2]>=30?1:0)+' min':+m[2]+' s'};
const BANCA={ufgd:'UFGD',unirv:'Uni-RV',fapec:'UFMS',ufms:'UFMS',enem:'ENEM',enem50:'ENEM',unioeste:'Unioeste',espcex:'EsPCEx'};
function redacao(r,i){const c=Array.isArray(r.correcao)?r.correcao[0]:r.correcao,ok=r.status==='corrigida'&&c&&c.nota_total!=null,b=BANCA[r.criterio]||(CUR[r.curso_id]||[])[2]||'',rv=r.criterio==='unirv'||r.curso_id==='unirv',gd=r.criterio==='ufgd',v=(n,d)=>n.toLocaleString('pt-BR',{maximumFractionDigits:d});
 const nome=r.tema?(CASA.find(k=>k[0]===+r.tema_id)||[])[2]||r.tema.curto||r.tema.titulo:r.proposta_tema||r.genero||'Tema livre',p=nome.length<=20?nome:'Redação '+b,d=local(ok&&c.corrigida_em||r.enviada_em),au=r.audio_path||(r.audios||[]).length;
 return{tipo:'redacao',t:ok?[p,rv?v(Math.round(c.nota_total/12.5)/10,1):gd?v(c.nota_total/100,2):String(c.nota_total),rv?'de 8 pontos':gd?'de 10 pontos':'corrigida']:[p,r.status==='corrigida'?'Corrigida':'Na fila',r.status==='corrigida'?'':'de correção'],f:ok?(i%2?'w':'g'):'o',img:'/entrada/i/folha-'+(r.status==='corrigida'?i%2+1:3)+'.webp',nome:'Redação, '+nome,rot:[curto(nome,38),r.status==='corrigida'?(au?'Com áudio do Cadu · ':'Corrigida · ')+dia(d):'Enviada em '+dia(d)],ac:r.status==='corrigida'?'r:'+r.id:'x:Esta redação está na fila. A correção aparece aqui.'}}
