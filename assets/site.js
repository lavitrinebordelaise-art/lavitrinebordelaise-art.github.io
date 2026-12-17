(function(){
var l=document.getElementById('links'),b=document.getElementById('burger');
if(b)b.addEventListener('click',function(){var o=l.classList.toggle('open');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu')});
// anciens liens du site une page (#offres, #contact…) vers les nouvelles pages
var old={offres:'/offres/',methode:'/methode/',realisations:'/realisations/',equipe:'/equipe/',avis:'/equipe/',faq:'/faq/',contact:'/contact/',devis:'/contact/',pourquoi:'/'};
if(location.pathname==='/'&&old[location.hash.slice(1)]&&old[location.hash.slice(1)]!=='/'){location.replace(old[location.hash.slice(1)]);return}
var f=document.getElementById('devis');if(!f)return;
var q=new URLSearchParams(location.search),fo=q.get('formule'),sel=document.getElementById('formule');
if(fo&&sel){for(var i=0;i<sel.options.length;i++)if(sel.options[i].text.indexOf(fo)===0)sel.selectedIndex=i}
if(q.get('serenite')){var s=document.getElementById('serenite');if(s)s.checked=true}
var m=document.getElementById('merci');if(!window.fetch)return;
f.addEventListener('submit',function(e){e.preventDefault();if(!f.reportValidity())return;
var btn=f.querySelector('button[type=submit]'),t=btn.textContent,d={};new FormData(f).forEach(function(v,k){d[k]=v});if(d.botcheck)return;
if(location.protocol==='file:'||/^(localhost|127\.)/.test(location.hostname)){var n=f.querySelector('.err')||document.createElement('p');n.className='err';n.textContent='Aperçu local : rien n’est envoyé. Le formulaire fonctionne une fois le site en ligne.';f.appendChild(n);return}
btn.disabled=true;btn.textContent='Envoi en cours…';
fetch(f.action,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)})
.then(function(r){return r.json()}).then(function(r){if(r&&(r.success===true||r.success==='true')){var p=(d.Prenom||'').trim();
document.getElementById('merci-titre').textContent=p?'Merci '+p+' !':'Merci !';f.hidden=true;m.hidden=false;m.scrollIntoView({behavior:'smooth',block:'center'});m.focus({preventScroll:true})}else throw new Error('refus')})
.catch(function(){btn.disabled=false;btn.textContent=t;HTMLFormElement.prototype.submit.call(f)})});
})();
