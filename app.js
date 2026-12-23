const lessons = [
  {id:"budget",category:"MONEY BASICS",title:"Give every dollar a job",minutes:4,summary:"Learn a simple way to plan where your paycheck goes before it disappears.",body:["A budget is a plan for your money. It is not a punishment or a rule that says you cannot have fun. It helps you decide what matters before you spend.","Start with take-home pay: the money that actually reaches your bank account after taxes and deductions.","List your essentials (housing, food, transportation and minimum debt payments), then savings goals, then flexible spending. If the numbers do not fit, adjust the plan rather than pretending the math will work itself out."],question:"Which number should you start with when making a monthly budget?",choices:["Your gross salary before taxes","Your take-home pay","The credit limit on your card"],answer:1,explanation:"Take-home pay is the amount you can actually use. Gross pay is useful too, but it includes money that may be withheld."},
  {id:"credit",category:"CREDIT",title:"Credit scores, without the mystery",minutes:5,summary:"Understand what a credit score represents and what can affect it.",body:["A credit score is a snapshot lenders may use to estimate how likely you are to repay borrowed money. It is not a measure of your worth as a person.","Common factors include payment history, how much of your available revolving credit you use, the age and mix of accounts, and recent applications. Different scoring models weigh information differently.","Paying on time and keeping card balances manageable can help build a positive history. You do not need to carry a balance or pay interest to build credit."],question:"Do you need to carry a credit-card balance and pay interest to build credit?",choices:["Yes, every month","Only on large purchases","No"],answer:2,explanation:"You can build credit by using credit responsibly and paying the statement balance in full. Carrying interest-bearing debt is not required."},
  {id:"compound",category:"INVESTING",title:"The snowball effect: compound growth",minutes:5,summary:"See how investment growth can build on previous growth over time.",body:["Compound growth happens when returns stay invested and future returns can be earned on both your original money and earlier growth.","Time can matter a lot. Starting earlier gives money more years to potentially grow, but investment returns are never guaranteed and can be negative.","This is why people often learn about long-term investing, diversified funds, fees and risk before choosing investments."],question:"What does compounding mean?",choices:["Earning returns on prior returns","A guaranteed annual profit","Avoiding all investment risk"],answer:0,explanation:"Compounding means growth can build on previous growth. It does not guarantee a profit or remove risk."},
  {id:"paycheck",category:"WORK & TAXES",title:"Why your paycheck is smaller",minutes:4,summary:"Learn the difference between gross pay and take-home pay.",body:["Gross pay is what you earn before deductions. Net pay, often called take-home pay, is what remains after taxes and other deductions.","A pay stub may show federal and state income tax withholding, Social Security and Medicare taxes, insurance premiums and retirement contributions.","Withholding is a prepayment toward taxes, not necessarily your final tax bill. Your actual tax situation is settled when you file."],question:"What is net pay?",choices:["Pay before deductions","Pay after deductions","Your hourly wage multiplied by 40"],answer:1,explanation:"Net pay is the amount left after deductions are taken from gross pay."},
  {id:"loans",category:"BORROWING",title:"APR: the price of borrowing",minutes:5,summary:"Understand why interest rates matter on cards and loans.",body:["APR stands for annual percentage rate. It expresses the yearly cost of borrowing as a rate and can include certain fees depending on the product.","A higher APR generally makes borrowing more expensive when you carry a balance. Minimum payments can keep a debt around for a long time.","Compare the APR, fees, term, monthly payment and total amount repaid—not just whether a payment seems affordable."],question:"When comparing two similar loans, what should you examine besides the monthly payment?",choices:["APR, fees and total repayment","The lender's logo","Only the loan's color"],answer:0,explanation:"The APR, fees, term and total repayment help show the full cost of borrowing."}
];

const $ = (id) => document.getElementById(id);
const money = n => (Number.isFinite(n) ? n : 0).toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0});
let completed = new Set(JSON.parse(localStorage.getItem("gw-completed") || "[]"));
let selectedAnswer = null;
let activeLesson = null;

function setView(view) {
  document.querySelectorAll(".view").forEach(el => el.classList.toggle("active", el.id === view));
  document.querySelectorAll(".nav-link").forEach(el => el.classList.toggle("active", el.dataset.view === view));
  $("mobileNav").classList.remove("open");
  $("menuToggle").setAttribute("aria-expanded","false");
  window.scrollTo({top:0,behavior:"smooth"});
  if(view === "learn") renderLessons();
}
document.querySelectorAll("[data-view]").forEach(btn => btn.addEventListener("click", () => setView(btn.dataset.view)));
document.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click", () => setView(btn.dataset.go)));
document.querySelector(".brand").addEventListener("click", e => {e.preventDefault();setView("home");});
document.querySelector(".footer-brand").addEventListener("click", e => {e.preventDefault();setView("home");});
$("menuToggle").addEventListener("click", () => {
  const open = $("mobileNav").classList.toggle("open");
  $("menuToggle").setAttribute("aria-expanded",String(open));
});

