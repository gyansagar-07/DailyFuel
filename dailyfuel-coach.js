/* DailyFuel AI Fitness Coach — personalised estimates, local-only demo coach chat.
   Nutrition estimates use Mifflin–St Jeor, goal-aware energy adjustments and adult DRI ranges.
   Not a medical diagnosis or a connected generative-AI service. */
(()=>{'use strict';
const $=s=>document.querySelector(s);
const safe=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const style=document.createElement('style');
style.textContent=`
#coachView .coach-hero{background:linear-gradient(130deg,#173d32,#34705a);color:#f7fff8;padding:22px;border-radius:22px;margin:12px 0 18px}
#coachView .coach-hero p{color:#d9e9dc;margin:6px 0 0;font-size:13px}
#coachView .coach-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
#coachView .coach-goal{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:15px;padding:13px 9px;text-align:left;min-height:104px}
#coachView .coach-goal.active{border:2px solid var(--green);background:var(--surface2)}
#coachView .coach-goal b{display:block;margin:5px 0}
#coachView .coach-goal small{color:var(--muted);font-size:10px}
#coachView .coach-card{background:var(--surface);border:1px solid var(--line);border-radius:19px;padding:16px;margin:13px 0;box-shadow:var(--shadow)}
#coachView .coach-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#coachView .coach-fields label{font-size:11px;font-weight:700;color:var(--muted)}
#coachView .coach-fields input,#coachView .coach-fields select,#coachView .coach-chat-input{width:100%;margin-top:5px;padding:11px;border:1px solid var(--line);border-radius:11px;background:var(--bg);color:var(--ink)}
#coachView .coach-macros{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
#coachView .coach-macro{background:var(--surface2);padding:12px;border-radius:13px}
#coachView .coach-macro b{font-size:20px;display:block}
#coachView .coach-macro small{color:var(--muted)}
#coachView .coach-task{display:flex;align-items:center;gap:9px;padding:9px 0;border-bottom:1px solid var(--line);font-size:13px}
#coachView .coach-task:last-child{border:0}
#coachView .coach-task input{width:18px;height:18px;accent-color:var(--green)}
#coachView .coach-chat{height:220px;overflow:auto;background:var(--surface2);border-radius:13px;padding:11px}
#coachView .coach-msg{padding:9px 11px;border-radius:12px;margin:7px 0;max-width:90%;font-size:12px;white-space:pre-wrap}
#coachView .coach-msg.bot{background:var(--surface);border:1px solid var(--line)}
#coachView .coach-msg.user{background:var(--accent);color:white;margin-left:auto}
#coachView .coach-send{display:flex;gap:7px;margin-top:8px}
#coachView .coach-send input{flex:1;min-width:0}
#coachView .coach-note{font-size:10px;color:var(--muted);line-height:1.45}
@media(max-width:520px){#coachView .coach-fields{grid-template-columns:1fr 1fr}#coachView .coach-hero{padding:17px}}
`;
document.head.appendChild(style);
const foodView=$('#foodView');
if(foodView&&!$('#coachView')){
 const section=document.createElement('section');section.id='coachView';section.className='view';
 section.innerHTML=`
 <div class="welcome"><div class="eyebrow">YOUR PERSONAL FITNESS PARTNER</div><h1>AI Fitness <span>Coach.</span></h1><p>Choose your goal, calculate your nutrition targets and get a practical daily plan.</p></div>
 <div class="coach-hero"><div style="font-size:10px;font-weight:850;letter-spacing:.15em">DAILYFUEL COACH</div><h2 style="font-size:25px;margin:7px 0 0">A plan that adapts to you.</h2><p>Nutrition targets are estimated from your profile, activity and fitness goal.</p></div>
 <div class="coach-card"><div class="eyebrow">STEP 1 · YOUR FITNESS GOAL</div><h2 style="font-size:19px;margin:5px 0 12px">What do you want to achieve?</h2><div class="coach-grid">
 <button class="coach-goal" data-coach-goal="slim"><span style="font-size:22px">↘</span><b>Slim</b><small>Reduce body fat gradually</small></button>
 <button class="coach-goal" data-coach-goal="maintain"><span style="font-size:22px">⚖</span><b>Maintain</b><small>Maintain weight and fitness</small></button>
 <button class="coach-goal" data-coach-goal="bulk"><span style="font-size:22px">↗</span><b>Bulk</b><small>Build muscle and strength</small></button>
 </div></div>
 <div class="coach-card"><div class="eyebrow">STEP 2 · BODY PROFILE</div><h2 style="font-size:19px;margin:5px 0 12px">Your measurements</h2><div class="coach-fields">
 <label>Age (years)<input id="coachAge" type="number" min="18" max="100" placeholder="e.g. 24"></label>
 <label>Sex used for equation<select id="coachSex"><option value="male">Male</option><option value="female">Female</option></select></label>
 <label>Height (cm)<input id="coachHeight" type="number" min="120" max="230" placeholder="e.g. 170"></label>
 <label>Current weight (kg)<input id="coachWeight" type="number" min="30" max="250" step=".1" placeholder="e.g. 75"></label>
 <label>Target weight (kg)<input id="coachTarget" type="number" min="30" max="250" step=".1" placeholder="Optional"></label>
 <label>Activity level<select id="coachActivity"><option value="1.2">Sedentary · Mostly sitting</option><option value="1.375" selected>Light · 1–3 active days/week</option><option value="1.55">Moderate · 3–5 active days/week</option><option value="1.725">Very active · 6–7 days/week</option><option value="1.9">Extra active · Physical work/training</option></select></label>
 </div><button class="primary" id="coachCalculate" style="margin-top:13px">Calculate my targets</button><p class="coach-note">Estimates are for adults. Activity factors are approximations; actual needs vary. If pregnant, breastfeeding, under 18, or managing a medical condition, use a qualified professional for individual targets.</p></div>
 <div class="coach-card" id="coachResults" hidden><div class="eyebrow">STEP 3 · YOUR PERSONAL TARGETS</div><h2 style="font-size:19px;margin:5px 0 12px">Your daily nutrition</h2><div class="coach-macros">
 <div class="coach-macro"><small>Calories</small><b id="coachKcal">—</b><small>kcal / day</small></div>
 <div class="coach-macro"><small>Protein</small><b id="coachProtein">—</b><small>grams / day</small></div>
 <div class="coach-macro"><small>Carbohydrates</small><b id="coachCarbs">—</b><small>grams / day</small></div>
 <div class="coach-macro"><small>Fat</small><b id="coachFat">—</b><small>grams / day</small></div>
 <div class="coach-macro"><small>Fibre</small><b id="coachFibre">—</b><small>grams / day</small></div>
 <div class="coach-macro"><small>Maintenance estimate</small><b id="coachTdee">—</b><small>kcal / day</small></div>
 </div><p id="coachExplanation" style="font-size:12px;line-height:1.5;margin:12px 0"></p><button class="primary" id="coachApply">Apply targets to DailyFuel</button><p class="coach-note">Targets are estimates, not prescriptions. Protein is weight-based; when BMI is high, an adjusted reference weight is used to avoid overestimating. Carbs and fats are balanced around the calorie target; fibre uses about 14 g/1,000 kcal. References: <a href="https://www.niddk.nih.gov/bwp" target="_blank" rel="noopener">NIDDK Body Weight Planner</a>, <a href="https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-macronutrients.html" target="_blank" rel="noopener">DRI macronutrient ranges</a>, <a href="https://pubmed.ncbi.nlm.nih.gov/28642676/" target="_blank" rel="noopener">ISSN protein position stand</a>.</p></div>
 <div class="coach-card"><div class="eyebrow">STEP 4 · TODAY'S ACTION PLAN</div><h2 style="font-size:19px;margin:5px 0">Your daily mission</h2><p class="muted">Tick off actions as you complete them. Your food and activity records remain in their own sections.</p><div id="coachTasks"></div></div>
 <div class="coach-card"><div class="eyebrow">ASK YOUR COACH</div><h2 style="font-size:19px;margin:5px 0 10px">What would you like help with?</h2><div class="coach-chat" id="coachChat"><div class="coach-msg bot">Hi! I can explain your nutrition targets, help plan meals, suggest activity ideas and review your DailyFuel routine. What would you like to work on?</div></div><form class="coach-send" id="coachChatForm"><input class="coach-chat-input" id="coachChatInput" placeholder="Ask about meals, protein, activity…" autocomplete="off"><button class="primary" type="submit">Send</button></form><p class="coach-note">This initial coach uses local guided responses and your saved profile; a hosted AI model/API is not connected yet.</p></div>`;
 foodView.parentNode.insertBefore(section,foodView);
}
const nav=document.querySelector('.tab[data-tab="coachView"]');if(nav)nav.addEventListener('click',()=>setTimeout(syncCoachFields,0));
function syncCoachFields(){
 const b=state.body||{};
 const pairs=[['coachAge','age'],['coachSex','sex'],['coachHeight','heightCm'],['coachWeight','weightKg'],['coachTarget','targetKg'],['coachActivity','activityLevel']];
 pairs.forEach(([id,key])=>{const el=$('#'+id);if(el&&b[key]!=null&&b[key]!=='')el.value=b[key]});
 document.querySelectorAll('[data-coach-goal]').forEach(x=>x.classList.toggle('active',x.dataset.coachGoal===(state.coachGoal||'slim')));
 renderTasks();
}
function computeTargets(){
 const age=+$('#coachAge').value,h=+$('#coachHeight').value,w=+$('#coachWeight').value,sex=$('#coachSex').value,activity=+$('#coachActivity').value,goal=state.coachGoal||'slim';
 if(!age||age<18||!h||h<120||!w||w<30){alert('Enter a valid adult age, height and current weight first.');return null}
 const bmr=10*w+6.25*h-5*age+(sex==='male'?5:-161),tdee=Math.round(bmr*activity);
 let kcal=goal==='slim'?tdee-350:goal==='bulk'?tdee+200:tdee;
 const floor=sex==='male'?1500:1200;let caution='';
 if(kcal<floor){kcal=floor;caution=' The initial estimate was below a conservative app floor, so the app has not applied that lower value. Consider professional guidance.'}
 const bmi=w/((h/100)**2),ideal=22.5*((h/100)**2),reference=bmi>=30?ideal+.25*(w-ideal):w;
 const pFactor=goal==='slim'?1.4:goal==='bulk'?1.6:1.0;
 const protein=Math.round(reference*pFactor),fat=Math.round(kcal*.27/9),carbs=Math.max(130,Math.round((kcal-protein*4-fat*9)/4)),fibre=Math.round(kcal/1000*14);
 return {goal,age,h,w,sex,activity,bmr:Math.round(bmr),tdee,kcal,protein,fat,carbs,fibre,bmi,caution,reference:Math.round(reference*10)/10};
}
let pending=null;
function calculate(){
 const result=computeTargets();if(!result)return;
 pending=result;$('#coachResults').hidden=false;
 $('#coachKcal').textContent=result.kcal.toLocaleString();$('#coachProtein').textContent=result.protein+' g';$('#coachCarbs').textContent=result.carbs+' g';$('#coachFat').textContent=result.fat+' g';$('#coachFibre').textContent=result.fibre+' g';$('#coachTdee').textContent=result.tdee.toLocaleString();
 const label={slim:'a moderate calorie deficit',maintain:'estimated maintenance calories',bulk:'a modest calorie surplus'}[result.goal];
 $('#coachExplanation').textContent='Your plan uses '+label+'. Estimated BMI: '+result.bmi.toFixed(1)+'. Protein is estimated from '+result.reference+' kg reference weight at '+(result.goal==='slim'?'1.4':result.goal==='bulk'?'1.6':'1.0')+' g/kg. Carbs and fats are balanced to the calorie target.'+result.caution;
}
function apply(){
 if(!pending){calculate();if(!pending)return}
 state.body={...state.body,age:pending.age,sex:pending.sex,heightCm:pending.h,weightKg:pending.w,targetKg:+$('#coachTarget').value||state.body.targetKg||pending.w,activityLevel:pending.activity};
 state.coachGoal=pending.goal;state.goal=pending.kcal;state.proteinGoal=pending.protein;state.carbsGoal=pending.carbs;state.fatGoal=pending.fat;state.fiberGoal=pending.fibre;
 if(typeof bindBodyInputs==='function')bindBodyInputs();
 save();fillSettings();render();if(typeof calculateBodyPlan==='function')calculateBodyPlan();
 toast('Personalised nutrition targets applied');$('#coachExplanation').textContent+=' Your targets are now active in Food and the Dashboard.';
}
document.querySelectorAll('[data-coach-goal]').forEach(btn=>btn.addEventListener('click',()=>{state.coachGoal=btn.dataset.coachGoal;pending=null;save();syncCoachFields();if($('#coachResults'))$('#coachResults').hidden=true}));
$('#coachCalculate')?.addEventListener('click',calculate);$('#coachApply')?.addEventListener('click',apply);
function renderTasks(){
 const box=$('#coachTasks');if(!box)return;
 const defaults=['Follow your personalised meal and protein targets','Complete your planned walk or movement','Complete your scheduled strength or mobility session','Reach your hydration goal','Review today’s progress'];
 const key='dailyfuel-coach-tasks-'+new Date().toISOString().slice(0,10);let checked={};try{checked=JSON.parse(localStorage.getItem(key)||'{}')}catch{}
 box.innerHTML=defaults.map((t,i)=>'<label class="coach-task"><input type="checkbox" data-task="'+i+'" '+(checked[i]?'checked':'')+'><span>'+t+'</span></label>').join('');
 box.querySelectorAll('[data-task]').forEach(el=>el.addEventListener('change',()=>{checked[el.dataset.task]=el.checked;localStorage.setItem(key,JSON.stringify(checked))}));
}
$('#coachChatForm')?.addEventListener('submit',e=>{
 e.preventDefault();const input=$('#coachChatInput'),q=input.value.trim();if(!q)return;
 const chat=$('#coachChat');const user=document.createElement('div');user.className='coach-msg user';user.textContent=q;chat.appendChild(user);
 const l=q.toLowerCase();let answer='I can help with your meal plan, nutrition targets, hydration and activity. Try asking about protein, calories, fibre, meals or walking.';
 if(/protein/.test(l))answer='Your daily protein target is '+(state.proteinGoal||'not calculated yet')+' g. Spread protein-rich foods across meals—dal, curd, eggs, paneer, soy or chicken depending on your food preference.';
 else if(/calor|deficit|intake/.test(l))answer='Your current daily calorie target is '+state.goal+' kcal. Your maintenance estimate and goal adjustment are shown in your Coach nutrition calculation.';
 else if(/fibre|fiber/.test(l))answer='Your current fibre target is '+state.fiberGoal+' g/day. Add vegetables, fruit, pulses, whole grains and seeds gradually.';
 else if(/meal|eat|dinner|breakfast|lunch/.test(l))answer='Open Food → Suggest Meals to see meal options. Choose a different dish or log what you actually eat; the nutrition totals update from your food log.';
 else if(/walk|workout|activity|burn/.test(l))answer='Open Activity for your walking and workout log. The Coach daily mission is a checklist; use your activity records to track actual movement and calories.';
 const bot=document.createElement('div');bot.className='coach-msg bot';bot.textContent=answer;chat.appendChild(bot);chat.scrollTop=chat.scrollHeight;input.value='';
});
if(state.coachGoal==null){state.coachGoal='slim';}
syncCoachFields();
})();
