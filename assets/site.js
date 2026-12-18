/* Shared nav + footer, and small interactions for every inner page. */
(function(){
  var here=location.pathname.split('/').pop()||'index.html';
  var L=[['index.html','Home'],['story.html','Our Story'],['events.html','Reunion'],['updates.html','Updates'],['gallery.html','Gallery']];
  var links=L.map(function(l){return '<a href="'+l[0]+'"'+(l[0]===here?' aria-current="page"':'')+'>'+l[1]+'</a>'}).join('');
  var slot=document.getElementById('nav-slot');
  if(slot){slot.outerHTML='<nav aria-label="Main"><a class="mark" href="index.html" aria-label="Borne family home">B<span style="margin-left:-.12em">F</span><small>Borne<br>Family</small></a><div class="links">'+links+'</div><a class="crest" href="index.html" aria-hidden="true" tabindex="-1"><svg width="30" height="22" viewBox="0 0 30 22" fill="none" stroke="#f4ead8" stroke-width="2" stroke-linecap="round"><path d="M15 21V10M15 14c-4-1-7-4-9-8M15 12c4-1 7-4 9-8M15 9c-2-2-3-5-3-7M15 9c2-2 3-5 3-7"/></svg>NOLA</a><a class="nav-cta" href="events.html#rsvp"><span>RSVP for the reunion</span><i aria-hidden="true">›</i></a></nav>'}
  var f=document.getElementById('site-footer');
  if(f){f.className='site-foot';f.innerHTML='<div class="wrap"><div class="foot-grid"><div><p class="brandline">Borne Family</p><p class="brandp">One seed, Borne many. Rooted in Southern Louisiana and still growing.</p></div><div><h5>Explore</h5><ul>'+L.map(function(l){return '<li><a href="'+l[0]+'">'+l[1]+'</a></li>'}).join('')+'</ul></div><div><h5>Stay in touch</h5><ul><li><a href="mailto:reunion@example.com">reunion@example.com</a></li><li><a href="#">Family Facebook group</a></li><li><a href="story.html#share">Share a family story</a></li></ul></div></div><div class="copy"><span>© 2027 Borne Family. All rights reserved.</span><span>Southern Louisiana · New Orleans</span></div></div>'}

  /* forms: no server yet, so they open an email to the committee with the answers filled in */
  document.querySelectorAll('form[data-mail]').forEach(function(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var lines=[];
      form.querySelectorAll('input,select,textarea').forEach(function(el){
        if(!el.name||!el.value)return;
        var lab=el.closest('label');lines.push((lab?lab.firstChild.textContent.trim():el.name)+': '+el.value);
      });
      var href='mailto:reunion@example.com?subject='+encodeURIComponent(form.dataset.subject)+'&body='+encodeURIComponent(lines.join('\n'));
      var msg=form.querySelector('.form-msg');
      if(msg)msg.textContent='Opening your email app with your answers filled in. Press send there to finish.';
      location.href=href;
    });
  });

  /* tabs */
  document.querySelectorAll('[data-tabs]').forEach(function(wrap){
    var tabs=wrap.querySelectorAll('[role=tab]');
    function show(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);document.getElementById(x.getAttribute('aria-controls')).hidden=!on})}
    tabs.forEach(function(t){t.addEventListener('click',function(){show(t)})});
  });

  /* gallery filter + lightbox */
  var gal=document.querySelector('.gal');
  if(gal){
    var figs=[].slice.call(gal.querySelectorAll('figure'));
    document.querySelectorAll('[data-filter]').forEach(function(b){
      b.addEventListener('click',function(){
        document.querySelectorAll('[data-filter]').forEach(function(x){x.setAttribute('aria-selected',x===b)});
        var c=b.dataset.filter;figs.forEach(function(fg){fg.hidden=!(c==='all'||fg.dataset.cat===c)});
      });
    });
    var dlg=document.getElementById('lb'),idx=0;
    function vis(){return figs.filter(function(x){return !x.hidden})}
    function open(i){var v=vis();idx=(i+v.length)%v.length;var fg=v[idx];
      dlg.querySelector('img').src=fg.dataset.full;dlg.querySelector('img').alt=fg.querySelector('img').alt;
      dlg.querySelector('small').textContent=fg.dataset.kick;dlg.querySelector('b').textContent=fg.dataset.title;
      if(!dlg.open)dlg.showModal()}
    figs.forEach(function(fg){fg.addEventListener('click',function(){open(vis().indexOf(fg))})});
    dlg.querySelector('.lb-prev').addEventListener('click',function(){open(idx-1)});
    dlg.querySelector('.lb-next').addEventListener('click',function(){open(idx+1)});
    dlg.querySelector('.lb-close').addEventListener('click',function(){dlg.close()});
    dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
    dlg.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')open(idx-1);if(e.key==='ArrowRight')open(idx+1)});
  }

  /* elders search */
  var q=document.getElementById('find');
  if(q){q.addEventListener('input',function(){
    var v=q.value.trim().toLowerCase(),n=0;
    document.querySelectorAll('.gen li').forEach(function(li){var ok=!v||li.textContent.toLowerCase().indexOf(v)>-1;li.hidden=!ok;if(ok)n++});
    document.getElementById('find-empty').hidden=n>0;
  })}

  /* updates filter */
  document.querySelectorAll('[data-ufilter]').forEach(function(b){
    b.addEventListener('click',function(){
      document.querySelectorAll('[data-ufilter]').forEach(function(x){x.setAttribute('aria-selected',x===b)});
      var c=b.dataset.ufilter;document.querySelectorAll('.apost').forEach(function(p){p.hidden=!(c==='all'||p.dataset.cat===c)});
    });
  });
})();

