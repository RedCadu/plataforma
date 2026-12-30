/* Onde a pessoa parou em cada vídeo: tabela video_ponto do banco, em que cada um só lê e grava o que é seu.
   Vídeo do Por Partes: a chave é o nome dele ("isso"). Aula de curso: "aula" + número. */
const CADA=8;
export async function le(sb,k){const {data}=await sb.from('video_ponto').select('seg,dur,vistos').eq('video',k).maybeSingle();return data||null}
export function guarda(sb,k,seg,dur,vistos){seg=Math.floor(seg);dur=Math.round(dur);if(!(dur>0))return;seg=Math.min(Math.max(0,seg),dur);
 return sb.from('video_ponto').upsert({video:k,seg,dur,vistos:Math.min(dur,Math.max(0,Math.round(vistos||0))),mudou_em:new Date().toISOString()},{onConflict:'aluno_id,video'}).then(()=>{},()=>{})}
const volta=(p,d)=>p&&p.seg>=5&&p.seg<(d||p.dur)*.92?p.seg:0;
/* vídeo nosso: volta ao ponto e grava enquanto toca. vistos = conjunto de segundos já assistidos, da própria página */
export async function video(sb,V,k,vistos){
 if(!V._pt){V._pt={};const g=()=>{const s=V._pt;if(s.k&&s.ok&&V.duration&&V.currentTime>=1)guarda(s.sb,s.k,V.currentTime,V.duration,s.v().size)};
  V.addEventListener('timeupdate',()=>{const s=V._pt;if(!s.ok||V.paused)return;if(Math.abs(V.currentTime-(s.u||0))>=CADA){s.u=V.currentTime;g()}});
  V.addEventListener('pause',()=>{if(!V.ended)g()});
  V.addEventListener('ended',()=>{const s=V._pt;if(s.k&&s.ok)guarda(s.sb,s.k,V.duration,V.duration,s.v().size)});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&!V.paused)g()})}
 const s=V._pt={k,sb,v:vistos,ok:false,u:0};
 let p=null;try{p=await le(sb,k)}catch(_){}
 if(V._pt!==s)return;
 const vai=()=>{if(V._pt!==s)return;const t=volta(p,V.duration);if(t&&V.currentTime<t){for(let i=0;i<Math.min(p.vistos||0,t);i++)s.v().add(i);V.currentTime=t}s.u=V.currentTime;s.ok=true};
 V.readyState>=1?vai():V.addEventListener('loadedmetadata',vai,{once:true})}
/* aula do curso (YouTube): recebe o quadro já na tela, troca o endereço para um que conta os segundos. O vídeo que está no Drive não conta. */
let YT=null;
addEventListener('message',e=>{if(!YT||e.source!==YT.f.contentWindow||!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin))return;let d;try{d=typeof e.data==='string'?JSON.parse(e.data):e.data}catch(_){return}
 const i=d&&d.info;if(!i||typeof i!=='object')return;if(i.duration)YT.d=i.duration;const x=i.playerState;
 if(typeof i.currentTime==='number'){YT.t=i.currentTime;if(YT.d&&YT.t>=1&&(Math.abs(YT.t-YT.u)>=CADA||x===2)){YT.u=YT.t;guarda(YT.sb,YT.k,YT.t,YT.d,0)}}
 if(x===0&&YT.d)guarda(YT.sb,YT.k,YT.d,YT.d,0)});
export async function aula(sb,caixa,a){YT=null;const f=caixa.querySelector('iframe');if(!f||!/youtube/.test(f.src))return;const k='aula'+a.id;let p=null;try{p=await le(sb,k)}catch(_){}
 if(!f.isConnected)return;const u=new URL(f.src),t=volta(p);u.searchParams.set('enablejsapi','1');u.searchParams.set('origin',location.origin);if(t)u.searchParams.set('start',t);
 YT={f,k,sb,t,u:t,d:0};const y=YT;f.addEventListener('load',()=>{let n=0;const h=setInterval(()=>{if(YT!==y||!f.isConnected||y.d||++n>20)return clearInterval(h);f.contentWindow.postMessage(JSON.stringify({event:'listening',id:y.k,channel:'widget'}),'*')},500)});f.src=u.href}