function updateProgress(){
  const pct = Math.round(completed.size / lessons.length * 100);
  $("homeProgress").textContent = pct + "%";
  $("homeProgressBar").style.width = pct + "%";
  $("learnProgressBar").style.width = pct + "%";
  $("lessonCount").textContent = `${completed.size} / ${lessons.length}`;
  localStorage.setItem("gw-completed",JSON.stringify([...completed]));
}
function renderLessons(){
  $("lessonDetail").classList.add("hidden");
  $("lessonList").classList.remove("hidden");
  $("lessonList").innerHTML = lessons.map(l => `
    <button class="lesson-card" data-lesson="${l.id}">
      <div class="lesson-meta"><span class="tag">${l.category}</span><span>${l.minutes} MIN</span></div>
      <h3>${l.title}</h3><p>${l.summary}</p>
      <div class="lesson-bottom"><span>${completed.has(l.id) ? "Review lesson →" : "Start lesson →"}</span><span>${completed.has(l.id) ? "✓ Completed" : "Beginner"}</span></div>
    </button>`).join("");
  document.querySelectorAll("[data-lesson]").forEach(btn => btn.addEventListener("click",()=>openLesson(btn.dataset.lesson)));
  updateProgress();
}
function openLesson(id){
  activeLesson = lessons.find(l=>l.id===id);
  selectedAnswer = null;
  const l = activeLesson;
  $("lessonList").classList.add("hidden");
  const detail = $("lessonDetail");
  detail.classList.remove("hidden");
  detail.innerHTML = `<button class="back-button" id="backLessons">← BACK TO LESSONS</button>
    <span class="tag">${l.category}</span><h2>${l.title}</h2><span class="muted">${l.minutes} minute lesson · Beginner</span>
    ${l.body.map(p=>`<p>${p}</p>`).join("")}
    <div class="quiz-box"><span class="eyebrow dark">QUICK KNOWLEDGE CHECK</span><h3>${l.question}</h3>
    <div id="answerOptions">${l.choices.map((c,i)=>`<button class="answer-option" data-answer="${i}"><span>◯</span>${c}</button>`).join("")}</div>
    <button class="primary-action" id="checkAnswer">Check my answer</button><div class="feedback" id="quizFeedback" aria-live="polite"></div></div>`;
  $("backLessons").addEventListener("click",renderLessons);
  document.querySelectorAll("[data-answer]").forEach(btn=>btn.addEventListener("click",()=>{
    selectedAnswer = Number(btn.dataset.answer);
    document.querySelectorAll("[data-answer]").forEach(b=>b.classList.toggle("selected",b===btn));
  }));
  $("checkAnswer").addEventListener("click",()=>{
    const feedback=$("quizFeedback");
    if(selectedAnswer===null){feedback.textContent="Choose an answer first.";feedback.style.color="#a65e36";return;}
    if(selectedAnswer===l.answer){
      completed.add(l.id);updateProgress();
      feedback.textContent="✓ That's right! "+l.explanation;feedback.style.color="#176b4a";
      $("checkAnswer").textContent="Lesson completed";
      $("checkAnswer").disabled=true;
    } else {
      feedback.textContent="Not quite. "+l.explanation;feedback.style.color="#a65e36";
    }
  });
  detail.scrollIntoView({behavior:"smooth",block:"start"});
}

let simBalance=2800,simUsed=0;
document.querySelectorAll("[data-cost]").forEach(btn=>btn.addEventListener("click",()=>{
  const cost=Number(btn.dataset.cost);
  if(simBalance<cost){alert("You don't have enough pretend cash left. Reset the simulation to try another month.");return;}
  simBalance-=cost;simUsed+=cost;
  $("simBalance").textContent=money(simBalance);
  $("simSpent").textContent="Allocated: "+money(simUsed);
  btn.disabled=true;btn.classList.add("selected");
}));
$("resetSim").addEventListener("click",()=>{
  simBalance=2800;simUsed=0;$("simBalance").textContent=money(simBalance);$("simSpent").textContent="Allocated: $0";
  document.querySelectorAll("[data-cost]").forEach(b=>{b.disabled=false;b.classList.remove("selected");});
});

function updateBudget(){
  const income=Math.max(0,Number($("income").value)||0);
  const expenses=Math.max(0,Number($("expenses").value)||0);
  const remaining=income-expenses;
  $("budgetResult").textContent=money(remaining);
  $("budgetResult").style.color=remaining<0?"#b64a43":"#17251f";
}
["income","expenses"].forEach(id=>$(id).addEventListener("input",updateBudget));

function updateGrowth(){
  const p=Math.max(0,Number($("starting").value)||0);
  const c=Math.max(0,Number($("contribution").value)||0);
  const years=Math.min(60,Math.max(0,Number($("years").value)||0));
  const annual=Math.min(30,Math.max(0,Number($("returnRate").value)||0))/100;
  const months=years*12, r=Math.pow(1+annual,1/12)-1;
  const future=r===0?p+c*months:p*Math.pow(1+r,months)+c*((Math.pow(1+r,months)-1)/r);
  $("growthResult").textContent=money(future);
  $("growthNote").textContent=`Approximate value after ${years} years, assuming a constant ${annual*100}% effective annual return and monthly contributions at month-end. Excludes taxes, fees and inflation. Returns are not guaranteed.`;
}
["starting","contribution","years","returnRate"].forEach(id=>$(id).addEventListener("input",updateGrowth));
$("year").textContent=new Date().getFullYear();
updateProgress();updateBudget();updateGrowth();

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
