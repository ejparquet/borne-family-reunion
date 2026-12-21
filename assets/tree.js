/* Family trees: pick a branch, see it by generation, open anyone for their family. Data: assets/family.js */
(function(){
  var T=window.FAMILY_TREES; if(!T)return;
  var P={}, branchOf={}, kids={};
  Object.keys(T).forEach(function(k){T[k].people.forEach(function(p){P[p.id]=p;branchOf[p.id]=k;})});
  function arr(v){return !v?[]:Array.isArray(v)?v:[v]}
  // spouses are stored on one person; make it two-way
  var sp={};Object.keys(P).forEach(function(id){sp[id]=sp[id]||[]});
  Object.keys(P).forEach(function(id){arr(P[id].spouse).forEach(function(o){if(!P[o])return;if(sp[id].indexOf(o)<0)sp[id].push(o);if(sp[o].indexOf(id)<0)sp[o].push(id)})});
  Object.keys(P).forEach(function(id){arr(P[id].parents).forEach(function(par){(kids[par]=kids[par]||[]).push(id)})});
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function parentsOf(id){return arr(P[id].parents).filter(function(x){return P[x]})}
  var memo={};
  function gen(id,stack){
    if(memo[id]!=null)return memo[id];
    stack=stack||{};if(stack[id])return 0;stack[id]=1;
    var ps=parentsOf(id),g;
    if(ps.length){g=1+Math.max.apply(null,ps.map(function(x){return gen(x,stack)}))}
    else{var wed=sp[id].filter(function(s){return parentsOf(s).length});g=wed.length?Math.max.apply(null,wed.map(function(s){return gen(s,stack)})):0}
    return memo[id]=g;
  }
  function life(p){var b=p.born||'',d=p.died;return b?(d?b+' – '+d:(/_/.test(b)?b:'b. '+b)):''}
  function short(p){return p.name}
  var SIL="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 455"><circle cx="180" cy="170" r="62" fill="#fffdf8" opacity=".55"/><path d="M60 455c6-95 54-150 120-150s114 55 120 150z" fill="#fffdf8" opacity=".55"/></svg>');
  function photo(p){return p.photo?'<img src="'+esc(p.photo)+'" alt="">':'<img class="sil" src="'+SIL+'" alt="">'}
  function card(p,fam){
    return '<button type="button" class="person" data-id="'+esc(p.id)+'" style="--fam:'+fam.color+'" aria-label="'+esc(p.name)+', '+esc(life(p))+'. Open family.">'+photo(p)+
      '<span class="person-name">'+esc(p.name)+'<small>'+esc(life(p))+'</small></span></button>';
  }
  var GEN=['The earliest generation','Their children','Grandchildren','Great-grandchildren','Great-great-grandchildren','The newest generation'];

  var pick=document.getElementById('family-pick'),tree=document.getElementById('tree'),
      dlg=document.getElementById('person-dialog'),pd=document.getElementById('pd-content'),
      q=document.getElementById('person-search'),res=document.getElementById('search-results');
  if(!pick||!tree)return;

  pick.innerHTML=Object.keys(T).map(function(k){var f=T[k];
    return '<button type="button" class="fam-card" data-fam="'+k+'" aria-pressed="false" style="--fam:'+f.color+';--famink:'+f.ink+'"><span class="badge">'+f.letter+'</span><h3>'+esc(f.name)+'</h3><p>'+esc(f.blurb)+'</p><span class="fam-go">See the generations <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 3v10m-4-4 4 4 4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>'}).join('');

  function showTree(key,scroll){
    var f=T[key];if(!f)return;
    pick.querySelectorAll('.fam-card').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.fam===key)});
    var inB={};f.people.forEach(function(p){inB[p.id]=1});
    var seen={},rows={};
    function unitOf(id){ // person plus spouses, in a row
      var ids=[id].concat(sp[id].filter(function(s){return !parentsOf(s).length||!inB[s]||s===id}));
      ids.forEach(function(x){seen[x]=1});
      return ids;
    }
    f.people.forEach(function(p){
      if(seen[p.id])return;
      var ps=parentsOf(p.id);
      // an in-law with no parents is drawn next to their partner
      if(!ps.length&&sp[p.id].some(function(s){return inB[s]&&parentsOf(s).length}))return;
      var g=gen(p.id),key2=ps.slice().sort().join('+')||'root';
      var u=unitOf(p.id);
      ((rows[g]=rows[g]||{})[key2]=rows[g][key2]||{ps:ps,units:[]}).units.push(u);
    });
    var html='<div class="tree-head"><h3>'+esc(f.name)+'</h3><p>Oldest at the top. Open anyone to see their parents, siblings, spouse, children and grandchildren.</p></div>';
    Object.keys(rows).sort(function(a,b){return a-b}).forEach(function(g){
      html+='<div class="tgen"><h4 class="tgen-label">'+esc(GEN[g]||('Generation '+(+g+1)))+'</h4><div class="tgen-row">';
      Object.keys(rows[g]).forEach(function(k2){
        var c=rows[g][k2];
        var lab=c.ps.length?'Children of '+c.ps.map(function(x){return esc(short(P[x]))}).join(' &amp; '):'';
        html+='<div class="cluster'+(c.ps.length?'':' root')+'">'+(lab?'<p class="cluster-label">'+lab+'</p>':'')+'<div class="cluster-units">'+
          c.units.map(function(u){return '<div class="unit">'+u.map(function(id,i){return (i?'<span class="bond" aria-label="married"><span></span></span>':'')+card(P[id],f)}).join('')+'</div>'}).join('')+'</div></div>';
      });
      html+='</div></div>';
    });
    tree.innerHTML=html;tree.style.setProperty('--tfam',f.color);tree.hidden=false;
    if(scroll!==false)tree.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});
  }
  pick.addEventListener('click',function(e){var b=e.target.closest('.fam-card');if(!b)return;showTree(b.dataset.fam);history.replaceState(null,'','#generations-'+b.dataset.fam)});

  /* ---- person dialog ---- */
  var trail=[],lastFocus;
  function siblings(id){var ps=parentsOf(id),out={};ps.forEach(function(x){(kids[x]||[]).forEach(function(c){if(c!==id)out[c]=1})});return Object.keys(out)}
  function grand(id){var out={};(kids[id]||[]).forEach(function(c){(kids[c]||[]).forEach(function(g){out[g]=1})});return Object.keys(out)}
  function chips(ids){return ids.map(function(i){var p=P[i];return '<button type="button" class="chip" data-go="'+esc(i)+'"><b>'+esc(p.name)+'</b><small>'+esc(life(p))+'</small></button>'}).join('')}
  function group(title,ids){return ids.length?'<div class="pd-group"><h5>'+title+'</h5><div class="chips">'+chips(ids)+'</div></div>':''}
  function render(id){
    var p=P[id],f=T[branchOf[id]];
    var bio=p.bio?p.bio.split('\n\n').map(function(s){return '<p>'+esc(s)+'</p>'}).join(''):'<p>No story yet. If you knew '+esc(p.name)+', <a href="#share" data-close>share what you remember</a>.</p>';
    dlg.style.setProperty('--pfam',f.color);pd.innerHTML=(trail.length>1?'<button type="button" class="pd-back" data-back><svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13 8H3m4-4L3 8l4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>Back</button>':'')+
      '<div class="pd-top"><div class="pd-photo" style="--fam:'+f.color+'">'+photo(p)+'</div><div><p class="pd-branch" style="--fam:'+f.color+'">'+esc(f.name)+'</p><h3 id="pd-name">'+esc(p.name)+'</h3><p class="pd-life">'+esc(life(p))+(p.place?' · '+esc(p.place):'')+'</p></div></div>'+
      '<div class="pd-bio'+(p.bio?'':' empty')+'">'+bio+'</div>'+
      '<div class="pd-family">'+group('Parents',parentsOf(id))+group(sp[id].length>1?'Spouses':'Spouse',sp[id])+group('Siblings',siblings(id))+group('Children',kids[id]||[])+group('Grandchildren',grand(id))+'</div>';
  }
  function open(id){lastFocus=document.activeElement;trail=[id];render(id);if(!dlg.open)dlg.showModal();pd.scrollTop=0}
  function go(id){trail.push(id);render(id);pd.scrollTop=0;var h=pd.querySelector('h3');if(h){h.setAttribute('tabindex','-1');h.focus()}}
  tree.addEventListener('click',function(e){var b=e.target.closest('.person');if(b)open(b.dataset.id)});
  dlg.addEventListener('click',function(e){
    if(e.target===dlg||e.target.closest('[data-close]')){dlg.close();return}
    var g=e.target.closest('[data-go]');if(g){go(g.dataset.go);return}
    if(e.target.closest('[data-back]')){trail.pop();render(trail[trail.length-1])}
  });
  dlg.addEventListener('close',function(){lastFocus&&lastFocus.focus&&lastFocus.focus()});

  /* ---- search ---- */
  q&&q.addEventListener('input',function(){
    var v=q.value.trim().toLowerCase();
    if(v.length<2){res.hidden=true;res.innerHTML='';return}
    var hits=Object.keys(P).filter(function(i){return (P[i].name+' '+(P[i].place||'')).toLowerCase().indexOf(v)>-1}).slice(0,8);
    res.hidden=false;
    res.innerHTML=hits.length?hits.map(function(i){var p=P[i];return '<button type="button" data-open="'+esc(i)+'"><b>'+esc(p.name)+'</b><small>'+esc(T[branchOf[i]].name)+' · '+esc(life(p))+'</small></button>'}).join(''):'<p>No one by that name yet. Know who is missing? <a href="#share">Tell us</a>.</p>';
  });
  res&&res.addEventListener('click',function(e){var b=e.target.closest('[data-open]');if(!b)return;var id=b.dataset.open;showTree(branchOf[id],false);open(id);res.hidden=true;q.value=''});

  var h=location.hash.slice(1);
  if(h.indexOf('generations-')===0)showTree(h.split('-')[1],false);
})();
