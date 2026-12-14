(function(){
const D=window.SL,{$,$$}=D,P=document.body.dataset.page;
const h=$('#ah');if(h){h.innerHTML=h.textContent.split(' ').map((w,i)=>`<span class="w" style="transition-delay:${.2+i*.06}s">${w}</span>`).join(' ')}
const win=$('#win');if(win){D.grab(win,$('#grab'));D.parWin(win,.6)}
if(P=='about'){
 $('#svc').innerHTML=D.services.map((s,i)=>`<div class="card gl"><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');
 $('#stats').innerHTML=D.stats.map(s=>`<div><b class="num" data-to="${s[0]}">0</b><span>${s[1]}</span></div>`).join('');
 $$('#stats b').forEach((b,i)=>{const to=+b.dataset.to,t0=performance.now()+400+i*150;const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/1400));b.textContent=Math.round(to*(1-Math.pow(1-k,4)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)});
 const r=D.clients.map(c=>`<span>${c}</span>`).join('');$('#mq').innerHTML=r+r;
 const tc=$('#tcp'),t0=performance.now(),pad=n=>String(Math.floor(n)).padStart(2,'0');let lt='';setInterval(()=>{const s=(performance.now()-t0)/1000;const v=`00:${pad(s/60)}:${pad(s%60)}:${pad((s*24)%24)}`;if(v!==lt){lt=v;tc.textContent=v}},42);
}
if(P=='contact'){
 $$('#chips button').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
 $('#mail').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(D.email).catch(()=>{});D.toast('Email copied')};
 $('#cf').onsubmit=e=>{e.preventDefault();const f=e.target;if(!f.checkValidity()){f.reportValidity();return}f.style.display='none';$('.txt',$('#cg')).style.display='none';$('#sent').classList.add('on');D.toast('Message sent')};
}
if(P=='404'){
 const c=$('#noise'),x=c.getContext('2d'),im=x.createImageData(320,180);const f=()=>{for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}x.putImageData(im,0,0);setTimeout(()=>requestAnimationFrame(f),50)};f();
}
})();
