(()=>{
 const p=document.getElementById('panel'), b=document.getElementById('ptog');
 let last=null;
 const place=()=>{
   const body=document.body, hidden=body.classList.contains('nopanel');
   const has=p.childElementCount>0;
   if(!hidden&&has){const r=p.getBoundingClientRect(); if(r.width) last=r;}
   const ok=body.dataset.mode!=='hero'&&!body.classList.contains('nop')&&(hidden||has)&&last;
   b.style.display=ok?'block':'none';
   if(ok){
     b.textContent=hidden?'إظهار القسم':'إخفاء القسم';
     b.style.left=last.left+'px';
     b.style.top=Math.max(60,last.top-40)+'px';
   }
 };
 b.addEventListener('click',()=>{document.body.classList.toggle('nopanel');place();});
 new ResizeObserver(place).observe(p);
 new MutationObserver(place).observe(p,{childList:true});
 new MutationObserver(place).observe(document.body,{attributes:true,attributeFilter:['class','data-mode']});
 addEventListener('resize',place);
 place();
})();
