let L='ar';const t=(a,e)=>L=='ar'?a:e;
const wa=(x,c='link')=>`<a class="${c}" target="_blank" rel="noopener" href="https://wa.me/966556500950?text=${encodeURIComponent(t('مرحباً MORA، أستفسر عن: ','Hello MORA, I am asking about: ')+x)}">${t('اطلب عبر واتساب','Order on WhatsApp')}</a>`;
const code=k=>{const c=k[0],i=+k.slice(1),x={b:'BQ',f:'FL',v:'VS'}[c],base={k:0,l:6,o:11,m:27,r:31,a:35};return (x||'CD')+'-'+String(x?i:base[c]+i).padStart(3,'0')};
const ref=k=>`<b class="ref" dir="ltr">${code(k)}</b>`;
const pw=(k,c='link')=>{const id=code(k),y=id.slice(0,2),m={BQ:['أرغب بالاستفسار عن الباقة ذات الرمز','I would like to ask about bouquet'],CD:['أرغب بطلب الكارد ذي الرمز','I would like to order card'],VS:['أرغب بالاستفسار عن الفازة ذات الرمز','I would like to ask about vase'],FL:['أرغب بالاستفسار عن الزهرة ذات الرمز','I would like to ask about flower']}[y];return `<a class="${c}" data-code="${id}" target="_blank" rel="noopener" href="https://wa.me/966556500950?text=${encodeURIComponent(t('مرحباً MORA، ','Hello MORA, ')+t(...m)+' '+id+'.')}">${t('اطلب عبر واتساب','Order on WhatsApp')}</a>`};
const P={home:['الرئيسية','Home'],bouquets:['الباقات','Bouquets'],flowers:['أنواع الزهور','Flowers Collection'],custom:['باقات حسب الطلب','Custom Bouquets'],cards:['الكاردات','Cards'],vases:['الفازات','Vases'],balloons:['البالونات','Balloons'],ramadan:['بوكسات رمضان','Ramadan Boxes'],about:['من نحن','About MORA'],contact:['تواصل معنا','Contact Us']};
const C={k:['بطاقات الأطفال','Kids Collection',6],l:['بطاقات بملمس فاخر','Textured Collection',5],o:['تصاميم متنوعة','Signature Collection',16],m:['بطاقات المناسبات','Occasion Collection',4],r:['بطاقات رمضان والعيد','Ramadan & Eid Collection',4],a:['بطاقات بنقوش حيوانية','Animal Print Collection',3]};
const F=`جيربيرا|Gerbera|زهرة واسعة مبهجة بألوان صافية وساق طويلة.
أقحوان رشّي|Spray Chrysanthemum|عدة زهرات صغيرة على الساق الواحدة تمنح التنسيق امتلاءً.
أقحوان بوم بوم|Pompon Chrysanthemum|زهرات كروية كثيفة البتلات.
ليسيانثس|Lisianthus|بتلات ناعمة متموجة تشبه الورد.
ورد جوري أصفر|Yellow Rose|أصفر دافئ يعبّر عن الفرح والصداقة.
ورد جوري أحمر|Red Rose|اللون الكلاسيكي للمحبة.
فيرونيكا|Veronica|سنابل رفيعة تضيف ارتفاعاً وحركة.
أستر بنفسجي|Purple Aster|زهرات نجمية صغيرة بقلب أصفر.
ورد جوري وردي|Pink Rose|درجات وردية رقيقة للامتنان واللطف.
قرنفل|Carnation|بتلات مكشكشة تدوم طويلاً.
إيرينجيوم|Eryngium|رؤوس شوكية مزرقة تعطي ملمساً مميزاً.
ورد جوري أبيض|White Rose|أبيض هادئ يليق بالمناسبات الراقية.
هيدرانجيا|Hydrangea|عنقود كبير ممتلئ يكفي وحده ليلفت النظر.`.split('\n').map(s=>s.split('|'));
const ph=(k,n='')=>`<span class="ph ${/^(f|b([4-9]|1\d))/.test(k)?'fill':''}"><img loading="lazy" src="${I[k]}" alt="${n}"></span>`;
const fig=(k,n,body)=>`<figure>${ph(k,n)}<figcaption>${ref(k)}${body}${pw(k)}</figcaption></figure>`;
const av=()=>`<small>${t('تتوفر حسب الطلب','Available on request')}</small>`;
const card=(k,n,big)=>{const sz=big?t('الكارد الكبير (وجهين)','Large card, double-sided'):t('الكارد الصغير','Small card'),pr=big?7:5;return `<figure><button class="zoom" aria-label="${t('تكبير','Enlarge')}">${ph(k,n)}</button><figcaption>${ref(k)}<h3>${sz}</h3><p class="pr">${t(pr+' ريال',pr+' SAR')}</p><small>${t('متوفر حسب الطلب','Available on request')}</small>${pw(k,'btn')}</figcaption></figure>`};
const set=(k,c,a,e)=>Array.from({length:c},(_,i)=>fig(k+(i+1),t(a,e)+' '+(i+1),av())).join('');
const head=(h,p='')=>`<div class="head"><h1>${h}</h1><p>${p}</p></div>`;
const soc=()=>[['WhatsApp','https://wa.me/966556500950'],['Instagram','https://www.instagram.com/moracollection.sa?dmpr=bzZ3OTJkbmRiZDF6&utm_source=qr'],['Snapchat','https://snapchat.com/t/fmHS81zp'],['TikTok','https://www.tiktok.com/@moracollection.sa?_r=1&_t=ZS-9CfT9x6Ahzp'],[t('موقعنا على الخريطة','Find us'),'https://maps.app.goo.gl/stXGMPPFvErwBac16?g_st=ic']].map(([n,u])=>`<a class="link" target="_blank" rel="noopener" href="${u}">${n}</a>`).join('');
const hours=()=>t('من الساعة 2 ظهراً حتى 11 مساءً','2 PM – 11 PM');
function render(){let h=location.hash.slice(1)||'home',k=h.split('-')[0],s=h.split('-')[1],o;
if(!P[k])k='home';const T=t(...P[k]);
if(k=='home')o=`<section class="hx"><div><h1>${t('زهور تُروى<br>قبل أن تُهدى','Flowers nurtured<br>before they are gifted')}</h1><p>${t('باقات تُنسّق يدوياً بكل حب، ورسالتك تُكتب بخط اليد على بطاقة خاصة.','Bouquets arranged by hand with love, and your message handwritten on a special card.')}</p><a class="hb solid" href="#bouquets">${t('تسوقي الآن','Shop now')}</a><a class="hb" href="#custom">${t('صممي باقتك','Design your bouquet')}</a></div></section><div class="head"><h2>${t('مجموعاتنا','Our collections')}</h2></div><div class="col">${[['bouquets','b8'],['flowers','f4'],['cards','o16'],['vases','v1']].map(([p,i])=>`<a href="#${p}">${ph(i)}<h3>${t(...P[p])}</h3></a>`).join('')}</div>`;
else if(k=='bouquets')o=head(T)+`<div class="g bq">${set('b',11,'باقة رقم','Bouquet')}</div>`;
else if(k=='flowers')o=head(T,t('ثلاثة عشر نوعاً من زهورنا','Thirteen flower varieties'))+`<div class="fl">${F.map(([a,e,d],i)=>`<figure>${ph('f'+(i+1),a)}<figcaption>${ref('f'+(i+1))}<h3>${t(a,e)}</h3><small dir="auto">${t(e,a)}</small><p dir="rtl">${d}</p><small>${t('يُحدد حسب التوفر','Price depends on availability')}</small>${pw('f'+(i+1))}</figcaption></figure>`).join('')}</div>`;
else if(k=='vases')o=head(T)+`<div class="g">${set('v',3,'فازة رقم','Vase')}</div>`;
else if(k=='cards')o=C[s]?head(t(C[s][0],C[s][1]),`<a href="#cards">${t('كل المجموعات','All collections')}</a>`)+`<div class="shop">${Array.from({length:C[s][2]},(_,i)=>card(s+(i+1),t(C[s][0],C[s][1])+' '+(i+1),s=='m'||s=='r')).join('')}</div>`:head(T,t('الكارد الصغير: 5 ريال<br>الكارد الكبير (وجهين): 7 ريال','Small card: 5 SAR<br>Large double-sided card: 7 SAR'))+`<div class="shop tiles">${Object.entries(C).map(([c,v])=>`<a href="#cards-${c}"><figure>${ph(c+1)}<h3>${t(v[0],v[1])}</h3></figure></a>`).join('')}</div>`;
else if(k=='contact')o=`<div class="quiet">${head(T,hours())}<div class="soc">${soc()}</div></div>`;
else{const x={custom:t('صمّم باقتك معنا: أخبرنا بالزهور والألوان المفضلة، حجم الباقة وعدد الزهرات، أسلوب التنسيق، وأي طلب خاص.','Tell us your flowers, colors, bouquet size, number of stems, arrangement style and any special request.'),balloons:t('تنسيقات البالونات متاحة حسب الطلب. راسلنا بالمناسبة والألوان.','Balloon arrangements are available on request. Message us your occasion and colors.'),ramadan:'<span dir="ltr">COMING SOON</span><br>'+t('قريباً','Our Ramadan boxes are on the way.'),about:t('MORA أتيليه زهور في الطائف، ننسّق باقاتنا يدوياً بعناية.','MORA is a flower atelier in Taif. Our arrangements are made by hand, with care.')}[k];
o=`<div class="quiet">${head(T,x)}${k=='custom'||k=='balloons'?wa(T,'btn'):''}</div>`}
document.documentElement.lang=L;document.documentElement.dir=t('rtl','ltr');l.textContent=t('English','العربية');
n.classList.remove('open');b.setAttribute('aria-expanded','false');b.textContent=t('القائمة','Menu');n.innerHTML=Object.entries(P).map(([p,v])=>`<a href="#${p}" ${p==k?'aria-current="page"':''}>${t(...v)}</a>`).join('');m.innerHTML=o;f.innerHTML=`<div class="soc">${soc()}</div>`+`<small>${hours()}</small>`;scrollTo(0,0)}
l.onclick=()=>{L=t('en','ar');render()};onhashchange=render;render();
b.onclick=()=>{const v=n.classList.toggle('open');b.setAttribute('aria-expanded',v);b.textContent=v?t('إغلاق','Close'):t('القائمة','Menu')};
document.getElementById('m').addEventListener('click',e=>{const b=e.target.closest('.zoom');if(b){const d=document.getElementById('z');d.firstChild.src=b.querySelector('img').src;d.showModal()}});document.getElementById('z').onclick=e=>e.currentTarget.close();addEventListener('hashchange',()=>document.getElementById('z').close())
