const questions = [
  { q: "Antenatal care (ANC) is a program intended to detect and correct abnormalities of pregnancy at an early stage and to educate the mother about healthy habits during pregnancy.", a: true },

  { q: "One objective of ANC is to prepare the mother for lactation.", a: true },

  { q: "ANC screens only high-risk pregnant women and not the entire pregnant population.", a: false },

  { q: "Health education during ANC is usually provided at the first (booking) visit.", a: true },

  { q: "Life style during pregnancy is not a component of health education in ANC.", a: false },

  { q: "Detection and correction of pregnancy abnormalities is never conducted via scheduled visits.", a: false },

  { q: "Complete history taking at the booking visit includes personal, present, past, family, menstrual, obstetric, and social history.", a: true },

  { q: "A complete clinical exam at the booking visit should include general, abdominal, and vaginal examinations.", a: true },

  { q: "Routine investigations at the booking visit include urine analysis, blood exam for HB% and MCV, ABO & Rh, and blood glucose level.", a: true },

  { q: "Hepatitis beta-surface antigen, cervical and urinary cultures, toxoplasmosis antibodies, and rubella antibodies are listed as other tests.", a: true },

  { q: "Ultrasound (U/S) is not used in ANC for imaging the pregnant uterus.", a: false },

  { q: "At all subsequent ANC visits, weight gain, arterial blood pressure, fundal level, auscultation of fetal heart rate, and ultrasound assessments should be checked.", a: true },

  { q: "HB% and urine analysis are recommended to be repeated at 28 and 36 weeks.", a: true },

  { q: "Abdominal discomfort in pregnancy can be caused by an enlarged uterus and distension of the colon.", a: true },

  { q: "Ptyalism refers to decreased salivation during pregnancy.", a: false },

  { q: "In severe ptyalism, treatment options may include psychotherapy and atropine dosing.", a: true },

  { q: "Heartburn typically occurs early in pregnancy and is unrelated to progesterone effects on sphincters.", a: false },

  { q: "Management strategies for heartburn in pregnancy include frequent small meals, avoiding spices, tobacco and alcohol, avoiding lying flat, and using antacids.", a: true },

  { q: "Pruritus vulvae and vaginal discharge during pregnancy are always treated differently than in non-pregnant women.", a: false },

  { q: "Local antifungal agents such as nystatin or local metronidazole may be used for infections; metronidazole is recommended to be avoided in the first trimester.", a: true },

  { q: "Low backache is uncommon during pregnancy and does not increase as pregnancy advances.", a: false },

  { q: "Leg cramps during pregnancy may be due to hypocalcemia.", a: true },

  { q: "Increased frequency of micturition can occur in the first trimester due to pressure from the enlarged uterus and again in the third trimester due to head engagement.", a: true },

];

let index=0;
let answered=false;
let results=[];

const qText=document.getElementById("questionText");
const counter=document.getElementById("counter");
const trueBtn=document.getElementById("trueBtn");
const falseBtn=document.getElementById("falseBtn");
const nextBtn=document.getElementById("nextBtn");
const retryBtn=document.getElementById("retryBtn");
const qList=document.getElementById("questionsList");

function toggleMenu(){
  const m=document.getElementById("sideMenu");
  const o=document.getElementById("overlay");
  if(m.style.right==="0px"){m.style.right="-250px";o.style.display="none";}
  else{m.style.right="0";o.style.display="block";}
}

function startQuiz(){
  shuffle();
  index=0;
  results=Array(questions.length).fill(null);
  document.getElementById("home").style.display="none";
  document.getElementById("quiz").style.display="block";
  document.querySelector(".options").style.display="flex";
  document.getElementById("questionsBtn").style.display="block";
  retryBtn.style.display="none";
  loadQuestion();
}

function loadQuestion(){
  answered=false;
  trueBtn.style.background="#3498db";
  falseBtn.style.background="#3498db";
  nextBtn.style.display="none";
  counter.innerText=`Question ${index+1} / ${questions.length}`;
  qText.innerText=questions[index].q;
}

function answer(val){
  if(answered) return;
  answered=true;
  const correct=questions[index].a;
  results[index]=(val===correct);

  if(val===correct){
    (val?trueBtn:falseBtn).style.background="#27ae60";
  }else{
    (val?trueBtn:falseBtn).style.background="#e74c3c";
    (correct?trueBtn:falseBtn).style.background="#27ae60";
  }

  if(results.every(r=>r!==null)){
    finishQuiz();
  }else{
    nextBtn.style.display="inline-block";
  }
}

function nextQuestion(){
  index = results.findIndex((r,i)=>r===null && i>index);
  if(index===-1){
    index = results.findIndex(r=>r===null);
  }
  loadQuestion();
}

function finishQuiz(){
  qText.innerText=`✅ Finished — Score: ${results.filter(r=>r).length} / ${questions.length}`;
  document.querySelector(".options").style.display="none";
  document.getElementById("questionsBtn").style.display="none";
  nextBtn.style.display="none";
  retryBtn.style.display="inline-block";
}

function retryQuiz(){
  startQuiz();
}

function toggleQuestions(){
  qList.innerHTML="";
  qList.style.display=qList.style.display==="block"?"none":"block";
  results.forEach((r,i)=>{
    const d=document.createElement("div");
    d.className="q-item "+(r===true?"correct":r===false?"wrong":"unanswered");
    d.innerText=i+1;
    d.onclick=()=>{
      index=i;
      loadQuestion();
      qList.style.display="none";
    };
    qList.appendChild(d);
  });
}

function shuffle(){
  questions.sort(()=>Math.random()-0.5);
}