/* Footer: top of the oak in the corner, with leaves drifting off it */
(function(){
  var f=document.querySelector('.site-foot');if(!f||f.querySelector('.foot-tree'))return;
  var cols=['#b8862d','#d4a24a','#9a6a14','#3a3126','#c9983c','#15110e'];
  var seed=11;function r(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}
  var h='<div class="foot-tree" aria-hidden="true"><div class="ft-art"></div><div class="ft-leaves">';
  for(var i=0;i<16;i++){
    var sz=9+r()*14,x=4+r()*34,y=22+r()*46;
    h+='<i class="lf" style="right:'+x.toFixed(1)+'%;bottom:'+y.toFixed(1)+'%;width:'+sz.toFixed(1)+'px;height:'+(sz*.62).toFixed(1)+'px;background:'+cols[i%cols.length]+';--dx:'+(-(180+r()*420)).toFixed(0)+'px;--dy:'+(40+r()*170).toFixed(0)+'px;--r:'+((r()>.5?1:-1)*(180+r()*380)).toFixed(0)+'deg;--s:'+(-(r()*40)).toFixed(0)+'px;animation-duration:'+(9+r()*8).toFixed(1)+'s;animation-delay:'+(-r()*14).toFixed(1)+'s"></i>';
  }
  f.insertAdjacentHTML('beforeend',h+'</div></div>');
})();

/* Hero: leaves loosen from the canopy and fall */
(function(){
  var c=document.querySelector('.cover');if(!c||c.querySelector('.hero-leaves'))return;
  var cols=['#b8862d','#d4a24a','#9a6a14','#3a3126','#c9983c','#15110e'];
  var seed=29;function r(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}
  var h='<div class="hero-leaves" aria-hidden="true">';
  for(var i=0;i<22;i++){
    var sz=9+r()*14,x=14+r()*72,y=4+r()*38,left=x<50;
    h+='<i class="lf fall" style="left:'+x.toFixed(1)+'%;top:'+y.toFixed(1)+'%;width:'+sz.toFixed(1)+'px;height:'+(sz*.62).toFixed(1)+'px;background:'+cols[i%cols.length]+';--dx:'+((r()-.4)*260).toFixed(0)+'px;--dy:'+(300+r()*260).toFixed(0)+'px;--r:'+((r()>.5?1:-1)*(200+r()*400)).toFixed(0)+'deg;--s:'+((r()-.5)*90).toFixed(0)+'px;animation-duration:'+(9+r()*8).toFixed(1)+'s;animation-delay:'+(-r()*16).toFixed(1)+'s"></i>';
  }
  c.insertAdjacentHTML('beforeend',h+'</div>');
})();
