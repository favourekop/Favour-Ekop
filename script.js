// Keep the public portfolio URL clean: remove tracking parameters and anchor fragments.
(function cleanPortfolioUrl(){
  if (window.location.search || window.location.hash) {
    window.history.replaceState(null, '', window.location.pathname);
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const targetId = decodeURIComponent(link.getAttribute('href').slice(1));
    const target = document.getElementById(targetId);
    if (!target) return;
    event.preventDefault();
    window.history.replaceState(null, '', window.location.pathname);
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const themes=['white','black','forest','ocean','violet','sunset','rose'];
function setTheme(t){if(!themes.includes(t))t='forest';document.documentElement.dataset.theme=t;try{localStorage.setItem('favour-theme',t)}catch{};$$('[data-theme-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeChoice===t)))}
try{setTheme(localStorage.getItem('favour-theme')||'forest')}catch{setTheme('forest')}
$$('[data-theme-choice]').forEach(b=>b.addEventListener('click',()=>setTheme(b.dataset.themeChoice)));
$('#mode').addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='white'?'black':'white'));
$('#menu').addEventListener('click',()=>{const n=$('.links');n.style.display=n.style.display==='flex'?'none':'flex';n.style.position='absolute';n.style.top='68px';n.style.left='0';n.style.right='0';n.style.padding='20px';n.style.background='var(--panel)';n.style.flexDirection='column'});
$$('.links a').forEach(a=>a.addEventListener('click',()=>{if(innerWidth<=850) $('.links').style.display='none'}));
$('#year').textContent=new Date().getFullYear();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});$$('.reveal').forEach(e=>io.observe(e));
let slide=0;const slides=$$('.slide');function showSlide(n){slide=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle('active',i===slide))}$('#prev').onclick=()=>showSlide(slide-1);$('#next').onclick=()=>showSlide(slide+1);

const key='favour-portfolio-posts-v1';let posts=[];try{posts=JSON.parse(localStorage.getItem(key)||'[]')}catch{}

function persist(){try{localStorage.setItem(key,JSON.stringify(posts))}catch{}}
function esc(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function renderPosts(){const host=$('#posts');if(!posts.length){host.innerHTML='<div class="empty">Nothing posted yet. Add your first update.</div>';return}host.innerHTML=[...posts].sort((a,b)=>b.date.localeCompare(a.date)).map(p=>'<article class="card post"><div class="postmeta">'+esc(p.type.toUpperCase())+' · '+esc(p.date)+'</div><h3>'+esc(p.title)+'</h3><p>'+esc(p.body)+'</p>'+(p.link?'<p><a style="color:var(--accent);font-size:12px" target="_blank" rel="noreferrer" href="'+esc(p.link)+'">Open link ↗</a></p>':'')+'<div class="postactions"><button class="btn smallbtn" data-edit="'+esc(p.id)+'">Edit</button><button class="btn smallbtn" data-delete="'+esc(p.id)+'">Delete</button></div></article>').join('');$$('[data-edit]').forEach(b=>b.onclick=()=>editPost(b.dataset.edit));$$('[data-delete]').forEach(b=>b.onclick=()=>{if(confirm('Delete this post from this browser?')){posts=posts.filter(p=>p.id!==b.dataset.delete);persist();renderPosts()}})}
function resetForm(){ $('#post-form').reset();$('#post-id').value='';$('#form-title').textContent='Add an update';$('#post-date').value=new Date().toISOString().slice(0,10)}
function editPost(id){const p=posts.find(p=>p.id===id);if(!p)return;$('#post-id').value=p.id;$('#post-type').value=p.type;$('#post-date').value=p.date;$('#post-title').value=p.title;$('#post-body').value=p.body;$('#post-link').value=p.link||'';$('#form-title').textContent='Edit post';$('#admin').classList.add('open');$('#admin').scrollIntoView({behavior:'smooth',block:'center'})}
$('#toggle-admin').onclick=()=>{$('#admin').classList.toggle('open');if($('#admin').classList.contains('open'))resetForm()};
$('#cancel-edit').onclick=resetForm;$('#post-date').value=new Date().toISOString().slice(0,10);
$('#post-form').addEventListener('submit',e=>{e.preventDefault();const id=$('#post-id').value||crypto.randomUUID();const item={id,type:$('#post-type').value,date:$('#post-date').value,title:$('#post-title').value.trim(),body:$('#post-body').value.trim(),link:$('#post-link').value.trim()};const idx=posts.findIndex(p=>p.id===id);if(idx>=0)posts[idx]=item;else posts.push(item);persist();renderPosts();resetForm();$('#admin').classList.remove('open')});
$('#contact-form').addEventListener('submit',e=>{e.preventDefault();const subject=encodeURIComponent('Portfolio enquiry from '+$('#sender').value);const body=encodeURIComponent('From: '+$('#sender').value+' ('+$('#sender-email').value+')\n\n'+$('#message').value);location.href='mailto:cs@ekopdesignzhub.org?subject='+subject+'&body='+body});
renderPosts();
