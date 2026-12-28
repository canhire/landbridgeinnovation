(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});}
var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
var els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.classList.add('in')})}
var f=document.getElementById('contactForm');
if(f){f.addEventListener('submit',function(e){e.preventDefault();
 var d=new FormData(f),s='['+d.get('topic')+'] Message from '+d.get('name');
 var body='Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\nOrganization: '+(d.get('org')||'-')+'\n\n'+d.get('message');
 window.location.href='mailto:info@landbridgeic.ca?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(body);
 document.getElementById('formnote').hidden=false;});}
})();
