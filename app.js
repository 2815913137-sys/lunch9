const restaurants = [
  {id:'r001',name:'潮发潮汕牛肉火锅',category:'牛肉火锅',distance:320,walk:5,rating:4.7,price:68,tags:['近','评分高','适合聊天'],soloReason:'距离公司近，适合想认真吃一顿的午餐。',buddyReason:'口味接受度高，适合第一次约饭时共同选择。'},
  {id:'r002',name:'一碗好面',category:'汤粉面',distance:180,walk:3,rating:4.5,price:32,tags:['出餐快','适合一人食','预算友好'],soloReason:'出餐快、翻台快，适合一个人高效解决午餐。',buddyReason:'适合时间紧张的组合，点餐简单不尴尬。'},
  {id:'r003',name:'绿盒轻食',category:'轻食',distance:520,walk:8,rating:4.4,price:42,tags:['清淡','少油','安静'],soloReason:'环境安静，适合想自己放空的午餐。',buddyReason:'适合轻聊天，不会太吵。'},
  {id:'r004',name:'楼下咖啡简餐',category:'咖啡简餐',distance:240,walk:4,rating:4.3,price:48,tags:['轻松','可办公','不排队'],soloReason:'适合简单吃一点，也适合午休时短暂停留。',buddyReason:'场景轻松，适合不想太正式的第一次午餐。'},
  {id:'r005',name:'芈重山老火锅',category:'四川火锅',distance:680,walk:11,rating:4.6,price:78,tags:['重口','热闹','人气高'],soloReason:'适合今天特别想吃重口时选择。',buddyReason:'氛围热闹，适合愿意多聊几句的午餐。'},
  {id:'r006',name:'小满粤式饭堂',category:'精致粤菜',distance:760,walk:12,rating:4.8,price:58,tags:['舒服','评分高','稳定'],soloReason:'菜品稳定，不知道吃什么时可以闭眼选。',buddyReason:'口味温和，适合作为双方折中选择。'}
];

const state = {
  mode:null,
  page:'home',
  selectedRestaurant:'r001',
  favorites:new Set(),
  footprints:[],
  review:{restaurantScore:5,tasteScore:5,partnerScore:5,comment:''}
};

const navs = {
  home:[['home','首页'],['profile','我的午饭人设']],
  solo:[['home','首页'],['taste','口味选择'],['food','附近美食'],['favorites','我的收藏'],['checkin','到店打卡'],['review','餐厅评价'],['footprints','我的足迹']],
  buddy:[['home','首页'],['taste','口味选择'],['food','附近美食'],['buddy','午饭搭子'],['chat','聊天确认'],['checkin','到店打卡'],['review','午餐评价'],['profile','我的午饭人设']]
};

function currentRestaurant(){return restaurants.find(r=>r.id===state.selectedRestaurant) || restaurants[0];}
function today(){return new Date().toLocaleDateString('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit'}).replaceAll('/','.');}
function toast(text){const t=document.querySelector('.toast'); if(!t)return; t.textContent=text; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),1800)}

function setMode(mode){
  state.mode = mode;
  state.page = 'taste';
  render();
  toast(mode==='solo'?'已进入附近一人食流程':'已进入匹配午饭搭子流程');
}

function go(page){
  if(page==='home') { state.page='home'; render(); return; }
  if(!state.mode && !['profile','footprints','favorites'].includes(page)){toast('请先在首页选择午餐模式'); return;}
  if(state.mode==='solo' && ['buddy','chat'].includes(page)){toast('一人食流程不进入该页面'); return;}
  state.page=page;
  render();
}

function render(){
  const root=document.getElementById('app');
  root.innerHTML = `<div class="shell"><aside class="side">${sidebar()}</aside><main class="main">${topbar()}<section class="page">${pageHtml()}</section></main></div><div class="toast"></div>`;
  bindStars();
}

function sidebar(){
  const modeLabel = state.mode==='solo' ? '当前：附近一人食' : state.mode==='buddy' ? '当前：匹配午饭搭子' : '请选择午餐模式';
  const modeDesc = state.mode==='solo' ? '找餐厅 → 到店打卡 → 餐厅评价 → 足迹快照' : state.mode==='buddy' ? '找餐厅 → 匹配同行人 → 聊天确认 → 双向评价 → 足迹快照' : '两个分支互不干扰，体验更清晰';
  const navList = state.mode ? navs[state.mode] : navs.home;
  return `<div class="brand"><div class="logo">饭</div><div><b>午饭搭子</b><span>V1.1 双分支纯净版</span></div></div><div class="mode-box"><strong>${modeLabel}</strong><span>${modeDesc}</span></div><nav class="nav">${navList.map(([p,n])=>`<button class="${state.page===p?'active':''}" onclick="window.app.go('${p}')">${n}</button>`).join('')}</nav>`;
}

