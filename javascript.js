function toggleMob(){
  document.getElementById('ham').classList.toggle('open');
  document.getElementById('mobNav').classList.toggle('open');
  document.body.style.overflow = document.getElementById('mobNav').classList.contains('open') ? 'hidden' : '';
}

// Scroll reveal
const obs = new IntersectionObserver(entries=>{
  entries.forEach((e,i)=>{ if(e.isIntersecting){ setTimeout(()=>e.target.classList.add('in'),i*60); obs.unobserve(e.target); } });
},{threshold:0.1});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

// Filter
function filter(btn,cat){
  document.querySelectorAll('.f-btn').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  document.querySelectorAll('.prod-card').forEach(c=>{
    const show = cat==='all'||c.dataset.cat.includes(cat);
    c.style.opacity = show?'1':'0.3';
    c.style.pointerEvents = show?'':'none';
  });
}

// Counter
const numsObs = new IntersectionObserver(entries=>{
  if(!entries[0].isIntersecting) return;
  document.querySelectorAll('[data-n]').forEach(el=>{
    const target=+el.dataset.n, isLast=el.dataset.n==='99';
    let cur=0; const step=Math.ceil(target/40);
    const t=setInterval(()=>{ cur=Math.min(cur+step,target); el.textContent=cur+(isLast?'%':'+'); if(cur>=target)clearInterval(t); },30);
  });
  numsObs.disconnect();
},{threshold:0.3});
const nm=document.getElementById('numeros');
if(nm) numsObs.observe(nm);