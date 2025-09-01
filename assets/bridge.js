// assets/bridge.js — versão GLOBAL
(function(){
  function applyLinks(){
    var LINKS = (window && window.LINKS) || {};
    var nodes = document.querySelectorAll('[data-link]');
    nodes.forEach(function(el){
      var key = el.getAttribute('data-link');
      var url = LINKS[key];
      if(!url) return;
      if(el.tagName.toLowerCase() === 'a'){
        el.setAttribute('href', url);
      }else{
        el.addEventListener('click', function(){ window.location.href = url; });
      }
      if(el.hasAttribute('data-blank') || el.getAttribute('target') === '_blank'){
        el.setAttribute('target', '_blank');
      }
    });
    if(!Object.keys(LINKS).length){
      console.warn('[bridge] LINKS vazio. Edite assets/config.js');
    }
  }
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', applyLinks);
  }else{
    applyLinks();
  }
})();