function topbar(){
  const titles={home:'今天想怎么吃午饭？',taste:'选择今日口味偏好',food:'公司附近 1 公里美食',buddy:'午饭搭子推荐',chat:'聊天确认',checkin:'到店打卡',review:state.mode==='solo'?'餐厅评价':'午餐评价',footprint:'足迹快照',footprints:'我的足迹',favorites:'我的收藏',profile:'我的午饭人设'};
  const subtitles={
    home:'一个人也好，找个同行人也好，先从一顿舒服的午饭开始。',
    taste: state.mode==='solo'?'只收集本次用餐偏好，不出现社交相关字段。':'补充用餐时间与社交偏好，用于推荐合适同行人。',
    food: state.mode==='solo'?'只展示收藏、查看详情、前往门店。':'保留发送餐厅卡片和后续确认流程。',
    buddy:'根据口味、时间、预算和社交偏好推荐。',
    chat:'用轻量消息确认餐厅、时间和见面地点。',
    checkin:'记录本次午餐是否完成。',
    review: state.mode==='solo'?'本页只评价餐厅。':'本页包含餐厅评价与同行体验评价。',
    footprint:'当前店铺打卡成功，已生成本次午餐记录。',
    footprints:'查看历史打卡记录。',
    favorites:'查看你收藏过的店铺。',
    profile:'用于模拟新人午餐人设。'
  };
  return `<div class="topbar"><div><h1>${titles[state.page]||''}</h1><p>${subtitles[state.page]||''}</p></div><button class="ghost" onclick="window.app.reset()">重新选择模式</button></div>`;
}

function pageHtml(){
  return ({home,taste,food,buddy,chat,checkin,review,footprint,footprints,favorites,profile}[state.page] || home)();
}

function home(){
  return `<section class="hero"><div class="card"><span class="badge">新人友好 · 午餐发现</span><h2 class="hero-title">今天一个人吃，<br>还是找人一起吃？</h2><p class="lead">V1.1 将“一人食”和“匹配午饭搭子”拆成两条纯净分支。选择后，后续页面只出现当前分支需要的功能，完成评价后会生成店铺打卡足迹快照。</p><div class="mode-grid"><button class="mode-card" onclick="window.app.setMode('solo')"><span class="badge">SOLO</span><h3>附近一人食</h3><p>快速找到公司附近 1 公里内适合一个人吃的餐厅，完成收藏、打卡、餐厅评价和足迹沉淀。</p><span class="primary">开始找美食</span></button><button class="mode-card" onclick="window.app.setMode('buddy')"><span class="badge">BUDDY</span><h3>匹配午饭搭子</h3><p>根据口味、午休时间和社交偏好，推荐合适的午餐同行人，并完成邀约和聊天确认。</p><span class="primary">开始匹配</span></button></div></div><div class="card"><div class="section-title"><div><h2>本次更新</h2><p>双分支纯净化 + 足迹快照</p></div></div><div class="grid"><div class="restaurant"><div><h3>一人食分支</h3><p class="meta">进入后只围绕“找店、前往、打卡、餐厅评价、足迹快照”。</p></div><span class="badge">纯净</span></div><div class="restaurant"><div><h3>匹配午饭搭子分支</h3><p class="meta">原有匹配、邀约、聊天确认、发送餐厅、双向评价逻辑保持不变。</p></div><span class="badge">保留</span></div><div class="restaurant"><div><h3>足迹快照</h3><p class="meta">评价完成后生成“当前店铺打卡成功”的午餐记录卡片。</p></div><span class="badge">新增</span></div></div></div></section>`;
}

