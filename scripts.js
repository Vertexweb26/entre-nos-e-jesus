document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('.read-more').forEach(btn=>{
  btn.addEventListener('click',()=>{
   const full = btn.parentElement.querySelector('.full-text');
   if(full.style.display==='block'){full.style.display='none';btn.textContent='Ler mais';}
   else{full.style.display='block';btn.textContent='Ler menos';}
  });
 });
});