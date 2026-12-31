(()=>{
 const t=Date.now(),l=document.getElementById('load'),pct=document.getElementById('lpct'),bar=l.querySelector('.lb i');
 let p=0,done=false;
 const setP=v=>{p=Math.max(0,Math.min(100,Math.round(v)));pct.textContent=p+'%';bar.style.animation='none';bar.style.transform='scaleX('+(p/100)+')'};
 const climb=setInterval(()=>{if(!done&&p<92)setP(p+Math.max(0.5,(92-p)*0.05))},60);
 const end=()=>{
   if(done)return; done=true; clearInterval(climb); clearInterval(w);
   const up=setInterval(()=>{ if(p>=100){clearInterval(up);l.classList.add('full');setTimeout(()=>l.classList.add('done'),350);return;} setP(p+4); },25);
 };
 const w=setInterval(()=>{const ok=document.body.classList.contains('ready'),bad=document.getElementById('nogl')?.hidden===false;if((ok&&Date.now()-t>1800)||bad||Date.now()-t>25000)end()},100);
})();
