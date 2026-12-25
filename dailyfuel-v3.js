/* DailyFuel v3 feature layer. Local-first; no fake cloud/AI/Health Connect integrations. */
(function(){
'use strict';
const $=id=>document.getElementById(id), clone=x=>JSON.parse(JSON.stringify(x));
const KEY='dailyfuel-v3-profiles';
const day=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pref=()=>state.preferences||(state.preferences={theme:'forest',language:'en',personality:'friendly',quietStart:'22:00',quietEnd:'07:00'});
const pantry=()=>state.pantry||(state.pantry=[]);
const words={
 en:{home:'Home',food:'Food',scanner:'Scanner',activity:'Activity',kitchen:'Kitchen',more:'More'},
 te:{home:'హోమ్',food:'ఆహారం',scanner:'స్కానర్',activity:'కార్యకలాపాలు',kitchen:'మామ్ మోడ్',more:'మరిన్ని'},
 hi:{home:'होम',food:'भोजन',scanner:'स्कैनर',activity:'गतिविधि',kitchen:'मॉम मोड',more:'और'}
};
const tr=k=>(words[pref().language]||words.en)[k]||words.en[k]||k;
function ensure(){
 state.v3WeightLogs=state.v3WeightLogs||[];state.sleepLogs=state.sleepLogs||[];state.foodHistory=state.foodHistory||[];
 state.routineByDate=state.routineByDate||{};state.coachProfile=state.coachProfile||{};state.mealPlan=state.mealPlan||{};
 state.shoppingList=state.shoppingList||[];state.preferences=state.preferences||{theme:'forest',language:'en',personality:'friendly',quietStart:'22:00',quietEnd:'07:00'};
 state.pantry=state.pantry||[];state.v3Date=state.v3Date||day();
}
function profilesRead(){
 let p=[];try{p=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){}
 if(!Array.isArray(p)||!p.length){p=[{id:'local-'+Date.now(),name:state.profile.nickname||state.profile.username||'My Profile',pinHash:state.profile.pinHash||'',data:clone(state)}];localStorage.setItem(KEY,JSON.stringify(p))}
 return p;
}
let profiles=profilesRead(),currentId=localStorage.getItem(KEY+'-current')||profiles[0].id;
let active=profiles.find(x=>x.id===currentId)||profiles[0];
if(active.data)state=clone(active.data);
ensure();
const originalSave=save;
function syncProfile(){const p=profiles.find(x=>x.id===currentId);if(!p)return;p.name=state.profile.nickname||state.profile.username||p.name;p.pinHash=state.profile.pinHash||p.pinHash||'';p.data=clone(state);try{localStorage.setItem(KEY,JSON.stringify(profiles));localStorage.setItem(KEY+'-current',currentId)}catch(e){}}
function rollover(){
 const now=day();if(state.v3Date&&state.v3Date!==now){
  state.foodHistory.unshift({date:state.v3Date,logs:clone(state.logs||[]),water:state.water||0,waterLogs:clone(state.waterLogs||[])});
  state.foodHistory=state.foodHistory.slice(0,400);state.logs=[];state.water=0;state.waterLogs=[];state.v3Date=now;originalSave();syncProfile();
 }
}
save=function(){rollover();originalSave();syncProfile();renderHome()};
function refresh(){try{renderProfile();renderAlertsUI();fillSettings();renderFoodList();renderTray();render()}catch(e){console.warn(e)}}
function addView(id,title,subtitle,html){
 const s=document.createElement('section');s.id=id;s.className='view df-view';
 s.innerHTML='<div class="df-hero"><div class="df-kicker">DAILYFUEL · '+esc(title.toUpperCase())+'</div><h1>'+esc(title)+'</h1><p>'+esc(subtitle)+'</p></div>'+html;
 document.querySelector('.app').appendChild(s);return s;
}
function configureSections(){
 const home=$('homeView'),food=$('foodView'),activity=$('activityView'),settings=$('settingsView');
 if(!home||!food||!activity||!settings)return;
 const foodWelcome=food.querySelector('.welcome');
 const foodWorkspace=document.createElement('section');foodWorkspace.id='dfFoodWorkspace';foodWorkspace.className='df-food-workspace';
 foodWorkspace.innerHTML='<div class="df-food-tabs" role="tablist" aria-label="Food tools"><button type="button" class="active" data-food-pane="suggested">Suggested meals</button><button type="button" data-food-pane="log">Manual log</button><button type="button" data-food-pane="scan">Scan food</button></div><div id="dfFoodSuggestedPane" class="df-food-pane"></div><div id="dfFoodLogPane" class="df-food-pane" hidden></div><div id="dfFoodScanPane" class="df-food-pane" hidden></div>';
 foodWelcome.insertAdjacentElement('afterend',foodWorkspace);
 const suggested=food.querySelector('#dfFoodSuggestedPane'),manual=food.querySelector('#dfFoodLogPane'),scan=food.querySelector('#dfFoodScanPane');
 const challenge=home.querySelector('.challenge-bar')?.closest('.section'),timeline=home.querySelector('#mealTimeline')?.closest('.section');
 const dashboard=home.querySelector('.dashboard');
 if(dashboard&&!$('dfHomeQuickLinks')){
  const quick=document.createElement('section');quick.id='dfHomeQuickLinks';quick.className='df-home-quicklinks';
  quick.innerHTML='<div class="df-home-section-head"><div><span class="df-kicker">YOUR DAILYFUEL</span><h2>Everything you need, in one place</h2><p>Choose a feature to continue.</p></div></div><div class="df-home-feature-grid">'+[
   ['🍽️','Suggested meal plans','Breakfast, snacks, lunch and dinner ideas','food-suggested'],
   ['✍️','What you’re eating today','Log meals, quantities and nutrition','food-log'],
   ['🔎','Food search','Find saved foods and enter nutrition details','food-search'],
   ['📷','Food photo scanner','Capture a meal photo and confirm its estimate','food-scan'],
   ['💧','Hydration tracker','Log water and manage water reminders','hydration'],
   ['🚶','Activity tracker','Steps, movement goals and walking reminders','activity'],
   ['😴','Sleep tracking','Record sleep and review recovery history','activity-sleep'],
   ['⚖️','Body metrics & weight','BMI, weight goals and roadmap','activity-body'],
   ['📈','Progress analytics','Review weight and fitness trends','activity-progress'],
   ['🎙️','Voice Kitchen','Speak ingredients and get recipe guidance','kitchen'],
   ['🧺','Pantry & shopping list','Manage ingredients and shopping suggestions','pantry'],
   ['✨','AI Fitness Coach','Goals, coaching and health-first guidance','coach'],
   ['📋','Daily routine','Meals, hydration, movement and rest checklist','routine'],
   ['🗓️','Food history','Review previous meals and hydration logs','history'],
   ['⚙️','Settings & privacy','Profile, themes, reminders and preferences','settings']
  ].map((x,i)=>'<button type="button" class="df-home-feature" data-home-feature="'+x[3]+'"><span class="df-home-feature-icon">'+x[0]+'</span><span><b>'+x[1]+'</b><small>'+x[2]+'</small></span><span class="df-home-feature-arrow">›</span></button>').join('')+'</div>';
  dashboard.insertAdjacentElement('afterend',quick);
  quick.querySelectorAll('[data-home-feature]').forEach(b=>b.addEventListener('click',()=>{const dest=b.dataset.homeFeature;const route={
 'food-suggested':['foodView','suggested'],'food-log':['foodView','log'],'food-search':['foodView','search'],'food-scan':['foodView','scan'],
 'hydration':['homeView','#dfWaterReminderToggle'],'activity':['activityView'],'activity-sleep':['activityView','#dfActivitySleep'],'activity-body':['activityView','#dfActivityBody'],'activity-progress':['activityView','#dfActivityProgress'],
 'kitchen':['kitchenView'],'pantry':['kitchenView','#dfIngredientInput'],'coach':['coachView'],'routine':['routineView'],'history':['historyView'],'settings':['settingsView']
 }[dest];if(!route)return;showView(route[0]);if(['suggested','log','scan','search'].includes(route[1]))setTimeout(()=>{document.querySelector('[data-food-pane="'+(route[1]==='search'?'log':route[1])+'"]')?.click();if(route[1]==='search')document.querySelector('#dfFindFood')?.focus()},100);else if(route[1])setTimeout(()=>{const target=document.querySelector(route[1]);target?.scrollIntoView({behavior:'smooth',block:'center'});target?.focus?.()},120)}));
 }
 if(challenge)suggested.appendChild(challenge);if(timeline)suggested.appendChild(timeline);
 if(!suggested.querySelector('#dfChangeMealSearch')){
  const change=document.createElement('div');change.className='df-change-meal-search';change.innerHTML='<p>Not interested in these suggestions?</p><button type="button" class="df-btn secondary" id="dfChangeMealSearch">Choose something else · Search foods</button>';
  suggested.appendChild(change);
  change.querySelector('#dfChangeMealSearch').onclick=()=>{setFoodPane('log');foodWorkspace.querySelector('[data-food-pane="log"]')?.click();setTimeout(()=>{const input=$('#foodSearch');input?.focus();input?.scrollIntoView({behavior:'smooth',block:'center'});},120);};
 }
 // Meal plans belong exclusively in Food; keep Home focused on nutrition and activity summaries.
 const waterCard=home.querySelector('.df-hydration-section .card:first-child');
 if(waterCard)waterCard.querySelector('.df-feature-reminder')?.remove();
 const manualLayout=food.querySelector('.two');if(manualLayout)manual.appendChild(manualLayout);
 const scanner=$('scannerView');if(scanner){[...scanner.querySelectorAll('.df-panel')].forEach(p=>scan.appendChild(p));scanner.remove();}
 const setFoodPane=name=>{foodWorkspace.querySelectorAll('[data-food-pane]').forEach(b=>b.classList.toggle('active',b.dataset.foodPane===name));foodWorkspace.querySelectorAll('.df-food-pane').forEach(p=>p.hidden=p.id!=='dfFood'+name.charAt(0).toUpperCase()+name.slice(1)+'Pane');};
 foodWorkspace.querySelectorAll('[data-food-pane]').forEach(b=>b.addEventListener('click',()=>setFoodPane(b.dataset.foodPane)));setFoodPane('suggested');
 const alertCard=home.querySelector('.alert-card');
 if(alertCard){
  alertCard.classList.add('df-settings-alerts');settings.appendChild(alertCard);
  const items=[...alertCard.querySelectorAll('.alert-item')];
  const waterItem=null;
  const walkItem=items.find(x=>x.textContent.includes('Walk & Meal Check-in'));
  if(waterItem)waterItem.remove();
  if(walkItem){
   const mealAlarm=walkItem.querySelector('[data-ics-type="meals"]');
   if(mealAlarm){mealAlarm.remove();const mealBox=document.createElement('div');mealBox.className='df-feature-reminder';mealBox.innerHTML='<div><b>🍽 Meal reminders</b><small>Set your own times for breakfast, snacks, lunch and dinner.</small></div><div class="df-meal-times">'+[['Breakfast','08:00'],['Mid-morning','10:30'],['Lunch','13:00'],['Evening snack','17:00'],['Dinner','20:00']].map((x,i)=>'<label>'+x[0]+'<input type="time" data-meal-alarm="'+i+'" value="'+x[1]+'"></label>').join('')+'</div><div class="df-actions"><button type="button" class="df-btn secondary" id="dfSaveMealAlarms">Save meal times</button><button type="button" class="df-btn ghost" id="dfResetMealAlarms">Reset times</button><button type="button" class="df-btn" id="dfDownloadMealAlarms">Add meal alarms to phone calendar</button></div><small class="df-reminder-note">Saved on this device. Calendar alarms can ring even when DailyFuel is closed.</small>';suggested.appendChild(mealBox);
    const saved=JSON.parse(localStorage.getItem('dailyfuel-meal-alarm-times')||'[]');mealBox.querySelectorAll('[data-meal-alarm]').forEach((el,i)=>{if(saved[i])el.value=saved[i]});
    mealBox.querySelector('#dfResetMealAlarms').onclick=()=>{const defaults=['08:00','10:30','13:00','17:00','20:00'];mealBox.querySelectorAll('[data-meal-alarm]').forEach((el,i)=>el.value=defaults[i]);localStorage.removeItem('dailyfuel-meal-alarm-times');toast('Meal times reset to defaults')};
    mealBox.querySelector('#dfSaveMealAlarms').onclick=()=>{const times=[...mealBox.querySelectorAll('[data-meal-alarm]')].map(x=>x.value);if(times.some(x=>!x))return toast('Choose a time for every meal');localStorage.setItem('dailyfuel-meal-alarm-times',JSON.stringify(times));toast('Meal reminder times saved')};
    mealBox.querySelector('#dfDownloadMealAlarms').onclick=()=>{const times=[...mealBox.querySelectorAll('[data-meal-alarm]')].map(x=>x.value);if(times.some(x=>!x))return toast('Choose a time for every meal');localStorage.setItem('dailyfuel-meal-alarm-times',JSON.stringify(times));if(window.downloadCalendarAlarm)window.downloadCalendarAlarm('meals');else document.querySelector('[data-ics-type="meals"]')?.click()};
   }
   walkItem.querySelector('b').textContent='🚶 Walking reminders';
   const walkLabel=walkItem.querySelector('.alert-item-head label');if(walkLabel)walkLabel.innerHTML='<input type="checkbox" id="dfActivityWalkReminder"> Enable walk reminders';
   const oldWalkTime=walkItem.querySelector('#walkAlertTime');if(oldWalkTime){oldWalkTime.id='dfActivityWalkTime';oldWalkTime.value=localStorage.getItem('dailyfuel-walk-time')||'17:30';oldWalkTime.onchange=()=>localStorage.setItem('dailyfuel-walk-time',oldWalkTime.value)}
   const walkToggle=walkItem.querySelector('#dfActivityWalkReminder');if(walkToggle){walkToggle.checked=localStorage.getItem('dailyfuel-walk-reminder')==='true';walkToggle.onchange=()=>{localStorage.setItem('dailyfuel-walk-reminder',String(walkToggle.checked));toast(walkToggle.checked?'Walking reminders enabled':'Walking reminders paused')}}
   const movement=activity.querySelector('.df-activity-movement')||activity.querySelector('.sensor-box')||activity.querySelector('.planner-card');
   if(movement)movement.insertAdjacentElement('afterend',walkItem);else activity.appendChild(walkItem);
  }
 }
 const homeTwo=home.querySelector('.section.two');
 if(homeTwo){const movementCard=homeTwo.querySelectorAll('.card')[1];if(movementCard){const welcome=activity.querySelector('.welcome');welcome?welcome.insertAdjacentElement('afterend',movementCard):activity.prepend(movementCard);movementCard.classList.add('df-activity-movement');}homeTwo.classList.remove('two');homeTwo.classList.add('df-hydration-section');}
 const walkSummary=document.createElement('div');walkSummary.id='dfHomeWalkingSummary';walkSummary.className='df-home-walking';walkSummary.innerHTML='<div class="df-home-walk-main"><span class="df-kicker">ACTIVITY PROGRESS</span><h2>Today’s movement</h2><p><strong data-walk-count>0</strong> steps <span data-walk-pct>0%</span> of 8,000-step guide</p><div class="df-walk-track"><i data-walk-bar></i></div><div class="df-burn-progress"><div><small>Active calories burned</small><b data-burn-done>0 kcal</b></div><div><small>Still to burn</small><b data-burn-left>Set target in Activity</b></div></div><div class="df-burn-track"><i data-burn-bar></i></div><p class="df-burn-note" data-burn-note>Burn figures use activities you log; phone steps alone are not treated as measured calories.</p></div><button type="button" data-go="activityView" class="df-btn secondary">View Activity →</button>';
 const quickLinks=$('dfHomeQuickLinks');if(quickLinks){quickLinks.remove();walkSummary.insertAdjacentElement('afterend',quickLinks);}
 const progress=$('progressView'),sleep=$('sleepView');
 const tools=document.createElement('section');tools.className='df-activity-sections';tools.innerHTML='<div class="df-activity-jumps"><a href="#dfActivityProgress">Progress</a><a href="#dfActivitySleep">Sleep</a><a href="#dfActivityBody">Body metrics</a></div><div id="dfActivityProgress"><div class="df-kicker">PROGRESS</div><h2>Weight progress</h2></div><div id="dfActivitySleep"><div class="df-kicker">RECOVERY</div><h2>Sleep tracking</h2></div>';
 const progressTarget=tools.querySelector('#dfActivityProgress'),sleepTarget=tools.querySelector('#dfActivitySleep');
 if(progress){[...progress.children].filter(x=>x.classList.contains('df-panel')||x.classList.contains('df-grid')).forEach(x=>progressTarget.appendChild(x));progress.remove();}
 if(sleep){[...sleep.children].filter(x=>x.classList.contains('df-panel')).forEach(x=>sleepTarget.appendChild(x));sleep.remove();}
 const bodySection=activity.querySelector('.planner-card');if(bodySection)bodySection.id='dfActivityBody';activity.appendChild(tools);
 const more=$('moreView');if(more)more.querySelectorAll('[data-v3-go="progressView"],[data-v3-go="sleepView"]').forEach(x=>x.remove());
 const nav=document.querySelector('.tabs');if(nav)nav.querySelectorAll('[data-tab="scannerView"]').forEach(x=>x.remove());
}
function inject(){
 const profileBtn=$('headerProfileBtn');
 if(profileBtn&&!$('dfAccountMenu')){
  const menu=document.createElement('div');menu.id='dfAccountMenu';menu.hidden=true;
  menu.innerHTML='<div class="df-account-note">Local DailyFuel profile · stored on this device</div><button type="button" data-account-action="create">＋ Create profile</button><button type="button" data-account-action="manage">👤 Manage profiles &amp; passcode</button><button type="button" data-account-action="settings">⚙ Settings &amp; privacy</button><button type="button" data-account-action="logout">↪ Lock / Log out</button>';
  profileBtn.parentElement.appendChild(menu);profileBtn.removeAttribute('data-go');
  profileBtn.addEventListener('click',e=>{e.stopPropagation();menu.hidden=!menu.hidden;profileBtn.setAttribute('aria-expanded',String(!menu.hidden))});
  menu.addEventListener('click',e=>{const b=e.target.closest('[data-account-action]');if(!b)return;menu.hidden=true;profileBtn.setAttribute('aria-expanded','false');const action=b.dataset.accountAction;
   if(action==='create'||action==='manage'){showView('settingsView');setTimeout(()=>{const target=action==='create'?$('dfNewProfileName'):$('dfProfiles');target?.scrollIntoView({behavior:'smooth',block:'center'});target?.focus?.()},80)}
   if(action==='settings')showView('settingsView');
   if(action==='logout'){showProfilePicker();const picker=$('dfProfilePicker');if(picker){const note=picker.querySelector('p');if(note)note.textContent='Choose a profile to continue. Protected profiles require their passcode.'}}
  });
  document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!profileBtn.contains(e.target)){menu.hidden=true;profileBtn.setAttribute('aria-expanded','false')}});
 }

 $('.dashboard').insertAdjacentHTML('afterend','<section class="df-motivation-card" aria-label="Daily motivation"><div class="df-motivation-figure" aria-hidden="true"><span class="df-motivation-head"></span><span class="df-motivation-body"></span><span class="df-motivation-arm left"></span><span class="df-motivation-arm right"></span><span class="df-motivation-leg left"></span><span class="df-motivation-leg right"></span><span class="df-motivation-spark">✦</span></div><div class="df-motivation-copy"><div class="df-kicker">YOUR DAILY MOMENTUM</div><h2>Motivation level <strong><span id="dfMotivationScore">0</span><small>/100</small></strong></h2><div class="df-motivation-track"><i id="dfMotivationBar"></i></div><p id="dfMotivationNote">A little progress in food, protein and hydration adds up.</p><div class="df-motivation-links"><span id="dfHomeSteps">0 steps</span><span id="dfHomeWater">0 L water</span><span id="dfHomeRoutine">Routine —</span><button type="button" data-v3-go="coachView">Coach ↗</button></div></div></section>');
 addView('scannerView','AI Food Scanner','Choose a meal photo, verify its details and confirm before logging.', 
 '<div class="df-panel"><div class="df-grid"><button class="df-btn" id="dfTakePhoto">📷 Take a photo</button><button class="df-btn secondary" id="dfChoosePhoto">🖼 Choose from gallery</button></div><input id="dfCamera" type="file" accept="image/*" capture="environment" hidden><input id="dfGallery" type="file" accept="image/*" hidden><img id="dfPhotoPreview" class="df-photo" alt="Meal preview"><div class="df-warning">Automatic image recognition needs a connected vision service. This release uses the photo as a reference and requires you to confirm the food and portion; it will not invent a recognition result.</div></div>'+
 '<div class="df-panel"><h2>Review food estimate</h2><div class="df-form-grid">'+
 field('Food name','dfFoodName','text','e.g. Paneer bhurji')+field('Serving weight (g)','dfFoodGrams','number','150')+
 '<label class="df-label">Meal<select class="df-field" id="dfFoodSlot"><option>Breakfast</option><option>Mid-Morning Snack</option><option>Lunch</option><option>Evening Snack</option><option>Dinner</option></select></label>'+
 '<label class="df-label">Cooking method<select class="df-field" id="dfCookMethod"><option>Homemade</option><option>Boiled</option><option>Steamed</option><option>Grilled</option><option>Fried</option><option>Roasted</option></select></label>'+
 field('Calories per 100 g','dfFoodKcal','number','180')+field('Added oil (g)','dfOil','number','0')+field('Protein per 100 g','dfFoodP','number','8')+field('Carbs per 100 g','dfFoodC','number','20')+field('Fat per 100 g','dfFoodF','number','6')+field('Fibre per 100 g','dfFoodFi','number','3')+
 '</div><div class="df-grid-3"><div class="df-stat"><b id="dfEstKcal">270</b><small>Estimated kcal</small></div><div class="df-stat"><b id="dfEstP">12 g</b><small>Protein</small></div><div class="df-stat"><b id="dfEstC">30 g</b><small>Carbs</small></div></div><div class="df-muted" id="dfEstNote">Estimates depend on recipe, ingredients and portion.</div><div class="df-actions"><button class="df-btn secondary" id="dfFindFood">Match saved food</button><button class="df-btn" id="dfConfirmFood">Confirm & add to Food Tracker</button></div></div>');
 addView('kitchenView','MOM MODE','Voice-friendly home cooking with a personal ingredient list.', 
 '<div class="df-panel"><div class="df-row"><div><h2>My Home Ingredients</h2><div class="df-muted">This list belongs only to the selected profile.</div></div><span class="df-chip">Personal pantry</span></div><div class="df-row"><input class="df-field" id="dfIngredientInput" placeholder="Paneer, rice, onion, tomato…" style="flex:1"><button class="df-btn" id="dfAddIngredient">Add</button></div><div class="df-actions"><button class="df-btn secondary" id="dfVoiceIngredients">🎙 Speak ingredients</button><button class="df-btn ghost" id="dfClearPantry">Clear list</button></div><div id="dfPantryList" class="df-list"></div></div>'+
 '<div class="df-panel"><div class="df-row"><div><h2>What can I cook?</h2><div class="df-muted">Suggestions are based on ingredients you have entered.</div></div><button class="df-btn secondary" id="dfSuggestMeals">Suggest meals</button></div><div id="dfRecipeSuggestions"></div><div class="df-actions"><button class="df-btn" id="dfBuildPlan">Build daily meal plan</button></div><div id="dfDailyPlan" class="df-list"></div></div>'+
 '<div class="df-panel"><div class="df-kicker">HANDS-FREE COOKING</div><h2 id="dfRecipeTitle">Choose a recipe</h2><div class="df-muted" id="dfRecipeMeta">Exact quantities and cooking steps will appear here.</div><div class="df-step" id="dfRecipeStep">Choose a recipe to begin.</div><div class="df-actions"><button class="df-btn secondary" id="dfRepeatStep">↺ Repeat</button><button class="df-btn secondary" id="dfSpeakStep">🔊 Read aloud</button><button class="df-btn" id="dfNextStep">Next step →</button></div><div class="df-muted" id="dfRecipeCounter"></div><button class="df-btn ghost" id="dfPlanRecipe">Add to the daily meal plan</button><p class="df-muted">A planned or cooked recipe is not automatically logged as eaten.</p></div>'+
 '<div class="df-panel"><h2>Shopping suggestions</h2><div id="dfShoppingList" class="df-list"></div></div>');
 addView('coachView','AI Fitness Coach','Choose your goal, get a personalised plan and check in with your coach.',
  '<div class="df-panel df-coach-goal"><div class="df-kicker">STEP 1 · CHOOSE YOUR DIRECTION</div><h2>What do you want to achieve?</h2><p class="df-muted">Your choice changes the nutrition targets and daily action plan.</p><div class="df-goal-grid">'+
  [['slim','↘','Slim','Reduce body fat gradually'],['maintain','⚖','Maintain','Maintain weight and improve fitness'],['bulk','🏋','Bulk','Build muscle and strength']].map(g=>'<button type="button" class="df-goal-option" data-coach-goal="'+g[0]+'"><span>'+g[1]+'</span><b>'+g[2]+'</b><small>'+g[3]+'</small></button>').join('')+
  '</div><div class="df-muted" id="dfGoalExplanation">Select a goal to personalise your assessment.</div></div>'+
  '<div class="df-panel"><div class="df-kicker">STEP 2 · YOUR BODY PROFILE</div><h2>Tell your coach about you</h2><div class="df-form-grid">'+
  field('Age','dfAge','number','Years')+'<label class="df-label">Sex for metabolic estimate<select class="df-field" id="dfSex"><option value="">Choose</option><option value="male">Male</option><option value="female">Female</option><option value="unknown">Prefer not to say (range)</option></select></label>'+
  field('Height (cm)','dfHeight','number','cm')+field('Current weight (kg)','dfWeight','number','kg')+field('Target weight (kg)','dfTarget','number','kg')+field('Desired timeline (weeks)','dfWeeks','number','24')+
  '<label class="df-label">Activity level<select class="df-field" id="dfActivity"><option value="1.2">Mostly sitting</option><option value="1.375">Lightly active</option><option value="1.55">Moderately active</option><option value="1.725">Very active</option></select></label>'+
  '<label class="df-label">Diet preference<select class="df-field" id="dfDiet"><option>Vegetarian</option><option>Eggetarian</option><option>Non-vegetarian</option></select></label></div><div class="df-actions"><button class="df-btn" id="dfCalculatePlan">Build my personalised plan</button></div><div id="dfCoachResult"></div></div>'+
  '<div class="df-panel"><div class="df-row"><div><div class="df-kicker">STEP 3 · YOUR DAILY MISSION</div><h2>What should I do today?</h2></div><span class="df-chip" id="dfCoachGoalBadge">Goal not selected</span></div><p class="df-muted">A practical checklist generated from your selected goal. Tick off each action as you complete it.</p><div id="dfCoachDailyActions" class="df-list"><div class="df-muted">Complete your assessment to create your daily action plan.</div></div><div class="df-actions"><button class="df-btn secondary" id="dfResetCoachActions">Reset checklist</button></div></div>'+
  '<div class="df-panel"><div class="df-kicker">STEP 4 · ASK YOUR COACH</div><h2>What is on your mind?</h2><p class="df-muted">Ask about meals, activity, calories, motivation or your progress. This version gives local, profile-aware guidance; live generative AI is not connected yet.</p><div class="df-coach-chat" id="dfCoachChatLog"><div class="df-coach-message coach">Hi! Choose your goal and complete your profile. I can then help you understand your targets and plan your next step.</div></div><form id="dfCoachChatForm" class="df-coach-chat-form"><input class="df-field" id="dfCoachChatInput" placeholder="Ask your fitness coach…" autocomplete="off"><button class="df-btn" type="submit">Send</button></form><div class="df-coach-prompts"><button type="button" class="df-chip" data-coach-prompt="What should I eat today?">Meal advice</button><button type="button" class="df-chip" data-coach-prompt="What activity should I do today?">Activity advice</button><button type="button" class="df-chip" data-coach-prompt="Explain my calorie target.">Explain my target</button></div></div>'+
  '<div class="df-panel"><h2>How your coach makes recommendations</h2><div class="df-muted">DailyFuel estimates energy needs from your profile and activity level, checks the requested goal and timeline, and asks you to apply suggested targets. It is educational guidance, not a medical diagnosis or a substitute for individual clinical advice.</div></div>');
