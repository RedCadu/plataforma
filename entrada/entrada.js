/* Entrada nova. Só desenha: recebe os dados prontos e devolve os toques em aoTocar(ação). */
import {CAPAS} from './capas.js';
export const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CV=document.createElement('canvas').getContext('2d');
const EL={p:2.2,g:5.2,m:4.2};/* aperto entre as letras, em centésimos de em */
const larg=(t,k)=>{CV.font='700 100px IS';const u=t.toUpperCase();return Math.max(1,CV.measureText(u).width-EL[k]*u.length+EL[k])/100};
/* título em três alturas: a gigante ocupa a largura toda, a média acompanha, a pequena abre. L = largura útil; u = unidade */
export function titulo([p,g,m],L,u,teto,cls){
 const h=(t,s)=>{const U=t.toUpperCase();return{a:/[ÁÉÍÓÚÂÊÔÃÕÀ]/.test(U)?.17:0,c:/[ÇQ,]/.test(U)?.13:0,s}},G=Math.min(L/larg(g,'g'),teto),M=m?Math.min(L/larg(m,'m'),Math.max(G*.66,L*.125)):0,P=p?Math.min(L*.94/larg(p,'p'),Math.max(G*.5,L*.105),Math.max(L*.13,G*.36)):0;
 let o='';const lin=(t,s,k,gap)=>{if(!t)return;const x=h(t,s);/* caixa = altura da maiúscula (.7em) + acento + cedilha */
  o+='<span class="'+k+'" style="font-size:'+s.toFixed(2)+u+';height:'+((.7+x.a+x.c)*s).toFixed(2)+u+';line-height:'+((.7+x.a+x.c)*s).toFixed(2)+u+';margin-top:'+gap.toFixed(2)+u+'"><i style="display:block;font-style:normal;transform:translateY('+(((x.a-x.c)/2)-.012).toFixed(3)+'em)">'+esc(t)+'</i></span>'};
 const e=Math.max(G*.115,L*.024),pp=p?p.split('|'):[],Pp=pp.length>1?Math.min(...pp.map(x=>L*.94/larg(x,'p')),G*.42,L*.13):P;pp.forEach((x,i)=>lin(x,Pp,'p',i?Pp*.2:0));lin(g,G,'g',p?e:0);lin(m,M,'m',e);
 return '<span class="tt '+(cls||'')+'">'+o+'</span>'}
const CAD='<span class="lk"><svg viewBox="0 0 14 14" fill="none" stroke="#fff" stroke-width="1.7"><rect x="2.4" y="6" width="9.2" height="6.4" rx="1.4"/><path d="M4.400 6V4.300a2.600 2.600 0 0 1 5.200 0V6"/></svg></span>';
const PLAY='<span class="pl"><svg viewBox="0 0 10 12"><path d="M1 .8v10.400L9.600 6z" fill="#FF4103"/></svg></span>';
const barra=n=>n==null?'':'<span class="pr"><i style="width:'+n+'%"></i></span>';
/* um card: {tipo,...,rot:[linha 1, linha 2],ac} */
export function card(c){let k='g',d='';
 if(c.tipo==='video'){k=c.f;d='<span class="in">'+titulo(c.t,86,'cqw',34)+'</span><img class="ar v" src="'+c.img+'" alt="" loading="lazy">'+PLAY}
 else if(c.tipo==='redacao'){k=c.f||'g';d='<span class="in">'+titulo(c.t,86,'cqw',33)+'</span><img class="ar r" src="'+c.img+'" alt="" loading="lazy">'}
 else if(c.tipo==='autor'){k=c.f;d='<span class="in">'+titulo([c.t[0],c.t[1],''],86,'cqw',27)+'<span class="ob">'+esc(c.t[2])+'</span></span><img class="ar" style="width:104cqw;bottom:-7cqw" src="'+c.img+'" alt="" loading="lazy">'}
 else{const t=c.t||CAPAS[c.id];k=c.f||t[3]||'g';d='<span class="in">'+titulo(t,86,'cqw',40)+'</span><img class="ar" src="'+(c.img||'/tema/'+c.id+'/i/enc5.webp')+'" alt="" loading="lazy">'+(c.play?PLAY:'')}
 return '<button type="button" class="it" data-ac="'+esc(c.ac||'')+'" aria-label="'+esc(c.nome||(c.rot||[]).join(', '))+'"><span class="cp '+k+(c.trava?' fe':'')+'">'+d+(c.trava?CAD:'')+barra(c.pc)+'</span><small><b>'+esc(c.rot[0])+'</b>'+esc(c.rot[1]||'')+'</small></button>'}
