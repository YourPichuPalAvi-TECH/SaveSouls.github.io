// Career lessons for the Careers tab. Edit JOBS to change a lesson.
(function(){
var GROUPS=['Emergency care','Nursing and physician assistant','Doctors','Anesthesia','Biomedicine and research','Therapy and imaging','Surgery, lab and vision'];
var P='Physicians and surgeons, all specialties: $275,930';
var JOBS={
'emr':{g:0,t:'Emergency Medical Responder',tag:'Short course',sum:'Gives immediate care until an ambulance crew arrives.',
does:['Checks patients and controls life threats','Performs CPR and uses an AED','Hands care over to EMTs or paramedics'],
path:['High school|Take health and biology, and a CPR class.','Training|Complete an approved EMR course.','Certification|Pass the required exams and meet your state’s rules.','Next step|Many people go on to EMT.'],
college:['No college degree required','Useful preparation: anatomy, health science'],time:'Weeks to a few months',pay:'',
quiz:[['What does an EMR mainly do?',['Gives first care until more help arrives','Performs surgery','Prescribes medicine'],0,'EMRs start care before the ambulance crew takes over.']]},
'emt':{g:0,t:'EMT',tag:'Certificate program',sum:'Assesses patients, gives basic emergency care and transports them.',
does:['Takes vital signs and patient history','Gives oxygen, CPR and certain medicines','Transports patients safely'],
path:['High school|Take biology and anatomy. Check your program’s minimum age.','EMT program|Complete an approved course, often at a community college or EMS agency.','Exam|Pass the National Registry exam if your state uses it.','License|Apply to your state.','Next step|Work as an EMT, or continue to paramedic, nursing or pre-med.'],
college:['No degree required','Some colleges give credit for EMT courses'],time:'A few months to a year',pay:'EMTs and paramedics combined: $48,150',
quiz:[['What comes before working as an EMT?',['A training program, certification and a state license','Medical school','A master’s degree'],0,'States license EMTs after approved training.']]},
'paramedic':{g:0,t:'Paramedic',tag:'Advanced EMS training',sum:'Provides advanced care before the patient reaches the hospital.',
does:['Reads heart rhythms','Starts IVs and gives many medicines','Manages difficult airways'],
path:['EMT first|Earn your EMT license.','Paramedic program|Complete an accredited program. Some award an associate degree.','Clinical hours|Train in hospitals and on ambulances.','License|Pass certification exams and apply to your state.'],
college:['Associate degree in paramedicine (optional in many states)','Bachelor’s in emergency health services for leadership roles'],time:'About 1 to 2 years after EMT',pay:'EMTs and paramedics combined: $48,150',
quiz:[['What do you usually need before paramedic school?',['EMT certification','A doctorate','Nothing at all'],0,'Paramedic training builds on EMT.']]},
'nurse':{g:1,t:'Registered Nurse',tag:'Associate or bachelor’s',sum:'Provides and coordinates patient care.',
does:['Assesses and monitors patients','Gives medicines and treatments','Teaches patients and families'],
path:['High school|Take biology, chemistry and math.','Nursing degree|Earn a BSN (about 4 years) or an associate degree (about 2 to 3 years).','Exam|Pass the NCLEX-RN.','License|Get your state nursing license.','Next step|Add experience, or go on to graduate study.'],
college:['BSN, Bachelor of Science in Nursing','ADN, Associate Degree in Nursing','Courses: anatomy, physiology, microbiology, pharmacology'],time:'2 to 4 years',pay:'$97,550',
quiz:[['Which exam do registered nurses take?',['NCLEX-RN','MCAT','PANCE'],0,'Passing the NCLEX-RN is required for an RN license.']]},
'pa':{g:1,t:'Physician Assistant',tag:'Master’s degree',sum:'Examines, diagnoses and treats patients as part of a team with physicians.',
does:['Takes histories and does exams','Orders tests and makes diagnoses','Prescribes treatment'],
path:['Bachelor’s degree|Any major with science prerequisites.','Patient care hours|Many programs expect them. EMT work can count.','PA program|A master’s degree, usually 2 to 3 years.','Exam and license|Pass the PANCE and get a state license.'],
college:['Biology, health science or similar major','Courses: anatomy, physiology, chemistry, microbiology'],time:'About 6 to 7 years',pay:'$135,880',
quiz:[['What degree does a PA usually need?',['Master’s','High school diploma','Associate'],0,'PA programs award a master’s degree.']]},
'physician':{g:2,t:'Emergency Physician',tag:'Medical school + residency',sum:'A doctor who diagnoses and treats emergencies of every kind.',
does:['Leads emergency department teams','Stabilizes critical patients','Decides who is admitted or sent home'],
path:['Bachelor’s degree|Complete pre-med courses.','MCAT|Take the medical school entrance exam.','Medical school|4 years, earning an MD or DO.','Residency|3 to 4 years in emergency medicine.','License|Pass USMLE or COMLEX exams and get a state license.'],
college:['Any major with pre-med courses','Courses: biology, general and organic chemistry, biochemistry, physics'],time:'11 to 12 years',pay:P,
quiz:[['What comes right after medical school?',['Residency','MCAT','A second bachelor’s'],0,'Residency is supervised specialty training.']]},
'surgeon':{g:2,t:'Surgeon',tag:'Medical school + residency',sum:'A doctor who treats disease and injury with operations.',
does:['Decides when surgery is needed','Operates','Cares for patients before and after'],
path:['Bachelor’s degree|Complete pre-med courses.','MCAT and medical school|4 years, earning an MD or DO.','Residency|At least 5 years for general surgery.','Fellowship|Optional extra training in a specialty.'],
college:['Any major with pre-med courses','Courses: biology, chemistry, biochemistry, physics'],time:'13 years or more',pay:P,
quiz:[['About how long is general surgery residency?',['At least 5 years','6 months','1 year'],0,'Surgical training is among the longest.']]},
'dentist':{g:2,t:'Dentist',tag:'Dental school',sum:'Diagnoses and treats problems of the teeth and gums.',
does:['Examines teeth and gums','Fills cavities and does procedures','Teaches prevention'],
path:['Bachelor’s degree|Complete science prerequisites.','DAT|Take the Dental Admission Test.','Dental school|4 years, earning a DDS or DMD.','License|Pass board and clinical exams.'],
college:['Biology, chemistry or any major with prerequisites'],time:'About 8 years',pay:'$176,110',
quiz:[['Which test is used for dental school?',['DAT','NCLEX','PANCE'],0,'DAT stands for Dental Admission Test.']]},
'anesthesiologist':{g:3,t:'Anesthesiologist',tag:'Medical school + residency',sum:'A doctor who manages anesthesia, pain and vital functions during surgery.',
does:['Plans anesthesia for each patient','Manages breathing and circulation in surgery','Treats pain and leads anesthesia teams'],
path:['Bachelor’s degree|Complete pre-med courses.','MCAT and medical school|4 years, earning an MD or DO.','Residency|4 years in anesthesiology.','Board certification|Pass specialty board exams.'],
college:['Any major with pre-med courses','Courses: biology, chemistry, biochemistry, physics, physiology'],time:'About 12 years',pay:P,
quiz:[['An anesthesiologist is…',['A medical doctor','A nurse','A technician'],0,'They complete medical school and residency.']]},
'crna':{g:3,t:'Nurse Anesthetist (CRNA)',tag:'Nursing doctorate',sum:'An advanced practice nurse who gives anesthesia.',
does:['Assesses patients before anesthesia','Gives anesthesia and monitors patients','Manages recovery'],
path:['BSN|Earn a nursing bachelor’s degree.','RN license|Pass the NCLEX-RN.','Critical care|Work at least 1 year, often in an ICU.','Nurse anesthesia doctorate|About 3 years. New CRNAs now need a doctorate.','Certification|Pass the National Certification Examination.'],
college:['BSN','Strong grades in chemistry, physiology and pharmacology'],time:'About 8 to 10 years',pay:'Nurse anesthetists, midwives and practitioners combined: $134,920',
quiz:[['What do you need before CRNA school?',['RN license and critical care experience','The MCAT and residency','Only a CPR card'],0,'CRNAs start as registered nurses.']]},
'caa':{g:3,t:'Anesthesiologist Assistant',tag:'Master’s degree',sum:'Gives anesthesia care under the direction of an anesthesiologist.',
does:['Prepares equipment and patients','Helps give and monitor anesthesia','Works in the anesthesia care team'],
path:['Bachelor’s degree|Complete pre-med style science courses.','AA program|A master’s degree of about 24 to 29 months.','Certification|Pass the NCCAA exam.','Check your state|AAs can practice only in some states.'],
college:['Biology, chemistry or another science major'],time:'About 6 to 7 years',pay:'',
quiz:[['Who directs an anesthesiologist assistant?',['An anesthesiologist','No one','A pharmacist'],0,'AAs work under anesthesiologists.']]},
'biomed-engineer':{g:4,t:'Biomedical Engineer',tag:'Engineering degree',sum:'Designs and improves medical devices and equipment.',
does:['Designs devices such as implants and monitors','Tests safety and performance','Works with clinicians and scientists'],
path:['High school|Take calculus, physics, biology and computer science.','Bachelor’s degree|Biomedical engineering or a related engineering field.','Experience|Do internships and lab research.','Next step|Work as an engineer, or add a graduate degree or medical school.'],
college:['Biomedical engineering or bioengineering','Mechanical or electrical engineering with biology'],time:'About 4 years',pay:'$109,370',
quiz:[['What does a biomedical engineer mostly do?',['Designs medical technology','Gives anesthesia','Drives ambulances'],0,'They apply engineering to medicine.']]},
'medical-scientist':{g:4,t:'Biomedical Researcher',tag:'PhD or MD-PhD',sum:'Studies diseases to find better ways to prevent and treat them.',
does:['Designs experiments and clinical studies','Analyzes data','Publishes findings'],
path:['Bachelor’s degree|Biology or a related science, with lab research.','Graduate school|A PhD, often 4 to 6 years, or a combined MD-PhD.','Postdoc|Many researchers train further.','Career|Universities, hospitals or industry.'],
college:['Biology, biochemistry, biomedical science or neuroscience'],time:'About 8 years or more',pay:'Medical scientists: $103,410',
quiz:[['What degree do medical scientists typically have?',['A PhD','An associate degree','None'],0,'Some also or instead hold a medical degree.']]},
'pharmacist':{g:4,t:'Pharmacist',tag:'Doctor of Pharmacy',sum:'An expert in medicines and how to use them safely.',
does:['Checks and dispenses prescriptions','Watches for drug interactions','Advises patients and clinicians'],
path:['Pre-pharmacy|At least 2 years of college science, often a bachelor’s.','PharmD|Usually 4 years.','Exams and license|Pass the NAPLEX and your state’s requirements.'],
college:['Chemistry, biology or pharmaceutical science'],time:'About 6 to 8 years',pay:'$140,910',
quiz:[['What degree does a pharmacist need?',['PharmD','BSN','Certificate only'],0,'PharmD is the Doctor of Pharmacy.']]},
'physical-therapist':{g:5,t:'Physical Therapist',tag:'Doctor of Physical Therapy',sum:'Helps people regain movement and manage pain.',
does:['Evaluates movement','Plans exercise and treatment','Tracks recovery'],
path:['Bachelor’s degree|Complete science prerequisites.','DPT program|Usually 3 years.','Exam and license|Pass the NPTE and get a state license.'],
college:['Kinesiology, exercise science or biology'],time:'About 7 years',pay:'$102,760',
quiz:[['What does a physical therapist focus on?',['Movement and recovery','Anesthesia','Prescriptions'],0,'They help patients move better.']]},
'respiratory-therapist':{g:5,t:'Respiratory Therapist',tag:'Associate degree or higher',sum:'Cares for people who have trouble breathing.',
does:['Manages ventilators','Gives breathing treatments','Tests lung function'],
path:['High school|Take biology, chemistry and math.','Accredited program|Associate or bachelor’s degree.','Exams and license|Pass national board exams and follow state rules.'],
college:['Respiratory therapy (respiratory care)'],time:'2 to 4 years',pay:'$82,280',
quiz:[['Which equipment do respiratory therapists manage?',['Ventilators','X-ray machines','Drills'],0,'Ventilators support breathing.']]},
'rad-tech':{g:5,t:'Radiologic Technologist',tag:'Associate degree',sum:'Takes medical images such as X-rays.',
does:['Positions patients','Operates imaging equipment','Protects patients from extra radiation'],
path:['High school|Take anatomy, physics and math.','Accredited program|Usually an associate degree.','Certification|Pass the ARRT exam and follow state rules.','Next step|Add CT or MRI training.'],
college:['Radiologic technology'],time:'About 2 years',pay:'Radiologic and MRI technologists: $81,390',
quiz:[['What does a radiologic technologist make?',['Medical images','Medicines','Implants'],0,'They take images that doctors read.']]},
'nurse-practitioner':{g:1,t:'Nurse Practitioner',tag:'Graduate nursing degree',sum:'An advanced practice nurse who diagnoses and treats patients.',
does:['Examines patients and orders tests','Diagnoses and manages illness','Prescribes, within state rules'],
path:['BSN|Earn a nursing bachelor’s degree.','RN license|Pass the NCLEX-RN and gain experience.','Graduate degree|An MSN or DNP in a population focus such as family care.','Certification and license|Pass a national exam and apply to your state.'],
college:['BSN, then MSN or DNP'],time:'About 6 to 8 years',pay:'$132,300',
quiz:[['What must you be before becoming a nurse practitioner?',['A registered nurse','A dentist','A pharmacist'],0,'NPs build on RN training.']]},
'occupational-therapist':{g:5,t:'Occupational Therapist',tag:'Master’s or doctorate',sum:'Helps people do everyday activities after illness, injury or disability.',
does:['Evaluates daily living skills','Plans therapy and adaptive tools','Coaches patients and families'],
path:['Bachelor’s degree|Complete science and psychology prerequisites.','OT program|A master’s or doctorate.','Fieldwork|Supervised practice.','Exam and license|Pass the NBCOT exam and get a state license.'],
college:['Psychology, kinesiology, biology or health science'],time:'About 6 to 7 years',pay:'$100,330',
quiz:[['What does an occupational therapist focus on?',['Everyday activities','Anesthesia','X-rays'],0,'They help people manage daily tasks.']]},
'sonographer':{g:5,t:'Diagnostic Medical Sonographer',tag:'Associate degree',sum:'Uses ultrasound to create images of the body.',
does:['Prepares patients','Operates ultrasound equipment','Records images for physicians to read'],
path:['High school|Take anatomy, physics and math.','Accredited program|Often an associate degree.','Clinical training|Scan under supervision.','Certification|Commonly through ARDMS.'],
college:['Diagnostic medical sonography'],time:'About 2 to 4 years',pay:'$96,590',
quiz:[['What does a sonographer use to make images?',['Sound waves','X-rays','Magnets only'],0,'Ultrasound uses high-frequency sound.']]},
'speech-pathologist':{g:5,t:'Speech-Language Pathologist',tag:'Master’s degree',sum:'Treats communication and swallowing disorders.',
does:['Evaluates speech, language and swallowing','Plans therapy','Works with families, schools and care teams'],
path:['Bachelor’s degree|Communication sciences or related prerequisites.','Master’s degree|Includes clinical practice.','Clinical fellowship|Supervised first position.','Exam and license|Pass the Praxis exam and meet state rules.'],
college:['Communication sciences and disorders'],time:'About 6 to 7 years',pay:'$97,870',
quiz:[['Besides speech, what may they treat?',['Swallowing problems','Broken bones','Cavities'],0,'Swallowing is part of their work.']]},
'surgical-tech':{g:6,t:'Surgical Technologist',tag:'Certificate or associate',sum:'Helps the surgical team in the operating room.',
does:['Sets up sterile instruments','Passes instruments during surgery','Helps keep the sterile field'],
path:['High school|Take biology and anatomy.','Accredited program|A certificate or associate degree.','Certification|Many employers prefer the CST credential.'],
college:['Surgical technology'],time:'About 1 to 2 years',pay:'$64,650',
quiz:[['Where do surgical technologists mainly work?',['Operating rooms','Ambulances','Pharmacies'],0,'They support surgery teams.']]},
'lab-scientist':{g:6,t:'Medical Laboratory Scientist',tag:'Bachelor’s degree',sum:'Tests blood and other samples that guide diagnosis.',
does:['Runs and checks lab tests','Operates analyzers and microscopes','Reports results to clinicians'],
path:['High school|Take biology, chemistry and math.','Degree|A bachelor’s in medical laboratory science. Technician roles often need an associate degree.','Clinical rotation|Train in a working lab.','Certification|Commonly through ASCP, plus any state license.'],
college:['Medical laboratory science, biology or chemistry'],time:'About 4 years',pay:'Laboratory technologists and technicians combined: $62,930',
quiz:[['What do lab scientists study?',['Patient samples','Bridge designs','Legal records'],0,'Their results help diagnose disease.']]},
'phlebotomist':{g:6,t:'Phlebotomist',tag:'Short certificate',sum:'Draws blood for tests and donations.',
does:['Confirms patient identity','Draws and labels blood samples','Keeps patients comfortable and safe'],
path:['High school|Finish a diploma and take biology.','Training|Complete a phlebotomy program.','Certification|Often expected by employers, and some states require it.'],
college:['No degree required'],time:'Weeks to about a year',pay:'$45,230',
quiz:[['What is essential before labeling a sample?',['Confirming the patient’s identity','Taking an X-ray','Writing a prescription'],0,'Mislabeled samples can cause serious errors.']]},
'optometrist':{g:6,t:'Optometrist',tag:'Doctor of Optometry',sum:'Examines eyes and treats vision problems.',
does:['Tests vision and eye health','Prescribes glasses and contacts','Detects eye disease and refers when needed'],
path:['Bachelor’s degree|Complete science prerequisites.','OAT|Take the Optometry Admission Test.','Optometry school|4 years, earning an OD.','Exams and license|Pass national boards and state requirements.'],
college:['Biology, chemistry or any major with prerequisites'],time:'About 8 years',pay:'$136,570',
quiz:[['What degree does an optometrist earn?',['OD','PharmD','BSN'],0,'OD means Doctor of Optometry.']]}
};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function card(title,items,tag){var d=el('div','card'),h=el('h3','',title),l=el(tag||'ul','lst');h.style.marginBottom='8px';d.appendChild(h);items.forEach(function(s){var p=s.split('|'),i=el('li');if(p.length>1){i.appendChild(el('b','',p[0]+'. '));i.appendChild(document.createTextNode(p[1]))}else i.textContent=s;l.appendChild(i)});d.appendChild(l);return d}
function list(){
  var host=document.getElementById('jobs');host.textContent='';
  GROUPS.forEach(function(name,n){
    host.appendChild(el('div','dom',name));var g=el('div','cols two');
    Object.keys(JOBS).forEach(function(k){var j=JOBS[k];if(j.g!==n)return;var a=el('a','card track');a.href='#job-'+k;a.style.textDecoration='none';a.appendChild(el('span','pill',j.tag));a.appendChild(el('h3','',j.t));a.appendChild(el('p','muted',j.sum));g.appendChild(a)});
    host.appendChild(g)});
}
function lesson(k){
  var j=JOBS[k];if(!j)return false;
  var b=document.getElementById('job-body');b.textContent='';
  var back=el('a','link','← All careers');back.href='#careers';b.appendChild(back);
  var hd=el('div'),h=el('h1','',j.t);h.style.cssText='font-size:2rem;margin-top:8px';
  hd.appendChild(el('span','pill',j.tag));hd.appendChild(h);hd.appendChild(el('p','muted',j.sum));b.appendChild(hd);
  b.appendChild(card('What you would do',j.does));
  b.appendChild(card('Your pathway',j.path,'ol'));
  b.appendChild(card('In college',j.college));
  var f=['Typical time after high school: '+j.time];if(j.pay)f.push('Median annual pay (U.S., May 2025). '+j.pay);
  b.appendChild(card('Time and pay',f));
  var q=el('div','card');q.appendChild(el('h3','','Check your knowledge'));
  j.quiz.forEach(function(x){
    var d=el('div','q');d.style.marginTop='10px';d.appendChild(el('p','',x[0]));var fb=el('small'),bs=[];
    var order=x[1].map(function(t,i){return i}).sort(function(){return Math.random()-.5});
    order.forEach(function(i){var btn=el('button','',x[1][i]);bs.push([btn,i]);btn.onclick=function(){bs.forEach(function(y){y[0].disabled=true;if(y[1]===x[2])y[0].className='ok'});if(i!==x[2])btn.className='no';fb.textContent=(i===x[2]?'Correct. ':'Not quite. ')+x[3]};d.appendChild(btn)});
    d.appendChild(fb);q.appendChild(d)});
  b.appendChild(q);
  var n=el('div','note','This is a general guide. Requirements differ by school and state, so confirm them with each program.');b.appendChild(n);
  return true;
}
window.SSCareers={list:list,lesson:lesson,jobs:JOBS};
})();
