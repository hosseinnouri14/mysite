/* هسته مشترک سایت شخصی: محتوای پیش‌فرض، رنگ‌بندی‌ها، چهار طرح و رندر صفحه اول */
(function(w){
var DAYS=["شنبه","یکشنبه","دوشنبه","سه‌شنبه","چهارشنبه","پنجشنبه","جمعه"],S0=16,S1=43;
var DEF={template:'classic',palette:'teal',mode:'auto',accent:'',
  name:'حسین نوری کادیجانی',title:'مدرس برنامه‌نویسی · مهندس نرم‌افزار · نویسنده',
  headline:'برنامه‌نویسی را ساده یاد بدهیم و ساده یاد بگیریم.',
  lead:'من حسین نوری کادیجانی هستم؛ مهندس نرم‌افزار، معلم رسمی آموزش و پرورش در هنرستان فنی و حرفه‌ای، مدرس فرادرس و نویسنده محتوای برنامه‌نویسی.',
  cta1:'رزرو کلاس خصوصی',cta2:'مسیر کاری من',
  about:'فارغ‌التحصیل مهندسی کامپیوتر (نرم‌افزار) از دانشگاه تربیت دبیر شهید رجایی تهران هستم. هر روز به نوجوانان هنرستان درس‌های کامپیوتر می‌دهم و می‌دانم چه چیزی یادگیری را برای هر سن و سطحی آسان یا سخت می‌کند.\nدوره‌های آموزشی‌ام در فرادرس و مقاله‌هایم در مجله آن، حاصل همین تجربه است: توضیح روشن، مثال عملی و قدم‌به‌قدم.',
  skills:['برنامه‌نویسی','مهندسی نرم‌افزار','هوش مصنوعی برای کودکان','آموزش کودک و نوجوان','شبکه‌های کامپیوتری','تولید دوره آموزشی','محتوای سئو شده','مقاله فنی'],
  stats:[{n:'۱۳۹۵',l:'شروع تدریس در فرادرس'},{n:'۱۴۰۰',l:'آموزش کودکان در آکادمی یاسان'},{n:'۱۴۰۱',l:'نویسندگی در مجله فرادرس'},{n:'معلم رسمی',l:'فنی و حرفه‌ای'}],
  timeline:[{when:'از ۱۳۹۵ تا امروز',title:'مدرس فرادرس',text:'انتشار دوره‌های آموزشی مرتبط با برنامه‌نویسی.'},{when:'از ۱۴۰۰ تا امروز',title:'مدرس آکادمی یاسان',text:'آموزش برنامه‌نویسی و هوش مصنوعی به کودکان.'},{when:'از ۱۴۰۱ تا امروز',title:'نویسنده مجله فرادرس',text:'تولید محتوای متنی سئو شده درباره برنامه‌نویسی، کامپیوتر و شبکه.'},{when:'امروز',title:'معلم رسمی آموزش و پرورش',text:'تدریس دروس کامپیوتر به نوجوانان در مقطع فنی و حرفه‌ای.'}],
  courses:[{title:'طراحی اپلیکیشن موبایل با فلاتر',url:'https://faradars.org/courses/flutter-designing-mobile-application-using-flutter-fvflt0104',desc:'',kind:'دوره'},{title:'ساخت اپلیکیشن مترجم و گوینده صوتی با فلاتر',url:'https://faradars.org/courses/flutter-audio-translator-speaker-app-fvflt0103',desc:'',kind:'دوره'},{title:'آموزش پستمن؛ ابزار تست API',url:'https://faradars.org/courses/postman-api-testing-tool-fvpmn0105',desc:'',kind:'دوره'},{title:'ساخت وبلاگ شخصی با PHP',url:'https://faradars.org/courses/creating-a-personal-blog-using-php-fvprg316',desc:'',kind:'دوره'},{title:'نوشته‌های من در مجله فرادرس',url:'https://blog.faradars.org/author/h-nouri/',desc:'مقاله‌های برنامه‌نویسی و کامپیوتر',kind:'مقاله'}],
  services:[{title:'کلاس خصوصی برنامه‌نویسی',text:'از مبانی تا پروژه؛ برای دانش‌آموز، دانشجو و علاقه‌مند، متناسب با سطح و هدف شما.'},{title:'برنامه‌نویسی و هوش مصنوعی برای کودکان',text:'آموزش بازی‌محور و قابل فهم برای کودکان و نوجوانان.'},{title:'تولید محتوای آموزشی و فنی',text:'مقاله و متن سئو شده درباره برنامه‌نویسی، کامپیوتر و شبکه.'}],
  book:{title:'رزرو کلاس خصوصی',sub:'فرم را پر کنید تا پیام آماده شود و برای من بفرستید.',points:['برنامه‌نویسی و مبانی کامپیوتر','آموزش کودکان و نوجوانان','مشاوره مسیر یادگیری و پروژه'],note:'پاسخ‌گویی معمولاً ظرف یک تا دو روز کاری است.'},
  menu:[{label:'درباره من',target:'about',show:true},{label:'مسیر کاری',target:'path',show:true},{label:'دوره‌ها و نوشته‌ها',target:'courses',show:true},{label:'خدمات',target:'services',show:true},{label:'رزرو کلاس',target:'book',show:true,cta:true}],
  sections:{stats:true,about:true,path:true,courses:true,services:true,book:true},
  contact:{email:'hosseinnouri14@gmail.com',telegram:'hossein_nouri_k',faradars:'https://faradars.org/instructors/hossein-nouri-kadijani',instagram:'',linkedin:''}};
var PAL=[{id:'teal',n:'فیروزه‌ای',a:'#0f6b63',ad:'#5fd4c4'},{id:'ocean',n:'آبی اقیانوسی',a:'#1d4ed8',ad:'#7aa7ff'},{id:'violet',n:'بنفش',a:'#6d28d9',ad:'#b79cff'},{id:'amber',n:'نارنجی کهربایی',a:'#c2410c',ad:'#ffa66b'},{id:'rose',n:'رز',a:'#be185d',ad:'#ff8fbf'},{id:'forest',n:'سبز جنگلی',a:'#15803d',ad:'#7ee09b'},{id:'ink',n:'گرافیتی و طلایی',a:'#1f2937',ad:'#e6c36a'}];
var TPLS=[{id:'classic',n:'کلاسیک',d:'سربرگ با عکس قوسی؛ بخش‌ها در کارت‌های مرتب. مناسب معرفی کامل.',p:'teal',m:'auto'},{id:'modern',n:'مدرن',d:'بنر تمام‌عرض با عکس گرد و کارت‌های شیشه‌ای. حس حرفه‌ای و پرانرژی.',p:'violet',m:'dark'},{id:'side',n:'رزومه‌ای',d:'پروفایل ثابت در کنار و محتوا در ستون اصلی؛ مثل یک رزومه آنلاین.',p:'ocean',m:'light'},{id:'minimal',n:'مینیمال',d:'یک ستون باریک با تایپوگرافی بزرگ و فهرست ساده؛ تمیز و کم‌حاشیه.',p:'amber',m:'auto'}];
w.SITE_DEFAULT=DEF;w.SITE_PALETTES=PAL;w.SITE_TEMPLATES=TPLS;
function isObj(x){return x&&typeof x==='object'&&!Array.isArray(x)}
function merge(a,b){var o=JSON.parse(JSON.stringify(a));if(!isObj(b))return o;Object.keys(b).forEach(function(k){if(isObj(o[k])&&isObj(b[k]))o[k]=merge(o[k],b[k]);else if(b[k]!==undefined&&b[k]!==null)o[k]=JSON.parse(JSON.stringify(b[k]))});return o}
w.siteMerge=merge;
var E=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var U=function(u){u=String(u||'').trim();return /^(https?:\/\/|mailto:|tel:|#|\/)/i.test(u)?u:'#'};
var fa=function(n){return Number(n).toLocaleString('fa-IR')},$=function(i){return document.getElementById(i)};
function lum(h){var n=parseInt(h.slice(1),16);return .299*(n>>16)+.587*((n>>8)&255)+.114*(n&255)}
function ink(h){return lum(h)>150?'#10201e':'#ffffff'}
function mixW(h,t){var n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,m=function(x){return Math.round(x+(255-x)*t)};return '#'+[m(r),m(g),m(b)].map(function(x){return ('0'+x.toString(16)).slice(-2)}).join('')}
function pal(c){var p=PAL.filter(function(x){return x.id===c.palette})[0]||PAL[0],a=p.a,ad=p.ad;if(/^#[0-9a-f]{6}$/i.test(c.accent||'')){a=c.accent;ad=mixW(a,.4)}return {a:a,ad:ad}}
function mhref(t){t=String(t||'');return /^(about|path|courses|services|book|top)$/.test(t)?'#'+t:U(t)}
function ext(u){return /^https?:/i.test(u)?' target="_blank" rel="noopener"':''}
function paras(t){return String(t||'').split(/\n+/).filter(Boolean).map(function(p){return '<p>'+E(p)+'</p>'}).join('')}
function nav(c){return c.menu.filter(function(m){return m.show!==false}).map(function(m){var h=mhref(m.target);return '<a href="'+E(h)+'"'+ext(h)+(m.cta?' class="cta"':'')+'>'+E(m.label)+'</a>'}).join('')}
function soc(c){var k=c.contact||{},L=[];if(k.email)L.push(['ایمیل','mailto:'+k.email]);if(k.telegram)L.push(['تلگرام','https://t.me/'+String(k.telegram).replace(/^@/,'')]);if(k.faradars)L.push(['فرادرس',k.faradars]);if(k.instagram)L.push(['اینستاگرام',k.instagram]);if(k.linkedin)L.push(['لینکدین',k.linkedin]);
  return L.map(function(x){return '<a href="'+E(U(x[1]))+'"'+ext(x[1])+'>'+x[0]+'</a>'}).join('')}
function heroBtns(c){var s=c.sections;return '<div class="btns">'+(s.book?'<a class="btn" href="#book">'+E(c.cta1)+'</a>':'')+((s.path||s.courses)?'<a class="btn ghost" href="#'+(s.path?'path':'courses')+'">'+E(c.cta2)+'</a>':'')+'</div>'}
function secStats(c){return c.sections.stats&&c.stats.length?'<div class="stats">'+c.stats.map(function(s){return '<div><b>'+E(s.n)+'</b><span>'+E(s.l)+'</span></div>'}).join('')+'</div>':''}
function secAbout(c){return c.sections.about?'<section id="about"><h2>درباره من</h2><div class="about"><div class="txt">'+paras(c.about)+'</div><div class="chips">'+c.skills.map(function(s){return '<span>'+E(s)+'</span>'}).join('')+'</div></div></section>':''}
function secPath(c){return c.sections.path&&c.timeline.length?'<section id="path"><h2>مسیر کاری</h2><ol class="tl">'+c.timeline.map(function(t){return '<li><b>'+E(t.when)+'</b><h3>'+E(t.title)+'</h3><p>'+E(t.text)+'</p></li>'}).join('')+'</ol></section>':''}
function secCourses(c){return c.sections.courses&&c.courses.length?'<section id="courses"><h2>دوره‌ها و نوشته‌ها</h2><div class="cards">'+c.courses.map(function(x){var u=U(x.url);return '<a class="card item" href="'+E(u)+'"'+ext(u)+'><span class="kind">'+E(x.kind||'دوره')+'</span><h3>'+E(x.title)+'</h3>'+(x.desc?'<p>'+E(x.desc)+'</p>':'')+'</a>'}).join('')+'</div></section>':''}
function secServices(c){return c.sections.services&&c.services.length?'<section id="services"><h2>خدمات</h2><div class="cards">'+c.services.map(function(x){return '<div class="card"><h3>'+E(x.title)+'</h3><p>'+E(x.text)+'</p></div>'}).join('')+'</div></section>':''}
function secBook(c){if(!c.sections.book)return '';var b=c.book;
  return '<section id="book"><div class="book"><div><h2>'+E(b.title)+'</h2><p class="sub">'+E(b.sub)+'</p><ul>'+b.points.map(function(p){return '<li>'+E(p)+'</li>'}).join('')+'</ul><p class="muted">'+E(b.note)+'</p></div><div>'+
  '<form id="f"><input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;width:0;height:0;opacity:0;pointer-events:none;border:0;padding:0">'+
  '<div class="row"><label>نام و نام خانوادگی<input name="name" required autocomplete="name"></label><label>شماره تماس یا ایمیل<input name="contact" required dir="ltr" style="text-align:right"></label></div>'+
  '<div class="row"><label>موضوع کلاس<select name="topic"><option>برنامه‌نویسی (مقدماتی)</option><option>برنامه‌نویسی (پیشرفته)</option><option>هوش مصنوعی</option><option>کودک یا نوجوان</option><option>مشاوره و سایر موارد</option></select></label><label>نحوه برگزاری<select name="mode"><option>آنلاین</option><option>حضوری</option><option>فرقی نمی‌کند</option></select></label></div>'+
  '<label>نحوه آشنایی با من<select name="source" required><option value="">انتخاب کنید</option><option>سایت فرادرس</option><option>دانش‌آموز قبلی</option><option>سایت یاسان</option><option>مجله فرادرس</option><option>لینکدین</option><option>اینستاگرام</option><option>گوگل</option><option>سایر موارد</option></select></label>'+
  '<div><b style="font-size:14.5px;font-weight:500">زمان‌های آزاد من</b><p class="hint" id="wkhint">در حال بارگذاری برنامه…</p><div id="wk" hidden><div class="tabs" id="tabs" role="tablist" aria-label="روز هفته"></div><p class="legend"><span><i style="background:var(--okbg);border:1px solid var(--okink)"></i>قابل رزرو</span><span><i style="background:var(--badbg);border:1px solid var(--badink)"></i>رزرو شده</span></p><div class="slots" id="slots"></div></div><input name="time" placeholder="یا زمان پیشنهادی خودتان را بنویسید" aria-label="زمان پیشنهادی"></div>'+
  '<label>توضیحات<textarea name="msg" placeholder="سطح فعلی، هدف و هر نکته‌ای که باید بدانم"></textarea></label><button class="btn" type="submit">آماده‌سازی پیام رزرو</button></form>'+
  '<div id="out" role="status"><pre id="txt"></pre><p id="saved" style="margin:0 0 10px;font-weight:700"></p><div class="btns"><button class="btn" id="copy" type="button">کپی پیام</button><a class="btn ghost" id="mail" href="#">ارسال با ایمیل</a><a class="btn ghost" id="tg" href="#" target="_blank" rel="noopener" hidden>ارسال در تلگرام</a></div></div></div></div></section>'}
function foot(c){return '<footer><div class="wrap"><span>© '+E(c.name)+'</span><span class="links">'+soc(c)+'</span></div></footer>'}
var ph=function(p){return '<img src="'+E(p)+'" alt="تصویر '+'">'};
var T={
 classic:function(c,p){return '<header class="nav"><div class="wrap"><a class="logo" href="#top">'+E(c.name)+'</a><nav>'+nav(c)+'</nav></div></header><main id="top" class="wrap"><div class="hero"><div><h1>'+E(c.headline)+'</h1><p class="lead">'+E(c.lead)+'</p>'+heroBtns(c)+'</div><div class="photo">'+ph(p)+'</div></div>'+secStats(c)+secAbout(c)+secPath(c)+secCourses(c)+secServices(c)+secBook(c)+'</main>'+foot(c)},
 modern:function(c,p){return '<header class="nav"><div class="wrap"><a class="logo" href="#top">'+E(c.name)+'</a><nav>'+nav(c)+'</nav></div></header><section id="top" class="band"><div class="wrap hero"><div class="photo">'+ph(p)+'</div><div><span class="eyebrow">'+E(c.title)+'</span><h1>'+E(c.name)+'</h1><p class="lead"><b>'+E(c.headline)+'</b><br>'+E(c.lead)+'</p>'+heroBtns(c)+'</div></div></section><main class="wrap">'+secStats(c)+secAbout(c)+secPath(c)+secCourses(c)+secServices(c)+secBook(c)+'</main>'+foot(c)},
 side:function(c,p){return '<aside class="prof"><div class="photo">'+ph(p)+'</div><h1>'+E(c.name)+'</h1><p class="sub">'+E(c.title)+'</p><nav>'+nav(c)+'</nav><div class="links">'+soc(c)+'</div></aside><main id="top" class="cont"><section class="intro"><h2>'+E(c.headline)+'</h2><p class="lead">'+E(c.lead)+'</p>'+heroBtns(c)+'</section>'+secStats(c)+secAbout(c)+secPath(c)+secCourses(c)+secServices(c)+secBook(c)+foot(c)+'</main>'},
 minimal:function(c,p){return '<header class="top"><nav>'+nav(c)+'</nav></header><main id="top" class="col"><div class="photo">'+ph(p)+'</div><h1>'+E(c.name)+'</h1><p class="sub">'+E(c.title)+'</p><p class="lead"><b>'+E(c.headline)+'</b> '+E(c.lead)+'</p>'+heroBtns(c)+secStats(c)+secAbout(c)+secPath(c)+secCourses(c)+secServices(c)+secBook(c)+foot(c)+'</main>'}};
/* ───── آمار بازدید (بدون کوکی؛ شناسه‌های ناشناس در مرورگر) ───── */
var TR=null;
function rnd(){return Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4)}
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function ssGet(k){try{return sessionStorage.getItem(k)}catch(e){return null}}
function ssSet(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}
function ev(type,name,label,extra){if(!TR||TR.n>=80)return;TR.n++;var r={sid:TR.sid,vid:TR.vid,type:type,name:name||null,label:label?String(label).slice(0,150):null,ref:TR.ctx.ref,utm_s:TR.ctx.us,utm_m:TR.ctx.um,utm_c:TR.ctx.uc,device:TR.ctx.dv,browser:TR.ctx.br,os:TR.ctx.os,lang:TR.ctx.lg,tz:TR.ctx.tz,sw:TR.ctx.sw,tpl:TR.ctx.tpl,dur:null,scroll:null};if(extra)for(var k in extra)r[k]=extra[k];TR.buf.push(r);if(!TR.t)TR.t=setTimeout(flush,4000)}
function flush(){if(!TR||!TR.buf.length){if(TR)TR.t=null;return}var C=w.SITE_CONFIG,rows=TR.buf;TR.buf=[];TR.t=null;
  try{fetch(C.url+'/rest/v1/analytics_events',{method:'POST',keepalive:true,headers:{apikey:C.key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(rows)}).catch(function(){})}catch(e){}}
function clsClick(a){var h=a.getAttribute('href')||'',t=(a.textContent||'').replace(/\s+/g,' ').trim().slice(0,100);
  if(/^mailto:/i.test(h))return ['email',h.slice(7,60)];if(/t\.me|telegram/i.test(h))return ['telegram',t||h];if(/faradars\.org\/courses/i.test(h))return ['course',t];if(/blog\.faradars/i.test(h))return ['article',t];if(/faradars/i.test(h))return ['faradars',t||h];
  if(/instagram/i.test(h))return ['instagram',t];if(/linkedin/i.test(h))return ['linkedin',t];if(a.closest('nav'))return ['menu',t];if(a.classList.contains('btn'))return ['cta',t];if(/^https?:/i.test(h))return ['link',t||h];return null}
w.siteTrackStart=function(cfg){cfg=Object.assign({on:true,dnt:true,notice:true},cfg||{});var C=w.SITE_CONFIG;
  if(w.__sitePreview||!cfg.on||!C||!C.key||C.key.indexOf('PASTE')===0||TR)return;
  if(lsGet('yp-owner')==='1')return;
  if(cfg.dnt&&(navigator.doNotTrack==='1'||w.doNotTrack==='1'||navigator.globalPrivacyControl))return;
  if(navigator.webdriver||/bot|crawl|spider|headless|lighthouse|preview/i.test(navigator.userAgent||''))return;
  var vid=lsGet('yp-vid');if(!vid){vid='v'+rnd();lsSet('yp-vid',vid)}var sid=ssGet('yp-sid');if(!sid){sid='s'+rnd();ssSet('yp-sid',sid)}
  var u=navigator.userAgent||'',q=new URLSearchParams(location.search),rh='';try{rh=document.referrer?new URL(document.referrer).hostname:''}catch(e){}if(rh===location.hostname)rh='';
  var sw=w.innerWidth||screen.width||0,tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
  TR={sid:sid,vid:vid,buf:[],n:+(ssGet('yp-n')||0),t:null,t0:Date.now(),hid:0,hs:0,scroll:0,leaves:0,seen:JSON.parse(ssGet('yp-seen')||'{}'),
    ctx:{ref:rh||null,us:q.get('utm_source'),um:q.get('utm_medium'),uc:q.get('utm_campaign'),dv:sw<768?'mobile':sw<1100?'tablet':'desktop',
      br:/Edg\//.test(u)?'Edge':/OPR\/|Opera/.test(u)?'Opera':/SamsungBrowser/.test(u)?'Samsung':/Firefox\//.test(u)?'Firefox':/Chrome\//.test(u)?'Chrome':/Safari\//.test(u)?'Safari':'Other',
      os:/Windows/.test(u)?'Windows':/Android/.test(u)?'Android':/iPhone|iPad|iPod/.test(u)?'iOS':/Mac OS/.test(u)?'macOS':/Linux/.test(u)?'Linux':'Other',lg:(navigator.language||'').slice(0,20),tz:tz.slice(0,60),sw:sw,tpl:((document.getElementById('site')||{}).className||'').replace('tpl-','')}};
  if(!ssGet('yp-pv')){ssSet('yp-pv','1');ev('pv','home')}
  var root=document.getElementById('site');
  if(cfg.notice){var ft=root.querySelector('footer');if(ft)ft.insertAdjacentHTML('beforeend','<small class="trkn">این سایت آمار بازدید را به‌صورت ناشناس و بدون کوکی ثبت می‌کند.</small>')}
  if('IntersectionObserver' in w){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var n=e.target.id==='top'?'hero':e.target.id;if(!TR.seen[n]){TR.seen[n]=1;ssSet('yp-seen',JSON.stringify(TR.seen));ev('section',n)}})},{threshold:.3});
    root.querySelectorAll('section[id],#top').forEach(function(el){io.observe(el)})}
  root.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var c=clsClick(a);if(c)ev('click',c[0],c[1])});
  w.addEventListener('scroll',function(){var h=document.documentElement,p=Math.round((w.scrollY+w.innerHeight)/Math.max(h.scrollHeight,1)*100);if(p>TR.scroll)TR.scroll=Math.min(p,100)},{passive:true});
  function leave(){if(!TR||TR.leaves>=6)return;TR.leaves++;var sec=Math.round((Date.now()-TR.t0-TR.hid)/1000);ev('leave','leave',null,{dur:Math.min(Math.max(sec,0),7200),scroll:TR.scroll});ssSet('yp-n',String(TR.n));flush()}
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden'){TR.hs=Date.now();leave()}else if(TR.hs){TR.hid+=Date.now()-TR.hs;TR.hs=0}});
  w.addEventListener('pagehide',leave)};
