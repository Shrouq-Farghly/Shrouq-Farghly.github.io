const S=["11111","10000","11111","00001","11111"],M=["10001","11011","10101","10001","10001"];
S.forEach((r,y)=>[...(r+"000"+M[y])].forEach((c,x)=>{const i=document.createElement('i');if(c!="1")i.style.visibility='hidden';i.style.animationDelay=(x*.07+y*.04)+'s';px.append(i)}));
const hide=()=>intro.classList.add('gone');setTimeout(hide,2600);intro.onclick=hide;
const x=photo.querySelector('.x');
photo.onpointermove=e=>{const r=photo.getBoundingClientRect();x.style.clipPath=`circle(80px at ${e.clientX-r.left}px ${e.clientY-r.top}px)`};
photo.onpointerleave=()=>x.style.clipPath='circle(0)';
theme.onclick=()=>{const d=document.documentElement;d.dataset.theme=getComputedStyle(d).colorScheme=='dark'?'light':'dark'};
say.innerHTML=say.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');
const links=[...document.querySelectorAll('nav div a:not(.btn)')];
function scroll(){const r=say.getBoundingClientRect(),p=(innerHeight*.85-r.top)/(innerHeight*.5);[...say.children].forEach((s,i,a)=>s.classList.toggle('lit',i<p*a.length));
links.forEach(a=>{const b=document.querySelector(a.hash).getBoundingClientRect();a.classList.toggle('on',b.top<innerHeight/2&&b.bottom>innerHeight/2)})}
addEventListener('scroll',scroll,{passive:true});scroll();