function field(label, arr){return `<div class="field"><label>${label}</label><div class="chips">${arr.map((x,i)=>`<button class="chip ${i===0?'active':''}">${x}</button>`).join('')}</div></div>`}
function taste(){
  const extra = state.mode==='buddy' ? `<div class="card"><h2>搭子匹配补充</h2><p class="lead">用于判断时间是否重合、聊天节奏是否合适。</p>${field('用餐时间',['立即出发','12:00','12:30','13:00'])}${field('社交偏好',['安静吃饭','轻聊天','可聊工作','可聊兴趣'])}<div class="notice">这些信息只在匹配午饭搭子流程中展示。</div></div>` : `<div class="card"><h2>一人食模式</h2><p class="lead">本流程不收集社交状态，也不会出现邀约、聊天确认或同行评价。</p><div class="notice">系统将优先推荐：适合一个人吃、出餐快、距离近、预算友好的餐厅。</div></div>`;
  return `<section class="grid two"><div class="card"><div class="section-title"><div><h2>今日想吃什么？</h2><p>基础口味字段</p></div></div>${field('今日口味',['清淡一点','众口一点','重口一点','随机'])}${field('餐饮品类',['炒菜','汤粉面','轻食','火锅','快餐','咖啡简餐'])}${field('人均预算',['30元以下','30–50元','50–80元','80元以上'])}${field('可接受距离',['300m','500m','1km'])}<div class="footer-actions"><button class="primary" onclick="window.app.go('food')">查看附近美食</button><button class="secondary" onclick="window.app.go('home')">返回首页</button></div></div>${extra}</section>`;
}

function food(){
  return `<section class="grid ${state.mode==='buddy'?'three':'two'}"><div class="card map-card"><span class="road a"></span><span class="road b"></span><span class="pin p1"></span><span class="pin p2"></span><span class="pin p3"></span><span class="pin p4"></span><div class="company">公司定位</div></div><div class="card"><div class="section-title"><div><h2>${state.mode==='solo'?'适合一人食的附近美食':'附近美食推荐'}</h2><p>${state.mode==='solo'?'餐厅卡片只保留餐厅相关操作':'可将餐厅卡片发送到聊天确认页'}</p></div></div>${restaurants.map(restaurantCard).join('')}</div>${state.mode==='buddy'?partnerPanel():''}</section>`;
}

function restaurantCard(r){
  const send = state.mode==='buddy' ? `<button class="primary" onclick="window.app.chooseRestaurant('${r.id}','chat')">发送给搭子</button>` : '';
  return `<div class="restaurant"><div><h3>${r.name}</h3><p class="meta">${r.category} · ${r.distance}m · 步行 ${r.walk} 分钟 · ⭐ ${r.rating} · ¥${r.price}/人</p><div class="tags">${r.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div><p class="meta" style="margin-top:10px">推荐理由：${state.mode==='solo'?r.soloReason:r.buddyReason}</p><div class="actions"><button class="secondary" onclick="window.app.chooseRestaurant('${r.id}','checkin')">前往门店</button><button class="muted-btn" onclick="window.app.favorite('${r.id}')">${state.favorites.has(r.id)?'已收藏':'收藏'}</button>${send}</div></div><div><span class="badge">${state.mode==='solo'?'一人食':'可发送'}</span></div></div>`;
}

function partnerPanel(){return `<div class="card"><div class="section-title"><div><h2>推荐午饭搭子</h2><p>匹配度 89%</p></div></div>${buddyCard()}<div class="footer-actions"><button class="primary" onclick="window.app.go('buddy')">查看搭子详情</button><button class="secondary" onclick="window.app.toast('已为你换一位候选人')">换一位</button></div></div>`}
function buddyCard(){return `<div class="buddy-card"><div class="buddy-head"><div class="avatar">林</div><div><h3>小林 · 产品助理</h3><p class="meta">今日想吃：火锅 / 粉面 · 午休 12:00–14:00</p></div></div><div class="score">89</div><p class="meta">匹配理由：你们口味相近，午休时间重合 90 分钟，预算区间也比较接近。</p><div class="tags"><span class="tag">轻聊天</span><span class="tag">PPT</span><span class="tag">AI 工具</span></div></div>`}
function buddy(){return `<section class="grid two"><div class="card"><h2>本次推荐</h2>${buddyCard()}<div class="footer-actions"><button class="primary" onclick="window.app.go('chat')">发起邀约</button><button class="secondary" onclick="window.app.toast('已换一位新候选')">换一位</button></div></div><div class="card"><h2>共同可选餐厅</h2>${restaurants.slice(0,3).map(restaurantCard).join('')}</div></section>`}

function chat(){
  const r=currentRestaurant();
  return `<section class="grid two"><div class="card"><div class="chat"><div class="bubble">我看到这家离公司挺近，要不要试试？</div><div class="bubble me"><b>${r.name}</b><br>${r.category} · ${r.distance}m · 步行 ${r.walk} 分钟</div><div class="bubble">可以，我 12:20 楼下见。</div></div><div class="footer-actions"><button class="secondary" onclick="window.app.chooseRestaurant('r003','chat')">发送收藏餐厅</button><button class="primary" onclick="window.app.go('checkin')">确认邀约</button></div></div><div class="card"><h2>邀约确认卡</h2><div class="confirm-card"><h3>${r.name}</h3><p>时间：12:20</p><p>地点：公司楼下集合</p><p>状态：双方待确认</p></div><div class="notice" style="margin-top:18px">聊天确认页仅存在于匹配午饭搭子流程。</div></div></section>`;
}