function initBooking(c){var f=$('f');if(!f)return;var C=w.SITE_CONFIG,live=!!(C&&C.key&&C.key.indexOf('PASTE')!==0)&&!w.__sitePreview,slots={},sel=new Set(),cur=0,out=$('out'),txt=$('txt'),K=c.contact||{};
  function tm(s){var m=s*30;return fa(Math.floor(m/60))+':'+(m%60?'۳۰':'۰۰')}
  function label(k){var a=k.split('-');return DAYS[a[0]]+' '+tm(+a[1])+' تا '+tm(+a[1]+1)}
  function hasFree(d){for(var s=S0;s<=S1;s++)if(slots[d+'-'+s]==='free')return true;return false}
  function draw(){var has=Object.keys(slots).length>0;$('wk').hidden=!has;$('wkhint').textContent=has?'روز را انتخاب کنید و زمان‌های «قابل رزرو» را بزنید. می‌توانید چند زمان انتخاب کنید.':'زمان پیشنهادی خودتان را بنویسید.';if(!has)return;
    $('tabs').innerHTML=DAYS.map(function(d,i){return '<button type="button" role="tab" data-d="'+i+'" aria-selected="'+(i===cur)+'" class="'+(hasFree(i)?'has':'')+'">'+d+'</button>'}).join('');var h='';
    for(var s=S0;s<=S1;s++){var k=cur+'-'+s,v=slots[k];if(!v)continue;var on=sel.has(k);
      if(v==='booked')h+='<button type="button" class="chip bk" disabled><span>'+tm(s)+' تا '+tm(s+1)+'</span><em>رزرو شده</em></button>';
      else h+='<button type="button" class="chip fr'+(on?' sel':'')+'" data-k="'+k+'" aria-pressed="'+on+'"><span>'+tm(s)+' تا '+tm(s+1)+'</span><em>'+(on?'انتخاب شد ✓':'قابل رزرو')+'</em></button>'}
    $('slots').innerHTML=h||'<p class="empty" style="grid-column:1/-1">برای این روز زمانی ثبت نشده است.</p>'}
  $('tabs').addEventListener('click',function(e){var b=e.target.closest('button[data-d]');if(!b)return;cur=+b.dataset.d;draw()});
  $('slots').addEventListener('click',function(e){var b=e.target.closest('button[data-k]');if(!b)return;var k=b.dataset.k;sel.has(k)?sel.delete(k):sel.add(k);draw()});
  function chosen(){var a=Array.from(sel).sort(function(x,y){var p=x.split('-'),q=y.split('-');return p[0]-q[0]||p[1]-q[1]}).map(label),t=f.elements.time.value.trim();if(t)a.push(t);return a}
  var started=false;f.addEventListener('focusin',function(){if(!started){started=true;ev('goal','book_start')}});
  f.addEventListener('submit',async function(e){e.preventDefault();ev('goal','book_submit');var d=new FormData(f),times=chosen(),keys=Array.from(sel),btn=f.querySelector('button[type=submit]');
    var m='سلام،\nمی‌خواهم کلاس خصوصی رزرو کنم.\n\nنام: '+d.get('name')+'\nتماس: '+d.get('contact')+'\nموضوع: '+d.get('topic')+'\nنحوه برگزاری: '+d.get('mode')+'\nنحوه آشنایی: '+d.get('source')+'\nزمان مناسب: '+(times.join('، ')||'-')+'\nتوضیحات: '+(d.get('msg')||'-');
    txt.textContent=m;$('mail').href='mailto:'+(K.email||'')+'?subject='+encodeURIComponent('رزرو کلاس خصوصی')+'&body='+encodeURIComponent(m);
    var tg=$('tg');if(K.telegram){tg.hidden=false;tg.href='https://t.me/'+String(K.telegram).replace(/^@/,'')+'?text='+encodeURIComponent(m)}
    if(live&&!d.get('website')){btn.disabled=true;
      try{var r=await fetch(C.url+'/rest/v1/bookings',{method:'POST',headers:{apikey:C.key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({name:d.get('name'),contact:d.get('contact'),topic:d.get('topic'),mode:d.get('mode'),source:d.get('source'),msg:d.get('msg')||'',times:times,slot_keys:keys})});
        if(!r.ok)throw new Error('fail');ev('goal','book_saved');$('saved').textContent='درخواست شما ثبت شد و به‌زودی با شما تماس می‌گیرم.';f.reset();sel.clear();draw()}
      catch(err){$('saved').textContent='ثبت در سایت ممکن نشد. لطفاً پیام را با ایمیل یا تلگرام بفرستید.'}btn.disabled=false}
    else{$('saved').textContent=w.__sitePreview?'(پیش‌نمایش: در حالت پیش‌نمایش چیزی ثبت نمی‌شود)':'پیام شما آماده است. آن را با یکی از دکمه‌های زیر برای من بفرستید.'}
    out.style.display='block';out.scrollIntoView({block:'nearest'})});
  $('mail').addEventListener('click',function(){ev('goal','book_mail')});$('tg').addEventListener('click',function(){ev('goal','book_tg')});
  $('copy').addEventListener('click',function(){var b=this;try{navigator.clipboard.writeText(txt.textContent).then(function(){b.textContent='کپی شد'},function(){})}catch(e){}});
  draw();
  if(live)fetch(C.url+'/rest/v1/slots?select=day,slot,status',{headers:{apikey:C.key}}).then(function(r){return r.json()}).then(function(a){slots={};a.forEach(function(x){slots[x.day+'-'+x.slot]=x.status});for(var i=0;i<7;i++)if(hasFree(i)){cur=i;break}draw()}).catch(function(){})}
w.siteRender=function(c,photo,root){c=merge(DEF,c||{});var h=document.documentElement,P=pal(c),y=w.scrollY||0;
  h.setAttribute('data-mode',c.mode||'auto');h.style.setProperty('--a',P.a);h.style.setProperty('--ad',P.ad);h.style.setProperty('--ai',ink(P.a));h.style.setProperty('--adi',ink(P.ad));
  document.title=c.name+' | '+(c.title||'');var id=T[c.template]?c.template:'classic';root.className='tpl-'+id;root.innerHTML=T[id](c,photo||'photo.jpg');initBooking(c);w.scrollTo(0,y)};
})(window);
