// Study and practice tools for the civilian courses.
(function(){
var D={},S='Study phrase';
function a(k,title,tip,gear){D[k]={title:title,tip:tip.split(';'),gear:gear.split(';')}}
a('scene-safety-calling-911','Check, Call, Care','Check the scene and person;Call 911;Care within your training','Phone;Gloves;Flashlight');
a('good-samaritan-laws-consent',S+': "Ask before you act"','Say who you are;Ask permission;Respect a refusal','Phone;Notepad and pen');
a('checking-a-responsive-person','SAMPLE','Symptoms;Allergies;Medications;Past history;Last meal;Events','Gloves;Notepad and pen;Blanket');
a('checking-an-unresponsive-person',S+': "Tap, shout, look"','Tap and shout;Look for breathing, up to 10 seconds;Call 911 and get an AED','Phone;Gloves;AED');
a('the-recovery-position',S+': "Breathing? Side. Not breathing? CPR."','Only for someone breathing normally;Keep checking','Gloves;Blanket');
a('gloves-infection-protection',S+': "Glove, care, peel, wash"','Gloves on first;Peel inside out;Wash 20 seconds','Nitrile gloves;Mask;Eye protection;Sealable bag');
a('building-a-first-aid-kit',S+': "Stock, label, check"','Stock the basics;Label it;Check twice a year','Bandages and gauze;Gloves;CPR face shield;Scissors;Cold pack');
a('moving-carrying-someone-safely',S+': "Danger only, legs not back"','Move only from immediate danger;Lift with your legs','Blanket;Gloves');
a('adult-cpr','C-A-B','Compressions;Airway;Breaths','AED;CPR face shield;Gloves');
a('hands-only-cpr',S+': "Call, then push hard and fast"','Call 911;Push at 100 to 120 per minute','Phone on speaker;AED');
a('using-an-aed',S+': "On, pads, clear, shock"','Turn it on;Apply pads;Stand clear;Shock if told, then CPR','AED;Razor;Towel;Gloves');
a('child-cpr',S+': "Breaths matter for kids"','30 compressions to 2 breaths if alone;About 2 inches deep','AED with child pads;CPR face shield');
a('infant-cpr',S+': "Small body, gentle breaths"','About 1.5 inches deep;Puffs just enough for chest rise','Infant CPR face shield;AED with pediatric pads');
a('choking-in-adults','Five and five','5 back blows;5 abdominal thrusts;Repeat','Phone');
a('choking-in-children','Five and five','5 back blows;5 abdominal thrusts;Gentler force than for an adult','Phone');
a('choking-in-infants',S+': "Back and chest, never belly"','5 back blows;5 chest thrusts;Head lower than body','Phone');
a('recognizing-a-heart-attack',S+': "Call, rest, chew if told"','Call 911;Rest;Aspirin only if advised and not allergic','Phone;Aspirin;AED');
a('recognizing-a-stroke-fast','FAST','Face;Arm;Speech;Time to call 911','Phone;Watch to note the time');
a('direct-pressure',S+': "Press and don\u2019t peek"','Press hard and steadily;Add layers on top','Gloves;Gauze;Pressure bandage');
a('tourniquets',S+': "Above, tight, time"','2 to 3 inches above the wound;Tighten until bleeding stops;Note the time','Commercial tourniquet;Marker;Gloves');
a('wound-packing',S+': "Pack, press, leave"','Pack to the source;Press at least 3 minutes;Do not remove it','Hemostatic or plain gauze;Gloves;Pressure bandage');
a('minor-cuts-scrapes',S+': "Press, rinse, cover"','Stop bleeding;Rinse with clean water;Bandage','Gloves;Gauze;Soap;Adhesive bandages');
a('nosebleeds',S+': "Lean, pinch, wait"','Lean forward;Pinch the soft part;Hold 10 minutes','Tissues;Gloves;Watch');
a('burns','Cool, cover, call','Cool 10 to 20 minutes;Cover loosely;Call 911 if serious','Cool running water;Non-stick dressing or plastic wrap');
a('sprains-strains','RICE','Rest;Ice;Compression;Elevation','Cold pack;Cloth;Elastic bandage');
a('fractures-splinting',S+': "Splint it as it lies"','Do not straighten;Include joints above and below;Check circulation','Splint or rolled magazine;Padding;Triangular bandage');
a('head-injuries-concussion',S+': "When in doubt, sit it out"','No same-day return to play;Watch for danger signs','Cold pack;Cloth;Phone');
a('suspected-spinal-injury',S+': "Do not move, hold the head"','Keep head and neck in line;Call 911','Phone;Blanket');
a('asthma-attacks',S+': "Sit, puff, watch"','Sit upright;Use their own inhaler;Watch breathing','Their inhaler;Spacer;Asthma action plan');
a('severe-allergic-reactions-epinephrine',S+': "Epi first, then 911"','Epinephrine into the outer thigh;Call 911 right away;Go to hospital even if better','Their epinephrine auto-injector;Phone');
a('diabetic-emergencies','Rule of 15','15 grams of fast sugar;Wait 15 minutes;Recheck','Glucose tablets or juice;Glucose meter');
a('seizures',S+': "Stay, safe, side"','Stay and time it;Clear the area;Turn on their side afterwards','Something soft for the head;Watch');
a('fainting',S+': "Flat, feet up"','Lay them flat;Raise the legs;Sit up slowly','Blanket;Water for once awake');
a('poisoning-overdose','Poison Control: 1-800-222-1222','Call for advice;Keep the container;Do not induce vomiting','Phone;Gloves;The product container');
a('naloxone-for-opioid-overdose',S+': "Call, spray, breathe, repeat"','Call 911;One spray in one nostril;Another dose after 2 to 3 minutes if needed','Naloxone nasal spray;CPR face shield;Gloves');
a('chest-pain',S+': "Do not wait it out"','Call 911;Rest;Be ready for CPR','Phone;AED;Their prescribed medicine');
a('abdominal-pain',S+': "Sudden, severe, rigid: call"','Call 911 for red flags;Nothing to eat or drink','Phone;Blanket');
a('fever-dehydration',S+': "Small sips, watch closely"','Offer fluids;No aspirin for children;Under 3 months: seek care now','Thermometer;Oral rehydration solution');
a('heat-exhaustion-heat-stroke',S+': "Confused and hot: cool now"','Call 911;Cool first and fast','Water;Ice packs;Fan;Wet towels');
a('hypothermia-frostbite','The umbles','Stumbles;Mumbles;Fumbles;Grumbles','Dry blankets;Hat;Warm packs;Warm drink if alert');
a('drowning-water-safety','Reach or throw, don\u2019t go','Reach;Throw;Call 911','Pole or rope;Flotation ring;AED;Towel');
a('bites-stings',S+': "Scrape stings, pull ticks, still for snakes"','Scrape a stinger;Pull a tick straight;Keep a snake bite victim still','Tweezers;Card;Cold pack;Soap');
a('electrical-lightning-injuries','When thunder roars, go indoors','Cut power before touching;Lightning victims are safe to touch','Phone;AED;Clean dressing');
a('wilderness-first-aid-basics','STOP','Stop;Think;Observe;Plan','Map;Whistle;Flashlight;Water;First aid kit');
a('childhood-injuries-illness',S+': "Calm adult, calm child"','Check breathing first;Know their allergies and medicines','Thermometer;Bandages;Cold pack');
a('childproofing-your-home',S+': "Lock, block, anchor"','Lock up poisons;Gate stairs;Anchor furniture','Cabinet locks;Safety gates;Smoke alarms');
a('caring-for-older-adults',S+': "Clear, light, grip"','Clear clutter;Add lighting;Add grab bars','Night lights;Grab bars;Medicine list');
a('mental-health-first-aid','ALGEE','Assess for risk;Listen without judging;Give reassurance;Encourage professional help;Encourage other support','Phone;988 Suicide & Crisis Lifeline');
a('disaster-mass-casualty-basics',S+': "Safe, call, stop bleeding, move"','Your safety first;Stop major bleeding','Tourniquet;Gloves;Flashlight;Radio');
a('your-family-emergency-plan',S+': "Know, plan, pack, practice"','Know the risks;Write a plan;Pack supplies;Practice twice a year','Water;Food;Flashlight;Radio;Copies of documents');
var TIMERS={'burns':[['Cooling timer',1200]],'nosebleeds':[['Pinch timer',600]],'sprains-strains':[['Ice timer',1200]],'wound-packing':[['Pressure timer',180]],'diabetic-emergencies':[['Recheck timer',900]],'naloxone-for-opioid-overdose':[['Next-dose timer',120]],'seizures':[['Seizure stopwatch',0]],'gloves-infection-protection':[['Handwashing timer',20]],'checking-an-unresponsive-person':[['Breathing check',10]]};
var BEAT={'adult-cpr':1,'hands-only-cpr':1,'child-cpr':1,'infant-cpr':1,'drowning-water-safety':1,'using-an-aed':1};
var running=[];
function stopAll(){running.splice(0).forEach(function(f){f()})}
window.addEventListener('hashchange',stopAll);
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function card(title){var d=el('div','card'),h=el('h3','',title);h.style.marginBottom='8px';d.appendChild(h);return d}
function ul(d,items){var l=el('ul','lst');items.forEach(function(s){l.appendChild(el('li','',s))});d.appendChild(l);return d}
function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function flash(host,quiz){
  var d=card('Flashcards'),n=0,front=true,q=el('p'),go=el('button','mini','Flip'),next=el('button','mini','Next card'),count=el('p','muted');
  function paint(){var c=quiz[n];q.textContent=front?c[0]:c[1][c[2]]+'. '+c[3];count.textContent='Card '+(n+1)+' of '+quiz.length+(front?' \u00b7 question':' \u00b7 answer')}
  go.onclick=function(){front=!front;paint()};next.onclick=function(){n=(n+1)%quiz.length;front=true;paint()};
  d.appendChild(count);d.appendChild(q);d.appendChild(go);d.appendChild(next);paint();host.appendChild(d)}
function order(host,steps){
  var names=steps.map(function(s){return s.split('|')[0]});
  var d=card('Put the steps in order'),msg=el('p','muted'),box=el('div','q');
  function start(){box.textContent='';var at=0;msg.textContent='Tap the first step.';
    mix(names).forEach(function(t){var b=el('button','',t);b.onclick=function(){
      if(t===names[at]){at++;b.className='ok';b.textContent=at+'. '+t;b.disabled=true;msg.textContent=at===names.length?'All steps in order.':'Correct. What comes next?'}
      else msg.textContent='Not yet. Try another step.'};box.appendChild(b)})}
  var again=el('button','mini','Start over');again.onclick=start;d.appendChild(msg);d.appendChild(box);d.appendChild(again);start();host.appendChild(d)}
function timer(host,label,secs){
  var d=card(label),out=el('p','tm'),go=el('button','mini','Start'),reset=el('button','mini','Reset'),id=null,t=secs;
  out.style.fontSize='1.8rem';
  function show(){out.textContent=Math.floor(t/60)+':'+('0'+t%60).slice(-2)}
  function stop(){clearInterval(id);id=null;go.textContent='Start'}
  go.onclick=function(){if(id){stop();return}if(secs&&t<=0)t=secs;go.textContent='Pause';var end=Date.now(),base=t;
    id=setInterval(function(){var p=Math.floor((Date.now()-end)/1000);t=secs?Math.max(base-p,0):base+p;show();if(secs&&t===0){stop();out.textContent='Time'}},250);running.push(stop)};
  reset.onclick=function(){stop();t=secs;show()};show();d.appendChild(out);d.appendChild(go);d.appendChild(reset);host.appendChild(d)}
function beat(host){
  var d=card('CPR rhythm (110 per minute)'),dot=el('div'),go=el('button','mini','Start'),n=el('p','muted','Practice the pace on a manikin or pillow, never on a person who does not need CPR.'),id=null,ctx=null,count=0;
  dot.style.cssText='width:56px;height:56px;border-radius:50%;background:var(--primary);opacity:.25;margin:0 0 10px';
  function stop(){clearInterval(id);id=null;go.textContent='Start';dot.style.opacity='.25'}
  function tick(){count++;dot.style.opacity='1';setTimeout(function(){dot.style.opacity='.25'},150);go.textContent='Stop ('+count+')';
    if(ctx){var o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=880;g.gain.value=.15;o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.06)}}
  go.onclick=function(){if(id){stop();return}var C=window.AudioContext||window.webkitAudioContext;if(C&&!ctx)ctx=new C();if(ctx&&ctx.resume)ctx.resume();count=0;tick();id=setInterval(tick,60000/110);running.push(stop)};
  d.appendChild(n);d.appendChild(dot);d.appendChild(go);host.appendChild(d)}
function render(host,k,steps,quiz){
  var x=D[k];if(!x)return;
  var h=el('h2','sec','Course tools');host.appendChild(h);
  host.appendChild(ul(card('Memory aid: '+x.title),x.tip));
  host.appendChild(ul(card('What you may need'),x.gear));
  if(window.SSExtra){var f=card('Flow diagram'),w=el('div');w.innerHTML=SSExtra.diagram(steps.map(function(s){return s.split('|')[0]}));f.appendChild(w);host.appendChild(f)}
  if(BEAT[k])beat(host);
  (TIMERS[k]||[]).forEach(function(t){timer(host,t[0],t[1])});
  order(host,steps);
  flash(host,quiz);
}
window.SSCiv={render:render,data:D,stop:stopAll};
})();