function checkin(){
  const r=currentRestaurant();
  const solo = state.mode==='solo';
  return `<section class="grid two"><div class="card"><span class="badge">${solo?'一人食打卡':'邀约打卡'}</span><h2>到店了吗？</h2><p class="lead">${r.name}</p><p class="meta">${r.category} · 距公司 ${r.distance}m · 步行约 ${r.walk} 分钟</p><div class="footer-actions"><button class="primary" onclick="window.app.go('review')">我已到店，去评价</button><button class="secondary" onclick="window.app.go('${solo?'food':'chat'}')">返回上一步</button></div></div><div class="card"><h2>${solo?'我的打卡状态':'双方打卡状态'}</h2>${solo?`<div class="notice">当前流程只记录我的到店状态，不展示同行人信息。</div><div class="restaurant"><div><h3>我</h3><p class="meta">待打卡 → 点击后进入餐厅评价</p></div></div>`:`<div class="restaurant"><div><h3>我</h3><p class="meta">待打卡</p></div></div><div class="restaurant"><div><h3>小林</h3><p class="meta">待打卡</p></div></div>`}</div></section>`;
}

function stars(key){return `<div class="stars" data-key="${key}">${[1,2,3,4,5].map(i=>`<button class="active" data-v="${i}">★</button>`).join('')}</div>`}
function reviewRow(label,html){return `<div class="review-row"><b>${label}</b><div>${html}</div></div>`}
function review(){
  const solo=state.mode==='solo';
  const partner = solo ? `<h2>补充评价</h2><textarea id="comment" placeholder="可选：记录这家餐厅适不适合下次一个人来"></textarea><div class="notice" style="margin-top:16px">一人食流程提交后，将直接生成当前店铺打卡成功的足迹快照。</div>` : partnerReview();
  return `<section class="grid two"><div class="card"><div class="section-title"><div><h2>${solo?'这家餐厅怎么样？':'餐厅评价'}</h2><p>${solo?'仅评价餐厅体验':'先评价餐厅，再评价同行体验'}</p></div></div>${reviewRow('餐厅满意度',stars('restaurantScore'))}${reviewRow('味道',stars('tasteScore'))}${reviewRow('出餐速度','<div class="chips"><button class="chip active">快</button><button class="chip">一般</button><button class="chip">慢</button></div>')}${reviewRow('环境',`<div class="chips"><button class="chip active">${solo?'适合快吃':'适合聊天'}</button><button class="chip">适合放松</button><button class="chip">一般</button></div>`)}${reviewRow('是否愿意再来','<div class="chips"><button class="chip active">是</button><button class="chip">否</button></div>')}</div><div class="card">${partner}<div class="footer-actions"><button class="primary" onclick="window.app.finishReview()">提交评价并生成足迹</button><button class="secondary" onclick="window.app.go('checkin')">返回打卡</button></div></div></section>`;
}
function partnerReview(){return `<h2>搭子评价</h2>${reviewRow('午餐体验',stars('partnerScore'))}${reviewRow('是否守时','<div class="chips"><button class="chip active">是</button><button class="chip">否</button></div>')}${reviewRow('聊天舒适度','<div class="chips"><button class="chip active">轻松自然</button><button class="chip">安静舒适</button><button class="chip">有点尴尬</button></div>')}${reviewRow('是否下次再约','<div class="chips"><button class="chip active">是</button><button class="chip">看情况</button><button class="chip">否</button></div>')}${reviewRow('是否交换联系方式','<div class="chips"><button class="chip active">是</button><button class="chip">否</button></div>')}`}

