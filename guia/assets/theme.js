(function(){
  var KEY='guia-theme',root=document.documentElement;
  var saved=localStorage.getItem(KEY);
  if(saved)root.setAttribute('data-theme',saved);
  function current(){
    return root.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');
  }
  function label(b){
    var light=current()==='light';
    b.textContent=light?'☾':'☀';
    b.title=light?'Cambiar a tema oscuro':'Cambiar a tema claro';
    b.setAttribute('aria-label',b.title);
  }
  document.addEventListener('DOMContentLoaded',function(){
    var b=document.createElement('button');
    b.className='theme-btn';
    b.type='button';
    label(b);
    b.addEventListener('click',function(){
      var next=current()==='light'?'dark':'light';
      root.setAttribute('data-theme',next);
      localStorage.setItem(KEY,next);
      label(b);
    });
    document.body.appendChild(b);
  });
})();
