
/* DailyFuel Universe: profile-local themes, film-inspired quote rotation and song picks.
   Family sharing is clearly marked preview-only until a secure cloud backend is configured. */
(()=>{'use strict';
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const THEMES=[
 {id:'minecraft',name:'Minecraft',icon:'⛏️',desc:'Blocky adventure universe'},
 {id:'avengers',name:'Avengers',icon:'🛡️',desc:'Marvel-inspired hero universe'},
 {id:'tfi',name:'TFI · Telugu Film Industry',icon:'🎬',desc:'Telugu cinema across every genre'},
 {id:'hollywood',name:'Hollywood',icon:'🎞️',desc:'Hollywood movie universe'}
];
const CHARACTERS={
 minecraft:[['🧑🏻','Steve'],['👩🏻‍🦰','Alex'],['🟩','Creeper'],['🟪','Enderman']],
 avengers:[['🤖','Iron Man'],['🛡️','Captain America'],['⚡','Thor'],['💪','Hulk']],
 tfi:[['🪓','Pushpa Raj'],['👑','Baahubali'],['🏹','Bheem'],['🔥','Gabbar Singh']],
 hollywood:[['🦇','Batman'],['🥊','Rocky'],['🏴‍☠️','Jack Sparrow'],['🕶️','Neo']]
};
const QUOTES={
 tfi:[
  {q:'ఎక్కడ నెగ్గాలో కాదు, ఎక్కడ తగ్గాలో తెలిసినోడు గొప్పోడు.',en:'Greatness is knowing when to step back, not only when to win.',movie:'అత్తారింటికి దారేది · Attarintiki Daredi',by:'MS Narayana’s character',mood:'WISDOM'},
  {q:'నాకు తిక్క లేస్తే, చీమ అయినా ఒక్కటే… సీఎం అయినా ఒక్కటే.',en:'A playful reminder not to be intimidated by big titles.',movie:'కెమెరామెన్ గంగతో రాంబాబు · Cameraman Ganga Tho Rambabu',by:'Rambabu · Pawan Kalyan',mood:'FUNNY PUNCH'},
  {q:'ఒక్కసారి కమిట్ అయితే…',en:'Once you commit, stay committed. Finish today’s promise to yourself.',movie:'పోకిరి · Pokiri',by:'Pandu · Mahesh Babu',mood:'COMMITMENT'},
  {q:'నేను ఒకరికి నచ్చకపోతే అది వాళ్ల ప్రాబ్లం, నా ప్రాబ్లం కాదు.',en:'A confidence-first reminder: keep showing up for your own goals.',movie:'చిరునవ్వుతో · Chiru Navvutho',by:'Venu',mood:'CONFIDENCE'},
  {q:'నాకు కొంచెం తిక్కుంది, దానికో లెక్కుంది.',en:'A cheeky reminder: be confidently yourself, but keep your habits consistent.',movie:'గబ్బర్ సింగ్ · Gabbar Singh',by:'Gabbar Singh · Pawan Kalyan',mood:'FUNNY PUNCH'},
  {q:'తగ్గేదే లే!',en:'When the plan gets tough, keep your commitment—without ignoring recovery.',movie:'పుష్ప: ది రైజ్ · Pushpa: The Rise',by:'Pushpa Raj · Allu Arjun',mood:'MASS MOTIVATION'}
 ],
 avengers:[
  {q:'I can do this all day.',en:'One more steady effort. Consistency beats one heroic day.',movie:'Captain America: The First Avenger',by:'Steve Rogers',mood:'RESILIENCE'},
  {q:'Part of the journey is the end.',en:'Progress comes from accepting each stage and continuing.',movie:'Avengers: Endgame',by:'Tony Stark',mood:'PERSPECTIVE'}
 ],
 hollywood:[
  {q:'It ain’t about how hard you hit. It’s about how hard you can get hit and keep moving forward.',en:'Keep going after a difficult day; consistency is the real win.',movie:'Rocky Balboa',by:'Rocky Balboa',mood:'RESILIENCE'},
  {q:'Why do we fall? So we can learn to pick ourselves up.',en:'A missed workout or meal is a reset point, not a failure.',movie:'Batman Begins',by:'Alfred Pennyworth',mood:'RESET'}
 ],
 minecraft:[
  {q:'Every great build starts with one block.',en:'One meal, one walk, one habit at a time.',movie:'DailyFuel original · Minecraft-inspired',by:'DailyFuel',mood:'BUILD'},
  {q:'Respawn. Rebuild. Keep exploring.',en:'A rough day does not erase your progress.',movie:'DailyFuel original · Gaming-inspired',by:'DailyFuel',mood:'RESET'}
 ],
 anime:[
  {q:'A little progress every day adds up to big results.',en:'Your training arc is built from ordinary days.',movie:'DailyFuel original · Anime-inspired',by:'DailyFuel',mood:'TRAINING ARC'}
 ],
 forest:[
  {q:'Small choices, repeated daily, create lasting change.',en:'Keep the next step realistic and repeatable.',movie:'DailyFuel original',by:'DailyFuel',mood:'CONSISTENCY'}
 ],
 minimal:[
  {q:'Show up. Start small. Repeat.',en:'You do not need a perfect day to make progress.',movie:'DailyFuel original',by:'DailyFuel',mood:'FOCUS'}
 ]
};
QUOTES.tfi.push(
 {q:'ఒక్క అడుగు ముందుకు వేస్తే చాలు… దారి మనకోసం తెరుచుకుంటుంది.',en:'One honest step is enough to open the road ahead.',movie:'DailyFuel original · TFI-inspired',by:'DailyFuel',mood:'MASS MOTIVATION'},
 {q:'కష్టం వచ్చినప్పుడు ఆగకు… నీలో ఉన్న బలాన్ని గుర్తు చేసుకో.',en:'When it gets difficult, remember the strength you have built.',movie:'DailyFuel original · TFI-inspired',by:'DailyFuel',mood:'COURAGE'},
 {q:'ఈ రోజు నీ ప్లేట్‌లో పెట్టేది, రేపటి నీ శక్తికి పునాది.',en:'What you put on your plate today supports tomorrow’s strength.',movie:'DailyFuel original · TFI-inspired',by:'DailyFuel',mood:'DISCIPLINE'},
 {q:'గెలుపు ఒక్కరోజులో రాదు… రోజూ చేసే చిన్న పనుల్లో దాగి ఉంటుంది.',en:'Wins are hidden in the small things you repeat each day.',movie:'DailyFuel original · TFI-inspired',by:'DailyFuel',mood:'CONSISTENCY'},
 {q:'నీ వేగం నెమ్మదైనా పర్వాలేదు… ఆగిపోకపోవడమే ముఖ్యం.',en:'Your pace can be slow; what matters is continuing.',movie:'DailyFuel original · TFI-inspired',by:'DailyFuel',mood:'PERSISTENCE'},
 {q:'మాటలతో కాదు… ఈ రోజు చేసే పనితో నీకు నువ్వు సమాధానం చెప్పు.',en:'Answer yourself with what you do today, not what you promise.',movie:'DailyFuel original · TFI-inspired',by:'DailyFuel',mood:'ACTION'}
);
QUOTES.avengers.push(
 {q:'A stronger team begins with one person keeping one promise.',en:'Build trust with yourself through small repeatable habits.',movie:'DailyFuel original · Superhero-inspired',by:'DailyFuel',mood:'TEAMWORK'},
 {q:'You do not need a perfect plan. You need the courage to begin.',en:'Start with the next useful action, not the perfect day.',movie:'DailyFuel original · Superhero-inspired',by:'DailyFuel',mood:'COURAGE'},
 {q:'Power is not the size of the leap; it is the strength to return.',en:'A missed day is a reason to restart, not to quit.',movie:'DailyFuel original · Superhero-inspired',by:'DailyFuel',mood:'RESILIENCE'},
 {q:'Every ordinary choice is a chance to protect your future.',en:'Choose meals and movement that support your long-term health.',movie:'DailyFuel original · Superhero-inspired',by:'DailyFuel',mood:'PURPOSE'},
 {q:'No one carries the whole mission alone. Ask for support.',en:'Use your family, friends and coach as a support system.',movie:'DailyFuel original · Superhero-inspired',by:'DailyFuel',mood:'SUPPORT'},
 {q:'Make today count before you worry about the next battle.',en:'Focus on today’s food, water, sleep and movement.',movie:'DailyFuel original · Superhero-inspired',by:'DailyFuel',mood:'FOCUS'}
);
QUOTES.hollywood.push(
 {q:'The comeback starts the moment you decide to try again.',en:'A setback does not get the final word.',movie:'DailyFuel original · Cinema-inspired',by:'DailyFuel',mood:'COMEBACK'},
 {q:'Train your patience as carefully as you train your body.',en:'Healthy change takes repetition and time.',movie:'DailyFuel original · Cinema-inspired',by:'DailyFuel',mood:'PATIENCE'},
 {q:'Let your habits do the talking when motivation gets quiet.',en:'Simple routines carry you through low-energy days.',movie:'DailyFuel original · Cinema-inspired',by:'DailyFuel',mood:'DISCIPLINE'},
 {q:'One scene does not define the whole story. Keep writing.',en:'One meal or one day never defines your progress.',movie:'DailyFuel original · Cinema-inspired',by:'DailyFuel',mood:'PERSPECTIVE'},
 {q:'A steady walk can be the first step in a bigger story.',en:'Start with a manageable walk and build gradually.',movie:'DailyFuel original · Cinema-inspired',by:'DailyFuel',mood:'MOMENTUM'},
 {q:'The strongest ending is a healthier beginning tomorrow.',en:'Prepare one small habit that makes tomorrow easier.',movie:'DailyFuel original · Cinema-inspired',by:'DailyFuel',mood:'RENEWAL'}
);
QUOTES.minecraft.push(
 {q:'Build your day one good block at a time.',en:'Small actions stack into a strong routine.',movie:'DailyFuel original · Sandbox-gaming inspired',by:'DailyFuel',mood:'BUILD'},
 {q:'No rare loot appears if you never leave your base.',en:'Step outside, move a little and explore new healthy choices.',movie:'DailyFuel original · Sandbox-gaming inspired',by:'DailyFuel',mood:'EXPLORE'},
 {q:'A missed jump is just another attempt waiting to happen.',en:'Restart after a slip without punishing yourself.',movie:'DailyFuel original · Sandbox-gaming inspired',by:'DailyFuel',mood:'RESET'},
 {q:'Craft a routine from the resources you already have.',en:'Use the ingredients, time and equipment available today.',movie:'DailyFuel original · Sandbox-gaming inspired',by:'DailyFuel',mood:'RESOURCEFUL'},
 {q:'Keep your hunger bar steady; do not wait until empty.',en:'Plan balanced meals instead of skipping and overcorrecting.',movie:'DailyFuel original · Sandbox-gaming inspired',by:'DailyFuel',mood:'BALANCE'},
 {q:'Your next level is built from the habits you repeat.',en:'Consistency matters more than a single perfect session.',movie:'DailyFuel original · Sandbox-gaming inspired',by:'DailyFuel',mood:'LEVEL UP'}
);
const SONGS={
 tfi:[['Naatu Naatu','RRR · M. M. Keeravani'],['Daang Daang','Sarileru Neekevvaru · Devi Sri Prasad'],['Ramuloo Ramulaa','Ala Vaikunthapurramuloo · Thaman']],
 avengers:[['Portals','Avengers: Endgame · Alan Silvestri'],['The Avengers','The Avengers · Alan Silvestri']],
 hollywood:[['Gonna Fly Now','Rocky · Bill Conti'],['Eye of the Tiger','Survivor']],
 minecraft:[['Sweden','Minecraft · C418'],['Subwoofer Lullaby','Minecraft · C418']],
 anime:[['You Say Run','My Hero Academia OST'],['Blue Bird','Naruto Shippuden']],
 forest:[['Hall of Fame','The Script'],['Unstoppable','Sia']],
 minimal:[['Experience','Ludovico Einaudi'],['Nuvole Bianche','Ludovico Einaudi']]
};
const profileId=()=>localStorage.getItem('dailyfuel-v3-profiles-current')||'default';
const key=()=> 'dailyfuel-universe:'+profileId();
let prefs={theme:'minecraft',mood:'mixed',language:'auto',favorites:[]};
try{prefs={...prefs,...JSON.parse(localStorage.getItem(key())||'{}')}}catch(e){}
if(!THEMES.some(t=>t.id===prefs.theme))prefs.theme='minecraft';
const dateKey=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};
let quoteIndex=(dateKey()+String(prefs.theme).length)%((QUOTES[prefs.theme]||QUOTES.forest).length);
function save(){localStorage.setItem(key(),JSON.stringify(prefs))}
function applyTheme(){document.body.classList.remove('df-universe-forest','df-universe-minimal',...THEMES.map(t=>'df-universe-'+t.id));document.body.classList.add('df-universe-'+(THEMES.some(t=>t.id===prefs.theme)?prefs.theme:'minecraft'));document.documentElement.dataset.dfUniverse=prefs.theme;const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=({minecraft:'#477a35',avengers:'#101720',tfi:'#57251f',hollywood:'#101114'})[prefs.theme]||'#477a35';syncThemeControls()}
function quote(){const list=QUOTES[prefs.theme]||QUOTES.forest;return list[quoteIndex%list.length]}
function paintQuote(){
 const old=$('#dailyQuoteText'),author=$('#dailyQuoteAuthor'),banner=$('.quote-banner');
 const q=quote();if(old)old.textContent=q.q;if(author)author.textContent=(q.movie||q.by)+' · '+q.mood+' · Tap ↻';
 if(banner){banner.setAttribute('aria-label','Daily '+prefs.theme+' theme quote');}
 const custom=$('#dfUniverseQuote');if(custom){custom.innerHTML='<div class="df-quote-label">'+esc(prefs.theme==='tfi'?'TFI DIALOGUE OF THE DAY':prefs.theme.toUpperCase()+' · DAILY LINE')+' · '+esc(q.mood)+'</div><div class="df-hanging-characters" aria-hidden="true"><div class="df-hanger"><i></i><b data-hanger="left">🧑‍🚀</b></div><div class="df-hanger second"><i></i><b data-hanger="right">🧱</b></div></div><blockquote>'+esc(q.q)+'</blockquote><div class="df-quote-translation">'+esc(q.en)+'</div><div class="df-quote-source">'+esc(q.movie)+' · '+esc(q.by)+'</div><div class="df-universe-quote-actions"><button type="button" id="dfNextUniverseQuote">↻ Another line</button><button type="button" id="dfSpeakUniverseQuote">🔊 Read quote aloud</button><button type="button" id="dfSaveUniverseQuote">'+(prefs.favorites.some(x=>x.q===q.q)?'♥ Saved':'♡ Save')+'</button></div>';$('#dfNextUniverseQuote').onclick=()=>{quoteIndex=(quoteIndex+1)%((QUOTES[prefs.theme]||QUOTES.forest).length);paintQuote()};$('#dfSpeakUniverseQuote').onclick=()=>{if(!('speechSynthesis'in window)||!('SpeechSynthesisUtterance'in window)){alert('Voice playback is not supported by this browser.');return;}window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(q.q);utterance.lang=prefs.theme==='tfi'?'te-IN':'en-IN';utterance.rate=.94;window.speechSynthesis.speak(utterance)};$('#dfSaveUniverseQuote').onclick=()=>{if(!prefs.favorites.some(x=>x.q===q.q))prefs.favorites.push({...q,theme:prefs.theme});save();paintQuote()}}
 syncThemeControls();
}
function paintSong(){
 const el=$('#dfSongCard');if(!el)return;const list=SONGS[prefs.theme]||SONGS.forest;const idx=(dateKey()+prefs.theme.length)%list.length;const song=list[idx];const url='https://www.youtube.com/results?search_query='+encodeURIComponent(song[0]+' '+song[1]+' official audio');
 el.innerHTML='<div class="df-song-row"><div class="df-song-disc">♫</div><div class="df-song-copy"><div class="df-kicker">TODAY’S MOTIVATION TRACK</div><b>'+esc(song[0])+'</b><small>'+esc(song[1])+'</small></div><a class="df-song-open" href="'+url+'" target="_blank" rel="noopener">Find song ↗</a></div>';
}
function syncThemeControls(){
 document.querySelectorAll('[data-df-theme]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.dfTheme===prefs.theme)));
 const chosen=THEMES.find(t=>t.id===prefs.theme);
 const trigger=$('#dfThemeMenuButton');if(trigger){trigger.setAttribute('aria-label','Change theme. Current: '+(chosen?chosen.name:'Minecraft'));trigger.dataset.theme=prefs.theme;}
 const status=$('#appearanceThemeStatus');if(status)status.textContent='Current universe: '+(chosen?chosen.name:'Minecraft');
 const hanging=$('.df-hanging-characters');
 if(hanging){const figures=({minecraft:['🧑‍🚀','🧱'],avengers:['🦸‍♂️','🛡️'],tfi:['🕶️','🦁'],hollywood:['🎭','🎬']})[prefs.theme]||['✦','★'];hanging.querySelector('[data-hanger="left"]').textContent=figures[0];hanging.querySelector('[data-hanger="right"]').textContent=figures[1];hanging.dataset.theme=prefs.theme;}
 const buddy=$('#dfScrollBuddy');if(buddy){const first=(CHARACTERS[prefs.theme]||[])[0]||['✦','DailyFuel'];const icon=buddy.querySelector('.df-buddy-theme');const label=buddy.querySelector('.df-buddy-name');if(icon)icon.textContent=first[0];if(label)label.textContent=first[1];}
}
function setTheme(id){
 if(!THEMES.some(t=>t.id===id))return false;
 prefs.theme=id;quoteIndex=(dateKey()+prefs.theme.length)%((QUOTES[prefs.theme]||QUOTES.tfi).length);
 save();applyTheme();renderThemePicker();paintQuote();paintSong();syncThemeControls();
 const menu=$('#dfThemeMenu'),button=$('#dfThemeMenuButton');if(menu)menu.hidden=true;if(button)button.setAttribute('aria-expanded','false');
 return true;
}
function renderThemePicker(){
 const el=$('#dfThemeGrid');
 if(el){
  el.innerHTML=THEMES.map(t=>'<button type="button" class="df-theme-choice" data-universe="'+t.id+'" aria-pressed="'+(prefs.theme===t.id)+'"><span class="df-theme-icon">'+t.icon+'</span><span><b>'+esc(t.name)+'</b><small>'+esc(t.desc)+'</small></span></button>').join('');
  el.querySelectorAll('[data-universe]').forEach(b=>b.onclick=()=>setTheme(b.dataset.universe));
 }
 syncThemeControls();
}
function activePlan(){
 try{const ps=JSON.parse(localStorage.getItem('dailyfuel-v3-profiles')||'[]');const id=profileId();const p=ps.find(x=>x.id===id)||ps[0];const d=p?.data||JSON.parse(localStorage.getItem('dailyfuel-v16')||'{}');const today=new Date();const k=today.getFullYear()+'-'+String(today.getMonth()+1).padStart(2,'0')+'-'+String(today.getDate()).padStart(2,'0');return (d?.mealPlan?.[k]||[]).map(x=>({name:x.name,slot:x.slot||'Meal'}));}catch(e){return []}
}

function activeData(){
 try{const ps=JSON.parse(localStorage.getItem('dailyfuel-v3-profiles')||'[]');const p=ps.find(x=>x.id===profileId())||ps[0];return p?.data||JSON.parse(localStorage.getItem('dailyfuel-v16')||'{}')}catch(e){return {}}
}
function coachReply(message){
 const d=activeData(),logs=d.logs||[],goal=Number(d.goal)||0,proteinGoal=Number(d.proteinGoal)||0;
 const kcal=logs.reduce((n,x)=>n+(Number(x.kcal)||0)*(Number(x.qty)||1),0);
 const protein=logs.reduce((n,x)=>n+(Number(x.p)||0)*(Number(x.qty)||1),0);
 const q=message.toLowerCase();
 if(/protein/.test(q))return proteinGoal?'You have logged about '+Math.round(protein)+' g protein. Your saved target is '+proteinGoal+' g, so approximately '+Math.max(0,Math.round(proteinGoal-protein))+' g remains. Food estimates depend on the portions you log.':'Your protein target is not set yet. Complete the Fitness Coach assessment and save a target first.';
 if(/calorie|calories|kcal|remaining|left/.test(q))return goal?'You have logged about '+Math.round(kcal)+' kcal against your saved '+goal+' kcal target. That leaves approximately '+Math.max(0,Math.round(goal-kcal))+' kcal. Treat this as a tracking estimate, not a strict limit.':'Your calorie target is not set yet. Complete the Fitness Coach assessment first.';
 if(/meal plan|today|breakfast|lunch|dinner/.test(q)){const plan=d.mealPlan?.[(()=>{const t=new Date();return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')})()]||[];return plan.length?'Your saved plan: '+plan.map(x=>(x.slot||'Meal')+' — '+x.name).join('; ')+'. Review portions before preparing.':'I cannot see a saved plan for today yet. Open Meal Planner, build a plan from available foods, then come back here.'}
 if(/replace|instead|ingredient|soya|paneer|chicken/.test(q))return 'Tell me the ingredients you have in Mom Mode. I can show a practical local substitution preview there. Open the Kitchen tab and use Speak ingredients or type them.';
 if(/how much weight|weight loss|lose|progress|30 day|month/.test(q)){const c=d.coachProfile||{},w=Number(c.weight)||Number(d.body?.weightKg)||0,weeks=Number(c.weeks)||4;if(w>0)return 'Using your saved starting weight of '+w+' kg, a conservative planning illustration at up to about 0.5% per week is roughly '+(w*.005*weeks).toFixed(1)+' kg over '+weeks+' weeks. This is not a promise or a target; actual changes vary and your coach should reassess from your trend.';return 'Add your height, current weight, target and timeline in the Fitness Coach assessment first. Then I can show a cautious estimate, not a guaranteed result.';}
 return 'I can currently answer from your saved local food logs, calorie and protein targets, and meal plan. Try asking “How much protein is left?”, “How many calories have I logged?”, or “What is today’s meal plan?”. Full open-ended AI coaching needs a connected AI service.';
}
function setupCoachChat(){
 const view=$('#coachView');if(!view||$('#dfCoachChatPanel'))return;
 const panel=document.createElement('div');panel.id='dfCoachChatPanel';panel.className='df-universe-card';
 panel.innerHTML='<div class="df-universe-head"><div><div class="df-kicker">YOUR DAILYFUEL ASSISTANT</div><h2>Coach chat</h2><div class="df-universe-sub">Ask about your saved nutrition targets, food log or meal plan.</div></div><span style="font-size:25px">💬</span></div><div id="dfCoachMessages" class="df-chat-messages" aria-live="polite"><div class="df-chat-bubble coach">Hi! I can help you review today’s saved calories, protein and meal plan. What would you like to check?</div></div><div class="df-chat-prompts"><button type="button" data-coach-prompt="How much protein is left today?">Protein left?</button><button type="button" data-coach-prompt="How many calories have I logged?">Calories logged?</button><button type="button" data-coach-prompt="What is today&#39;s meal plan?">Today&#39;s meals</button></div><form id="dfCoachChatForm" class="df-chat-form"><input id="dfCoachChatInput" maxlength="300" placeholder="Ask your coach…" autocomplete="off"><button type="submit">Send</button></form><div class="df-universe-note">Local guidance preview: replies use data saved on this device. A hosted AI connection is still needed for open-ended AI conversations and generated plans.</div>';
 view.appendChild(panel);
 const messages=$('#dfCoachMessages');
 function add(text,who){const b=document.createElement('div');b.className='df-chat-bubble '+who;b.textContent=text;messages.appendChild(b);messages.scrollTop=messages.scrollHeight}
 function send(value){const msg=String(value||'').trim();if(!msg)return;add(msg,'user');add(coachReply(msg),'coach');$('#dfCoachChatInput').value=''}
 $('#dfCoachChatForm').addEventListener('submit',e=>{e.preventDefault();send($('#dfCoachChatInput').value)});
 panel.querySelectorAll('[data-coach-prompt]').forEach(b=>b.addEventListener('click',()=>send(b.dataset.coachPrompt)));
}

function mountScrollBuddy(){
 const existing=$('#dfScrollBuddy');if(existing){existing.remove();return;}
 const buddy=document.createElement('aside');buddy.id='dfScrollBuddy';buddy.className='df-scroll-buddy';buddy.setAttribute('aria-label','DailyFuel theme companion');
 buddy.innerHTML='<span class="df-buddy-theme">✦</span><span class="df-buddy-name">DailyFuel</span><span class="df-stickman"><i class="df-stick-head"></i><i class="df-stick-body"></i><i class="df-stick-arm df-stick-arm-left"></i><i class="df-stick-arm df-stick-arm-right"></i><i class="df-stick-leg df-stick-leg-left"></i><i class="df-stick-leg df-stick-leg-right"></i></span>';
 document.body.appendChild(buddy);
 let queued=false;
 const move=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);const progress=Math.min(1,Math.max(0,scrollY/max));const top=72+progress*Math.max(0,innerHeight-175);buddy.style.top=top+'px';buddy.classList.toggle('is-scrolling',scrollY>4);});};
 addEventListener('scroll',move,{passive:true});addEventListener('resize',move);move();
}

function inject(){
 const quoteBanner=$('.quote-banner');if(quoteBanner&&!$('#dfUniverseQuote')){const q=document.createElement('div');q.id='dfUniverseQuote';q.className='df-universe-quote';quoteBanner.replaceWith(q);const home=$('#homeView');if(home)home.prepend(q)}
 /* Dashboard stays focused: no extra song promo card. */
 const settings=$('#settingsView');
 if(settings&&!$('#dfWaterReminderSettings')){
  const w=document.createElement('section');w.id='dfWaterReminderSettings';w.className='df-universe-card df-feature-reminder';w.innerHTML='<b>💧 Hydration reminders</b><label class="df-inline-toggle"><input type="checkbox" id="dfWaterReminderToggle"> Enable hydration nudges</label><label>Remind me every <select id="dfWaterReminderInterval"><option value="60">60 minutes</option><option value="90">90 minutes</option><option value="120">2 hours</option></select></label>';settings.appendChild(w);const t=w.querySelector('#dfWaterReminderToggle'),n=w.querySelector('#dfWaterReminderInterval');t.checked=localStorage.getItem('dailyfuel-water-reminder')==='true';n.value=localStorage.getItem('dailyfuel-water-interval')||'90';t.onchange=()=>{localStorage.setItem('dailyfuel-water-reminder',String(t.checked));};n.onchange=()=>localStorage.setItem('dailyfuel-water-interval',n.value);
 }
 if(settings&&!$('#dfFeatureReminderLinks')){
  const reminderHub=document.createElement('section');reminderHub.id='dfFeatureReminderLinks';reminderHub.className='df-universe-card df-reminder-hub';
  reminderHub.innerHTML='<div class="df-kicker">REMINDER SHORTCUTS</div><h2>Manage reminders by feature</h2><p>Each reminder stays with its feature. These shortcuts take you directly to its controls.</p><div class="df-reminder-hub-grid"><button type="button" data-reminder-destination="food">🍽 Meal reminders <span>Open Food →</span></button><button type="button" data-reminder-destination="water">💧 Water reminders <span>Open Hydration →</span></button><button type="button" data-reminder-destination="activity">🚶 Walking reminders <span>Open Activity →</span></button></div><small>Browser notification permission and quiet hours remain managed here in Settings.</small>';
  settings.appendChild(reminderHub);
 }
 if(settings&&!$('#dfFamilyShareSettings')){
  const family=document.createElement('section');family.id='dfFamilyShareSettings';family.className='df-universe-card';
  family.innerHTML='<div class="df-universe-head"><div><div class="df-kicker">CONNECTED FAMILY EXPERIENCE</div><h2>Share a meal plan</h2><div class="df-universe-sub">Give a family member a simple meal-preparation page with Mom Mode.</div></div><span style="font-size:25px">🏡</span></div><div id="dfFamilyPlanSummary" class="df-family-status">Checking today’s saved meal plan…</div><div class="df-family-actions"><a class="df-family-primary" href="./family.html?preview=1">Preview family page ↗</a><button type="button" class="df-family-secondary" id="dfCopyFamilyPlan">Copy meal-plan summary</button><button type="button" class="df-family-secondary" disabled title="Configure the secure cloud backend first">Create private invite · setup needed</button></div><div class="df-universe-note"><b>Secure link status: not connected.</b> This repository currently stores profiles on this device only. A permanent cross-device invitation, passcode verification, automatic updates and push notifications need a configured cloud backend. DailyFuel will not pretend a local preview is a real private share.</div>';
  settings.appendChild(family);
 }
 const menu=$('#dfThemeMenu'),trigger=$('#dfThemeMenuButton');
 if(menu&&trigger){
  trigger.addEventListener('click',e=>{e.stopPropagation();menu.hidden=!menu.hidden;trigger.setAttribute('aria-expanded',String(!menu.hidden));});
  menu.addEventListener('click',e=>e.stopPropagation());
  document.addEventListener('click',()=>{menu.hidden=true;trigger.setAttribute('aria-expanded','false');});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.hidden=true;trigger.setAttribute('aria-expanded','false');}});
 }
 /* Sticky scroll companion removed; motivation figure is now inside the dashboard card. */
 renderThemePicker();applyTheme();paintQuote();setupCoachChat();
 const summary=$('#dfFamilyPlanSummary');if(summary){const p=activePlan();summary.textContent=p.length?'Today: '+p.map(x=>x.slot+': '+x.name).join(' · '):'No meal plan saved for today yet. Build one in Meal Planner to preview family sharing.'}
 const copy=$('#dfCopyFamilyPlan');if(copy)copy.onclick=async()=>{const p=activePlan();const txt=p.length?p.map(x=>x.slot+': '+x.name).join('\n'):'No meal plan saved for today.';try{await navigator.clipboard.writeText(txt);if(window.showToast)showToast('Meal summary copied');else alert('Meal summary copied')}catch(e){alert(txt)}};
 const next=$('#nextQuoteBtn');if(next){next.addEventListener('click',()=>{quoteIndex=(quoteIndex+1)%((QUOTES[prefs.theme]||QUOTES.forest).length);paintQuote()});}
 let seen=profileId();setInterval(()=>{if(profileId()!==seen){seen=profileId();try{prefs={theme:'minecraft',mood:'mixed',language:'auto',favorites:[],...JSON.parse(localStorage.getItem(key())||'{}')}}catch(e){}applyTheme();renderThemePicker();paintQuote();paintSong()}},1500);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
window.DailyFuelUniverse={themes:THEMES,quotes:QUOTES,songs:SONGS,setTheme,getTheme:()=>prefs.theme};
})();
