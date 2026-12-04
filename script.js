(function(){
 const root=document.documentElement, saved=localStorage.getItem('santo-theme');
 if(saved) root.dataset.theme=saved;
 const theme=document.querySelector('[data-theme-toggle]');
 if(theme) theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.setItem('santo-theme',root.dataset.theme)});
 const menu=document.querySelector('[data-menu-toggle]'), links=document.querySelector('.navlinks');
 if(menu&&links) menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
 document.querySelectorAll('.interest').forEach(el=>el.addEventListener('click',()=>el.setAttribute('aria-expanded',String(el.getAttribute('aria-expanded')!=='true'))));
 const top=document.querySelector('.backtop');
 if(top){window.addEventListener('scroll',()=>top.classList.toggle('show',window.scrollY>350));top.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}))}
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
})();
