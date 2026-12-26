// Memory aids and flow diagrams for the EMT lessons. Each row: slug, title, memory-aid items, flow boxes.
(function(){
var X={};
function a(k,title,items,flow){X[k]={title:title,items:items.split(';'),flow:flow?flow.split('>'):null}}
var S='Study phrase';
a('airway-anatomy-physiology',S+': "Ventilate, oxygenate, perfuse"','Ventilate: air moves;Oxygenate: oxygen gets into blood;Perfuse: blood delivers it');
a('opening-the-airway-adjuncts',S+': "No gag, O can go"','OPA: only with no gag reflex;NPA: tolerated with a gag reflex;Trauma: jaw-thrust');
a('suctioning','Suction limits: 15, 10, 5 seconds','Adult: up to 10 to 15 seconds;Child: about 10;Infant: about 5','Prepare and put on PPE>Measure depth>Insert without suction>Suction on the way out>Oxygenate');
a('oxygen-delivery-devices',S+': "Match the device to the patient"','Cannula: mild;Non-rebreather: serious hypoxia;BVM: not breathing adequately');
a('bag-valve-mask-ventilation','MOANS: hard-to-bag patients','M: Mask seal problem;O: Obesity or obstruction;A: Age over 55;N: No teeth;S: Stiff lungs','Open airway, add adjunct>Seal the mask (E-C)>Squeeze about 1 second>Watch chest rise>Reassess');
a('respiratory-distress-assessment','PASTE: breathing history','P: Provocation or position;A: Associated chest pain;S: Sputum;T: Talking ability;E: Exercise tolerance');
a('asthma-copd',S+': "Quiet chest, big trouble"','Wheezing means some air is moving;Silence with effort means very little air is','Assess breathing>Sit upright>Oxygen to target>Assist prescribed inhaler>Reassess');
a('pulmonary-edema-pneumonia',S+': "Wet lungs sit up"','Upright position;Legs down;CPAP if in protocol','Crackles and distress>Sit upright>Oxygen>CPAP if allowed>Transport');
a('pulse-oximetry-capnography-basics',S+': "Number plus patient"','SpO2: oxygen saturation;ETCO2: 35 to 45 mmHg;Always compare with how the patient looks','Place sensor>Check waveform or pulse match>Compare with patient>Treat>Recheck');
a('foreign-body-airway-obstruction',S+': "Cough? Coach. Silent? Act."','Strong cough: encourage it;No air: relieve it;Unresponsive: CPR');
a('cardiac-anatomy-electrophysiology',S+': "Try before you bi"','Tricuspid is on the right;Bicuspid (mitral) is on the left;Blood meets the tricuspid first');
a('high-performance-cpr',S+': "Hard, fast, full, few pauses"','Hard: 2 to 2.4 in;Fast: 100 to 120;Full recoil;Few pauses');
a('aed-operation-providers','PAAS','P: Power on;A: Attach pads;A: Analyze, stand clear;S: Shock if advised, then CPR');
a('post-resuscitation-care','ABC after ROSC','A: Airway protected;B: Breathe at a normal rate;C: Circulation and blood pressure watched','Confirm pulse>Support breathing>Titrate oxygen>Vitals and 12-lead if allowed>Transport, pads on');
a('acute-coronary-syndromes',S+': "Aspirin, check, then nitro"','Aspirin unless allergic or bleeding;Check blood pressure and recent erectile dysfunction drugs before nitroglycerin;Oxygen only if needed','Recognize symptoms>Aspirin 324 mg chewed>Check BP and drug history>Nitro if authorized>Rapid transport');
a('heart-failure','Left = Lungs, Right = Rest of body','Left: crackles, breathless;Right: swollen legs and neck veins');
a('shock-cardiogenic-shock','Types of shock: HCDO','H: Hypovolemic;C: Cardiogenic;D: Distributive;O: Obstructive');
a('basic-rhythm-recognition',S+': "Shock VF and pulseless VT"','Asystole: no shock;PEA: no shock;Always check the patient');
a('pediatric-resuscitation',S+': "Two rescuers, fifteen to two"','One rescuer: 30:2;Two providers: 15:2;Breathing is usually the cause');
a('cardiac-arrest-special-situations','Reversible causes: H and T','H: Hypoxia, hypovolemia, hypothermia, H+ (acidosis), high or low potassium;T: Tension pneumothorax, tamponade, toxins, thrombosis','Scene safety>Start CPR>Look for the cause>Adapt care>Medical direction');
a('trauma-primary-assessment','XABCDE and DCAP-BTLS','X: Exsanguination;A: Airway;B: Breathing;C: Circulation;D: Disability;E: Expose;DCAP-BTLS: Deformities, Contusions, Abrasions, Punctures, Burns, Tenderness, Lacerations, Swelling','Scene size-up>X: stop major bleeding>A, B, C>D and E>Load and go if critical');
a('kinematics-of-trauma','Energy = half mass x speed squared','Doubling weight doubles energy;Doubling speed gives four times the energy','Mechanism>Energy and direction>Predict injuries>Assess patient>Choose destination');
a('hemorrhage-control-hemorrhagic-shock',S+': "Press, tourniquet or pack, warm, go"','Limb: tourniquet;Groin or armpit: pack;Prevent heat loss','Find the bleed>Direct pressure>Tourniquet or packing>Keep warm>Rapid transport');
a('chest-trauma','Chest threats: TOFT','T: Tension pneumothorax;O: Open pneumothorax;F: Flail chest;T: Tamponade','Expose the chest>Seal open wounds (vented)>Support breathing>Watch for tension>Rapid transport');
a('abdominal-pelvic-trauma',S+': "Moist, cover, never push back"','Evisceration: moist sterile dressing;Pelvis: do not rock it;Impaled object: stabilize','Inspect, palpate gently>Cover wounds>Binder if indicated>Treat shock>Transport');
a('head-spine-trauma','Cushing triad: up, down, odd','Up: blood pressure;Down: pulse;Odd: irregular breathing','Protect spine>Airway and oxygen>GCS and pupils>Control scalp bleeding>Trauma center');
a('spinal-motion-restriction','PMS before and after','P: Pulse;M: Motor;S: Sensation','Hold head in line>Check PMS>Apply collar>Move as a unit>Recheck PMS');
a('musculoskeletal-injuries-splinting','The 6 Ps','Pain;Pallor;Paralysis;Paresthesia;Pulses;Pressure','Check PMS>Control bleeding>Splint joint above and below>Recheck PMS>Cold pack and transport');
a('burns-inhalation-injury','Rule of nines','Head 9;Each arm 9;Trunk front 18, back 18;Each leg 18;Groin 1');
a('pediatric-geriatric-pregnant-trauma',S+': "Young hide it, old lack reserve, pregnant tilt left"','Children drop BP late;Older adults injure easily;After 20 weeks, tilt left','Assess>Adjust for age or pregnancy>Treat early>Keep warm>Trauma center');
a('patient-assessment-history','SAMPLE and OPQRST','S: Signs and symptoms;A: Allergies;M: Medications;P: Past history;L: Last oral intake;E: Events;OPQRST: Onset, Provocation, Quality, Region or radiation, Severity, Time','Scene size-up>Primary assessment>History and vitals>Secondary exam>Treat and reassess');
a('altered-mental-status-stroke','AEIOU-TIPS','Alcohol;Epilepsy;Insulin;Overdose;Uremia;Trauma;Infection;Psychiatric;Stroke or shock','ABCs>Blood glucose>BE-FAST>Last known well>Stroke center alert');
a('emt-diabetic-emergencies',S+': "Cold and clammy, need some candy"','Low sugar: cool, sweaty, fast onset;High sugar: warm, dry, slow onset;Sugar only if able to swallow','Altered patient>Check glucose>Can swallow?>Oral glucose 15 g>Recheck');
a('allergic-reaction-anaphylaxis',S+': "Epi early, thigh outside"','Adult 0.3 mg;Child 0.15 mg;Then transport','Recognize>Epinephrine IM>Oxygen and position>Repeat per protocol>Transport');
a('poisoning-overdose-toxicology','SLUDGEM','Salivation;Lacrimation;Urination;Defecation;GI upset;Emesis;Miosis','Scene safety>Airway and breathing>Naloxone if opioid>Decontaminate>Transport with containers');
a('emt-seizures',S+': "Time it, protect it, nothing in the mouth"','Over 5 minutes is status epilepticus;Check glucose after','Protect from injury>Time it>Turn on side>Oxygen and glucose>Transport');
a('behavioral-emergencies',S+': "Safe, calm, medical first"','Keep an exit;Speak calmly;Rule out hypoxia, low sugar and head injury','Scene safety>Calm communication>Medical causes>Ask about suicide>Safe transport');
a('abdominal-gi-gu-emergencies','Four quadrants','RUQ: liver, gallbladder;LUQ: stomach, spleen;RLQ: appendix;LLQ: lower colon','History>Gentle palpation>Look for red flags>Position of comfort>Transport');
a('childbirth-obstetric-emergencies','APGAR (score 0 to 2 each, at 1 and 5 minutes)','A: Appearance (color);P: Pulse;G: Grimace (reflex);A: Activity (tone);R: Respirations','Crowning>Support the head>Deliver body>Dry, warm, stimulate>Cord, placenta, uterine massage');
a('pediatric-medical-emergencies','TICLS: appearance','T: Tone;I: Interactiveness;C: Consolability;L: Look or gaze;S: Speech or cry');
a('ems-systems-roles','Four levels: E, E, A, P','Emergency Medical Responder;EMT;Advanced EMT;Paramedic','911 call>Dispatch>First response and EMS>Hospital care>Quality review');
a('medical-legal-ethical-issues','Negligence: the 4 Ds','Duty;Dereliction (breach);Direct cause;Damages','Capacity?>Informed consent or refusal>Explain risks>Medical direction>Document');
a('documentation-patient-reports','CHART','C: Chief complaint;H: History;A: Assessment;R: Rx (treatment);T: Transport','Collect times and facts>Write findings>Record care and response>Review>Submit');
a('radio-verbal-communication','DMIST','Demographics;Mechanism or illness;Injuries or inspection;Signs;Treatment','Unit and ETA>Patient and complaint>Findings and vitals>Treatment>Repeat orders back');
a('lifting-moving-ambulance-operations',S+': "Close, straight, no twist"','Keep the load close;Back straight, lift with legs;Do not twist','Plan the path>Choose device>Communicate>Lift together>Secure patient');
a('scene-size-up-safety','Scene size-up: the 5 checks','Safety;PPE;MOI or NOI;Number of patients;Resources and spinal precautions','Dispatch>PPE>Scene safe?>MOI or NOI>Patients and help');
a('hazardous-materials-awareness',S+': "Uphill, upwind, upstream"','Recognize;Isolate;Notify;Do not enter','Recognize>Stay back, upwind>Identify (ERG)>Isolate and notify>Treat in cold zone');
a('multiple-casualty-incidents-triage','START: 30, 2, Can do','Respirations over 30: red;Capillary refill over 2 seconds or no radial pulse: red;Cannot follow commands: red');
a('extrication-special-rescue-awareness',S+': "Stabilize, access, treat, remove"','Vehicle first;Simple access before tools;Specialty teams for technical rescue','Hazard size-up>Stabilize vehicle>Simplest access>Patient care>Coordinated removal');
a('emt-medications-administration','DRTIMED: seven rights','Dose;Route;Time;Individual;Medication;Expiration;Documentation','Indication?>Contraindications?>Seven rights>Give>Reassess and record');
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function wrap(s){var w=s.split(' '),l=[''];w.forEach(function(x){var n=l.length-1;if((l[n]+' '+x).trim().length>36)l.push(x);else l[n]=(l[n]+' '+x).trim()});return l}
function diagram(f){var h=f.length*58-14,o='<svg viewBox="0 0 280 '+h+'" role="img" aria-label="Flow: '+esc(f.join(', then ')).replace(/"/g,'&quot;')+'" style="display:block;width:100%;max-width:340px;height:auto;margin:0 auto">';
f.forEach(function(t,i){var y=i*58,l=wrap(t);o+='<rect x="2" y="'+(y+1)+'" width="276" height="40" rx="10" fill="var(--muted)" stroke="var(--primary)" stroke-width="1.5"/>';
l.forEach(function(s,j){o+='<text x="140" y="'+(y+25-(l.length-1)*7+j*14)+'" font-size="12" text-anchor="middle" fill="var(--fg)">'+esc(s)+'</text>'});
if(i<f.length-1)o+='<path d="M140 '+(y+42)+'v13M135 '+(y+50)+'l5 6 5-6" fill="none" stroke="var(--primary)" stroke-width="2"/>'});
return o+'</svg>'}
window.SSExtra={data:X,diagram:diagram};
})();
