(function(){
  var KEY='guia-theme',root=document.documentElement;
  var saved=localStorage.getItem(KEY);
  if(saved)root.setAttribute('data-theme',saved);
  var TEXT={
    es:{toDark:'Cambiar a tema oscuro',toLight:'Cambiar a tema claro',lang:'Read in English'},
    en:{toDark:'Switch to dark theme',toLight:'Switch to light theme',lang:'Leer en español'}
  };
  function t(){return TEXT[root.lang==='en'?'en':'es']}
  function current(){
    return root.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');
  }
  function label(b){
    var light=current()==='light';
    b.textContent=light?'☾':'☀';
    b.title=light?t().toDark:t().toLight;
    b.setAttribute('aria-label',b.title);
  }
  document.addEventListener('DOMContentLoaded',function(){
    var bar=document.createElement('div');
    bar.className='ui-bar';
    var alt=document.querySelector('link[rel="alternate"][hreflang]');
    if(alt){
      var a=document.createElement('a');
      a.className='ui-btn lang-btn';
      a.href=alt.getAttribute('href')+location.hash;
      a.hreflang=alt.hreflang;
      a.textContent=alt.hreflang.toUpperCase();
      a.title=t().lang;
      a.setAttribute('aria-label',a.title);
      bar.appendChild(a);
    }
    var b=document.createElement('button');
    b.className='ui-btn theme-btn';
    b.type='button';
    label(b);
    b.addEventListener('click',function(){
      var next=current()==='light'?'dark':'light';
      root.setAttribute('data-theme',next);
      localStorage.setItem(KEY,next);
      label(b);
    });
    bar.appendChild(b);
    document.body.appendChild(bar);
  });
})();
