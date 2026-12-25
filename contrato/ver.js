/* desenha o contrato (blocos vindos da função contrato ou de modelo-2027.json); usado na página de aceite e na ficha da secretaria */
(function(){
 const e=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const r=t=>(t||[]).map(([s,b])=>b?'<b>'+e(s)+'</b>':e(s)).join('').replace(/\n/g,'<br>');
 const br=s=>e(s).replace(/\n/g,'<br>');
 window.desenhaContrato=(B,sem)=>'<div class="ctr">'+B.map(b=>{
  if(sem&&sem.includes(b.t))return '';
  if(b.t==='tit')return '<h2 class="ctit">'+r(b.r)+'</h2>';
  if(b.t==='h')return '<h3>'+b.n+'. '+e(b.r[0][0])+'</h3>';
  if(b.t==='p')return '<p>'+r(b.r)+'</p>';
  if(b.t==='i'||b.t==='ii')return '<div class="'+(b.t==='i'?'al':'al sub')+'"><span>'+b.l+'.</span><div>'+r(b.r)+'</div></div>';
  if(b.t==='assin')return b.linhas.map(l=>'<div class="ass"><b>'+e(l[0])+'</b>'+(l[1]?'<br>'+e(l[1]):'')+'</div>').join('');
  if(b.t==='tab')return '<dl class="qd'+(b.linhas.every(l=>l.length===2)&&b.linhas[0][0].length>40?' aut':'')+'">'+b.linhas.map(l=>{let h='';for(let i=0;i<l.length;i+=2)h+='<div'+(l.length===2?' class="int"':'')+'><dt>'+br(l[i])+'</dt><dd>'+(l[i+1]?br(l[i+1]):'&nbsp;')+'</dd></div>';return h}).join('')+'</dl>';
  return ''}).join('')+'</div>';
 const st=document.createElement('style');st.textContent='.ctr{font-size:15px;line-height:1.55;overflow-wrap:anywhere}.ctr .ctit{font:700 18px/1.35 Poppins,system-ui,sans-serif;text-align:center;margin:0 0 18px;letter-spacing:0;text-transform:none}.ctr h3{font:700 15px/1.35 Poppins,system-ui,sans-serif;margin:24px 0 8px;letter-spacing:0;text-transform:none}.ctr p{margin:0 0 10px}.ctr .al{display:grid;grid-template-columns:24px 1fr;gap:4px;margin:0 0 9px}.ctr .al.sub{margin-left:24px}.ctr .qd{margin:0 0 14px;border:1px solid #d5d5d8;border-radius:10px;overflow:hidden;display:grid;grid-template-columns:1fr 1fr;gap:1px;background:#d5d5d8}.ctr .qd>div{background:#fff;padding:8px 12px}.ctr .qd>.int{grid-column:1/-1}.ctr .qd dt{font-size:13px;color:#5c5c63;font-weight:500}.ctr .qd dd{margin:0;font-weight:600}.ctr .qd.aut dt{font-size:14px;color:#1A1A1A}.ctr .ass{border-top:1px solid #1A1A1A;margin:22px 0 0;padding-top:6px;font-size:14px}@media(max-width:420px){.ctr .qd{grid-template-columns:1fr}}';
 document.head.appendChild(st);
})();
