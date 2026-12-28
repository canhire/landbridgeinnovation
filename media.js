(function(){
var $=function(s){return document.querySelector(s)};
function fmt(d){try{return new Date(d+'T12:00:00').toLocaleDateString('en-CA',{year:'numeric',month:'long',day:'numeric'})}catch(e){return d}}
var G=typeof GALLERY!=='undefined'?GALLERY:[],P=typeof POSTS!=='undefined'?POSTS:[];
// Blog list
var postsEl=$('#posts');if(postsEl&&P.length){$('#postsSection').hidden=false;
 P.slice().sort(function(a,b){return a.date<b.date?1:-1}).forEach(function(p){var a=document.createElement('a');a.className='card station in';a.href='post.html?id='+encodeURIComponent(p.id);
  var c=document.createElement('span');c.className='chip';c.textContent=p.topic||'Post';var h=document.createElement('h3');h.textContent=p.title;var d=document.createElement('p');d.textContent=p.summary||'';var m=document.createElement('span');m.className='more';m.textContent='Read more \u2192';
  a.appendChild(c);a.appendChild(h);a.appendChild(d);a.appendChild(m);postsEl.appendChild(a)})}
// Single post
if($('#pBody')){var id=new URLSearchParams(location.search).get('id'),p=P.filter(function(x){return x.id===id})[0];
 if(p){document.title=p.title+' | Landbridge Innovation Centre';$('#pTitle').textContent=p.title;$('#pTopic').textContent=p.topic||'Blog';$('#pDate').textContent=fmt(p.date);$('#pBody').innerHTML=p.body}
 else{$('#pTitle').textContent='Post not found';$('#pBody').innerHTML='<p>We could not find that post. <a href="blog.html">Go back to the blog</a>.</p>'}}
// Gallery
var gal=$('#gallery');if(gal){var cur=[],idx=0,album='All';
 if(G.length){$('#galEmpty').hidden=true;
  var names=['All'];G.forEach(function(g){if(g.album&&names.indexOf(g.album)<0)names.push(g.album)});
  var al=$('#albums');if(names.length>2){names.forEach(function(n){var b=document.createElement('button');b.type='button';b.textContent=n;if(n==='All')b.className='on';b.onclick=function(){album=n;[].forEach.call(al.children,function(x){x.className=x===b?'on':''});draw()};al.appendChild(b)})}
  draw()}
 function draw(){gal.innerHTML='';cur=G.filter(function(g){return album==='All'||g.album===album});
  cur.forEach(function(g,i){var f=document.createElement('button');f.type='button';f.className='gi';f.setAttribute('aria-label','Open photo: '+(g.caption||''));var im=document.createElement('img');im.src=g.file;im.alt=g.caption||'';im.loading='lazy';f.appendChild(im);if(g.caption){var c=document.createElement('span');c.textContent=g.caption;f.appendChild(c)}f.onclick=function(){show(i)};gal.appendChild(f)})}
 var lb=$('#lb');
 function show(i){idx=(i+cur.length)%cur.length;var g=cur[idx];lb.hidden=false;lb.querySelector('img').src=g.file;lb.querySelector('img').alt=g.caption||'';lb.querySelector('figcaption').textContent=g.caption||'';document.body.style.overflow='hidden'}
 function hide(){lb.hidden=true;document.body.style.overflow=''}
 lb.querySelector('.lbx').onclick=hide;lb.querySelector('.lbp').onclick=function(){show(idx-1)};lb.querySelector('.lbn').onclick=function(){show(idx+1)};
 lb.onclick=function(e){if(e.target===lb)hide()};
 document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')hide();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)})}
})();
