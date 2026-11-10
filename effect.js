(()=>{
  if(window.self!==window.top)return;
  const scenes=[...document.querySelectorAll('section.page-section')]
    .filter(s=>parseFloat(getComputedStyle(s).getPropertyValue('--pin'))>0)
    .map(s=>{
      const w=document.createElement('div');
      w.className='pin-scene';
      s.before(w);
      w.append(s);
      return {s,w,n:parseFloat(getComputedStyle(s).getPropertyValue('--pin'))};
    });
  if(!scenes.length)return;
  const header=document.querySelector('#header');
  const headerLine=()=>document.documentElement.style.setProperty('--header-bottom',(header?Math.max(0,header.getBoundingClientRect().bottom):0)+'px');
  const size=()=>scenes.forEach(o=>o.w.style.height=(o.s.getBoundingClientRect().height+o.n*innerHeight)+'px');
  addEventListener('scroll',headerLine,{passive:true});
  addEventListener('resize',()=>{headerLine();size()});
  addEventListener('load',()=>{headerLine();size()});
  headerLine();
  size();
})();
