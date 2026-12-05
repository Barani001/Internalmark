<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#05091d">
<title>Mark Calculator</title>
<style>
*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{min-height:100vh;background:radial-gradient(ellipse at top left,#29105d,transparent 35%),radial-gradient(ellipse at top right,#071d52,transparent 35%),#030719;font-family:Arial,sans-serif;color:#fff;display:flex;justify-content:center;overflow-x:hidden}
.app{width:100%;max-width:450px;min-height:100vh;padding:24px 16px;position:relative}
.hidden{display:none!important}
#loader{position:fixed;inset:0;background:#030719;z-index:99;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:18px;transition:opacity .35s}
.spinner{width:62px;height:62px;border:5px solid #25345e;border-top-color:#22d3ee;border-right-color:#a855f7;border-radius:50%;animation:spin .8s linear infinite;box-shadow:0 0 20px #3156ff55}
@keyframes spin{to{transform:rotate(360deg)}}
#loader p{color:#cbd5e1;font-weight:bold;letter-spacing:1px}
.header{text-align:center;margin-bottom:24px}
.cap{font-size:48px;margin-bottom:8px;filter:drop-shadow(0 0 15px #168dff)}
.header h1{font-size:clamp(29px,8vw,38px);font-weight:900;line-height:1.15}
.header h1 span{background:linear-gradient(90deg,#a855f7,#22d3ee);-webkit-background-clip:text;color:transparent}
.header p{color:#cbd5e1;font-size:13px;margin-top:12px}
.home-options{display:grid;gap:18px;margin-top:38px}
.option{min-height:112px;padding:20px;border-radius:25px;border:2px solid #347dff;background:linear-gradient(120deg,#24154e,#092c50);box-shadow:0 0 17px #327bff66;color:#fff;text-align:left;font-size:20px;font-weight:bold;display:flex;align-items:center;gap:17px;cursor:pointer}
.option:nth-child(2){border-color:#24d9bb;background:linear-gradient(120deg,#173b48,#10264b);box-shadow:0 0 17px #00e6ce55}
.option .emoji{font-size:38px}
.option small{display:block;color:#cbd5e1;font-size:12px;font-weight:normal;margin-top:7px}
.back-home{border:1px solid #4b70b8;border-radius:25px;background:#111e3c;color:#dbeafe;padding:11px 17px;font-weight:bold;margin-bottom:18px;cursor:pointer}
.fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin-bottom:22px}
.field{min-width:0;padding:12px 10px;border-radius:23px;background:linear-gradient(145deg,#111b3c,#07142e);border:2px solid #263d80;box-shadow:0 0 12px #2864ff40;cursor:pointer}
.field.active{border-color:#00cfff;box-shadow:0 0 12px #00bfff,0 0 22px #0096ff4d}
.field-top{display:flex;align-items:center;gap:7px;min-height:58px}
.field-icon{font-size:30px;flex-shrink:0}.field-info{min-width:0;flex:1}
.field-info h3{font-size:clamp(12px,3.5vw,16px);line-height:1.25;overflow-wrap:anywhere}
.field-info p{font-size:11px;color:#cbd5e1;margin-top:5px;white-space:nowrap}
.field-value{width:100%;height:52px;border-radius:16px;background:#101a36;border:2px solid #283d70;margin-top:10px;display:flex;justify-content:center;align-items:center;font-size:27px;font-weight:bold}
.keypad-box{padding:13px;border-radius:30px;background:#08122be6;border:2px solid #197aff;box-shadow:0 0 12px #00bfff,0 0 22px #7d00ff4d}
.keypad{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.key{height:62px;border-radius:40px;border:2px solid #42558c;background:linear-gradient(145deg,#26395f,#111c3a);color:#fff;font-size:25px;font-weight:bold;cursor:pointer}
.key:active,.action:active,.calculate:active{transform:scale(.96)}
.delete{background:linear-gradient(135deg,#f52d64,#a90048);border-color:#ff2865}
.clear{background:linear-gradient(135deg,#c026d3,#3125d9);border-color:#a855f7}
.zero{grid-column:span 2}
.navigation{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}
.navigation button,.action{height:53px;border:1px solid #397bff;border-radius:30px;background:linear-gradient(120deg,#702bdb,#075be9);color:#fff;font-size:16px;font-weight:bold;cursor:pointer}
.calculate{width:95%;margin:20px auto 0;display:flex;justify-content:center;align-items:center;gap:12px;height:68px;border:2px solid #24caff;border-radius:45px;background:linear-gradient(100deg,#a52bff,#3156ff,#00c7ed);color:#fff;font-size:21px;font-weight:bold;box-shadow:0 0 15px #327bff;cursor:pointer}
.result{display:none;margin-top:23px;padding:24px 12px;border-radius:25px;text-align:center;background:linear-gradient(120deg,#1a1741,#063b48);border:2px solid #31eac2;box-shadow:0 0 15px #00e6ce}
.result small{color:#a5f3fc;font-size:14px;font-weight:bold}
.result h2{font-size:46px;margin:12px 0;background:linear-gradient(90deg,#b4ff5c,#00e6a0);-webkit-background-clip:text;color:transparent}
.result p{color:#d1fae5;font-size:14px}
.message{text-align:center;color:#ff8ca3;font-size:13px;margin-top:12px;min-height:18px}
.footer{text-align:center;margin-top:25px;color:#b8c4df;font-size:13px;font-style:italic}
.footer span{display:block;font-size:28px;margin-bottom:8px}
.consent{margin:16px 4px 0;padding:12px;border:1px solid #42558c;border-radius:14px;background:#101a36;font-size:12px;line-height:1.5;color:#dbeafe}
.consent label{display:flex;gap:9px;align-items:flex-start;cursor:pointer}
.consent input{margin-top:3px;accent-color:#22d3ee}
.external-input{width:100%;height:75px;text-align:center;font-size:34px;font-weight:bold;color:#fff;background:#101a36;border:2px solid #00cfff;border-radius:18px;outline:none;margin:18px 0;padding:10px}
.note{text-align:center;color:#cbd5e1;font-size:13px;margin-top:8px}
@media(min-width:600px){.app{max-width:450px}}
</style>
</head>
<body>
<div id="loader"><div class="spinner"></div><p>LOADING CALCULATOR...</p></div>

<div class="app hidden" id="app">
  <!-- HOME SCREEN -->
  <section id="home">
    <div class="header">
      <div class="cap">🎓</div>
      <h1>Mark <span>Calculator</span></h1>
      <p>Choose the calculation you want</p>
    </div>
    <div class="home-options">
      <button class="option" onclick="openInternal()"><span class="emoji">📘</span><span>1) Internal Mark<small>Out Of 40</small></span></button>
      <button class="option" onclick="openExternal()"><span class="emoji">🧮</span><span>2) External Mark<small>Out Of 60</small></span></button>
    </div>
    <div class="footer"><span>🏆</span>Aim Higher... Score Better...</div>
  </section>

  <!-- INTERNAL CALCULATOR -->
  <section id="internalPage" class="hidden">
    <button class="back-home" onclick="goHome()">← HOME</button>
    <div class="header">
      <div class="cap">🎓</div>
      <h1>Internal Mark<br><span>Calculator</span></h1>
      <p>Enter your marks to get final mark</p>
    </div>
    <div class="fields">
      <div class="field active" onclick="selectField(0)"><div class="field-top"><div class="field-icon">📕</div><div class="field-info"><h3>CIA 1</h3><p>(Out of 100)</p></div></div><div class="field-value" id="value0">0</div></div>
      <div class="field" onclick="selectField(1)"><div class="field-top"><div class="field-icon">📘</div><div class="field-info"><h3>CIA 2</h3><p>(Out of 100)</p></div></div><div class="field-value" id="value1">0</div></div>
      <div class="field" onclick="selectField(2)"><div class="field-top"><div class="field-icon">📋</div><div class="field-info"><h3>Assignment 1</h3><p>(Out of 100)</p></div></div><div class="field-value" id="value2">0</div></div>
      <div class="field" onclick="selectField(3)"><div class="field-top"><div class="field-icon">📋</div><div class="field-info"><h3>Assignment 2</h3><p>(Out of 100)</p></div></div><div class="field-value" id="value3">0</div></div>
    </div>
    <div class="keypad-box"><div class="keypad">
      <button class="key" onclick="press('1')">1</button><button class="key" onclick="press('2')">2</button><button class="key" onclick="press('3')">3</button><button class="key delete" onclick="deleteLast()">⌫</button>
      <button class="key" onclick="press('4')">4</button><button class="key" onclick="press('5')">5</button><button class="key" onclick="press('6')">6</button><button class="key clear" onclick="clearField()">C</button>
      <button class="key" onclick="press('7')">7</button><button class="key" onclick="press('8')">8</button><button class="key" onclick="press('9')">9</button><button class="key" onclick="previousField()">←</button>
      <button class="key zero" onclick="press('0')">0</button><button class="key" onclick="press('.')">.</button><button class="key" onclick="nextField()">→</button>
    </div></div>
    <div class="navigation"><button onclick="previousField()">← BACK</button><button onclick="nextField()">NEXT →</button></div>
    <div class="consent"><label><input type="checkbox" id="dataConsent"><span>I agree that all above marks are true to my excellence </span></label></div>
    <button class="calculate" id="internalCalculate" onclick="calculateInternal()">▦ Calculate  <span>›</span></button>
    <div class="message" id="internalMessage"></div>
    <div class="result" id="internalResult"><small>🏆 FINAL INTERNAL MARK </small><h2 id="finalMark">0.00</h2><p>OUT OF 40</p></div>
    <div class="footer"><span>🏆</span>Aim Higher... Score Better...</div>
  </section>

  <!-- EXTERNAL CALCULATOR -->
  <section id="externalPage" class="hidden">
    <button class="back-home" onclick="goHome()">← HOME</button>
    <div class="header">
      <div class="cap">🧮</div>
      <h1>External Mark<br><span>Calculator</span></h1>
      <p>Enter your given external mark</p>
    </div>
    <div class="field">
      <div class="field-top"><div class="field-icon">📝</div><div class="field-info"><h3>Given Mark</h3><p>(Maximum 100)</p></div></div>
      <input class="external-input" id="externalInput" type="number" min="0" max="100" step="0.01" placeholder="0 - 100" inputmode="decimal">
    </div>
        <button class="calculate" onclick="calculateExternal()">▦ Calculate External <span>›</span></button>
    <div class="message" id="externalMessage"></div>
    <div class="result" id="externalResult"><small>🏆 EXTERNAL RESULT</small><h2 id="externalOutput">0.00</h2><p>OUT OF 60</p></div>
    <div class="footer"><span>🏆</span>Aim Higher... Score Better...</div>
  </section>
</div>

<!-- Firebase: optional saving for Internal Mark only -->
<script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-database-compat.js"></script>
<script>
// Firebase Web App configuration
const firebaseConfig = {
  apiKey: "AIzaSyCNyC2QV9Vivw4AIwgpfbnzEtITAPt065E",
  authDomain: "bvmine.firebaseapp.com",
  databaseURL: "https://bvmine-default-rtdb.firebaseio.com",
  projectId: "bvmine",
  storageBucket: "bvmine.firebasestorage.app",
  messagingSenderId: "975340242441",
  appId: "1:975340242441:web:49992524e7ce3ce724dad8",
  measurementId: "G-TV98NVKG70"
};

let firebaseReady = false, firebaseAuth = null, calculationsRef = null;
try {
  const configured = firebaseConfig.apiKey !== "YOUR_FIREBASE_API_KEY" &&
    firebaseConfig.projectId !== "YOUR_PROJECT_ID" &&
    firebaseConfig.databaseURL.indexOf("YOUR_DATABASE_NAME") === -1;
  if (configured && window.firebase) {
    firebase.initializeApp(firebaseConfig);
    firebaseAuth = firebase.auth();
    calculationsRef = firebase.database().ref("calculations");
    firebaseReady = true;
  }
} catch (e) { console.warn("Firebase setup:", e); }

let anonymousUserPromise = null;
function ensureAnonymousUser() {
  if (!firebaseReady) return Promise.reject(new Error("Firebase is not configured"));
  if (!anonymousUserPromise) {
    anonymousUserPromise = firebaseAuth.signInAnonymously().catch(e => {
      anonymousUserPromise = null; throw e;
    });
  }
  return anonymousUserPromise;
}

// Loading screen: let browser render app, then dismiss splash.
let appShown = false;

function showCalculatorApp() {
  if (appShown) return;
  appShown = true;

  const loader = document.getElementById("loader");
  const app = document.getElementById("app");

  if (loader) {
    loader.style.opacity = "0";
    setTimeout(() => {
      loader.style.display = "none";
    }, 350);
  }

  if (app) {
    app.classList.remove("hidden");
  }

  notifyAndroidBackState();
}

// Show the calculator after the document is ready.
// The fallback prevents an external Firebase script delay from trapping the loader.
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(showCalculatorApp, 200);
});
setTimeout(showCalculatorApp, 5000);

function showPage(page) {
  ["home","internalPage","externalPage"].forEach(id =>
    document.getElementById(id).classList.toggle("hidden", id !== page)
  );
}
function openInternal(){navigateToPage("internalPage");}
function openExternal(){navigateToPage("externalPage");}
function goHome(){
  appPageHistory = [];
  showPage("home");
  notifyAndroidBackState();
}

let marks = ["","","",""], current = 0;
function selectField(index){current=index;updateUI();hideInternalResult();clearInternalMessage();}
function updateUI(){
  for(let i=0;i<4;i++){
    document.getElementById("value"+i).textContent=marks[i]===""?"0":marks[i];
    document.querySelectorAll("#internalPage .field")[i].classList.toggle("active",i===current);
  }
}
function press(number){
  let value=marks[current];
  if(number==="."){
    if(value.includes("."))return;
    value=value===""?"0.":value+".";
  }else{
    if(value.includes(".") && value.split(".")[1].length>=2)return;
    value+=number;
  }
  if(Number(value)>100){showInternalMessage("Maximum mark is 100");return;}
  if(value.length>6)return;
  marks[current]=value;updateUI();hideInternalResult();clearInternalMessage();
}
function deleteLast(){marks[current]=marks[current].slice(0,-1);updateUI();hideInternalResult();clearInternalMessage();}
function clearField(){marks[current]="";updateUI();hideInternalResult();clearInternalMessage();}
function nextField(){
  if(current<3){current++;updateUI();hideInternalResult();clearInternalMessage();}
  else showInternalMessage("All marks entered! Calculate F.");
}
function previousField(){if(current>0){current--;updateUI();hideInternalResult();clearInternalMessage();}}
function showInternalMessage(t){document.getElementById("internalMessage").textContent=t;}
function clearInternalMessage(){showInternalMessage("");}
function hideInternalResult(){document.getElementById("internalResult").style.display="none";}

// Physical keyboard support for the Internal Mark calculator.
// The on-screen keypad continues to use the same press/delete/clear functions.
document.addEventListener("keydown", function(event){
  const internalPage = document.getElementById("internalPage");
  if (!internalPage || internalPage.classList.contains("hidden")) return;

  // Do not interfere with normal browser shortcuts or focused controls.
  const target = event.target;
  if (target && (target.matches("input, textarea, select, button") || target.isContentEditable)) return;

  if (/^[0-9]$/.test(event.key)) {
    event.preventDefault();
    press(event.key);
  } else if (event.key === "." || event.key === "," || event.code === "NumpadDecimal") {
    event.preventDefault();
    press(".");
  } else if (event.key === "Backspace") {
    event.preventDefault();
    deleteLast();
  } else if (event.key === "Delete") {
    event.preventDefault();
    clearField();
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    nextField();
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    previousField();
  } else if (event.key === "Enter") {
    event.preventDefault();
    calculateInternal();
  }
});

async function calculateInternal(){
  if(marks.some(m=>m.trim()==="")){showInternalMessage("Please enter all four marks!");return;}
  const n=marks.map(Number);
  if(n.some(m=>!Number.isFinite(m)||m<0||m>100)){showInternalMessage("Enter valid marks between 0 and 100");return;}
  const A=n[0]+n[1], B=n[2]+n[3];
  const C=A/200*60, D=B/200*40, E=C+D, F=E*40/100;
  document.getElementById("finalMark").textContent=F.toFixed(2);
  document.getElementById("internalResult").style.display="block";
  clearInternalMessage();

  // Calculation works locally. Saving is attempted only after explicit consent.
  const consent=document.getElementById("dataConsent");
  if(!consent.checked){
    showInternalMessage("Calculated successfully");
    document.getElementById("internalResult").scrollIntoView({behavior:"smooth",block:"center"});
    return;
  }
  const btn=document.getElementById("internalCalculate");
  btn.disabled=true;btn.textContent="Calculating";
  try{
    await ensureAnonymousUser();
    const record={
      dateTime:new Date().toISOString(),
      timestamp:firebase.database.ServerValue.TIMESTAMP,
      marks:{cia1:n[0],cia2:n[1],assignment1:n[2],assignment2:n[3]},
      finalMark:Number(F.toFixed(2)),maxMark:40,
      consentGiven:true,consentTextVersion:"v3"
    };
    await calculationsRef.push(record);
    showInternalMessage("Calculated successfully!");
  }catch(e){
    console.error("Calculation Failed",e);
    showInternalMessage("Calculated Successfully");
  }finally{
    btn.disabled=false;btn.innerHTML="▦ Calculate  <span>›</span>";
    document.getElementById("internalResult").scrollIntoView({behavior:"smooth",block:"center"});
  }
}

function calculateExternal(){
  const input=document.getElementById("externalInput");
  const given=input.value.trim();
  const message=document.getElementById("externalMessage");
  const result=document.getElementById("externalResult");
  if(given===""){message.textContent="Please enter your given mark.";result.style.display="none";return;}
  const mark=Number(given);
  if(!Number.isFinite(mark)||mark<0||mark>100){message.textContent="Enter a mark between 0 and 100.";result.style.display="none";return;}
  const output=(mark/100)*60;
  document.getElementById("externalOutput").textContent=output.toFixed(2);
  result.style.display="block";
  message.textContent="";
  result.scrollIntoView({behavior:"smooth",block:"center"});
}
document.getElementById("externalInput").addEventListener("input",()=>{
  document.getElementById("externalResult").style.display="none";
  document.getElementById("externalMessage").textContent="";
});
updateUI();

  

// App page navigation history for Android Back button.
let appPageHistory = [];

function notifyAndroidBackState() {
  if (window.AndroidApp && typeof window.AndroidApp.updateBackState === "function") {
    window.AndroidApp.updateBackState(appPageHistory.length > 0);
  }
}

function navigateToPage(page) {
  const currentPage = ["home", "internalPage", "externalPage"]
    .find(id => !document.getElementById(id).classList.contains("hidden"));

  if (currentPage && currentPage !== page) {
    appPageHistory.push(currentPage);
  }

  showPage(page);
  notifyAndroidBackState();
}

window.addEventListener("androidback", function () {
  if (appPageHistory.length > 0) {
    const previousPage = appPageHistory.pop();
    showPage(previousPage);
    notifyAndroidBackState();
  }
});

// Tell Android whether the website has an in-app page to return to.
document.addEventListener("DOMContentLoaded", notifyAndroidBackState);
</script>
</body>
</html>
