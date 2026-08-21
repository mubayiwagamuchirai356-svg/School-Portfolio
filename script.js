const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let dots = [];
function sizeCanvas(){ canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0); dots = Array.from({length: Math.min(72, Math.floor(innerWidth / 18))}, () => ({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.6+.3,dx:(Math.random()-.5)*.17,dy:(Math.random()-.5)*.17})); }
function draw(){ ctx.clearRect(0,0,innerWidth,innerHeight); dots.forEach((d,i)=>{d.x+=d.dx;d.y+=d.dy;if(d.x<0||d.x>innerWidth)d.dx*=-1;if(d.y<0||d.y>innerHeight)d.dy*=-1;ctx.beginPath();ctx.fillStyle=i%5===0?'rgba(232,188,103,.55)':'rgba(101,200,242,.42)';ctx.arc(d.x,d.y,d.r,0,Math.PI*2);ctx.fill();dots.slice(i+1).forEach(o=>{const distance=Math.hypot(d.x-o.x,d.y-o.y);if(distance<115){ctx.beginPath();ctx.strokeStyle=`rgba(101,200,242,${.11*(1-distance/115)})`;ctx.moveTo(d.x,d.y);ctx.lineTo(o.x,o.y);ctx.stroke();}})}); requestAnimationFrame(draw); }
sizeCanvas(); draw(); addEventListener('resize',sizeCanvas);

const words=['Computer Information Systems Student','Web Developer','Full-Stack Learner','Software Engineering Enthusiast'];
const typed=document.getElementById('typed'); let word=0,char=0,erasing=false;
function type(){const current=words[word];typed.textContent=erasing?current.slice(0,--char):current.slice(0,++char);let delay=erasing?32:55;if(!erasing&&char===current.length){delay=1900;erasing=true}else if(erasing&&char===0){erasing=false;word=(word+1)%words.length;delay=330}setTimeout(type,delay)} type();

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const progress=document.querySelector('.progress span'),topButton=document.querySelector('.back-to-top');addEventListener('scroll',()=>{const amount=scrollY/(document.documentElement.scrollHeight-innerHeight)*100;progress.style.width=`${amount}%`;topButton.classList.toggle('show',scrollY>650)});
document.getElementById('year').textContent=new Date().getFullYear();
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('nav');toggle.addEventListener('click',()=>{const open=toggle.classList.toggle('open');nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{toggle.classList.remove('open');nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
