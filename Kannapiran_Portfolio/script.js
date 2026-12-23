const m=document.getElementById('menu'),n=document.getElementById('nav');
function set(o){n.classList.toggle('open',o);m.setAttribute('aria-expanded',o)}
m.addEventListener('click',()=>set(!n.classList.contains('open')));
n.addEventListener('click',e=>{if(e.target.tagName==='A')set(false)});
if('IntersectionObserver' in window){
  document.documentElement.classList.add('js');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{rootMargin:'0px 0px -5% 0px'});
  document.querySelectorAll('section').forEach(s=>io.observe(s));
}
