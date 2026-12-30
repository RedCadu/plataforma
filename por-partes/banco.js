/* Onde o Por Partes guarda o que cada um faz: tabelas pp_ do banco da plataforma, com a mesma entrada (login) do /aluno.
   Cada aluno só grava e apaga o que é dele. O comentário entra só pela função pp_comentar, que repete no banco o filtro da página. */
const Banco=(()=>{
 let sb,fila=Promise.resolve(),falha=()=>{};const eu={id:null,nome:'',prof:false},m={visto:new Set(),curtida:new Set(),salvo:new Set()},conv={},rk=id=>'pp-rasc-'+eu.id+'-'+id;
 const manda=f=>{const p=fila.then(f);fila=p.catch(()=>{});return p};
 /* muda na tela na hora e grava em seguida; se não gravar, volta como estava */
 const liga=tipo=>(id,on)=>{const s=m[tipo];on?s.add(id):s.delete(id);
  return manda(async()=>{const {error}=on?await sb.from('pp_marcas').insert({video:id,tipo}):await sb.from('pp_marcas').delete().eq('aluno_id',eu.id).eq('tipo',tipo).eq('video',id);if(error&&error.code!=='23505')throw error}).catch(()=>{on?s.delete(id):s.add(id);falha()})};
 return{eu,cliente:()=>sb,quandoFalhar:f=>falha=f,
  abre:async()=>{const {createClient}=await import('https://esm.sh/@supabase/supabase-js@2');
   sb=createClient('https://bdccqqxdxtnlisranqpn.supabase.co','sb_publishable_b2xnEQAgIxQCyKGUThmE_w_EYLo8jpV');
   const {data:{session}}=await sb.auth.getSession();if(!session)return false;let quem=session.user.id;
   /* o professor em "Ver como aluno": o aluno de exemplo, sem gravar nada */
   let ex=false;try{ex=sessionStorage.getItem('ver-exemplo')==='1'}catch(_){}if(ex){const t=await (await import('/entrada/exemplo.js')).troca(sb,session);sb=t.sb;quem=t.id}
   const [p,x]=await Promise.all([sb.from('perfis').select('id,nome,papel').eq('id',quem).single(),sb.from('pp_marcas').select('video,tipo').eq('aluno_id',quem)]);
   if(p.error)throw p.error;if(x.error)throw x.error;
   eu.id=p.data.id;eu.papel=p.data.papel;eu.prof=p.data.papel==='professor';eu.nome=eu.prof?'Cadu':(p.data.nome||'').trim().split(' ')[0].toLowerCase().replace(/^./,x=>x.toUpperCase())||'Aluno';
   for(const r of x.data)if(m[r.tipo])m[r.tipo].add(r.video);return true},
  visto:id=>m.visto.has(id),marcaVisto:id=>liga('visto')(id,true),
  curtiu:id=>m.curtida.has(id),curte:liga('curtida'),salvou:id=>m.salvo.has(id),salva:liga('salvo'),
  /* conversa de um vídeo: undefined = carregando, null = não abriu, {pode,lista} = pronta */
  conversa:id=>conv[id],
  carrega:async id=>{const {data,error}=await sb.rpc('pp_conversa',{p_video:id});if(!error)conv[id]=data;else if(!conv[id])conv[id]=null;return conv[id]},
  recentes:async()=>{const {data,error}=await sb.rpc('pp_conversa');if(error)throw error;return data.lista.reverse()},
  gosta:(id,c)=>{const on=!c.gostei,p=v=>{c.gostei=v;c.g+=v?1:-1};p(on);
   return manda(async()=>{const {error}=on?await sb.from('pp_gostei').insert({comentario_id:c.id}):await sb.from('pp_gostei').delete().eq('aluno_id',eu.id).eq('comentario_id',c.id);if(error&&error.code!=='23505')throw error}).catch(()=>{p(!on);falha()})},
  comenta:async(id,t,pai)=>{const {data,error}=await sb.rpc('pp_comentar',{p_video:id,p_texto:t,p_pai:pai||null});return error?'erro':data},
  apaga:async c=>{const {data,error}=await sb.from('pp_comentarios').delete().eq('id',c).select('id');return !error&&data.length===1},
  rascunho:id=>{try{return sessionStorage.getItem(rk(id))||''}catch(_){return''}},guardaRascunho:(id,t)=>{try{t?sessionStorage.setItem(rk(id),t):sessionStorage.removeItem(rk(id))}catch(_){}}}})();
