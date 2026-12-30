/* O que a página do tema lê e grava. Mesma entrada (login) do /aluno.
   Vídeos: tabelas pp_ do Por Partes, com os mesmos nomes de vídeo. Marcas, tempo, pontos, pesquisa e ideias: só pelas funções do banco, que conferem quem é e calculam os pontos. */
const Banco=(()=>{
 let sb,fila=Promise.resolve(),falha=()=>{};const eu={id:null,nome:'',papel:'aluno',prof:false,tipo:null,foto:null},m={visto:new Set(),curtida:new Set(),salvo:new Set()},conv={};
 const B={eu,tema:null,pagina:null,textos:null,materiais:{},meu:null,quadro:null};
 const manda=f=>{const p=fila.then(f);fila=p.catch(()=>{});return p};
 const liga=tipo=>(id,on)=>{const s=m[tipo];on?s.add(id):s.delete(id);
  return manda(async()=>{const {error}=on?await sb.from('pp_marcas').insert({video:id,tipo}):await sb.from('pp_marcas').delete().eq('aluno_id',eu.id).eq('tipo',tipo).eq('video',id);if(error&&error.code!=='23505')throw error;return true}).catch(()=>{on?s.delete(id):s.add(id);falha();return false})};
 const dado=r=>{if(r.error)throw r.error;return r.data};
 return Object.assign(B,{quandoFalhar:f=>falha=f,cliente:()=>sb,
  entra:async()=>{const {createClient}=await import('https://esm.sh/@supabase/supabase-js@2');
   sb=createClient('https://bdccqqxdxtnlisranqpn.supabase.co','sb_publishable_b2xnEQAgIxQCyKGUThmE_w_EYLo8jpV');
   const {data:{session}}=await sb.auth.getSession();if(!session)return false;let quem=session.user.id;
   /* o professor em "Ver como aluno": o aluno de exemplo, sem gravar nada */
   let ex=false;try{ex=sessionStorage.getItem('ver-exemplo')==='1'}catch(_){}if(ex){const t=await (await import('/entrada/exemplo.js')).troca(sb,session);sb=t.sb;quem=t.id}
   const p=dado(await sb.from('perfis').select('id,nome,papel,tipo,foto_path').eq('id',quem).single());
   Object.assign(eu,{id:p.id,papel:p.papel,prof:p.papel==='professor',tipo:p.tipo,foto:p.foto_path||null});
   eu.nome=eu.prof?'Cadu':(p.nome||'').trim().split(' ')[0].toLowerCase().replace(/^./,x=>x.toUpperCase())||'Aluno';return true},
  abre:async id=>{const [t,x,mt,mk,meu,q]=await Promise.all([sb.from('temas').select('id,titulo,ordem,publicado,liberado_em,prazo_dias,curso_id').eq('id',id).maybeSingle(),sb.from('tema_textos').select('*').eq('tema_id',id).maybeSingle(),sb.from('materiais').select('*').eq('tema_id',id),sb.from('pp_marcas').select('video,tipo').eq('aluno_id',eu.id),sb.rpc('tema_meu',{p_tema:id}),sb.rpc('rk_quadro')]);
   B.tema=dado(t);B.textos=dado(x);B.materiais={};for(const r of dado(mt))B.materiais[r.tipo]=r;for(const r of dado(mk))if(m[r.tipo])m[r.tipo].add(r.video);B.meu=dado(meu);B.quadro=dado(q);
   /* tema para casa: a página nova tem a própria chave; sem ela liberada, o aluno segue na tela antiga */
   if(B.tema&&B.tema.curso_id==='p-casa')B.pagina=dado(await sb.from('tema_paginas').select('liberada').eq('tema_id',id).maybeSingle())||{liberada:false};return!!(B.tema&&B.meu)},
  releMateriais:async()=>{const l=dado(await sb.from('materiais').select('*').eq('tema_id',B.tema.id));B.materiais={};for(const r of l)B.materiais[r.tipo]=r},
  marca:(k,v)=>manda(async()=>{const r=dado(await sb.rpc('tema_marca',{p_tema:B.tema.id,p_chave:k,p_valor:v==null?null:String(v)}));if(!r)throw 0;B.meu=r;return true}).catch(()=>{falha();return false}),
  pontos:async()=>{const {data,error}=await sb.rpc('rk_quadro');if(!error&&data)B.quadro=data;return B.quadro},
  minuto:async()=>{const {data,error}=await sb.rpc('rk_minuto');if(!error&&data!=null)B.meu.online=data;return!error},
  sugere:async(k,t)=>{const {data,error}=await sb.rpc('sugerir',{p_tema:B.tema.id,p_assunto:k,p_texto:t});return error?'erro':data},
  carinha:async k=>{const {error}=await sb.rpc('definir_foto',{p_path:'av:'+k});if(error)return false;eu.foto='av:'+k;return true},
  /* arquivo do tema: link do Drive, do YouTube ou endereço com prazo do próprio banco */
  link:async x=>!x||!x.path?null:x.path.startsWith('drive:')?'https://drive.google.com/file/d/'+encodeURIComponent(x.path.slice(6))+'/view':((await sb.storage.from('materiais').createSignedUrl(x.path,3600)).data||{}).signedUrl||null,
  visto:id=>m.visto.has(id),marcaVisto:id=>liga('visto')(id,true),curtiu:id=>m.curtida.has(id),curte:liga('curtida'),salvou:id=>m.salvo.has(id),salva:liga('salvo'),
  conversa:id=>conv[id],
  carrega:async id=>{const {data,error}=await sb.rpc('pp_conversa',{p_video:id});if(!error)conv[id]=data;else if(!conv[id])conv[id]=null;return conv[id]},
  gosta:(id,c)=>{const on=!c.gostei,p=v=>{c.gostei=v;c.g+=v?1:-1};p(on);
   return manda(async()=>{const {error}=on?await sb.from('pp_gostei').insert({comentario_id:c.id}):await sb.from('pp_gostei').delete().eq('aluno_id',eu.id).eq('comentario_id',c.id);if(error&&error.code!=='23505')throw error}).catch(()=>{p(!on);falha()})},
  comenta:async(id,t,pai)=>{const {data,error}=await sb.rpc('pp_comentar',{p_video:id,p_texto:t,p_pai:pai||null});return error?'erro':data},
  apaga:async c=>{const {data,error}=await sb.from('pp_comentarios').delete().eq('id',c).select('id');return !error&&data.length===1}})})();
