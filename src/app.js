import { translations } from './i18n/translations.js';
import { supabase } from './lib/supabase.js';

const roles=['customer','seller','admin','courier'];
const meta={customer:['Харидор','blue','bag'],seller:['Фурӯшанда','violet','store'],admin:['Администратор','dark','shield'],courier:['Курьер','orange','route']};
const $=s=>document.querySelector(s);
const esc=v=>String(v??'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=v=>new Intl.NumberFormat('tg-TJ',{style:'currency',currency:'TJS'}).format(Number(v||0)/100);
let lang=localStorage.getItem('ravon-language')||'tg', route=location.pathname.split('/').filter(Boolean)[0]||'home';
let session=null, profile=null, userRoles=[], cart=[], pendingPhone='';
const t=()=>translations[lang]||translations.tg;
const icon=n=>({bag:'▱',store:'▦',shield:'⬡',route:'⌁',search:'⌕',cart:'🛒',box:'▣',logout:'↪',plus:'＋'}[n]||'•');
const brand=()=>'<a class="brand" href="/"><span class="brand-mark">R</span>RAVON<span class="brand-dot">.</span></a>';
function header(){return '<header class="topbar">'+brand()+'<div class="topbar-meta"><label class="language-picker">◎ <select id="lang"><option value="tg" '+(lang==='tg'?'selected':'')+'>Тоҷикӣ</option><option value="ru" '+(lang==='ru'?'selected':'')+'>Русский</option><option value="en" '+(lang==='en'?'selected':'')+'>English</option></select></label>'+(session?'<button class="icon-button" data-action="logout">↪</button>':'')+'</div></header>'}
function shell(body,cls=''){return '<div class="site-shell '+cls+'">'+header()+'<main class="page-content">'+body+'</main><footer class="footer">'+brand()+'<span>© 2026 RAVON · Tajikistan</span></footer></div>'}
function home(){const x=t();$('#app').innerHTML=shell('<section class="hero"><div class="hero-content"><span class="hero-kicker">● '+x.market+'</span><h1>'+x.heroA+'<br><em>'+x.heroB+'</em></h1><p class="hero-description">'+x.heroText+'</p><div class="hero-foot">ONE PLATFORM · FOUR EXPERIENCES</div></div><div class="hero-art"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="art-core">R<small>RAVON</small></div><span class="art-node node-one">SHOP</span><span class="art-node node-two">SELL</span><span class="art-node node-three">MOVE</span></div></section><section class="apps-section"><div class="section-heading"><div><span class="section-kicker">'+x.ecosystem+'</span><h2>'+x.choose+'</h2></div></div><div class="app-grid">'+roles.map((r,i)=>'<a class="app-card '+meta[r][1]+'" href="/'+r+'"><div class="card-top"><span class="app-icon">'+icon(meta[r][2])+'</span><span class="card-index">0'+(i+1)+'</span></div><div class="card-copy"><span class="eyebrow">'+x[r].eyebrow+'</span><h2>'+x[r].name+'</h2><p>'+x[r].description+'</p></div><span class="card-link">'+x.open+' →</span></a>').join('')+'</div></section>')}
function auth(){const x=t();$('#app').innerHTML=shell('<section class="auth-layout"><div class="auth-brand-panel"><span class="section-kicker">RAVON · SECURE ACCESS</span><h1>Ба RAVON ворид шавед.</h1><p>Бо рақами телефони Тоҷикистон сабти ном ё воридшавӣ кунед. Рамзи якдафъаина танҳо баъди фаъол шудани SMS-провайдер фиристода мешавад.</p><div class="auth-mark">R</div></div><form id="phone-form" class="auth-card"><span class="section-kicker">САБТИ НОМ / ВОРИДШАВӢ</span><h2>Рақами телефон</h2><p>Рақами 9-рақамаи худро ворид кунед ё +992-ро истифода баред.</p><input id="full-name" type="text" autocomplete="name" placeholder="Ному насаб (барои сабти номи нав)"><input id="phone" type="tel" inputmode="tel" autocomplete="tel" value="+992" placeholder="+992 900 00 00 00" required><div id="auth-message" class="notice" hidden></div><button class="primary-button" type="submit">Гирифтани рамзи SMS</button><small>Пас аз тасдиқи рамз профили муштарӣ сохта мешавад.</small></form></section>')}
function verify(){ $('#app').innerHTML=shell('<section class="auth-layout"><div class="auth-brand-panel"><span class="section-kicker">RAVON · OTP</span><h1>Рамзи тасдиқро ворид кунед.</h1><p>Рамз ба '+esc(pendingPhone)+' фиристода шуд.</p><div class="auth-mark">R</div></div><form id="otp-form" class="auth-card"><h2>Рамзи SMS</h2><input id="otp" inputmode="numeric" autocomplete="one-time-code" maxlength="6" minlength="6" pattern="[0-9]{6}" placeholder="000000" required><div id="auth-message" class="notice" hidden></div><button class="primary-button" type="submit">Тасдиқ ва идома</button><button class="text-button" type="button" data-action="resend">Аз нав фиристодан</button></form></section>')}
async function rows(table,select='*',eq=null){let q=supabase.from(table).select(select);if(eq)q=q.eq(eq[0],eq[1]);const {data,error}=await q.limit(100);if(error)throw error;return data||[]}
function table(data,cols){if(!data.length)return '<div class="empty-state"><h3>Ҳоло маълумот нест</h3><p>Маълумот баъди фаъол шудани бахш пайдо мешавад.</p></div>';return '<div class="table-wrap"><table><thead><tr>'+cols.map(c=>'<th>'+c[0]+'</th>').join('')+'</tr></thead><tbody>'+data.map(row=>'<tr>'+cols.map(c=>'<td>'+esc(c[1](row))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
function nav(){return '<aside class="side-nav"><div class="nav-user"><div class="avatar">R</div><div><strong>'+esc(profile?.full_name||profile?.phone)+'</strong><small>'+meta[route][0]+'</small></div></div><a class="nav-link active" href="/'+route+'">⌂ Шарҳи умумӣ</a><a class="nav-link" href="/">← Баромадан ба меню</a></aside>'}
async function workspace(){const title={customer:'Бозори RAVON',seller:'Панели фурӯшанда',admin:'Идоракунии RAVON',courier:'Панели курьер'}[route];$('#app').innerHTML=shell('<div class="dashboard">'+nav()+'<section class="dashboard-main"><div class="dashboard-heading"><div><span class="section-kicker">'+meta[route][0].toUpperCase()+' · RAVON</span><h1>'+title+'</h1><p>Идоракунии ҳаррӯзаи платформа.</p></div><span class="status-pill">ONLINE</span></div><div id="data-area"><div class="loading-state">Бор шуда истодааст…</div></div></section></div>','workspace-shell '+meta[route][1]);
try{let html='';
if(route==='customer'){const p=await rows('products','id,title_tg,title_ru,title_en,price_minor,stores(name),product_images(storage_path)');html='<div class="toolbar"><label class="search-box">⌕ <input id="search" placeholder="Ҷустуҷӯи маҳсулот…"></label><span class="cart-count">🛒 Сабад: '+cart.length+'</span></div><div class="product-grid">'+(p.length?p.map(a=>'<article class="product-card"><div class="product-photo"><span>R</span></div><div class="product-info"><span class="product-category">'+esc(a.stores?.name||'RAVON')+'</span><h3>'+esc(a.title_tg||a.title_ru||a.title_en)+'</h3><strong>'+money(a.price_minor)+'</strong></div><button class="small-button" data-cart="'+a.id+'">＋ Сабад</button></article>').join(''):'<div class="empty-state"><h3>Маҳсулот ҳоло нест</h3><p>Маҳсулоти мағозаҳои тасдиқшуда дар ин ҷо пайдо мешаванд.</p></div>')+'</div>'}
if(route==='seller'){const s=await rows('stores','id,name,status,owner_id',['owner_id',session.user.id]);const p=await rows('products','id,store_id,title_tg,status,price_minor,stock_quantity');const own=p.filter(a=>s.some(b=>b.id===a.store_id));html='<div class="stats-grid"><div class="stat-card"><span>Мағозаҳо</span><strong>'+s.length+'</strong></div><div class="stat-card"><span>Маҳсулот</span><strong>'+own.length+'</strong></div></div><div class="section-heading compact"><h2>Мағозаҳои ман</h2><button class="primary-button" data-action="store">＋ Мағозаи нав</button></div>'+table(s,[['Ном',a=>a.name],['Ҳолат',a=>a.status]])+'<div class="section-heading compact"><h2>Маҳсулоти ман</h2><button class="secondary-button" data-action="product">＋ Маҳсулоти нав</button></div>'+table(own,[['Маҳсулот',a=>a.title_tg],['Нарх',a=>money(a.price_minor)],['Ҳолат',a=>a.status]])}
if(route==='admin'){const [s,p,o]=await Promise.all([rows('stores','id,name,status'),rows('products','id,title_tg,status'),rows('orders','id,order_number,status,total_minor')]);html='<div class="stats-grid"><div class="stat-card"><span>Мағозаҳо</span><strong>'+s.length+'</strong></div><div class="stat-card"><span>Маҳсулот</span><strong>'+p.length+'</strong></div><div class="stat-card"><span>Фармоишҳо</span><strong>'+o.length+'</strong></div></div><h2>Мағозаҳо</h2>'+table(s,[['Ном',a=>a.name],['Ҳолат',a=>a.status]])+'<h2>Фармоишҳо</h2>'+table(o,[['№',a=>a.order_number],['Ҳолат',a=>a.status],['Ҳамагӣ',a=>money(a.total_minor)]])}
if(route==='courier'){const d=await rows('delivery_assignments','id,status,courier_id,orders(order_number,status,delivery_address)', ['courier_id',session.user.id]);html='<h2>Супоришҳои расонидан</h2>'+(d.length?d.map(a=>'<article class="delivery-card"><div><span class="section-kicker">ФАРМОИШ #'+esc(a.orders?.order_number)+'</span><h3>'+esc(a.status)+'</h3><p>'+esc(JSON.stringify(a.orders?.delivery_address||{}))+'</p></div><select data-delivery="'+a.id+'"><option value="accepted">Қабул шуд</option><option value="picked_up">Гирифта шуд</option><option value="in_transit">Дар роҳ</option></select></article>').join(''):'<div class="empty-state"><h3>Ҳоло супориш нест</h3></div>')}
$('#data-area').innerHTML=html;
}catch(e){$('#data-area').innerHTML='<div class="empty-state error-state"><h3>Маълумот дастрас нест</h3><p>'+esc(e.message)+'</p><small>Нақши корбар ё сиёсати иҷозатҳоро санҷед.</small></div>'}}
function showAuthMessage(message){const box=$('#auth-message');if(box){box.hidden=false;box.textContent=message}else alert(message)}
function normalizePhone(value){const digits=String(value||'').replace(/\D/g,'');if(digits.length===9)return '+992'+digits;if(digits.length===12&&digits.startsWith('992'))return '+'+digits;throw new Error('Рақами телефонро дуруст ворид кунед: +992 ва 9 рақам.')}
function accessDenied(){const roleName={customer:'муштарӣ',seller:'соҳибкор',courier:'курьер',admin:'администратор'}[route]||'ин барнома';$('#app').innerHTML=shell('<section class="auth-layout"><div class="auth-brand-panel"><span class="section-kicker">RAVON · ACCESS CONTROL</span><h1>Дастрасӣ иҷозат дода нашудааст.</h1><p>Ин барнома танҳо барои нақши тасдиқшудаи '+roleName+' дастрас аст. Нақши худро аз Admin тасдиқ кунед.</p></div><div class="auth-card"><h2>Ҳифзи чор барномаи алоҳида</h2><p>Ҳисоби шумо иҷозати ворид шудан ба ин панелро надорад.</p><a class="primary-button" href="/">Бозгашт ба интихоби барномаҳо</a><button class="text-button" data-action="logout">Баромадан</button></div></section>')}
async function refresh(){const {data,error}=await supabase.auth.getSession();if(error)throw error;session=data.session;profile=null;userRoles=[];if(session){const [p,r]=await Promise.all([supabase.from('profiles').select('*').eq('id',session.user.id).maybeSingle(),supabase.from('user_roles').select('role').eq('user_id',session.user.id)]);if(p.error)throw p.error;if(r.error)throw r.error;profile=p.data;userRoles=(r.data||[]).map(x=>x.role)}if(route==='home')home();else if(!roles.includes(route)){route='home';home()}else if(!session)auth();else if(!userRoles.includes(route))accessDenied();else await workspace()}
async function safeRefresh(){try{await refresh()}catch(error){$('#app').innerHTML=shell('<section class="empty-state error-state"><h2>RAVON муваққатан дастрас нест</h2><p>'+esc(error.message)+'</p><button class="primary-button" onclick="location.reload()">Аз нав кӯшиш кардан</button></section>')}}
document.addEventListener('change',async e=>{if(e.target.id==='lang'){lang=e.target.value;localStorage.setItem('ravon-language',lang);refresh()}if(e.target.matches('[data-delivery]')){const {error}=await supabase.from('delivery_assignments').update({status:e.target.value,updated_at:new Date().toISOString()}).eq('id',e.target.dataset.delivery);alert(error?.message||'Ҳолати расонидан нав шуд.')}});
document.addEventListener('submit',async e=>{if(e.target.id==='phone-form'){e.preventDefault();try{pendingPhone=normalizePhone($('#phone').value);const fullName=$('#full-name').value.trim();const {error}=await supabase.auth.signInWithOtp({phone:pendingPhone,options:{data:{full_name:fullName},shouldCreateUser:true}});if(error){if(error.code==='phone_provider_disabled'||/unsupported phone provider/i.test(error.message)){showAuthMessage('SMS-провайдер дар Supabase фаъол нест. Барои фиристодани рамзи воқеӣ бояд провайдери SMS ва маълумоти ҳисоби он пайваст шавад.')}else showAuthMessage(error.message)}else verify()}catch(error){showAuthMessage(error.message)}}if(e.target.id==='otp-form'){e.preventDefault();const {data,error}=await supabase.auth.verifyOtp({phone:pendingPhone,token:$('#otp').value.trim(),type:'sms'});if(error)showAuthMessage(error.message);else{session=data.session;await safeRefresh()}}});
document.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-action], [data-cart]');
  if (!button) return;
  const action = button.dataset.action;
  if (action === 'logout') {
    await supabase.auth.signOut();
    session = null; profile = null; userRoles = []; route = 'home'; home();
    return;
  }
  if (action === 'resend') {
    const { error } = await supabase.auth.signInWithOtp({ phone: pendingPhone });
    if(error) showAuthMessage(error.message); else showAuthMessage('Дархости рамзи нав фиристода шуд.');
    return;
  }
  if (action === 'store') {
    const name = prompt('Номи мағоза:');
    if (!name) return;
    const { error } = await supabase.from('stores').insert({ owner_id: session.user.id, name, status: 'pending' });
    alert(error?.message || 'Мағоза барои тасдиқ фиристода шуд.');
    await workspace();
    return;
  }
  if (action === 'product') {
    const title = prompt('Номи маҳсулот:');
    if (!title) return;
    const price = Number(prompt('Нарх бо сомонӣ:', '10'));
    const stores = await rows('stores', 'id', ['owner_id', session.user.id]);
    if (!Number.isFinite(price) || price <= 0 || !stores.length) return;
    const { error } = await supabase.from('products').insert({
      store_id: stores[0].id, title_tg: title, title_ru: title, title_en: title,
      price_minor: Math.round(price * 100), status: 'draft'
    });
    alert(error?.message || 'Маҳсулот ҳамчун лоиҳа сабт шуд.');
    await workspace();
    return;
  }
  if (button.dataset.cart) {
    cart.push(button.dataset.cart);
    alert('Ба сабад илова шуд.');
  }
});
supabase.auth.onAuthStateChange((_event,s)=>{session=s;if(!s){profile=null}});
safeRefresh();
