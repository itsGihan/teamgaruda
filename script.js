const menuBtn=document.querySelector('.menu'),nav=document.querySelector('.links');
if(menuBtn&&nav){menuBtn.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(opened));menuBtn.textContent=opened?'×':'☰';});}
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const form=document.getElementById('enquiry');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('New Team Garuda enquiry');const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nBusiness: ${d.get('business')}\nService: ${d.get('service')}\n\nMessage:\n${d.get('message')}`);window.location.href=`mailto:hello@teamgaruda.lk?subject=${subject}&body=${body}`;});}
