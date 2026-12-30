/* "Ver como aluno": o aluno de exemplo Professor Cadu. Só a conta de professor chega aqui.
   Cursos, temas, aulas, agenda e recados vêm do banco de verdade, só para ler. Tudo o que é do aluno (redações, notas, vídeos vistos, mensagens) é inventado, mora na memória desta tela e some ao recarregar: nada é gravado e nada conta. */
const EX='exemplo';
export const EU={id:EX,nome:'Professor Cadu',email:'aluno de exemplo',whatsapp:'',papel:'aluno',tipo:'presencial',turma_id:null,teste:true,foto_path:'exemplo',capa:null,acesso_ate:null,boas_vindas_em:'2026-12-01T12:00:00Z',criado_em:'2026-12-01T12:00:00Z'};
const LE=new Set(['cursos','temas','tema_paginas','tema_cursos','aula_paginas','aulas','agenda_eventos','banners','turmas','tema_textos','materiais','mentoria_dias','pesquisas','pp_comentarios','simulados']);
const LE_RPC=new Set(['cronograma_sala','contagem_temas','pp_conversa']);
const ha=d=>new Date(Date.now()-d*864e5).toISOString(),red=(id,criterio,curso_id,tema_id,titulo,d,nota_total,notas,comentario)=>({id,aluno_id:EX,corretor_id:null,criterio,curso_id,tema_id,tema:{titulo,curto:titulo},genero:null,proposta_tema:null,status:'corrigida',enviada_em:ha(d),foto_path:'exemplo',audio_path:null,audios:null,audio_ouvido_em:null,correcao:{redacao_id:id,nota_total,notas,comentario,corrigida_em:ha(d-1.5)}});
const R=[red(-1,'enem','enem',82,'Quando a saúde vira mercadoria: quem tem acesso?',22,800,{C1:160,C2:160,C3:120,C4:160,C5:200},'Bom repertório. Falta ligar o segundo argumento à tese.'),red(-2,'fapec','fapec',36,'Vida urbana e sedentarismo: um corpo parado',14,850,{T1:200,T2:150,T3:150,T4:200,T5:150},'Texto claro. Cuide do fechamento de cada parágrafo.'),red(-3,'enem','enem',184,'O Brasil e o consumo sustentável',2,880,{C1:160,C2:200,C3:120,C4:200,C5:200},'A proposta está completa. Agora o treino é organizar melhor as ideias.')];
const D={perfis:[EU],redacoes:R,correcoes:R.map(r=>r.correcao),marcacoes:[],pacotes:[{id:1,aluno_id:EX,total:140,inicio:ha(29).slice(0,10)}],
 liberacoes:['enem','fapec','ufgd','narracao','carta'].map(curso_id=>({aluno_id:EX,curso_id,plano:'master',liberado_em:ha(29)})),
 progresso:[2,3,4].map((aula_id,i)=>({aluno_id:EX,aula_id,assistida_em:ha(9-i)})),pp_marcas:[{aluno_id:EX,video:'metade',tipo:'visto'}],pesquisa_respostas:[],video_ponto:[],aula_aluno:[],duvidas:[]};
const TM={},meu=t=>TM[t]=TM[t]||{leu:false,caminho:null,intro:0,jogou:false,aula:false,ajudou:null,melhor:null,escreveu:R.some(r=>r.tema_id===+t),aulas:null,hoje:new Date().toISOString().slice(0,10),online:0};
const RPC={tema_meu:a=>meu(a.p_tema),tema_marca:a=>Object.assign(meu(a.p_tema),{[a.p_chave]:a.p_valor==null?true:['intro','ajudou'].includes(a.p_chave)?+a.p_valor:a.p_valor}),
 rk_quadro:()=>({eu:{pontos:210,nivel:0,redacoes:R.length,pos:1,a:null},lista:[{n:'P. C.',a:null,p:210,v:0,pos:1,eu:true}]}),minhas_partes:()=>({}),estudo_somar:()=>0,rk_minuto:()=>1,sugerir:()=>'ok',pp_comentar:()=>'exemplo',mentoria_ocupadas:()=>[]};