addView('progressView','Weight & Progress','Morning and evening weight records, shown separately.', 
 '<div class="df-panel"><h2>Record weight</h2><div class="df-form-grid">'+field('Weight (kg)','dfWeightEntry','number','kg')+'<label class="df-label">Measurement time<select class="df-field" id="dfWeightTime"><option value="morning">Morning</option><option value="evening">Evening</option></select></label></div><button class="df-btn" id="dfSaveWeight">Save weight</button></div><div class="df-grid"><div class="df-stat"><b id="dfCurrentWeight">—</b><small>Latest weight</small></div><div class="df-stat"><b id="dfWeightChange">—</b><small>Change from first entry</small></div></div><div class="df-panel"><h2>Weight history</h2><div id="dfWeightHistory" class="df-list"></div><div class="df-muted">Daily fluctuations often reflect food, fluid, salt and digestion, not only body fat.</div></div>');
 addView('historyView','Food History','Review meals and hydration from previous days.', '<div class="df-panel"><label class="df-label">Choose date<select class="df-field" id="dfHistoryDate"></select></label><div id="dfHistoryContent"></div></div>');
 addView('sleepView','Sleep Tracking','Record sleep and wake-up times.', '<div class="df-panel"><h2>Log sleep</h2><div class="df-form-grid"><label class="df-label">Bedtime<input class="df-field" id="dfBedtime" type="time" value="23:00"></label><label class="df-label">Wake-up<input class="df-field" id="dfWakeTime" type="time" value="07:00"></label></div><button class="df-btn" id="dfSaveSleep">Save sleep entry</button></div><div class="df-panel"><h2>Sleep history</h2><div id="dfSleepHistory" class="df-list"></div></div>');
 addView('routineView','Daily Routine','A simple checklist for meals, movement, hydration and rest.', '<div class="df-panel"><div class="df-row"><h2>Daily habits</h2><button class="df-btn secondary" id="dfResetRoutine">Reset checklist</button></div><div id="dfRoutineList" class="df-list"></div></div><div class="df-panel"><h2>Reminder preferences</h2><div class="df-form-grid"><label class="df-label">Quiet hours start<input class="df-field" id="dfQuietStart" type="time"></label><label class="df-label">Quiet hours end<input class="df-field" id="dfQuietEnd" type="time"></label></div><div class="df-muted">Browser reminders may not run while the app is closed. Reliable scheduled push notifications need a push service.</div><button class="df-btn" id="dfSaveQuiet">Save quiet hours</button></div>');
 addView('moreView','More from DailyFuel','Your tools, reports and personal settings.', 
 '<div class="df-grid">'+
 moreCard('AI Fitness Coach','Targets and safety checks','coachView')+moreCard('Activity Tracker','Steps, sleep and progress','activityView')+moreCard('Daily Routine','Habits and reminders','routineView')+moreCard('Food History','Previous days and meals','historyView')+moreCard('Settings','Profile, theme, alerts and language','settingsView')+'</div>'+
 '<div class="df-panel"><h2>Local profiles</h2><div class="df-muted">Each profile has separate browser data. These are device-local profiles, not cloud accounts.</div><div id="dfProfiles"></div><div class="df-form-grid">'+field('New profile nickname','dfNewProfileName','text','Name')+field('Optional PIN (4–8 digits)','dfNewProfilePin','password','PIN')+'</div><button class="df-btn" id="dfAddProfile">＋ Add user</button></div>'+
 '<div class="df-panel"><h2>Data & integrations</h2><div class="df-muted">Local records stay in this browser. Cloud accounts, cloud sync, hosted AI, automatic photo recognition and native Health Connect are not connected yet; they need configured services or an Android companion app.</div><div class="df-actions"><button class="df-btn secondary" id="dfExportCsv">Export food CSV</button><button class="df-btn secondary" id="dfPrintPdf">Print / Save PDF</button></div></div>');
 $('settingsView').insertAdjacentHTML('beforeend','<div class="df-panel"><h2>Language, notifications & custom colors</h2><div class="df-form-grid"><label class="df-label">Bottom navigation language<select class="df-field" id="dfLanguage"><option value="en">English</option><option value="te">తెలుగు</option><option value="hi">हिन्दी</option></select></label><div class="df-muted">Language currently changes the bottom navigation labels. Other screens remain in English.</div></div><h3>Custom color overrides</h3><div class="df-muted">These colors personalize your selected universe without replacing it.</div><div class="df-form-grid"><label class="df-label">Custom background<input class="df-field" id="dfCustomBg" type="color" value="#edf2ed"></label><label class="df-label">Custom surface<input class="df-field" id="dfCustomSurface" type="color" value="#ffffff"></label><label class="df-label">Custom accent<input class="df-field" id="dfCustomAccent" type="color" value="#245442"></label></div><button class="df-btn" id="dfSavePreferences">Save preferences</button></div>');
 configureSections();
}
function field(label,id,type,placeholder){return '<label class="df-label">'+label+'<input class="df-field" id="'+id+'" type="'+type+'" placeholder="'+placeholder+'"></label>'}
function moreCard(title,desc,view){return '<button class="df-panel" data-v3-go="'+view+'" style="text-align:left"><h2>'+title+'</h2><div class="df-muted">'+desc+'</div></button>'}
function renderTheme(){
 if($('dfLanguage'))$('dfLanguage').value=pref().language;
 document.documentElement.lang=pref().language;const cc=pref().customColors||{};if(cc.bg)document.body.style.setProperty('--bg',cc.bg);if(cc.surface)document.body.style.setProperty('--surface',cc.surface);if(cc.accent)document.body.style.setProperty('--accent',cc.accent);if($('dfCustomBg'))$('dfCustomBg').value=cc.bg||'#edf2ed';if($('dfCustomSurface'))$('dfCustomSurface').value=cc.surface||'#ffffff';if($('dfCustomAccent'))$('dfCustomAccent').value=cc.accent||'#245442';
 document.querySelectorAll('.tabs [data-tab]').forEach(b=>{const k={homeView:'home',foodView:'food',scannerView:'scanner',activityView:'activity',kitchenView:'kitchen',moreView:'more'}[b.dataset.tab];const label=b.querySelector('[data-i18n]');if(k&&label)label.textContent=tr(k)});
}
function renderWeeklyMomentum(){
 const home=$('homeView');if(!home)return;
 let card=$('dfWeeklyMomentum');
 if(!card){
  card=document.createElement('section');card.id='dfWeeklyMomentum';card.className='df-weekly-momentum';
  const anchor=document.querySelector('.df-motivation-card')||home.querySelector('.dashboard');
  if(!anchor)return;
  anchor.insertAdjacentElement('afterend',card);
 }
 const today=new Date(day()+'T12:00:00'),dates=[];
 for(let i=6;i>=0;i--){const d=new Date(today);d.setDate(today.getDate()-i);dates.push(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'));}
 const history=new Map((state.foodHistory||[]).map(x=>[x.date,x]));
 const activities=state.activities||[];
 const points=dates.map(date=>{
  const old=history.get(date),logs=date===day()?(state.logs||[]):(old?.logs||[]);
  const water=Number(date===day()?state.water:(old?.water||0));
  const activity=activities.filter(x=>x.date===date);
  const steps=Math.max(Number(state.phoneStepsByDate?.[date]||0),activity.reduce((n,x)=>n+(Number(x.steps)||0),0));
  const active=logs.length>0||water>0||steps>0||activity.length>0;
  const progress=Math.min(100,Math.max(logs.length?38:0,water/Math.max(1,Number(state.waterGoal)||2500)*100,steps/8000*100,activity.length?45:0));
  return {date,label:new Date(date+'T12:00:00').toLocaleDateString(undefined,{weekday:'short'}),active,progress:Math.round(progress)};
 });
 const daysLogged=points.filter(x=>x.active).length;
 let streak=0,start=points.length-1;if(!points[start].active)start--;
 for(let i=start;i>=0&&points[i].active;i--)streak++;
 card.innerHTML='<div class="df-weekly-head"><div><div class="df-kicker">YOUR WEEK AT A GLANCE</div><h2>Consistency, not perfection.</h2><p>Small check-ins across food, water and movement add up.</p></div><div class="df-weekly-stats"><div><b>'+daysLogged+'/7</b><small>active days</small></div><div><b>'+streak+'</b><small>day streak</small></div></div></div><div class="df-weekly-bars">'+points.map(x=>'<div class="df-weekly-day" title="'+x.date+' · '+(x.active?'Activity logged':'No entry yet')+'"><div class="df-weekly-bar"><i style="height:'+Math.max(8,x.progress)+'%"></i></div><span>'+x.label+'</span><small>'+(x.active?'✓':'·')+'</small></div>').join('')+'</div><div class="df-weekly-foot"><span>Missed days are just information—not failure.</span><button type="button" data-v3-go="activityView">View progress →</button></div>';
}
function renderHome(){
 const steps=Number(state.phoneStepsByDate?.[todayKey()]||0),water=Number(state.water||0),waterGoal=Math.max(1,Number(state.waterGoal)||2500);
 const logs=state.logs||[],protein=logs.reduce((n,x)=>n+(Number(x.p)||0)*(Number(x.qty)||1),0),proteinGoal=Math.max(1,Number(state.proteinGoal)||120);
 const routineItems=state.routineByDate?.[day()]||[],routinePct=routineItems.length?Math.round(routineItems.filter(x=>x.done).length/routineItems.length*100):0;
 const score=Math.round(Math.min(1,water/waterGoal)*35+Math.min(1,protein/proteinGoal)*35+Math.min(1,steps/8000)*30);
 if($('dfHomeSteps'))$('dfHomeSteps').textContent=steps.toLocaleString()+' steps';if($('dfHomeWater'))$('dfHomeWater').textContent=(water/1000).toFixed(1)+' L water';if($('dfHomeRoutine'))$('dfHomeRoutine').textContent='Routine '+(routineItems.length?routinePct+'%':'—');
 const walkingCard=$('dfHomeWalkingSummary');
 if(walkingCard){
  const pct=Math.min(100,Math.round(steps/8000*100));
  walkingCard.querySelector('[data-walk-count]').textContent=steps.toLocaleString();
  walkingCard.querySelector('[data-walk-pct]').textContent=pct+'%';
  walkingCard.querySelector('[data-walk-bar]').style.width=pct+'%';
  const todayActivities=(state.activities||[]).filter(x=>(x.date||'')===todayKey());
  const burned=todayActivities.reduce((n,x)=>n+Math.max(0,Number(x.calories)||0),0);
  const targetText=$('planBurnKcal')?.textContent||'';
  const target=Number(targetText.replace(/[^0-9.]/g,''))||0;
  const remaining=target?Math.max(0,target-burned):null;
  walkingCard.querySelector('[data-burn-done]').textContent=burned.toLocaleString()+' kcal';
  walkingCard.querySelector('[data-burn-left]').textContent=remaining===null?'Set target in Activity':remaining.toLocaleString()+' kcal';
  walkingCard.querySelector('[data-burn-bar]').style.width=(target?Math.min(100,burned/target*100):0)+'%';
  walkingCard.querySelector('[data-burn-note]').textContent=target?'Daily active-burn target: '+target.toLocaleString()+' kcal. Based on activities logged today.':'Set your active-burn target in Activity to see how many calories remain.';
 }

 if($('dfMotivationScore'))$('dfMotivationScore').textContent=score;if($('dfMotivationBar'))$('dfMotivationBar').style.width=score+'%';
 if($('dfMotivationNote'))$('dfMotivationNote').textContent=score>=80?'Strong momentum today. Keep the pace comfortable.':score>=50?'You are building momentum. One more small habit helps.':'Start with one glass of water, a protein-rich meal or a short walk.';
 renderWeeklyMomentum();
}
function addIngredients(text){
 text.split(/[,;\n]|\band\b|\bplus\b/gi).map(x=>x.trim().toLowerCase()).filter(x=>x.length>1).forEach(x=>{if(!pantry().includes(x))pantry().push(x)});
 save();renderPantry();renderRecipes();
}
const recipes=[
 {name:'Paneer bhurji with rice',need:['paneer','onion','tomato'],optional:['rice','turmeric','chilli','cumin','coriander'],slot:'Lunch',steps:['Wash and chop onion and tomato.','Heat a measured teaspoon of oil.','Cook onion until soft, then add tomato and available spices.','Crumble paneer into the pan and cook for 3–4 minutes.','Serve with a measured portion of cooked rice and vegetables.']},
 {name:'Egg bhurji',need:['egg','onion','tomato'],optional:['chilli','turmeric','cumin','coriander'],slot:'Breakfast',steps:['Chop onion and tomato.','Heat a small measured amount of oil.','Cook vegetables with available spices.','Add beaten eggs and stir until fully cooked.','Serve with rice or dosa and a vegetable side.']},
 {name:'Dal and rice bowl',need:['dal','rice'],optional:['onion','tomato','turmeric','cumin','garlic'],slot:'Lunch',steps:['Rinse dal.','Pressure-cook with water and turmeric until soft.','Prepare a small tempering with measured oil and cumin if available.','Mix into dal and simmer briefly.','Serve with a measured portion of cooked rice.']},
 {name:'Chicken and vegetable rice bowl',need:['chicken','rice'],optional:['onion','tomato','carrot','spices'],slot:'Dinner',steps:['Cut chicken into even pieces and prepare vegetables safely.','Cook onion and tomato with measured oil and spices.','Add chicken and cook thoroughly until no raw centre remains.','Add vegetables and cook until tender.','Serve with a measured portion of cooked rice.']},
 {name:'Vegetable upma',need:['rava'],optional:['onion','carrot','peas','mustard','curry leaves'],slot:'Breakfast',steps:['Dry-roast rava lightly.','Cook onion and vegetables with a measured amount of oil.','Add water and bring to a boil.','Slowly stir in rava to avoid lumps.','Cover and cook on low heat until fluffy.']}
];
let activeRecipe=null,stepIndex=0;
function renderDailyPlan(){const p=state.mealPlan[day()];$('dfDailyPlan').innerHTML=Array.isArray(p)&&p.length?p.map(x=>'<div class="df-list-item"><span><b>'+esc(x.slot)+'</b><small>'+esc(x.name)+' · planned only, not eaten</small></span></div>').join(''):'<div class="df-muted">No meal plan yet. Build one from your listed ingredients.</div>'}
function renderPantry(){$('dfPantryList').innerHTML=pantry().length?pantry().map((x,i)=>'<div class="df-list-item"><span>'+esc(x)+'</span><button class="df-btn secondary" data-remove-pantry="'+i+'">Remove</button></div>').join(''):'<div class="df-muted">No ingredients yet. Try “paneer, rice, onion and tomato”.</div>'}
function renderRecipes(){
 const p=pantry().join(' ');
 const sorted=recipes.map(r=>({r:r,match:r.need.filter(n=>p.includes(n)).length,missing:r.need.filter(n=>!p.includes(n))})).sort((a,b)=>b.match-a.match);
 $('dfRecipeSuggestions').innerHTML=sorted.map(x=>'<div class="df-recipe"><div class="df-row"><h3>'+x.r.name+'</h3><span class="df-chip">'+x.match+'/'+x.r.need.length+' main ingredients</span></div><div class="df-muted">Missing: '+(x.missing.join(', ')||'none')+' · Optional: '+x.r.optional.join(', ')+'</div><button class="df-btn secondary" data-recipe="'+esc(x.r.name)+'">Open cooking steps</button></div>').join('');
 const missing=[...new Set(sorted.flatMap(x=>x.missing))].slice(0,8);
 renderDailyPlan();
 $('dfShoppingList').innerHTML=missing.length?missing.map(x=>'<div class="df-list-item"><span>'+esc(x)+'</span><button class="df-btn secondary" data-shop="'+esc(x)+'">Add to shopping list</button></div>').join(''):'<div class="df-muted">Your listed ingredients cover the main ingredients in these recipes.</div>';
}
function openRecipe(name){activeRecipe=recipes.find(r=>r.name===name);stepIndex=0;if(!activeRecipe)return;const qty={'Paneer bhurji with rice':'Paneer 100 g · onion 30 g · tomato 60 g · oil 5 g · cooked rice 150 g','Egg bhurji':'2 eggs (100 g) · onion 30 g · tomato 60 g · oil 5 g','Dal and rice bowl':'Dry dal 50 g · cooked rice 150 g · onion 30 g · oil 5 g','Chicken and vegetable rice bowl':'Chicken 120 g · cooked rice 150 g · vegetables 100 g · oil 5 g','Vegetable upma':'Rava 50 g · vegetables 100 g · oil 5 g · water 200 ml'}[name]||'Quantities for one serving';const missing=activeRecipe.need.filter(n=>!pantry().join(' ').includes(n));$('dfRecipeTitle').textContent=activeRecipe.name;$('dfRecipeMeta').textContent='Suggested '+activeRecipe.slot+'. One serving: '+qty+'. Missing main ingredients: '+(missing.join(', ')||'none')+'. Optional spices can be skipped; coriander powder may be omitted or replaced with a pinch of cumin when suitable.';recipeStep()}
function recipeStep(){if(!activeRecipe)return;$('dfRecipeStep').textContent=activeRecipe.steps[stepIndex];$('dfRecipeCounter').textContent='Step '+(stepIndex+1)+' of '+activeRecipe.steps.length}
function speak(text){if(!('speechSynthesis'in window))return toast('Text-to-speech is not supported here');speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang={en:'en-IN',te:'te-IN',hi:'hi-IN'}[pref().language]||'en-IN';speechSynthesis.speak(u)}
function listen(cb){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return toast('Voice recognition is unavailable in this browser. Please type instead.');const r=new SR();r.lang={en:'en-IN',te:'te-IN',hi:'hi-IN'}[pref().language]||'en-IN';r.interimResults=false;r.onresult=e=>cb(e.results[0][0].transcript);r.onerror=()=>toast('Could not hear clearly. Try again or type.');r.start()}
function selectedCoachGoal(){return state.coachProfile?.goal||'slim'}
 function setCoachGoal(goal){
  state.coachProfile=state.coachProfile||{};state.coachProfile.goal=goal;
  document.querySelectorAll('[data-coach-goal]').forEach(x=>x.classList.toggle('selected',x.dataset.coachGoal===goal));
  const copy={slim:'A moderate, sustainable calorie deficit with enough protein, walking and strength activity.',maintain:'A maintenance-energy plan focused on balanced meals, movement, strength and consistency.',bulk:'A modest energy surplus, adequate protein and progressive strength training.'};
  if($('dfGoalExplanation'))$('dfGoalExplanation').textContent=copy[goal]||copy.slim;
  if($('dfCoachGoalBadge'))$('dfCoachGoalBadge').textContent=goal.charAt(0).toUpperCase()+goal.slice(1)+' goal';
  save();
 }
 function renderCoachActions(){
  const el=$('dfCoachDailyActions');if(!el)return;
  const goal=selectedCoachGoal(),key=day();state.coachActionsByDate=state.coachActionsByDate||{};
  if(!Array.isArray(state.coachActionsByDate[key]?.items)||state.coachActionsByDate[key].goal!==goal){
   const labels=goal==='slim'?[['Food','Follow your planned meals and log portions.'],['Movement','Complete a comfortable walk or planned activity.'],['Strength','Do your scheduled strength session, if planned.'],['Hydration','Work towards your personal water target.'],['Recovery','Keep a consistent sleep and recovery routine.']]:goal==='bulk'?[['Nutrition','Follow your planned meals and meet your energy target.'],['Protein','Include a protein source across your meals.'],['Strength','Complete your planned progressive strength session.'],['Recovery','Allow time for rest and muscle recovery.'],['Hydration','Work towards your personal water target.']]:[['Nutrition','Follow balanced meals around your maintenance target.'],['Movement','Complete a comfortable walk or chosen activity.'],['Strength','Do your planned strength or mobility session.'],['Hydration','Work towards your personal water target.'],['Recovery','Keep a consistent sleep and recovery routine.']];
   state.coachActionsByDate[key]={goal,items:labels.map(x=>({title:x[0],detail:x[1],done:false}))};
  }
  const items=state.coachActionsByDate[key].items;
  el.innerHTML=items.map((x,i)=>'<label class="df-list-item df-coach-task"><span><b>'+esc(x.title)+'</b><small>'+esc(x.detail)+'</small></span><input type="checkbox" data-coach-task="'+i+'" '+(x.done?'checked':'')+'></label>').join('')+'<div class="df-muted">'+items.filter(x=>x.done).length+' of '+items.length+' actions completed</div>';
 }
 function coachReply(q){
  const goal=selectedCoachGoal(),logs=state.logs||[],kcal=logs.reduce((n,x)=>n+(Number(x.kcal)||0)*(Number(x.qty)||1),0),protein=logs.reduce((n,x)=>n+(Number(x.p)||0)*(Number(x.qty)||1),0),target=Number(state.goal)||0,s=q.toLowerCase();
  if(/calorie|target/.test(s))return 'Your current daily calorie target is '+(target?target+' kcal':'not calculated yet')+'. It is an estimate based on your profile; review it if your activity or weight changes.';
  if(/meal|food|dinner|breakfast|lunch/.test(s))return 'Open Food → Suggested meals to review the five meal periods. If they do not suit your ingredients, choose “something else” and search or log your own meal. Your current food log is about '+Math.round(kcal)+' kcal.';
  if(/walk|activity|workout|exercise|burn/.test(s))return 'Open Activity to review your walking session, logged workouts and estimated active calories. Choose a comfortable activity; do not exercise to compensate for eating.';
  if(/progress|weight|lost/.test(s))return 'Open Progress to review your weight history over several weeks. Daily weight changes can reflect fluids, food and digestion.';
  if(/protein/.test(s))return 'Your food log currently contains about '+Math.round(protein)+' g protein today. Your saved daily protein target is '+(state.proteinGoal||'not set')+' g.';
  if(/fibre|fiber/.test(s))return 'Your daily fibre target is '+(state.fiberGoal||'not set')+' g. Include pulses, vegetables, fruit and whole grains, and increase fibre gradually with adequate fluids.';
  if(/carb/.test(s))return 'Your daily carbohydrate target is '+(state.carbsGoal||'not set')+' g, calculated from your energy target after protein and fat.';
  if(/fat/.test(s))return 'Your daily fat target is '+(state.fatGoal||'not set')+' g. Prefer unsaturated fat sources most often.';
  return 'I can help with your '+goal+' goal. Your log currently shows about '+Math.round(kcal)+' kcal and '+Math.round(protein)+' g protein. Ask about calories, meals, protein, activity or progress. Open-ended AI coaching needs a secure hosted AI connection, which is not connected in this release.';
 }
 function assess(){
  const age=+$('dfAge').value,sex=$('dfSex').value,h=+$('dfHeight').value,w=+$('dfWeight').value,t=+$('dfTarget').value,weeks=+$('dfWeeks').value,act=+$('dfActivity').value,goal=selectedCoachGoal();
  if(!age||!sex||h<120||h>230||w<25||w>350||t<25||t>350||weeks<1||weeks>520)return toast('Enter valid age, sex, height, weights and timeline.');
  if(!Number.isFinite(act)||act<1.2||act>1.9)return toast('Choose a valid activity level.');
  if((goal==='slim'&&t>=w)||(goal==='bulk'&&t<=w))return toast(goal==='slim'?'For Slim, target weight should be below current weight.':'For Bulk, target weight should be above current weight.');
  state.coachProfile={...state.coachProfile,goal,age,sex,height:h,weight:w,targetKg:t,weeks,activity:act,diet:$('dfDiet').value};
  const bmi=w/((h/100)**2),tbmi=t/((h/100)**2),delta=Math.abs(w-t),rate=delta/weeks,pct=rate/w*100;
  // Mifflin–St Jeor resting energy estimate; unknown sex is shown as a range midpoint.
  const bmrMale=10*w+6.25*h-5*age+5,bmrFemale=10*w+6.25*h-5*age-161;
  const bmr=sex==='male'?bmrMale:sex==='female'?bmrFemale:(bmrMale+bmrFemale)/2;
  const tdee=bmr*act;
  const deficit=goal==='slim'?Math.min(500,tdee*.20):0;
  const surplus=goal==='bulk'?Math.min(250,tdee*.10):0;
  const targetKcal=Math.round(goal==='slim'?tdee-deficit:goal==='bulk'?tdee+surplus:tdee);
  // Protein uses a goal/adjusted reference weight for Slim, current weight for other goals.
  const proteinReference=goal==='slim'?Math.min(w,Math.max(t,18.5*(h/100)**2)):w;
  const proteinPerKg=goal==='slim'?1.4:goal==='bulk'?1.6:1.2;
  const proteinG=Math.round(proteinReference*proteinPerKg);
  // Fat is set to 28% of energy; carbohydrate fills the remaining energy.
  const fatG=Math.round(targetKcal*.28/9);
  const carbsG=Math.max(0,Math.round((targetKcal-proteinG*4-fatG*9)/4));
  const fiberG=Math.max(25,Math.round(targetKcal/1000*14));
  const warnings=[];
  if(age<18)warnings.push('You are under 18. This adult energy equation is not appropriate for an automated calorie prescription; seek paediatric or registered dietitian guidance.');
  if(age>=65)warnings.push('Older adults may need different protein and nutrition considerations. Review these estimates with a qualified clinician or dietitian.');
  if(goal==='slim'&&tbmi<18.5)warnings.push('Your requested Slim target would put estimated BMI below 18.5. The Coach will not recommend weight loss to that target.');
  if(goal==='bulk'&&tbmi>=30)warnings.push('Your requested Bulk target enters a high BMI range. Get individualized advice before pursuing weight gain.');
  if(goal==='slim'&&pct>1)warnings.push('Your requested pace is above 1% of current body weight per week and may be unsafe.');
  else if(goal==='slim'&&pct>.5)warnings.push('Your requested pace is faster than a conservative planning rate of about 0.5% of current body weight per week.');
  const requestedDef=goal==='slim'?delta*7700/(weeks*7):0;
  if(goal==='slim'&&requestedDef>750)warnings.push('Your requested timeline implies an estimated deficit above 750 kcal/day. Consider a longer timeline.');
  const floorKcal=sex==='female'?1200:1500;
  if(targetKcal<floorKcal)warnings.push('The estimated intake is below a conservative screening floor ('+floorKcal+' kcal/day). No automatic target will be applied; obtain individualized advice.');
  const blocked=age<18||(goal==='slim'&&tbmi<18.5)||targetKcal<floorKcal;
  const safeWeeks=goal==='maintain'?0:Math.ceil(delta/(w*.005));
  const goalText={slim:'gradual fat loss',maintain:'weight maintenance',bulk:'muscle and strength gain'}[goal];
  const macroCard=(name,grams,unit,explain)=>'<div class="df-stat df-macro-result"><b>'+grams+' g</b><small>'+name+' · '+unit+'</small><small>'+explain+'</small></div>';
  const result='<div class="df-panel df-coach-results"><div class="df-kicker">YOUR '+goal.toUpperCase()+' ESTIMATES</div><h2>Your daily nutrition targets</h2><div class="df-grid-3"><div class="df-stat"><b>'+bmi.toFixed(1)+'</b><small>Current BMI estimate</small></div><div class="df-stat"><b>'+Math.round(tdee)+'</b><small>Maintenance kcal/day</small></div><div class="df-stat"><b>'+Math.round(targetKcal)+'</b><small>Goal intake kcal/day</small></div></div><p class="df-muted">Estimated BMR: '+Math.round(bmr)+' kcal/day using Mifflin–St Jeor. '+(sex==='unknown'?'Sex was not specified, so this is the midpoint of the male/female equation estimates. ':'')+'Actual energy needs vary.</p><h3>Macronutrient & fibre targets</h3><div class="df-grid-3">'+macroCard('Protein',proteinG,'g/day',proteinPerKg.toFixed(1)+' g/kg reference weight')+macroCard('Carbohydrates',carbsG,'g/day','Remaining energy after protein and fat')+macroCard('Fat',fatG,'g/day','28% of estimated daily energy')+macroCard('Fibre',fiberG,'g/day','14 g per 1,000 kcal; adult minimum 25 g used')+'</div><p class="df-muted">Protein is estimated from body weight and goal. Carbohydrates are calculated from remaining energy. Fibre is a dietary target, not an energy macro. Actual needs vary with age, health and training.</p><div class="'+(warnings.length?'df-warning':'df-success')+'"><b>'+(warnings.length?'Safety review needed':'Initial goal check')+'</b><ul>'+(warnings.length?warnings:['No basic red flag detected by this screening. This does not guarantee the plan is suitable for every person.']).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div><div class="df-grid"><div class="df-stat"><b>'+goalText+'</b><small>Selected objective</small></div><div class="df-stat"><b>'+(goal==='maintain'?'Ongoing':safeWeeks+' weeks')+'</b><small>Indicative timeline at ~0.5% body weight/week</small></div></div><p class="df-muted">These are estimates, not medical prescriptions or guaranteed outcomes. Reassess after several weeks using weight trend, energy, hunger and activity.</p><details class="df-nutrition-sources"><summary>Calculation method &amp; references</summary><ul><li><a href="https://www.ncbi.nlm.nih.gov/books/NBK278991/" target="_blank" rel="noopener">Mifflin–St Jeor energy estimate · NCBI Endotext</a></li><li><a href="https://healthquality.va.gov/HEALTHQUALITY/guidelines/CD/obesity/OBE-CPG_2025-Guideline_final_20251105.pdf" target="_blank" rel="noopener">Adult weight-management guidance · VA/DoD 2025</a></li><li><a href="https://www.who.int/en/news-room/fact-sheets/detail/healthy-diet" target="_blank" rel="noopener">Carbohydrate, fat and healthy-diet guidance · WHO</a></li><li><a href="https://pmc.ncbi.nlm.nih.gov/articles/pmid/42867412/" target="_blank" rel="noopener">Protein intake and weight-loss guidance · ISSN</a></li></ul><small>DailyFuel uses these references to inform estimates; it does not replace individual dietitian advice.</small></details>'+(blocked?'<div class="df-warning"><b>No automatic calorie or macro target will be applied.</b> Seek individualized guidance before pursuing this target.</div>':'<div class="df-actions"><button class="df-btn" id="dfApplyCoachPlan">Apply these nutrition targets</button></div>')+'</div>';
  $('dfCoachResult').innerHTML=result;
  renderCoachActions();
  if(!blocked)$('dfApplyCoachPlan').onclick=()=>{
    state.goal=targetKcal;state.proteinGoal=proteinG;state.carbsGoal=carbsG;state.fatGoal=fatG;state.fiberGoal=fiberG;
    state.body={...state.body,heightCm:String(h),weightKg:String(w),targetKg:String(t),age,sex};
    save();fillSettings();render();renderHome();
    toast('Your '+goal+' calorie and nutrition targets are now active.');
  };
  renderHome();
 }
 function renderWeight(){
 const a=state.v3WeightLogs||[];$('dfWeightHistory').innerHTML=a.length?a.slice().reverse().slice(0,60).map(x=>'<div class="df-list-item"><span><b>'+x.kg+' kg</b><small>'+x.date+' · '+(x.period==='morning'?'Morning':'Evening')+'</small></span></div>').join(''):'<div class="df-muted">No weight entries yet.</div>';
 $('dfCurrentWeight').textContent=a.length?a[a.length-1].kg+' kg':'—';$('dfWeightChange').textContent=a.length?(a[a.length-1].kg-a[0].kg).toFixed(1)+' kg':'—';
}
function saveWeight(){const kg=+$('dfWeightEntry').value,period=$('dfWeightTime').value;if(kg<25||kg>300)return toast('Enter a valid weight.');state.v3WeightLogs.push({kg:kg,period:period,date:day()});state.weights.push({kg:kg,date:todayKey()});state.body.weightKg=kg;save();renderWeight();render();toast('Weight saved')}
function renderSleep(){$('dfSleepHistory').innerHTML=(state.sleepLogs||[]).slice().reverse().slice(0,30).map(x=>'<div class="df-list-item"><span><b>'+x.hours.toFixed(1)+' hours</b><small>'+x.date+' · '+x.bed+'–'+x.wake+'</small></span></div>').join('')||'<div class="df-muted">No sleep entries yet.</div>'}
function saveSleep(){const bed=$('dfBedtime').value,wake=$('dfWakeTime').value;if(!bed||!wake)return toast('Enter bedtime and wake-up time.');const b=bed.split(':').map(Number),w=wake.split(':').map(Number);let m=w[0]*60+w[1]-(b[0]*60+b[1]);if(m<=0)m+=1440;state.sleepLogs.push({date:day(),bed:bed,wake:wake,hours:m/60});save();renderSleep();toast('Sleep entry saved')}
const routineDefaults=[['Breakfast','Eat and log breakfast'],['Hydration','Drink water and record it'],['Lunch','Eat and log lunch'],['Walk','Complete a comfortable walk'],['Dinner','Eat and log dinner'],['Wind down','Prepare for sleep']];
function routine(){if(!Array.isArray(state.routineByDate[day()]))state.routineByDate[day()]=routineDefaults.map(x=>({name:x[0],detail:x[1],done:false}));return state.routineByDate[day()]}
function renderRoutine(){$('dfRoutineList').innerHTML=routine().map((x,i)=>'<label class="df-list-item"><span><b>'+x.name+'</b><small>'+x.detail+'</small></span><input type="checkbox" data-routine="'+i+'" '+(x.done?'checked':'')+'></label>').join('')}
function renderHistory(){
 const dates=[day(),...(state.foodHistory||[]).map(x=>x.date)];$('dfHistoryDate').innerHTML=[...new Set(dates)].map(d=>'<option value="'+d+'">'+d+'</option>').join('');historyDate($('dfHistoryDate').value)
}
function historyDate(d){const old=state.foodHistory.find(x=>x.date===d),logs=old?old.logs:(d===day()?state.logs:[]),water=old?old.water:(d===day()?state.water:0);$('dfHistoryContent').innerHTML='<div class="df-stat"><b>'+Math.round(logs.reduce((s,x)=>s+x.kcal*x.qty,0))+' kcal</b><small>Food logged · '+water+' ml water</small></div>'+(logs.length?logs.map(x=>'<div class="df-list-item"><span>'+esc(x.name)+'<small>'+esc(x.slot||'Meal')+' · '+esc(x.portion||'')+'</small></span><b>'+Math.round(x.kcal*x.qty)+' kcal</b></div>').join(''):'<div class="df-muted">No meal entries for this date.</div>')}
function renderProfiles(){
 const el=$('dfProfiles');if(!el)return;el.innerHTML=profiles.map(p=>'<div class="df-profile-choice"><span class="df-avatar">'+esc((p.name||'U').slice(0,1).toUpperCase())+'</span><span><b>'+esc(p.name)+'</b><small>'+(p.id===currentId?'Active profile':'Local profile')+'</small></span>'+(p.id===currentId?'<span class="df-chip">Active</span>':'<button class="df-btn secondary" data-switch-profile="'+esc(p.id)+'">Switch</button>')+'</div>').join('')
}
async function hashPin(pin){const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(pin));return Array.from(new Uint8Array(h)).map(x=>x.toString(16).padStart(2,'0')).join('')}
async function switchProfile(id,pinValue=''){
 const p=profiles.find(x=>x.id===id);if(!p)return false;
 if(p.pinHash){if(!pinValue)return false;try{if(await hashPin(pinValue)!==p.pinHash){toast('Incorrect passcode');return false}}catch(e){toast('Passcode verification unavailable');return false}}
 if(id===currentId)return true;
 syncProfile();currentId=id;state=clone(p.data);state.profile=state.profile||{};state.profile.pinHash=p.pinHash||state.profile.pinHash||'';ensure();localStorage.setItem(KEY+'-current',id);originalSave();tray=[];refresh();renderTheme();renderPantry();renderRecipes();renderDailyPlan();renderWeight();renderSleep();renderRoutine();renderHistory();renderProfiles();showView('homeView');toast('Profile switched');return true;
}
async function addProfile(){
 const name=$('dfNewProfileName').value.trim(),pin=$('dfNewProfilePin').value.trim();if(!name)return toast('Enter a profile nickname');if(pin&&!/^\d{4,8}$/.test(pin))return toast('PIN must contain 4–8 digits');
 const fresh=clone(base);fresh.profile={onboarded:true,username:name.toLowerCase().replace(/\s+/g,'.'),nickname:name,avatar:''};fresh.preferences={theme:pref().theme,language:pref().language,personality:'friendly',quietStart:'22:00',quietEnd:'07:00'};fresh.v3Date=day();fresh.pantry=[];fresh.v3WeightLogs=[];fresh.sleepLogs=[];fresh.foodHistory=[];fresh.routineByDate={};
 const pinHash=pin?await hashPin(pin):'';fresh.profile.pinHash=pinHash;
 const created={id:'local-'+Date.now(),name:name,pinHash,data:fresh};profiles.push(created);syncProfile();currentId=created.id;state=clone(fresh);ensure();localStorage.setItem(KEY,JSON.stringify(profiles));localStorage.setItem(KEY+'-current',currentId);originalSave();$('dfNewProfileName').value='';$('dfNewProfilePin').value='';tray=[];refresh();renderAll();renderProfiles();showView('homeView');toast('New local profile created')
}
function showProfilePicker(preselectId){
 if(!state.profile.onboarded)return;
 const old=$('dfProfilePicker');if(old)old.remove();
 const modal=document.createElement('div');modal.id='dfProfilePicker';modal.className='df-profile-picker';
 const renderList=()=>{const hasPin=profiles.some(p=>p.pinHash);modal.innerHTML='<div class="df-profile-picker-card"><div class="df-kicker">DAILYFUEL · WHO’S TRACKING?</div><h2>Choose your profile</h2><p class="df-muted">Your meals, weight and progress stay separate on this device.</p>'+profiles.map(p=>'<button type="button" class="df-profile-choice" data-picker-id="'+esc(p.id)+'"><span class="df-avatar">'+(p.data?.profile?.avatar?'<img src="'+esc(p.data.profile.avatar)+'" alt="">':esc((p.name||'U').slice(0,1).toUpperCase()))+'</span><span><b>'+esc(p.name)+'</b><small>'+(p.pinHash?'Passcode protected':(p.id===currentId?'Current profile':'No passcode set'))+'</small></span><span class="df-profile-arrow">›</span></button>').join('')+(hasPin?'<button type="button" class="df-btn ghost" id="dfPasscodeOnly">Enter passcode instead</button>':'')+'<button type="button" class="df-btn secondary" id="dfPickerContinue">Continue with current profile</button></div>';const c=$('dfPickerContinue');if(c)c.onclick=()=>{const p=profiles.find(x=>x.id===currentId);if(p&&p.pinHash)requestPin(p);else modal.remove();};const direct=$('dfPasscodeOnly');if(direct)direct.onclick=()=>requestPasscodeOnly();};
 const requestPasscodeOnly=()=>{modal.innerHTML='<div class="df-profile-picker-card"><div class="df-kicker">QUICK PROFILE ACCESS</div><h2>Enter your passcode</h2><p class="df-muted">We’ll find the profile linked to this passcode.</p><form id="dfDirectPinForm"><label class="df-label">Passcode<input id="dfDirectPinInput" class="df-field" type="password" inputmode="numeric" maxlength="8" pattern="[0-9]{4,8}" autocomplete="current-password" placeholder="Your 4–8 digit passcode" required></label><div class="df-actions"><button class="df-btn" type="submit">Continue</button><button class="df-btn secondary" type="button" id="dfDirectPinBack">Back</button></div></form></div>';const back=$('dfDirectPinBack');if(back)back.onclick=renderList;$('dfDirectPinForm').onsubmit=async e=>{e.preventDefault();const value=$('dfDirectPinInput').value;let hash='';try{hash=await hashPin(value)}catch(err){toast('Passcode verification unavailable');return;}const matches=profiles.filter(p=>p.pinHash&&p.pinHash===hash);if(matches.length===1){const ok=await switchProfile(matches[0].id,value);if(ok)modal.remove();}else if(matches.length>1){toast('This passcode is shared by multiple profiles. Choose your profile instead.');renderList()}else toast('No profile matches that passcode.');};};
 const requestPin=p=>{modal.innerHTML='<div class="df-profile-picker-card"><div class="df-kicker">PROFILE ACCESS</div><h2>Welcome, '+esc(p.name)+'</h2><p class="df-muted">Enter the passcode set for this profile.</p><form id="dfProfilePinForm"><label class="df-label">Passcode<input id="dfProfilePinInput" class="df-field" type="password" inputmode="numeric" maxlength="8" pattern="[0-9]{4,8}" autocomplete="current-password" placeholder="Enter 4–8 digit passcode" required></label><div class="df-actions"><button class="df-btn" type="submit">Unlock profile</button><button class="df-btn secondary" type="button" id="dfPinBack">Back</button></div></form></div>';const back=$('dfPinBack');if(back)back.onclick=renderList;$('dfProfilePinForm').onsubmit=async e=>{e.preventDefault();const ok=await switchProfile(p.id,$('dfProfilePinInput').value);if(ok)modal.remove();};};
 renderList();document.body.appendChild(modal);
 modal.addEventListener('click',async e=>{const b=e.target.closest('[data-picker-id]');if(!b)return;const p=profiles.find(x=>x.id===b.dataset.pickerId);if(!p)return;if(p.pinHash){requestPin(p);return;}const ok=await switchProfile(p.id,'');if(ok)modal.remove();});
 if(preselectId){const p=profiles.find(x=>x.id===preselectId);if(p){if(p.pinHash)requestPin(p);else switchProfile(p.id,'').then(ok=>{if(ok)modal.remove()});}}
}
function exportCsv(){
 const rows=[['date','meal','food','quantity','grams','calories','protein_g','carbs_g','fat_g','fibre_g']],all=[{date:state.v3Date||day(),logs:state.logs||[]},...(state.foodHistory||[])];
 all.forEach(d=>(d.logs||[]).forEach(x=>rows.push([d.date,x.slot||'',x.name,x.qty,x.grams,Math.round(x.kcal*x.qty),+(x.p*x.qty).toFixed(1),+(x.c*x.qty).toFixed(1),+(x.f*x.qty).toFixed(1),+(x.fi*x.qty).toFixed(1)])));
 triggerDownload('dailyfuel-food-history.csv',rows.map(r=>r.map(v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"').join(',')).join('\r\n'),'text/csv;charset=utf-8')
}
function estimateFood(){
 const g=+$('dfFoodGrams').value||0,f=g/100,oil=+$('dfOil').value||0;
 $('dfEstKcal').textContent=Math.round((+$('dfFoodKcal').value||0)*f+oil*9);$('dfEstP').textContent=((+$('dfFoodP').value||0)*f).toFixed(1)+' g';$('dfEstC').textContent=((+$('dfFoodC').value||0)*f).toFixed(1)+' g';
 $('dfEstNote').textContent=g+' g serving · '+oil+' g oil · '+$('dfCookMethod').value+'. Estimates depend on recipe and ingredients.'
}
function liveWalk(){
 const box=document.createElement('div');box.className='df-panel';box.innerHTML='<div class="df-row"><div><div class="df-kicker">LIVE WALK SESSION</div><h2>Walk now</h2><div class="df-muted" id="dfWalkStatus">Ready. GPS is optional.</div></div><button class="df-btn" id="dfWalkStart">Start walk</button></div><div class="df-grid-3"><div class="df-stat"><b id="dfWalkTime">0:00</b><small>Duration</small></div><div class="df-stat"><b id="dfWalkDistance">0.00 km</b><small>GPS distance</small></div><div class="df-stat"><b id="dfWalkSteps">0</b><small>Estimated steps</small></div></div><div class="df-muted" id="dfWalkMapNote">Location is used only during this session and is not uploaded.</div><button class="df-btn secondary" id="dfWalkStop" disabled>Finish and save</button>';
 $('activityView').insertBefore(box,$('activityView').firstChild);
 let watch=null,start=0,last=null,metres=0,tick=null;
 const distance=(a,b)=>{const R=6371000,rad=x=>x*Math.PI/180,dl=rad(b.latitude-a.latitude),dn=rad(b.longitude-a.longitude),v=Math.sin(dl/2)**2+Math.cos(rad(a.latitude))*Math.cos(rad(b.latitude))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(v))};
 function update(){const s=Math.floor((Date.now()-start)/1000);$('dfWalkTime').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');$('dfWalkDistance').textContent=(metres/1000).toFixed(2)+' km';$('dfWalkSteps').textContent=Math.round(metres/1000*1300).toLocaleString()}
 $('dfWalkStart').onclick=()=>{if(start)return;start=Date.now();last=null;metres=0;$('dfWalkStart').disabled=true;$('dfWalkStop').disabled=false;$('dfWalkStatus').textContent='Session active. Keep this page open for best results.';tick=setInterval(update,1000);if(navigator.geolocation)watch=navigator.geolocation.watchPosition(p=>{if(last){const d=distance(last,p.coords);if(d<80)metres+=d}$('dfWalkMapNote').textContent='GPS distance may drift indoors.';last=p.coords;update()},()=>$('dfWalkStatus').textContent='GPS unavailable. Timer continues; distance may be incomplete.',{enableHighAccuracy:true,maximumAge:2000,timeout:12000});else $('dfWalkStatus').textContent='GPS unsupported. Timer continues.'};
 $('dfWalkStop').onclick=()=>{if(!start)return;const elapsed=Date.now()-start,mins=Math.max(1,Math.round(elapsed/60000)),km=metres/1000,steps=Math.round(km*1300),kg=Number(state.body.weightKg)||70;if(watch!==null)navigator.geolocation.clearWatch(watch);clearInterval(tick);state.activities.push({type:'Live Walk',mins:mins,steps:steps,date:todayKey(),distanceKm:+km.toFixed(2),calories:Math.round(km*kg*.5)});save();render();start=0;watch=null;$('dfWalkStart').disabled=false;$('dfWalkStop').disabled=true;$('dfWalkStatus').textContent='Saved. Steps are estimates derived from GPS distance.';toast('Walking session saved')};
}
function bind(){
 document.addEventListener('click',e=>{
  const goalBtn=e.target.closest('[data-coach-goal]');if(goalBtn){setCoachGoal(goalBtn.dataset.coachGoal);renderCoachActions();return}
  const prompt=e.target.closest('[data-coach-prompt]');if(prompt){$('dfCoachChatInput').value=prompt.dataset.coachPrompt;$('dfCoachChatForm').requestSubmit();return}
  const go=e.target.closest('[data-v3-go]');if(go){showView(go.dataset.v3Go);return}
  const reminderLink=e.target.closest('[data-reminder-destination]');if(reminderLink){const dest=reminderLink.dataset.reminderDestination;if(dest==='food')showView('foodView');if(dest==='water')showView('homeView');if(dest==='activity')showView('activityView');setTimeout(()=>{if(dest==='food')document.querySelector('[data-food-pane="suggested"]')?.click();const target=dest==='water'?document.querySelector('#dfWaterReminderToggle'):dest==='activity'?document.querySelector('#dfActivityWalkReminder'):document.querySelector('#dfSaveMealAlarms');target?.scrollIntoView({behavior:'smooth',block:'center'});target?.focus?.()},120);return}
  const rm=e.target.closest('[data-remove-pantry]');if(rm){pantry().splice(+rm.dataset.removePantry,1);save();renderPantry();renderRecipes();return}
  const recipe=e.target.closest('[data-recipe]');if(recipe){openRecipe(recipe.dataset.recipe);return}
  const shop=e.target.closest('[data-shop]');if(shop){state.shoppingList.push(shop.dataset.shop);save();toast('Added to shopping list');return}
  const sw=e.target.closest('[data-switch-profile]');if(sw)showProfilePicker(sw.dataset.switchProfile);
  const task=e.target.closest('[data-coach-task]');if(task){const items=state.coachActionsByDate?.[day()]?.items||[];if(items[+task.dataset.coachTask]){items[+task.dataset.coachTask].done=task.checked;save();renderCoachActions()}}
 });
 $('dfCoachChatForm')?.addEventListener('submit',e=>{e.preventDefault();const input=$('dfCoachChatInput'),q=input.value.trim();if(!q)return;const log=$('dfCoachChatLog');log.insertAdjacentHTML('beforeend','<div class="df-coach-message user">'+esc(q)+'</div><div class="df-coach-message coach">'+esc(coachReply(q))+'</div>');input.value='';log.scrollTop=log.scrollHeight});
 $('dfResetCoachActions')?.addEventListener('click',()=>{if(state.coachActionsByDate?.[day()])state.coachActionsByDate[day()].items.forEach(x=>x.done=false);save();renderCoachActions();toast("Today's coach checklist reset")});
 $('dfTakePhoto').onclick=()=>$('dfCamera').click();$('dfChoosePhoto').onclick=()=>$('dfGallery').click();
 [$('dfCamera'),$('dfGallery')].forEach(x=>x.onchange=e=>{const f=e.target.files[0];if(!f)return;$('dfPhotoPreview').src=URL.createObjectURL(f);$('dfPhotoPreview').style.display='block';toast('Photo loaded. Confirm the details below.')});
 ['dfFoodName','dfFoodGrams','dfFoodKcal','dfFoodP','dfFoodC','dfFoodF','dfFoodFi','dfOil','dfCookMethod'].forEach(id=>$(id).addEventListener('input',estimateFood));
 $('dfFindFood').onclick=()=>{const q=$('dfFoodName').value.toLowerCase(),f=foods.find(x=>x.name.toLowerCase()===q)||foods.find(x=>x.name.toLowerCase().includes(q));if(!f)return toast('No saved-food match. Enter nutrition values manually.');$('dfFoodName').value=f.name;$('dfFoodGrams').value=f.grams;$('dfFoodKcal').value=f.kcal/f.grams*100;$('dfFoodP').value=f.p/f.grams*100;$('dfFoodC').value=f.c/f.grams*100;$('dfFoodF').value=f.f/f.grams*100;$('dfFoodFi').value=f.fi/f.grams*100;estimateFood()};
 $('dfConfirmFood').onclick=()=>{const name=$('dfFoodName').value.trim(),g=+$('dfFoodGrams').value;if(!name||g<=0)return toast('Enter food name and serving weight.');const f=g/100,oil=+$('dfOil').value;state.logs.push({name:name,portion:g+' g',grams:g,qty:1,kcal:(+$('dfFoodKcal').value)*f+oil*9,p:(+$('dfFoodP').value)*f,c:(+$('dfFoodC').value)*f,f:(+$('dfFoodF').value)*f+oil,fi:(+$('dfFoodFi').value)*f,diet:'custom',slot:$('dfFoodSlot').value,date:day()});save();render();toast('Confirmed and added to Food Tracker');showView('foodView');document.querySelector('[data-food-pane="log"]')?.click()};
 $('dfAddIngredient').onclick=()=>{addIngredients($('dfIngredientInput').value);$('dfIngredientInput').value=''};$('dfIngredientInput').onkeydown=e=>{if(e.key==='Enter')$('dfAddIngredient').click()};
 $('dfVoiceIngredients').onclick=()=>listen(addIngredients);$('dfClearPantry').onclick=()=>{if(confirm('Clear this profile ingredient list?')){state.pantry=[];save();renderPantry();renderRecipes()}};
 $('dfSuggestMeals').onclick=renderRecipes;$('dfRepeatStep').onclick=()=>activeRecipe&&speak(activeRecipe.steps[stepIndex]);$('dfSpeakStep').onclick=()=>activeRecipe&&speak(activeRecipe.steps[stepIndex]);
 $('dfNextStep').onclick=()=>{if(!activeRecipe)return;if(stepIndex<activeRecipe.steps.length-1){stepIndex++;recipeStep()}else toast('Recipe steps complete. Confirm separately if you ate it.')};
 $('dfPlanRecipe').onclick=()=>{if(!activeRecipe)return;const a=Array.isArray(state.mealPlan[day()])?state.mealPlan[day()]:[];a.push({name:activeRecipe.name,slot:activeRecipe.slot,createdAt:new Date().toISOString()});state.mealPlan[day()]=a;save();renderDailyPlan();toast('Added to meal plan, not Food Tracker')};
 $('dfBuildPlan').onclick=()=>{const p=pantry().join(' ');const plan=['Breakfast','Lunch','Dinner'].map(slot=>{const a=recipes.filter(r=>r.slot===slot).sort((x,y)=>y.need.filter(n=>p.includes(n)).length-x.need.filter(n=>p.includes(n)).length);return {name:a[0].name,slot:slot,createdAt:new Date().toISOString()}});state.mealPlan[day()]=plan;save();renderDailyPlan();toast('Daily meal suggestions created. Review before cooking.')};
 $('dfCalculatePlan').onclick=assess;$('dfSaveWeight').onclick=saveWeight;$('dfSaveSleep').onclick=saveSleep;$('dfHistoryDate').onchange=e=>historyDate(e.target.value);
 $('dfResetRoutine').onclick=()=>{delete state.routineByDate[day()];save();renderRoutine();renderHome()};
 $('dfRoutineList').onchange=e=>{if(e.target.dataset.routine===undefined)return;routine()[+e.target.dataset.routine].done=e.target.checked;save();renderRoutine();renderHome()};
 $('dfSaveQuiet').onclick=()=>{pref().quietStart=$('dfQuietStart').value;pref().quietEnd=$('dfQuietEnd').value;save();toast('Quiet hours saved')};
 $('dfAddProfile').onclick=addProfile;$('dfExportCsv').onclick=exportCsv;$('dfPrintPdf').onclick=()=>window.print();
 $('dfCustomBg').oninput=()=>document.body.style.setProperty('--bg',$('dfCustomBg').value);$('dfCustomSurface').oninput=()=>document.body.style.setProperty('--surface',$('dfCustomSurface').value);$('dfCustomAccent').oninput=()=>document.body.style.setProperty('--accent',$('dfCustomAccent').value);$('dfSavePreferences').onclick=()=>{pref().language=$('dfLanguage').value;pref().customColors={bg:$('dfCustomBg').value,surface:$('dfCustomSurface').value,accent:$('dfCustomAccent').value};save();renderTheme();toast('Preferences saved')};
}
function renderAll(){
 renderTheme();renderPantry();renderRecipes();renderWeight();renderSleep();renderRoutine();renderHistory();renderProfiles();renderCoachActions();renderHome();
 $('dfQuietStart').value=pref().quietStart||'22:00';$('dfQuietEnd').value=pref().quietEnd||'07:00';
 const c=state.coachProfile||{};[['dfAge','age'],['dfSex','sex'],['dfHeight','height'],['dfWeight','weight'],['dfTarget','targetKg'],['dfWeeks','weeks'],['dfActivity','activity']].forEach(x=>{if(c[x[1]]!==undefined)$(x[0]).value=c[x[1]]});
 const cg=c.goal||'slim';document.querySelectorAll('[data-coach-goal]').forEach(x=>x.classList.toggle('selected',x.dataset.coachGoal===cg));if($('dfGoalExplanation'))$('dfGoalExplanation').textContent=({slim:'A moderate, sustainable calorie deficit with enough protein, walking and strength activity.',maintain:'A maintenance-energy plan focused on balanced meals, movement, strength and consistency.',bulk:'A modest energy surplus, adequate protein and progressive strength training.'})[cg];if($('dfCoachGoalBadge'))$('dfCoachGoalBadge').textContent=cg.charAt(0).toUpperCase()+cg.slice(1)+' goal';
}
function splash(){if(sessionStorage.getItem('df-v3-splash'))return;sessionStorage.setItem('df-v3-splash','1');const x=document.createElement('div');x.className='df-splash';x.innerHTML='<div><div class="df-splash-mark">✦</div><div class="df-splash-name">DAILYFUEL</div></div>';document.body.appendChild(x);setTimeout(()=>x.remove(),1500)}
inject();bind();liveWalk();renderAll();rollover();renderAll();splash();setTimeout(showProfilePicker,1800);$('modalProfileForm')?.addEventListener('submit',()=>setTimeout(showProfilePicker,350));
window.addEventListener('focus',()=>{rollover();renderAll()});document.addEventListener('visibilitychange',()=>{if(!document.hidden){rollover();renderAll()}});setInterval(rollover,60000);
})();