const I={inicio:'<path d="M4 11l8-7 8 7v9h-5.500v-6h-5v6H4z"/>',temas:'<path d="M6 4h9l3 3v13H6z"/><path d="M9 11h6M9 15h6"/>',enviar:'<path d="M12 16V5M7.500 9.500 12 5l4.500 4.500"/><path d="M5 19h14"/>',red:'<path d="M4 7h6l2 2h8v10H4z"/>',al:'<circle cx="9" cy="9" r="3.300"/><path d="M3.500 19c.4-3.300 2.600-5 5.500-5s5.100 1.700 5.500 5M15.500 6.200a3 3 0 0 1 0 5.700M17 14.300c2 .6 3.200 2.200 3.500 4.700"/>',mn:'<path d="M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z"/>',ag:'<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M4 10h16M9 4v4M15 4v4"/>'};
const ic=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+I[k]+'</svg>';
/* recados do professor. O link só entra se for endereço de internet */
const recados=L=>!L||!L.length?'':'<section class="rc"><h2>Recados do professor</h2><div>'+L.map(b=>'<p>'+(b.rotulo?'<small>'+esc(b.rotulo)+'</small>':'')+'<b>'+esc(b.titulo||'')+'</b>'+(b.texto?'<span>'+esc(b.texto)+'</span>':'')+(/^https?:\/\//i.test(b.link||'')?'<a href="'+esc(b.link)+'" target="_blank" rel="noopener">Saiba mais</a>':'')+'</p>').join('')+'</div></section>';
export async function monta(el,D,aoTocar){
 try{await Promise.all([document.fonts.load('700 40px IS','AÇÃ'),document.fonts.load('500 40px IS','AÇÃ')])}catch(_){}
 const H=D.topo,desk=innerWidth>=900,pad=20,L=desk?Math.min(innerWidth-112,1600)*.4-24:Math.min(innerWidth,560)-pad*2;
 el.className='en';el.innerHTML=
 '<div class="eT"><img class="lg" src="/logo.png" alt="Professor Cadu"><nav>'+D.menu.map(m=>'<button type="button" data-ac="'+m[0]+'"'+(m[2]?' class="on"':'')+'>'+m[1]+'</button>').join('')+'</nav>'+(D.extra||'')+'<span class="av">'+(D.foto?'<i style="background-image:url('+D.foto+')"></i>':'<i>'+esc(D.nome[0])+'</i>')+'</span></div>'+
 '<section class="he"><img class="vg v1" src="/entrada/i/virgula-cromada.webp" alt=""><img class="vg v2" src="/entrada/i/virgula-laranja.webp" alt=""><img class="vg v3" src="/entrada/i/virgula-preta.webp" alt=""><img class="ar'+(H.v?' ob':'')+'" src="'+H.img+'" alt=""><div class="tx"><span class="tg"><b>'+esc(H.tag||'Tema da semana')+'</b>'+esc(H.sel)+'</span>'+titulo(H.t,L,'px',desk?190:120,'big')+'<p class="fr">'+esc(H.frase)+'</p><div class="bt"><button type="button" class="bB" data-ac="'+H.ac+'">'+esc(H.bt||'Abrir o tema')+'</button><button type="button" class="bB s" data-ac="'+(H.ac2||'enviar')+'">'+esc(H.bt2||'Enviar redação')+'</button></div></div></section>'+
 (D.cz?'<div class="cz"><img src="/caduzinho/rosto.webp" alt="Caduzinho"><span><b>'+esc(D.cz[0])+'</b>'+esc(D.cz[1])+'</span><button type="button" data-ac="'+D.cz[3]+'">'+esc(D.cz[2])+'</button></div>':'')+recados(D.recados)+
 D.fileiras.filter(f=>f.itens.length).map(f=>'<section class="fi"><h2>'+esc(f.nome)+(f.sub?'<small>'+esc(f.sub)+'</small>':'')+(f.mais?'<em><button type="button" data-ac="'+f.mais+'">'+(f.todos||'Ver todos')+'</button></em>':'')+'</h2><div class="tr"'+(f.ini>0?' data-ini="'+f.ini+'"':'')+'>'+f.itens.map(card).join('')+'</div></section>').join('')+recados(D.recadosFim)+(D.fim||'')+
 '<div class="fim"></div><div class="bx">'+D.baixo.map((m,i)=>'<button type="button" data-ac="'+m[0]+'"'+(i?'':' class="on"')+'>'+ic(m[2])+m[1]+'</button>').join('')+'</div>';
 if(!desk){const h=el.querySelector('.he'),a=h.querySelector('.ar'),t=h.querySelector('.tt');t.after(a)}
 el.querySelectorAll('[data-ini]').forEach(t=>{const i=t.children[+t.dataset.ini];if(i)t.scrollLeft=i.offsetLeft-t.firstElementChild.offsetLeft});
 el.onclick=e=>{const b=e.target.closest('[data-ac]');if(b&&b.dataset.ac)aoTocar(b.dataset.ac)};window.ok=1}