function finishReview(){
  const c=document.getElementById('comment');
  if(c) state.review.comment=c.value.trim();
  const r=currentRestaurant();
  const fp={id:'fp_'+Date.now(),mode:state.mode,restaurant:r,date:today(),rating:state.review.restaurantScore,comment:state.review.comment,partner:state.mode==='buddy'?'小林':null,tags: state.mode==='solo'?['当前店铺打卡成功','离公司很近','下次还来']:['当前店铺打卡成功','成功约饭','轻松聊天']};
  state.footprints.unshift(fp);
  state.page='footprint';
  render();
}
function footprint(){
  const fp=state.footprints[0] || {mode:state.mode||'solo',restaurant:currentRestaurant(),date:today(),rating:5,comment:'',partner:state.mode==='buddy'?'小林':null,tags:['当前店铺打卡成功']};
  return `<section class="card"><div class="snapshot"><span class="stamp">✓ 当前店铺打卡成功</span><h2 class="snapshot-title">今日午餐足迹已点亮</h2><h3>${fp.restaurant.name}</h3><p class="meta">${fp.restaurant.category} · 距公司 ${fp.restaurant.distance}m · ${fp.date}</p><div class="snapshot-grid"><div class="snapshot-item"><b>用餐方式</b><span>${fp.mode==='solo'?'一人食':'午饭搭子'}</span></div><div class="snapshot-item"><b>餐厅评分</b><span>${'★'.repeat(fp.rating)}${'☆'.repeat(5-fp.rating)}</span></div>${fp.mode==='buddy'?`<div class="snapshot-item"><b>同行人</b><span>${fp.partner}</span></div><div class="snapshot-item"><b>午餐体验</b><span>轻松自然</span></div>`:`<div class="snapshot-item"><b>足迹类型</b><span>个人午餐地图</span></div><div class="snapshot-item"><b>短评</b><span>${fp.comment || '这家可以加入备选清单'}</span></div>`}</div><div class="tags">${fp.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div><div class="footer-actions"><button class="primary" onclick="window.app.go('home')">回到首页</button><button class="secondary" onclick="window.app.go('footprints')">查看我的足迹</button><button class="secondary" onclick="window.app.go('food')">再找一家</button></div></div></section>`;
}
function footprints(){
  const list = state.footprints.length ? state.footprints : restaurants.slice(0,3).map((r,i)=>({id:'demo'+i,mode:i===0?'solo':'buddy',restaurant:r,date:today(),rating:5-i,partner:i===0?null:'小林',tags:i===0?['一人食','下次还来']:['午饭搭子','成功约饭']}));
  return `<section class="card"><div class="section-title"><div><h2>历史足迹</h2><p>本地演示数据，刷新页面后会重置。</p></div></div><div class="foot-list">${list.map(fp=>`<div class="restaurant" style="display:block"><span class="badge">${fp.mode==='solo'?'一人食':'午饭搭子'}</span><h3>${fp.restaurant.name}</h3><p class="meta">${fp.restaurant.category} · ${fp.restaurant.distance}m · ${fp.date}</p><p>${'★'.repeat(fp.rating)}${'☆'.repeat(5-fp.rating)}</p><div class="tags">${fp.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div></div>`).join('')}</div></section>`;
}
function favorites(){
  const list=restaurants.filter(r=>state.favorites.has(r.id));
  return `<section class="card"><h2>我的收藏</h2>${list.length?list.map(restaurantCard).join(''):'<div class="notice">还没有收藏餐厅。可以先去附近美食页收藏喜欢的店。</div>'}<div class="footer-actions"><button class="primary" onclick="window.app.go('food')">去附近美食</button></div></section>`;
}
function profile(){return `<section class="grid two"><div class="card"><h2>我的午饭人设</h2>${field('长期口味偏好',['清淡','麻辣','粉面','轻食','咖啡简餐'])}${field('人均预算',['30–50元','50–80元','80元以上'])}${field('午休时间',['12:00–14:00','12:30–13:30'])}</div><div class="card"><h2>新人信息</h2><div class="restaurant"><div><h3>昵称：小程</h3><p class="meta">产品设计实习生 · 入职第 7 天</p></div></div><div class="notice">该页面用于展示资料沉淀。真实接入企业系统后，可由通讯录与个人设置共同生成。</div></div></section>`}

function chooseRestaurant(id,next){state.selectedRestaurant=id; state.page=next; render();}
function favorite(id){state.favorites.has(id)?state.favorites.delete(id):state.favorites.add(id); render(); toast(state.favorites.has(id)?'已收藏这家餐厅':'已取消收藏')}
function reset(){state.mode=null;state.page='home';render();}
function bindStars(){document.querySelectorAll('.stars').forEach(el=>{el.addEventListener('click',e=>{if(e.target.tagName!=='BUTTON')return; const v=Number(e.target.dataset.v); const key=el.dataset.key; state.review[key]=v; el.querySelectorAll('button').forEach(b=>b.classList.toggle('active',Number(b.dataset.v)<=v));});});}

window.app={setMode,go,chooseRestaurant,favorite,reset,finishReview,toast};
render();