const AVISO='Este é o aluno de exemplo: nada é enviado.';
/* uma tabela de mentira, com o mesmo jeito de perguntar do banco */
function tabela(t){const F=[];let um=0,ord=null,lim=0,so=0,conta=false,op=null,val=null;const L=()=>D[t]=D[t]||[],ig=(a,b)=>String(a)===String(b),f=g=>(...a)=>{F.push(r=>g(r,...a));return P};
 const P={select(c,o){if(o&&o.count)conta=true;if(o&&o.head)so=1;return P},eq:f((r,k,v)=>ig(r[k],v)),neq:f((r,k,v)=>!ig(r[k],v)),in:f((r,k,v)=>v.some(x=>ig(x,r[k]))),is:f((r,k,v)=>(r[k]??null)===v),gt:f((r,k,v)=>r[k]>v),gte:f((r,k,v)=>r[k]>=v),lt:f((r,k,v)=>r[k]<v),lte:f((r,k,v)=>r[k]<=v),not:f((r,k,o,v)=>o==='is'?(r[k]??null)!==v:!ig(r[k],v)),
  order(k,o){ord=ord||[k,o&&o.ascending===false?-1:1];return P},limit(n){lim=n;return P},single(){um=1;return P},maybeSingle(){um=2;return P},
  insert(v){op='i';val=v;return P},upsert(v){op='i';val=v;return P},update(v){op='u';val=v;return P},delete(){op='d';return P},
  then(a,b){return Promise.resolve().then(()=>{if(op&&t==='redacoes')return{data:null,error:{message:AVISO}};if(op==='i')for(const v of [].concat(val))L().push({id:-Date.now(),aluno_id:EX,criada_em:ha(0),...v});
   let X=L().filter(r=>F.every(g=>g(r)));if(op==='u')X.forEach(r=>Object.assign(r,val));if(op==='d')D[t]=L().filter(r=>!X.includes(r));if(op==='i')X=L().slice(-[].concat(val).length);
   if(ord)X=[...X].sort((x,y)=>(x[ord[0]]>y[ord[0]]?1:x[ord[0]]<y[ord[0]]?-1:0)*ord[1]);const n=X.length;if(lim)X=X.slice(0,lim);return{data:so?null:um?X[0]||null:X,count:conta?n:null,error:um===1&&!X.length?{message:'vazio'}:null}}).then(a,b)}};
 return new Proxy(P,{get:(o,k)=>k in o?o[k]:()=>P})}
const nada=async()=>({data:null,error:{message:AVISO}}),foto=p=>({signedUrl:'/cadu-rosto.jpg',path:p});
export function cliente(sb){return{auth:{...['getSession','getUser','onAuthStateChange','signOut'].reduce((o,k)=>(o[k]=(...a)=>sb.auth[k](...a),o),{}),updateUser:nada},
 /* do banco de verdade sai só leitura; escrever cai na tabela de mentira */
 from:t=>{const m=tabela(t);return LE.has(t)?{select:(...a)=>sb.from(t).select(...a),insert:v=>m.insert(v),upsert:v=>m.upsert(v),update:v=>m.update(v),delete:()=>m.delete()}:m},
 rpc:(n,a)=>LE_RPC.has(n)?sb.rpc(n,a):Promise.resolve({data:RPC[n]?RPC[n](a||{}):null,error:null}),
 functions:{invoke:nada},channel(){return{on(){return this},subscribe(){return this}}},removeChannel(){},
 storage:{from:b=>({createSignedUrl:async(p,...x)=>b==='avatares'?{data:foto(p),error:null}:b==='redacoes'&&p==='exemplo'?{data:{signedUrl:'/entrada/i/folha-2.webp'},error:null}:b==='materiais'?sb.storage.from(b).createSignedUrl(p,...x):{data:null,error:{message:AVISO}},createSignedUrls:async()=>({data:[],error:null}),upload:nada,remove:nada,copy:nada,download:nada})}}}
/* nas páginas do tema, da aula e do Por Partes: se o professor veio de "Ver como aluno", continua no exemplo */
export async function troca(sb,sessao){const {data:p}=await sb.from('perfis').select('papel').eq('id',sessao.user.id).single();return p&&p.papel==='professor'?{sb:cliente(sb),id:EX}:{sb,id:sessao.user.id}}
