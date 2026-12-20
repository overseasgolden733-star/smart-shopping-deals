document.getElementById('year')?.replaceChildren(document.createTextNode(new Date().getFullYear()));
const menu=document.querySelector('.menu');const nav=document.querySelector('.nav nav');menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
