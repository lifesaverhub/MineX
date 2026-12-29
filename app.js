"use strict";

const lessons = [
{title:"Understanding Money",level:"BEGINNER",description:"Learn what money is and why people use it.",content:`<h3>What is money?</h3><p>Money is something people use to buy and sell goods and services. We use money to pay for food, transport, clothes and many other things.</p><h3>Why do people use money?</h3><p>Money makes trading easier. Instead of exchanging one item for another, people can use money to agree on a price.</p><h3>What is digital money?</h3><p>Digital money is money that people use electronically instead of handling physical notes and coins.</p><h3>Remember</h3><p>Bitcoin is a form of digital money, but it works differently from ordinary money issued by a government or central bank.</p>`},
{title:"What Is Bitcoin?",level:"BEGINNER",description:"Discover what Bitcoin is and how it began.",content:`<h3>What is Bitcoin?</h3><p>Bitcoin is a digital currency. People can send it to each other over the internet without needing a traditional bank to process the transaction.</p><h3>Who created it?</h3><p>Bitcoin was introduced in 2008 under the name Satoshi Nakamoto. Its network began operating in 2009. The real identity of Satoshi Nakamoto is not publicly confirmed.</p><h3>Is Bitcoin controlled by one company?</h3><p>No. Bitcoin is maintained by a network of computers and people around the world who follow its rules.</p><h3>Remember</h3><p>Bitcoin is a technology and digital asset. Its price can rise or fall, and using it involves risks.</p>`},
{title:"Understanding Blockchain",level:"BEGINNER",description:"Learn how blocks of information connect together.",content:`<h3>What is a blockchain?</h3><p>A blockchain is a digital record of information. Information is grouped into blocks, and the blocks are connected in a sequence.</p><h3>Think of a notebook</h3><p>Imagine writing transactions in a notebook. Each new page records more information. A blockchain uses special technology to connect its pages and help protect the records.</p><h3>Why is it important?</h3><p>The Bitcoin blockchain allows people to check the history of Bitcoin transactions and helps the network agree on the order of records.</p><h3>Remember</h3><p>Not every blockchain works in the same way. Bitcoin has its own rules.</p>`},
{title:"Bitcoin Transactions",level:"FOUNDATION",description:"Understand what happens when Bitcoin is sent.",content:`<h3>What is a transaction?</h3><p>A transaction is a record of Bitcoin being transferred from one address to another.</p><h3>What happens when you send Bitcoin?</h3><ol><li>You create a transaction using your wallet.</li><li>The transaction is shared with the Bitcoin network.</li><li>Network participants check whether it follows the rules.</li><li>Miners include valid transactions in blocks.</li><li>The transaction receives confirmations as more blocks are added.</li></ol><h3>Remember</h3><p>Bitcoin transactions are generally difficult to reverse. Always check the address and amount before sending.</p>`},
{title:"Bitcoin Wallets",level:"FOUNDATION",description:"Learn about wallets, addresses and keys.",content:`<h3>What is a Bitcoin wallet?</h3><p>A Bitcoin wallet is a tool that helps you manage your Bitcoin and create transactions.</p><h3>What is a wallet address?</h3><p>A wallet address is information that other people can use to send Bitcoin to you.</p><h3>What is a private key?</h3><p>A private key helps control Bitcoin. Anyone who gets access to the private key may be able to control the associated funds.</p><h3>Important safety rule</h3><p>Never share your private key or recovery phrase. MineX will never ask you to provide them.</p>`},
{title:"What Is Bitcoin Mining?",level:"INTERMEDIATE",description:"Discover the purpose of mining.",content:`<h3>What is mining?</h3><p>Bitcoin mining is the process of using computing power to compete to add new blocks to the Bitcoin blockchain.</p><h3>Why is mining needed?</h3><p>Mining helps the Bitcoin network order transactions and protect the blockchain against certain attacks.</p><h3>Do miners get rewards?</h3><p>A successful miner can receive a block subsidy and transaction fees according to the Bitcoin network rules.</p><h3>Remember</h3><p>Mining requires equipment and electricity. It does not guarantee profit, and this website does not perform real mining.</p>`},
{title:"Understanding SHA-256",level:"INTERMEDIATE",description:"Learn about the hash function used by Bitcoin.",content:`<h3>What is SHA-256?</h3><p>SHA-256 is a mathematical function that turns information into a fixed-length digital result called a hash.</p><h3>What makes it interesting?</h3><p>A small change in the input normally produces a very different hash.</p><h3>Where does Bitcoin use it?</h3><p>Bitcoin uses SHA-256 in important parts of its mining and security processes.</p><h3>Remember</h3><p>A hash is not the same thing as encryption. SHA-256 is designed as a one-way function.</p>`},
{title:"Proof of Work",level:"INTERMEDIATE",description:"Understand how miners compete to find a valid result.",content:`<h3>What is proof of work?</h3><p>Proof of work is a system that requires computers to perform computational work before a block can be accepted.</p><h3>How does it work?</h3><p>Miners repeatedly try different values until they find a hash that meets the network's current target.</p><h3>Why does it matter?</h3><p>It makes changing the blockchain history expensive because an attacker would need to redo substantial work.</p><h3>Remember</h3><p>More computing power does not guarantee that one particular miner will find the next block.</p>`},
{title:"Mining Pools",level:"ADVANCED",description:"Learn why miners sometimes work together.",content:`<h3>What is a mining pool?</h3><p>A mining pool is a group of miners who combine their computing power and share rewards according to the pool's payment rules.</p><h3>Why join a pool?</h3><p>Mining alone can produce very irregular results. A pool can make payments more regular, depending on its method and performance.</p><h3>Are there fees?</h3><p>Many pools charge fees. Their rules and payment methods can differ.</p><h3>Remember</h3><p>Always understand a pool's fees, payment rules and reputation before considering participation.</p>`},
{title:"Bitcoin Nodes",level:"ADVANCED",description:"Discover how computers help check Bitcoin rules.",content:`<h3>What is a node?</h3><p>A Bitcoin node is a computer running software that follows Bitcoin's network rules.</p><h3>What does it do?</h3><p>Nodes can receive, check and share transactions and blocks. A full node independently checks that blocks follow the rules it uses.</p><h3>Are nodes the same as miners?</h3><p>No. Mining and running a node are different activities. A node does not need to mine Bitcoin.</p><h3>Remember</h3><p>Nodes help people independently verify the Bitcoin network.</p>`},
{title:"Wallet Security and Scams",level:"SECURITY",description:"Learn how to protect yourself from common dangers.",content:`<h3>Protect your recovery phrase</h3><p>Your recovery phrase can give someone control of your wallet. Keep it private and store it safely.</p><h3>Be careful with promises</h3><p>Be suspicious of people promising guaranteed profits, free Bitcoin or instant returns.</p><h3>Check websites</h3><p>Check website addresses carefully. Fake websites may look like real wallet services or exchanges.</p><h3>Remember</h3><p>Never give your password, private key, recovery phrase, mobile money PIN or OTP to someone who contacts you.</p>`},
{title:"Lightning Network and the Future",level:"EXPLORER",description:"Discover one technology designed to make Bitcoin payments faster.",content:`<h3>What is the Lightning Network?</h3><p>The Lightning Network is a payment system built on top of Bitcoin. It is designed to support faster and often lower-cost payments.</p><h3>Is it the same as the Bitcoin blockchain?</h3><p>No. It works as an additional layer that interacts with Bitcoin.</p><h3>What else can you explore?</h3><p>You can continue learning about Bitcoin development, network economics, privacy and digital payment systems.</p><h3>Remember</h3><p>Technology changes over time. Keep learning and check reliable sources.</p>`}
];

const get = id => document.getElementById(id);
const formatNumber = (number, digits = 8) => new Intl.NumberFormat("en-US",{maximumFractionDigits:digits}).format(number);
const STORAGE_KEY = "minex_learning_progress_v2";

function loadProgress(){
  try{
    const saved=JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved)?saved.filter(id=>Number.isInteger(id)&&id>=0&&id<lessons.length):[];
  }catch{return [];}
}
let completedLessons=loadProgress();

function updateDashboard(){
  const count=completedLessons.length;
  const percent=Math.round(count/lessons.length*100);
  get("completedCount").textContent=count;
  get("dashboardPercent").textContent=percent+"%";
  get("dashboardBar").style.width=percent+"%";
  get("heroProgress").textContent=percent+"%";
  get("heroProgressBar").style.width=percent+"%";
}
function saveProgress(){
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(completedLessons));}
  catch{console.warn("MineX could not save learning progress.");}
  updateDashboard();renderLessons();
}
function renderLessons(){
  const grid=get("lessonGrid");grid.innerHTML="";
  lessons.forEach((lesson,index)=>{
    const done=completedLessons.includes(index);
    const card=document.createElement("article");card.className="lesson-card";
    card.innerHTML=`<div class="lesson-top"><span class="lesson-number">${String(index+1).padStart(2,"0")}</span><span class="lesson-status ${done?"done":""}">${done?"✓ COMPLETED":lesson.level}</span></div><h3></h3><p></p><button type="button">${done?"Review lesson":"Open lesson →"}</button>`;
    card.querySelector("h3").textContent=lesson.title;
    card.querySelector("p").textContent=lesson.description;
    card.querySelector("button").addEventListener("click",()=>openLesson(index));
    grid.appendChild(card);
  });
}

let currentLesson=null;
function openLesson(index){
  if(!Number.isInteger(index)||!lessons[index])return;
  currentLesson=index;const lesson=lessons[index];
  get("modalLevel").textContent=lesson.level+" • LESSON "+(index+1);
  get("modalTitle").textContent=lesson.title;
  get("modalBody").innerHTML=lesson.content;
  get("completeLesson").textContent=completedLessons.includes(index)?"Completed ✓":"Mark lesson complete";
  get("completeLesson").disabled=completedLessons.includes(index);
  get("lessonModal").classList.add("open");
  get("lessonModal").setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";get("closeModal").focus();
}
function closeLessonModal(){
  get("lessonModal").classList.remove("open");
  get("lessonModal").setAttribute("aria-hidden","true");
  document.body.style.overflow="";currentLesson=null;
}
get("closeModal").addEventListener("click",closeLessonModal);
get("closeLesson").addEventListener("click",closeLessonModal);
get("lessonModal").addEventListener("click",event=>{if(event.target===get("lessonModal"))closeLessonModal();});
get("completeLesson").addEventListener("click",()=>{
  if(currentLesson===null)return;
  if(!completedLessons.includes(currentLesson)){completedLessons.push(currentLesson);saveProgress();}
  get("completeLesson").textContent="Completed ✓";get("completeLesson").disabled=true;
});
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeLessonModal();});

get("menuToggle").addEventListener("click",()=>{
  const nav=get("mainNav"),isOpen=nav.classList.toggle("open");
  get("menuToggle").setAttribute("aria-expanded",String(isOpen));
});
document.querySelectorAll("#mainNav a").forEach(link=>link.addEventListener("click",()=>{
  get("mainNav").classList.remove("open");get("menuToggle").setAttribute("aria-expanded","false");
}));

function calculateSatoshis(){
  const btc=Number(get("btcAmount").value);
  get("satoshiResult").textContent=Number.isFinite(btc)&&btc>=0?formatNumber(btc*100000000,0):"Enter a valid amount";
}
get("btcAmount").addEventListener("input",calculateSatoshis);

function calculateHashRate(){
  const th=Number(get("hashValue").value);
  get("hashResult").textContent=Number.isFinite(th)&&th>=0?formatNumber(th*1000,3)+" GH/s":"Enter a valid amount";
}
get("hashValue").addEventListener("input",calculateHashRate);

function calculateElectricity(){
  const watts=Number(get("machinePower").value),hours=Number(get("hoursUsed").value),price=Number(get("electricityPrice").value);
  const valid=Number.isFinite(watts)&&watts>=0&&Number.isFinite(hours)&&hours>=0&&hours<=24&&Number.isFinite(price)&&price>=0;
  get("electricityResult").textContent=valid?"K"+((watts/1000)*hours*price).toFixed(2):"Check your inputs";
}
["machinePower","hoursUsed","electricityPrice"].forEach(id=>get(id).addEventListener("input",calculateElectricity));

function calculatePoolFee(){
  const amount=Number(get("poolAmount").value),fee=Number(get("poolFee").value);
  const valid=Number.isFinite(amount)&&amount>=0&&Number.isFinite(fee)&&fee>=0&&fee<=100;
  get("poolResult").textContent=valid?(amount*(1-fee/100)).toFixed(8)+" BTC":"Check your inputs";
}
["poolAmount","poolFee"].forEach(id=>get(id).addEventListener("input",calculatePoolFee));

let miningActive=false,miningAttempts=0,miningSession=0;
function bytesToHex(bytes){return Array.from(bytes).map(byte=>byte.toString(16).padStart(2,"0")).join("");}
async function sha256(text){
  const data=new TextEncoder().encode(text);
  const digest=await crypto.subtle.digest("SHA-256",data);
  return bytesToHex(new Uint8Array(digest));
}
function updateMiningStatus(status){get("miningStatus").textContent=status;}
async function runMiningDemo(session,difficulty){
  const requiredPrefix="0".repeat(difficulty);
  while(miningActive&&session===miningSession){
    const nonce=miningAttempts,hash=await sha256("MINEX-EDUCATION-"+nonce);
    if(!miningActive||session!==miningSession)return;
    miningAttempts++;
    get("miningAttempts").textContent=formatNumber(miningAttempts,0);
    get("miningResult").textContent=hash.slice(0,24)+"...";
    if(hash.startsWith(requiredPrefix)){
      updateMiningStatus("Puzzle solved!");get("miningResult").textContent=hash.slice(0,32)+"...";
      miningActive=false;get("startMining").disabled=false;get("stopMining").disabled=true;return;
    }
    if(miningAttempts%10===0)await new Promise(resolve=>setTimeout(resolve,0));
  }
}
get("startMining").addEventListener("click",async()=>{
  if(miningActive)return;
  if(!window.crypto||!crypto.subtle){
    updateMiningStatus("Secure connection required");
    get("miningResult").textContent="Open MineX using HTTPS to run this demonstration.";return;
  }
  miningActive=true;miningAttempts=0;miningSession++;
  const session=miningSession,difficulty=Number(get("difficulty").value);
  get("miningAttempts").textContent="0";get("miningResult").textContent="Searching...";
  updateMiningStatus("Running");get("startMining").disabled=true;get("stopMining").disabled=false;
  try{await runMiningDemo(session,difficulty);}
  catch(error){
    console.error("Mining demonstration error:",error);miningActive=false;
    updateMiningStatus("Unable to run");get("miningResult").textContent="Your browser could not complete this demonstration.";
  }finally{
    if(session===miningSession){get("startMining").disabled=false;get("stopMining").disabled=true;}
  }
});
get("stopMining").addEventListener("click",()=>{
  miningActive=false;miningSession++;updateMiningStatus("Stopped");
  get("startMining").disabled=false;get("stopMining").disabled=true;
});

get("resetProgress").addEventListener("click",()=>{
  if(!window.confirm("Are you sure you want to reset all your MineX learning progress on this device?"))return;
  completedLessons=[];
  try{localStorage.removeItem(STORAGE_KEY);localStorage.removeItem("minex_global_course_progress_v1");}catch{console.warn("Could not clear saved learning progress.");}
  if(typeof courseProgress!=="undefined"){courseProgress={};renderCourseCards();get("courseWorkspace").hidden=true;activeGlobalCourse=null;}
  updateDashboard();renderLessons();
});

const DONATION_DELAY=450000;
let donationTimer=null;
function showDonationPopup(){get("donationPopup").classList.add("show");}
function hideDonationPopup(){get("donationPopup").classList.remove("show");}
get("closeDonation").addEventListener("click",hideDonationPopup);
function startDonationTimer(){
  clearTimeout(donationTimer);
  donationTimer=setTimeout(()=>{showDonationPopup();startDonationTimer();},DONATION_DELAY);
}

get("year").textContent=new Date().getFullYear();
renderLessons();updateDashboard();calculateSatoshis();calculateHashRate();calculateElectricity();calculatePoolFee();
startDonationTimer();


/* MineX advanced learning features — all activities are demonstrations. */
const safeText = value => String(value ?? "");
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function createHash(value) {
  if (!window.crypto?.subtle) throw new Error("Secure browser connection required.");
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return bytesToHex(new Uint8Array(digest));
}

/* Blockchain builder */
let sampleChain = [];
let chainBusy = false;
async function rebuildSampleChain() {
  const output = get("blockchainOutput");
  if (!output) return;
  if (!window.crypto?.subtle) {
    output.textContent = "Open MineX using HTTPS to use this activity.";
    return;
  }
  const rebuilt = [];
  let previousHash = "GENESIS";
  for (let i = 0; i < sampleChain.length; i++) {
    const item = sampleChain[i];
    const hash = await createHash(`${i}|${item.data}|${previousHash}`);
    rebuilt.push({index:i, data:item.data, previousHash, hash});
    previousHash = hash;
  }
  sampleChain = rebuilt;
  output.innerHTML = "";
  sampleChain.forEach(block => {
    const card = document.createElement("div");
    card.className = "chain-block";
    const title = document.createElement("strong");
    title.textContent = `BLOCK ${block.index + 1}`;
    const data = document.createElement("p");
    data.textContent = block.data;
    const hash = document.createElement("code");
    hash.textContent = `Hash: ${block.hash.slice(0, 20)}…`;
    const previous = document.createElement("small");
    previous.textContent = `Previous: ${block.previousHash === "GENESIS" ? "GENESIS" : block.previousHash.slice(0, 16) + "…"}`;
    card.append(title,data,hash,previous);
    output.appendChild(card);
  });
}
async function addSampleBlock() {
  if (chainBusy) return;
  const input = get("blockData");
  const data = input.value.trim();
  if (!data) { get("blockchainOutput").textContent = "Enter some sample information first."; return; }
  chainBusy = true;
  sampleChain.push({data});
  await rebuildSampleChain();
  input.value = "";
  chainBusy = false;
}
get("addBlock")?.addEventListener("click", addSampleBlock);
get("tamperBlock")?.addEventListener("click", () => {
  if (sampleChain.length < 2) {
    get("blockchainOutput").textContent = "Add at least two blocks before testing a change.";
    return;
  }
  sampleChain[1].data += " [CHANGED]";
  get("blockchainOutput").innerHTML = '<p class="chain-warning">Block 2 was changed. Select “Check the chain” to see whether the links still match.</p>' +
    sampleChain.map((b,i)=>`<div class="chain-block"><strong>BLOCK ${i+1}</strong><p></p><code>Stored hash: ${b.hash ? b.hash.slice(0,20)+"…" : "not calculated"}</code></div>`).join("");
  [...get("blockchainOutput").querySelectorAll(".chain-block p")].forEach((p,i)=>p.textContent=sampleChain[i].data);
});
get("verifyChain")?.addEventListener("click", async () => {
  if (!sampleChain.length) { get("blockchainOutput").textContent = "Add a block first."; return; }
  let previous = "GENESIS", valid = true;
  for (let i=0;i<sampleChain.length;i++) {
    const expected = await createHash(`${i}|${sampleChain[i].data}|${previous}`);
    if (sampleChain[i].hash !== expected || sampleChain[i].previousHash !== previous) valid = false;
    previous = sampleChain[i].hash || expected;
  }
  const result = document.createElement("p");
  result.className = valid ? "chain-valid" : "chain-warning";
  result.textContent = valid ? "Chain check passed. All sample links match." : "Chain check failed. The information or links no longer match. Rebuild the sample chain by adding fresh blocks after reloading the page.";
  get("blockchainOutput").prepend(result);
});

/* SHA-256 laboratory */
get("makeHash")?.addEventListener("click", async () => {
  const button = get("makeHash"), output = get("hashOutput");
  button.disabled = true; output.textContent = "Creating hash…";
  try { output.textContent = await createHash(get("hashInput").value); }
  catch { output.textContent = "Unable to create a hash. Open this page using HTTPS."; }
  finally { button.disabled = false; }
});

/* Fictional transaction journey */
get("runTransaction")?.addEventListener("click", async () => {
  const amount = Number(get("txAmount").value);
  const steps = [...get("transactionSteps").querySelectorAll("li")];
  if (!Number.isFinite(amount) || amount <= 0) {
    get("transactionSteps").innerHTML = "<li>Enter a valid sample amount greater than zero.</li>";
    return;
  }
  const labels = [
    `Sample transaction: ${amount.toFixed(8)} BTC (not sent)`,
    "A wallet prepares the transaction (fictional)",
    "Network nodes check the transaction rules",
    "A miner includes the valid transaction in a sample block",
    "Additional blocks provide more confirmations"
  ];
  steps.forEach((step,i)=>{step.textContent=labels[i];step.classList.remove("step-active","step-done");});
  for (let i=0;i<steps.length;i++) {
    steps[i].classList.add("step-active");
    await wait(650);
    steps[i].classList.remove("step-active");steps[i].classList.add("step-done");
  }
});

/* Fee and halving learning calculators */
function calculateTransactionFee() {
  const size = Number(get("txSize").value), rate = Number(get("feeRate").value);
  get("txFeeResult").textContent = Number.isFinite(size)&&size>0&&Number.isFinite(rate)&&rate>=0
    ? formatNumber(Math.ceil(size*rate),0)+" sats" : "Check your inputs";
}
["txSize","feeRate"].forEach(id=>get(id)?.addEventListener("input",calculateTransactionFee));
function calculateReward() {
  const era = Number(get("halvingEra").value);
  get("rewardResult").textContent = Number.isInteger(era)&&era>=0&&era<=6 ? (50/Math.pow(2,era))+" BTC" : "Check selection";
}
get("halvingEra")?.addEventListener("change",calculateReward);

/* Live public Bitcoin network information from mempool.space. */
const NETWORK_API = "https://mempool.space/api";
function compactNumber(value) {
  if (!Number.isFinite(Number(value))) return "Unavailable";
  const n = Number(value);
  if (n >= 1e18) return (n/1e18).toFixed(2)+" EH/s";
  if (n >= 1e15) return (n/1e15).toFixed(2)+" PH/s";
  if (n >= 1e12) return (n/1e12).toFixed(2)+" TH/s";
  return formatNumber(n,2);
}
async function fetchNetworkData() {
  const status = get("networkStatus");
  const button = get("refreshNetwork");
  if (!status || button.disabled) return;
  button.disabled = true;
  status.textContent = "Loading public network data…";
  const endpoints = [
    ["height", `${NETWORK_API}/blocks/tip/height`],
    ["difficulty", `${NETWORK_API}/v1/difficulty-adjustment`],
    ["hashrate", `${NETWORK_API}/v1/mining/hashrate/1m`],
    ["fees", `${NETWORK_API}/v1/fees/recommended`],
    ["mempool", `${NETWORK_API}/mempool`]
  ];
  try {
    const results = await Promise.allSettled(endpoints.map(async ([key,url]) => {
      const response = await fetch(url, {headers:{Accept:"application/json"}, cache:"no-store"});
      if (!response.ok) throw new Error(`${key} request failed`);
      return [key, await response.json().catch(async()=>await response.text())];
    }));
    const data = {};
    results.forEach(result=>{if(result.status==="fulfilled")data[result.value[0]]=result.value[1];});
    if (data.height !== undefined) get("networkHeight").textContent = formatNumber(Number(data.height),0);
    if (data.difficulty && typeof data.difficulty==="object") {
      const diff = data.difficulty.difficulty;
      get("networkDifficulty").textContent = Number.isFinite(Number(diff)) ? Number(diff).toExponential(3) : "Unavailable";
    }
    if (data.hashrate && typeof data.hashrate === "object") {
      const hashrate = data.hashrate.currentHashrate;
      get("networkHashrate").textContent = Number.isFinite(Number(hashrate)) ? compactNumber(Number(hashrate)) : "Unavailable";
    }
    if (data.fees && typeof data.fees==="object") {
      const fee = data.fees.fastestFee;
      get("networkFee").textContent = Number.isFinite(Number(fee)) ? `${fee} sat/vB` : "Unavailable";
    }
    if (data.mempool && typeof data.mempool==="object") {
      const count = data.mempool.count;
      get("networkMempool").textContent = Number.isFinite(Number(count)) ? formatNumber(Number(count),0) : "Unavailable";
    }
    const good = results.filter(r=>r.status==="fulfilled").length;
    status.textContent = good===endpoints.length ? "Network data updated successfully." : `Some data is unavailable (${good} of ${endpoints.length} sources responded). Try again later.`;
    get("networkUpdated").textContent = new Date().toLocaleString();
  } catch (error) {
    console.warn("MineX network data could not be loaded:",error);
    status.textContent = "Live data could not be loaded. Check your connection and try again.";
  } finally {
    button.disabled = false;
  }
}
get("refreshNetwork")?.addEventListener("click",fetchNetworkData);

/* Run initial values after all controls are present. */
calculateTransactionFee();
calculateReward();
rebuildSampleChain().catch(error=>console.warn("Blockchain demo unavailable:",error));
fetchNetworkData();


/* =========================================================
   MineX 2.2 — Knowledge Centre, Safety Training, Dashboard,
   Downloads and Sharing. All progress remains on-device.
   ========================================================= */
const minexArticles = [
 {id:"bitcoin-basics",category:"Bitcoin basics",title:"What is Bitcoin?",summary:"A simple introduction to Bitcoin, what it does and how people use it.",read:"5 min",body:`<h3>Bitcoin in simple words</h3><p>Bitcoin is a digital asset that people can send to one another over the internet. It does not depend on one company or bank operating the Bitcoin network. Instead, computers around the world follow shared rules.</p><h3>Who created it?</h3><p>Bitcoin was introduced in a 2008 paper published under the name Satoshi Nakamoto. The network started in 2009. The real-world identity behind that name has not been publicly confirmed.</p><h3>How is it different from ordinary money?</h3><p>Many national currencies are issued and managed by central banks. Bitcoin has a public set of rules, a limited maximum supply of 21 million bitcoin units, and no single central operator.</p><h3>Can Bitcoin price go down?</h3><p>Yes. Its market price can rise or fall sharply. Learning how the technology works does not remove financial risk.</p><h3>Remember</h3><ul><li>Bitcoin is digital and can be sent over the internet.</li><li>Its network is maintained by many independent participants.</li><li>Bitcoin is not a guaranteed way to make money.</li></ul>`},
 {id:"blockchain-basics",category:"Blockchain",title:"What is a blockchain?",summary:"Understand blocks, records, hashes and why the chain is difficult to change.",read:"6 min",body:`<h3>A shared record book</h3><p>A blockchain is a type of digital record book. Information is grouped into blocks. Each block refers to the block before it, helping form a connected history.</p><h3>What is inside a block?</h3><p>In Bitcoin, a block contains transaction data and other information needed by the network. A block header includes a reference to the previous block and a hash.</p><h3>What is a hash?</h3><p>A hash is a fixed-length digital fingerprint created from information. If the input changes, the resulting hash normally changes too.</p><h3>Why is it hard to rewrite?</h3><p>Changing old Bitcoin block information would change its hash and affect later links. Bitcoin's proof-of-work rules make rewriting accepted history require substantial computing work.</p><h3>Remember</h3><p>A blockchain is not automatically trustworthy just because it uses the word blockchain. The rules, software, participants and use case matter.</p>`},
 {id:"bitcoin-mining",category:"Mining",title:"What is Bitcoin mining?",summary:"Learn how miners help order transactions and compete to add blocks.",read:"7 min",body:`<h3>Mining is a network process</h3><p>Bitcoin mining is the process of using computing power to search for a block header hash that meets the network target. Miners assemble candidate blocks containing transactions.</p><h3>Why does Bitcoin use mining?</h3><p>Mining is part of Bitcoin's proof-of-work system. It helps the network agree on the order of blocks and makes changing past records costly.</p><h3>Do miners receive rewards?</h3><p>A miner who produces an accepted block may receive the block subsidy and transaction fees included in that block, according to the protocol rules.</p><h3>Does mining guarantee profit?</h3><p>No. Equipment cost, electricity, competition, pool fees, market prices and operating conditions all matter. Mining can lose money.</p><h3>Remember</h3><p>MineX's mining simulator is a small browser demonstration. It does not mine real Bitcoin.</p>`},
 {id:"wallets-explained",category:"Wallets and safety",title:"How do Bitcoin wallets work?",summary:"Learn the difference between a wallet, address, private key and recovery phrase.",read:"8 min",body:`<h3>A wallet manages keys</h3><p>A Bitcoin wallet is software or a device that helps you manage the keys used to receive and spend bitcoin. The bitcoin itself is recorded on the blockchain, not stored as files inside the wallet.</p><h3>What is an address?</h3><p>A receiving address is information you can share so someone can send bitcoin to you. Addresses can be used only in compatible networks and formats.</p><h3>What is a private key?</h3><p>A private key is secret information that can authorise spending. Anyone who obtains the relevant private key may be able to control the funds.</p><h3>What is a recovery phrase?</h3><p>Many wallets show a recovery phrase that can restore access to wallet keys. Anyone who gets it may be able to take the funds. Never share it with support agents or websites.</p><h3>Remember</h3><p>MineX does not provide a wallet and will never ask you to enter a real recovery phrase.</p>`},
 {id:"recovery-phrase",category:"Wallets and safety",title:"How to protect a recovery phrase",summary:"Safe storage habits and common mistakes to avoid.",read:"5 min",body:`<h3>Keep it secret</h3><p>Never type your recovery phrase into a website, message, form or social media chat. Do not send it to someone claiming to be customer support.</p><h3>Keep a safe backup</h3><p>Follow the wallet maker's instructions. Consider a durable offline backup stored in a secure place that only you can access. Protect it from theft, fire, water and accidental loss.</p><h3>Avoid digital copies</h3><p>Photos, screenshots, cloud notes and email drafts can expose the phrase if an account or device is compromised.</p><h3>Do not test with real secrets</h3><p>Never use your real recovery phrase in a learning quiz or demonstration. MineX does not need it.</p><h3>Remember</h3><p>If someone asks for your recovery phrase, stop. It is a serious warning sign.</p>`},
 {id:"transactions",category:"Network and payments",title:"How a Bitcoin transaction works",summary:"Follow a transaction from wallet creation to network confirmation.",read:"6 min",body:`<h3>1. Create the transaction</h3><p>A wallet prepares a transaction using the sender's selected coins, recipient details and fee settings.</p><h3>2. Sign it</h3><p>The wallet uses the required private keys to create a digital signature. A signature proves authorisation without revealing the private key.</p><h3>3. Share it with the network</h3><p>The transaction is broadcast to Bitcoin nodes. Nodes check whether it follows the rules.</p><h3>4. Wait for a block</h3><p>A miner may include the transaction in a block. Once that block is accepted, the transaction has one confirmation.</p><h3>5. More confirmations</h3><p>Each later block adds another confirmation. The level of confirmation needed depends on the situation and risk.</p>`},
 {id:"fees",category:"Network and payments",title:"What are Bitcoin transaction fees?",summary:"Understand satoshis per virtual byte and why fees can change.",read:"5 min",body:`<h3>Why are there fees?</h3><p>Bitcoin transactions compete for limited block space. Users attach fees to encourage miners to include their transactions.</p><h3>What is sat/vB?</h3><p>Fee rate is commonly described in satoshis per virtual byte (sat/vB). A rough fee estimate is transaction size in vbytes multiplied by the chosen fee rate.</p><h3>Why do fees change?</h3><p>When many people want to use the network, competition for block space can increase. Fee estimates can change quickly.</p><h3>Remember</h3><p>A calculator gives an estimate, not a promise of confirmation time. Check current network conditions before making a real transaction.</p>`},
 {id:"nodes",category:"Blockchain",title:"What is a Bitcoin node?",summary:"Discover how nodes independently check Bitcoin rules.",read:"5 min",body:`<h3>Computers that check the rules</h3><p>A Bitcoin node runs software that receives and checks transactions and blocks according to the rules it follows.</p><h3>What is a full node?</h3><p>A full node independently verifies blocks and transactions against its consensus rules. This helps its operator check the network rather than relying only on another service.</p><h3>Are nodes miners?</h3><p>No. Mining and running a node are different roles. A person can run a node without mining.</p><h3>Remember</h3><p>Nodes help distribute information and enforce rules, while miners perform proof-of-work and propose blocks.</p>`},
 {id:"scams",category:"Privacy and scams",title:"Common Bitcoin scams and warning signs",summary:"Recognise fake support, giveaway, investment and recovery scams.",read:"7 min",body:`<h3>Guaranteed profit promises</h3><p>Be suspicious of anyone promising fixed or guaranteed returns from Bitcoin. Prices and outcomes are uncertain.</p><h3>Fake support agents</h3><p>A scammer may contact you and ask for your password, private key, recovery phrase or remote access. Genuine support should not need your recovery phrase.</p><h3>Giveaway scams</h3><p>Messages may promise to send back more bitcoin if you send some first. Do not send money to claim a supposed prize.</p><h3>Urgent threats</h3><p>Scammers may pressure you to act quickly, keep secrets or pay a fee to unlock funds. Pause and verify independently.</p><h3>Remember</h3><p>Never share wallet secrets, PINs, passwords or OTPs. If you suspect a scam, stop communicating and seek trusted help.</p>`},
 {id:"privacy",category:"Privacy and scams",title:"Bitcoin privacy: what beginners should know",summary:"Understand public addresses, transaction history and privacy limits.",read:"6 min",body:`<h3>Bitcoin is not automatically private</h3><p>Bitcoin transaction information is public on the blockchain. People can inspect transaction histories and amounts, although an address does not automatically display a person's real name.</p><h3>Addresses can be linked</h3><p>If an address is connected to your identity, other transactions involving it may reveal information about your activity.</p><h3>Use caution</h3><p>Think before posting addresses publicly. Be careful with websites and services that ask for personal information. Understand the privacy practices of any wallet or exchange you use.</p><h3>Remember</h3><p>Do not assume that a public blockchain transaction is confidential.</p>`},
 {id:"lightning",category:"Network and payments",title:"What is the Lightning Network?",summary:"A beginner introduction to Bitcoin's payment layer.",read:"5 min",body:`<h3>A payment layer</h3><p>The Lightning Network is a system built on top of Bitcoin. It is designed to support faster payments, often with lower fees for suitable transactions.</p><h3>How does it work?</h3><p>Participants can open payment channels and exchange signed updates. The Bitcoin blockchain is used for important on-chain operations, such as opening or closing channels.</p><h3>Is it the same as Bitcoin's main chain?</h3><p>No. Lightning is a separate layer that interacts with Bitcoin. Wallets, routing, liquidity and fees can affect how it works.</p><h3>Remember</h3><p>Learn how a Lightning wallet works before sending real funds.</p>`},
 {id:"halving",category:"Mining",title:"What is a Bitcoin halving?",summary:"Learn why the block subsidy reduces over time.",read:"5 min",body:`<h3>A programmed reduction</h3><p>Bitcoin's block subsidy is reduced by half every 210,000 blocks. This event is commonly called a halving.</p><h3>Why does it matter?</h3><p>The subsidy is the new bitcoin component of a miner's block reward. Halvings reduce the rate at which new bitcoin is issued.</p><h3>Do miners only receive the subsidy?</h3><p>No. A miner who produces an accepted block can also collect transaction fees included in that block.</p><h3>Remember</h3><p>Halving does not guarantee that Bitcoin's market price will rise. Market prices can move for many reasons.</p>`}
];

const articleGrid = get("articleGrid");
const savedArticleKey = "minex_saved_articles_v1";
function loadSavedArticles(){try{const v=JSON.parse(localStorage.getItem(savedArticleKey));return Array.isArray(v)?v.filter(id=>minexArticles.some(a=>a.id===id)):[]}catch{return []}}
let savedArticles=loadSavedArticles();
function saveArticleState(){try{localStorage.setItem(savedArticleKey,JSON.stringify(savedArticles))}catch{};refreshDashboardExtras()}
function renderArticles(){
 const query=(get("articleSearch").value||"").trim().toLowerCase(), category=get("articleCategory").value;
 const filtered=minexArticles.filter(a=>(category==="all"||a.category===category)&&`${a.title} ${a.summary} ${a.category} ${a.body}`.toLowerCase().includes(query));
 articleGrid.innerHTML="";
 filtered.forEach(article=>{
  const card=document.createElement("article");card.className="article-card";
  const label=document.createElement("span");label.textContent=article.category.toUpperCase()+" • "+article.read.toUpperCase();
  const title=document.createElement("h3");title.textContent=article.title;
  const summary=document.createElement("p");summary.textContent=article.summary;
  const actions=document.createElement("div");actions.className="article-actions";
  const read=document.createElement("a");read.href=`guides/${article.id}.html`;read.className="button button-orange";read.textContent="Read guide →";
  const save=document.createElement("button");save.type="button";save.className="button button-outline";save.textContent=savedArticles.includes(article.id)?"Saved ★":"Save guide ☆";
  save.setAttribute("aria-pressed",String(savedArticles.includes(article.id)));
  save.addEventListener("click",()=>{savedArticles=savedArticles.includes(article.id)?savedArticles.filter(x=>x!==article.id):[...savedArticles,article.id];saveArticleState();renderArticles()});
  actions.append(read,save);card.append(label,title,summary,actions);articleGrid.append(card);
 });
 get("articleCount").textContent=`${filtered.length} ${filtered.length===1?"guide":"guides"}`;
 get("knowledgeEmpty").hidden=filtered.length!==0;
}
get("articleSearch").addEventListener("input",renderArticles);
get("articleCategory").addEventListener("change",renderArticles);
function openArticle(article){
 get("modalLevel").textContent=article.category.toUpperCase()+" • "+article.read.toUpperCase();
 get("modalTitle").textContent=article.title;get("modalBody").innerHTML=article.body;
 get("completeLesson").hidden=true;
 get("closeLesson").textContent="Close guide";
 get("lessonModal").classList.add("open");get("lessonModal").setAttribute("aria-hidden","false");
 document.body.style.overflow="hidden";get("closeModal").focus();
}
const originalCloseLessonModal=closeLessonModal;
function closeContentModal(){originalCloseLessonModal();get("completeLesson").hidden=false;get("closeLesson").textContent="Close lesson"}
get("closeModal").removeEventListener("click",closeLessonModal);
get("closeModal").addEventListener("click",closeContentModal);
get("closeLesson").removeEventListener("click",closeLessonModal);
get("closeLesson").addEventListener("click",closeContentModal);
get("lessonModal").addEventListener("click",event=>{if(event.target===get("lessonModal"))closeContentModal()});

/* More useful dashboard information without accounts or a server. */
function refreshDashboardExtras(){
 get("savedArticleCount").textContent=savedArticles.length;
 const scores=(()=>{try{return JSON.parse(localStorage.getItem("minex_security_quiz_scores_v1"))||[]}catch{return []}})();
 get("quizBestScore").textContent=scores.length?`${Math.max(...scores)}/5`:"—";
 get("dashboardProgressLabel").textContent=`${completedLessons.length} of ${lessons.length} lessons`;
 const next=lessons.findIndex((_,i)=>!completedLessons.includes(i));
 get("dashboardNext").textContent=next<0?"Excellent work. You have completed all current Academy lessons. Explore the Knowledge Centre to keep learning.":`Suggested next step: Lesson ${next+1} — ${lessons[next].title}.`;
 const achievements=[];
 if(completedLessons.length>=1)achievements.push("First step");
 if(completedLessons.length>=5)achievements.push("Five lessons");
 if(completedLessons.length===lessons.length)achievements.push("Academy complete");
 if(savedArticles.length>=3)achievements.push("Curious reader");
 if(scores.some(s=>s===5))achievements.push("Safety expert");
 const row=get("achievementRow");row.innerHTML="";
 if(!achievements.length){const p=document.createElement("p");p.textContent="Your learning achievements will appear here as you make progress.";row.append(p)}
 achievements.forEach(name=>{const badge=document.createElement("span");badge.className="achievement-badge";badge.textContent="★ "+name;row.append(badge)});
}
const originalUpdateDashboard=updateDashboard;
updateDashboard=function(){originalUpdateDashboard();refreshDashboardExtras()};
get("exportProgress").addEventListener("click",()=>{
 const data={product:"MineX",exportedAt:new Date().toISOString(),completedLessons:completedLessons.map(i=>({number:i+1,title:lessons[i].title})),savedGuides:savedArticles,structuredCourseProgress:courseProgress,securityQuizScores:(()=>{try{return JSON.parse(localStorage.getItem("minex_security_quiz_scores_v1"))||[]}catch{return []}})(),note:"This file is a local backup of learning progress. Import is not currently supported."};
 const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
 const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="minex-learning-progress.json";a.click();URL.revokeObjectURL(url);
});

/* Wallet safety scenario quiz: answers are demonstrations, never request secrets. */
const safetyQuestions=[
 {q:"A person claiming to be wallet support asks you to send your 12-word recovery phrase. What should you do?",a:["Send it if their logo looks real","Never share it; stop and verify support independently","Post it in a private group"],correct:1,why:"A recovery phrase can give someone control of wallet funds. Real support should not need it."},
 {q:"A social media post promises to double any Bitcoin you send within ten minutes. What is the safest response?",a:["Send a small amount to test it","Share the offer with friends","Treat it as a scam warning and do not send funds"],correct:2,why:"Promises to multiply funds after you send first are a common giveaway scam pattern."},
 {q:"You are about to send Bitcoin. The address shown on the screen differs from the one you intended to use. What should you do?",a:["Stop and check the address using a trusted source","Send anyway because it is almost the same","Ask a stranger online to approve it"],correct:0,why:"A wrong address can send funds to the wrong destination. Stop and verify before approving."},
 {q:"A website says you must enter your recovery phrase to unlock a wallet account. What should you do?",a:["Enter it if the website uses a padlock icon","Do not enter it; leave the site and check the official wallet source","Try a few words first"],correct:1,why:"A padlock only means the connection is encrypted. It does not prove a website is genuine."},
 {q:"Someone pressures you to pay an extra fee to release a prize you supposedly won. What should you do?",a:["Pay quickly before the offer expires","Send your PIN so they can confirm you","Pause, do not pay, and verify the claim independently"],correct:2,why:"Pressure and upfront fees for unexpected prizes are strong scam warning signs."}
];
let safetyIndex=0,safetyScore=0,safetyAnswered=false;
function renderSafetyQuestion(){
 const item=safetyQuestions[safetyIndex];safetyAnswered=false;
 get("securityQuizProgress").textContent=`Question ${safetyIndex+1} of ${safetyQuestions.length}`;
 get("securityQuestion").textContent=item.q;get("securityFeedback").hidden=true;get("securityNext").disabled=true;
 const answers=get("securityAnswers");answers.innerHTML="";
 item.a.forEach((answer,i)=>{const button=document.createElement("button");button.type="button";button.className="safety-answer";button.textContent=answer;button.addEventListener("click",()=>answerSafety(i));answers.append(button)});
 get("securityNext").textContent=safetyIndex===safetyQuestions.length-1?"See my result":"Next question";
}
function answerSafety(choice){
 if(safetyAnswered)return;safetyAnswered=true;
 const item=safetyQuestions[safetyIndex],correct=choice===item.correct;if(correct)safetyScore++;
 [...get("securityAnswers").children].forEach((button,i)=>{button.disabled=true;if(i===item.correct)button.classList.add("answer-correct");else if(i===choice)button.classList.add("answer-wrong")});
 const feedback=get("securityFeedback");feedback.hidden=false;feedback.textContent=(correct?"Correct. ":"Not quite. ")+item.why;
 get("securityNext").disabled=false;
}
get("securityNext").addEventListener("click",()=>{
 if(!safetyAnswered)return;
 if(safetyIndex<safetyQuestions.length-1){safetyIndex++;renderSafetyQuestion();return}
 const score=safetyScore;let scores=[];try{scores=JSON.parse(localStorage.getItem("minex_security_quiz_scores_v1"))||[]}catch{}
 scores.push(score);try{localStorage.setItem("minex_security_quiz_scores_v1",JSON.stringify(scores.slice(-30)))}catch{}
 get("securityQuiz").hidden=true;get("securityResult").hidden=false;
 get("securityResult").textContent=`You scored ${score} out of 5. ${score===5?"Excellent — you recognised every safety warning.":score>=3?"Good work. Review the explanations and practise again.":"Keep learning. Read the wallet and scam guides, then try again."}`;
 get("restartSecurityQuiz").hidden=false;refreshDashboardExtras();
});
get("restartSecurityQuiz").addEventListener("click",()=>{safetyIndex=0;safetyScore=0;get("securityQuiz").hidden=false;get("securityResult").hidden=true;get("restartSecurityQuiz").hidden=true;renderSafetyQuestion()});

/* Share using the phone's native share sheet when available, with copy fallback. */
async function shareMineX(){
 const shareData={title:"MineX — Learn Today. Understand Tomorrow.",text:"Learn Bitcoin, blockchain and digital safety in simple English with free lessons and interactive activities.",url:"https://lifesaverhub.github.io/MineX/"};
 const status=get("shareStatus");
 try{
  if(navigator.share){await navigator.share(shareData);status.textContent="Share options opened."}
  else if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(shareData.url);status.textContent="MineX website link copied. You can now paste and share it."}
  else{window.prompt("Copy and share the MineX website link:",shareData.url);status.textContent="Copy the website link to share MineX."}
 }catch(error){if(error.name!=="AbortError")status.textContent="Sharing is not available right now. Copy the website address from your browser."}
 status.classList.add("visible");setTimeout(()=>status.classList.remove("visible"),4500);
}
get("shareSite").addEventListener("click",shareMineX);
get("footerShare").addEventListener("click",shareMineX);

renderArticles();renderSafetyQuestion();refreshDashboardExtras();


/* =========================================================
   MineX Global Learning Platform — courses, languages,
   completion awards and educator resources.
   ========================================================= */
const globalCourseContent = {
 en: {
  ui:{title:"Learn through structured courses.",intro:"Choose a course, complete its lessons, pass the final knowledge check and earn a MineX Course Completion Award.",language:"Choose English, French, Spanish or Swahili from the language menu. Course content is available in the selected language.",open:"Open course",continue:"Continue course",lessons:"lessons",complete:"Complete",mark:"Mark lesson complete",marked:"Lesson completed ✓",next:"Next lesson →",quiz:"Final knowledge check",quizIntro:"Answer all questions. You need at least 2 correct answers out of 3 to pass.",check:"Check my answers",award:"You earned a MineX Course Completion Award.",awardDesc:"Enter the learner's name to prepare a printable award.",prepare:"Prepare my completion award",passed:"You passed the course knowledge check.",failed:"You need at least 2 correct answers. Review the lessons and try again.",finish:"Course complete",close:"Close course",progress:"lessons complete",name:"Learner name",namePlaceholder:"Enter the learner's name",awardNote:"This is a MineX educational completion award only. It is not an accredited qualification, professional licence, academic credit or proof of identity. Course progress is stored on this device and is not independently verified by MineX."},
  courses:[
   {id:"bitcoin-foundations",title:"Bitcoin Foundations",description:"Understand digital money, Bitcoin and the basics of the network.",level:"BEGINNER",duration:"45–60 minutes",lessons:[
    ["What is digital money?","Digital money is value represented and used electronically. People can use it to pay, save or transfer value through digital systems. A digital payment system needs rules for recording who can spend and how transfers are checked.","Think of a mobile money transfer. The money moves as a digital record, even though you do not hand over physical notes. Different digital systems use different operators and rules."],
    ["What is Bitcoin?","Bitcoin is a digital asset and payment network introduced under the name Satoshi Nakamoto. The network began in 2009 and is maintained by participants running software that follows shared rules.","Bitcoin does not have one central operator. Its protocol limits the total supply to 21 million bitcoin units. Its market price can change sharply, so learning about Bitcoin does not make it a safe investment."],
    ["Addresses and transactions","A Bitcoin address is information that can be shared to receive a payment. A transaction records the movement of bitcoin from one set of spendable outputs to another.","Before sending, check the address, amount and network. Bitcoin transactions are generally difficult to reverse. Never send funds because someone pressures you or promises guaranteed returns."]
   ],quiz:[
    ["What is Bitcoin? ",["A digital asset and payment network","A government bank account","A guaranteed way to earn money"],0,"Bitcoin is a digital asset and payment network. It does not guarantee income."],
    ["Who controls Bitcoin through one central office?",["One company","No single central operator; participants follow shared rules","A single bank"],1,"Bitcoin is maintained by a distributed network of participants."],
    ["What should you check before sending bitcoin?",["Only the sender's profile picture","The address, amount and network","Nothing, because payments reverse automatically"],1,"Always check the destination details. Transactions are generally difficult to reverse."]
   ]},
   {id:"blockchain-and-mining",title:"Blockchain and Mining",description:"Explore blocks, hashes, nodes, mining and proof of work.",level:"INTERMEDIATE",duration:"50–65 minutes",lessons:[
    ["How a blockchain works","A blockchain is a connected record of data grouped into blocks. In Bitcoin, blocks contain transaction data and a reference to the previous block.","Each block links to earlier history. This structure helps make changes to old records detectable, but the security also depends on the network's rules and proof-of-work system."],
    ["Hashes and proof of work","A hash is a fixed-length digital fingerprint made from data. Bitcoin mining repeatedly hashes block-header information while trying to find a result below the current network target.","Proof of work makes block creation require computational effort. A tiny change to the input normally creates a very different hash. A hash is not encryption."],
    ["Miners and nodes","Miners compete to propose blocks using proof of work. Nodes independently check transactions and blocks against the Bitcoin rules they run.","Mining and running a node are different jobs. A person can run a node without mining. Mining uses electricity and equipment and does not guarantee profit."]
   ],quiz:[
    ["What is a hash?",["A digital fingerprint of data","A bank password","A physical coin"],0,"A hash is a fixed-length digital fingerprint created from data."],
    ["What does proof of work require?",["A social media account","Computational work to propose a block","A payment to MineX"],1,"Bitcoin miners perform computational work to find a valid block hash."],
    ["Must a Bitcoin node also mine?",["Yes, always","No, nodes and miners have different roles","Only on weekends"],1,"A node can verify and share network data without mining."]
   ]}
  ]
 },
 fr:{
  ui:{title:"Apprenez avec des cours structurés.",intro:"Choisissez un cours, terminez les leçons, réussissez le test final et obtenez une attestation de fin de cours MineX.",language:"Choisissez l’anglais, le français, l’espagnol ou le swahili dans le menu des langues.",open:"Ouvrir le cours",continue:"Continuer le cours",lessons:"leçons",complete:"Terminé",mark:"Marquer la leçon comme terminée",marked:"Leçon terminée ✓",next:"Leçon suivante →",quiz:"Test final des connaissances",quizIntro:"Répondez aux questions. Il faut au moins 2 bonnes réponses sur 3 pour réussir.",check:"Vérifier mes réponses",award:"Vous avez obtenu une attestation de fin de cours MineX.",awardDesc:"Saisissez le nom de l’apprenant pour préparer une attestation à imprimer.",prepare:"Préparer mon attestation",passed:"Vous avez réussi le test final.",failed:"Il faut au moins 2 bonnes réponses. Revoyez les leçons et réessayez.",finish:"Cours terminé",close:"Fermer le cours",progress:"leçons terminées",name:"Nom de l’apprenant",namePlaceholder:"Saisissez le nom de l’apprenant",awardNote:"Cette attestation confirme uniquement la fin d’un cours éducatif MineX. Ce n’est pas un diplôme accrédité, une licence professionnelle, un crédit universitaire ou une preuve d’identité. La progression est enregistrée sur cet appareil et n’est pas vérifiée indépendamment par MineX."},
  courses:[
   {id:"bitcoin-foundations",title:"Les bases du Bitcoin",description:"Comprendre la monnaie numérique, le Bitcoin et les bases du réseau.",level:"DÉBUTANT",duration:"45 à 60 minutes",lessons:[
    ["Qu’est-ce que la monnaie numérique ?","La monnaie numérique est une valeur représentée et utilisée sous forme électronique. Elle peut servir à payer, épargner ou transférer de la valeur par des systèmes numériques.","Pensez à un transfert d’argent mobile. L’argent est déplacé sous forme d’un enregistrement numérique, même si vous ne remettez pas de billets. Chaque système a ses propres règles."],
    ["Qu’est-ce que le Bitcoin ?","Le Bitcoin est un actif numérique et un réseau de paiement présenté sous le nom de Satoshi Nakamoto. Le réseau a commencé en 2009 et fonctionne grâce à des participants qui suivent des règles communes.","Le Bitcoin n’a pas d’opérateur central unique. Son protocole limite l’offre totale à 21 millions d’unités. Son prix peut beaucoup varier : apprendre son fonctionnement ne rend pas un investissement sans risque."],
    ["Adresses et transactions","Une adresse Bitcoin est une information que l’on peut partager pour recevoir un paiement. Une transaction enregistre le transfert de bitcoins.","Avant un envoi, vérifiez l’adresse, le montant et le réseau. Les transactions Bitcoin sont généralement difficiles à annuler. N’envoyez jamais de fonds sous la pression d’une personne."]
   ],quiz:[
    ["Qu’est-ce que le Bitcoin ?",["Un actif numérique et un réseau de paiement","Un compte bancaire public","Un revenu garanti"],0,"Le Bitcoin est un actif numérique et un réseau de paiement. Il ne garantit aucun revenu."],
    ["Qui contrôle le Bitcoin depuis un bureau central ?",["Une entreprise unique","Aucun opérateur central unique ; les participants suivent des règles communes","Une seule banque"],1,"Le réseau Bitcoin est maintenu par des participants répartis."],
    ["Que faut-il vérifier avant un envoi ?",["La photo du profil","L’adresse, le montant et le réseau","Rien, car les paiements sont toujours annulés"],1,"Vérifiez les informations de destination. Les transactions sont généralement difficiles à annuler."]
   ]},
   {id:"blockchain-and-mining",title:"Blockchain et minage",description:"Découvrir les blocs, les empreintes numériques, les nœuds et le minage.",level:"INTERMÉDIAIRE",duration:"50 à 65 minutes",lessons:[
    ["Comment fonctionne une blockchain","Une blockchain est un registre de données connecté et organisé en blocs. Dans Bitcoin, les blocs contiennent des transactions et une référence au bloc précédent.","Chaque bloc est lié à l’historique précédent. Cela aide à détecter les modifications des anciens enregistrements. La sécurité dépend aussi des règles du réseau et de la preuve de travail."],
    ["Empreintes numériques et preuve de travail","Une empreinte numérique, ou hash, est un résultat de longueur fixe créé à partir de données. Le minage Bitcoin calcule de nombreuses empreintes pour trouver un résultat inférieur à la cible du réseau.","La preuve de travail exige un effort informatique pour proposer un bloc. Une petite modification des données produit normalement une empreinte très différente. Un hash n’est pas un chiffrement."],
    ["Mineurs et nœuds","Les mineurs utilisent la preuve de travail pour proposer des blocs. Les nœuds vérifient les transactions et les blocs selon les règles Bitcoin qu’ils appliquent.","Le minage et l’exploitation d’un nœud sont deux activités différentes. On peut exploiter un nœud sans miner. Le minage utilise du matériel et de l’électricité et ne garantit pas un bénéfice."]
   ],quiz:[
    ["Qu’est-ce qu’un hash ?",["Une empreinte numérique des données","Un mot de passe bancaire","Une pièce physique"],0,"Un hash est une empreinte numérique de longueur fixe créée à partir de données."],
    ["Que demande la preuve de travail ?",["Un compte de réseau social","Un travail informatique pour proposer un bloc","Un paiement à MineX"],1,"Les mineurs effectuent un travail informatique pour trouver un hash valide."],
    ["Un nœud Bitcoin doit-il miner ?",["Oui, toujours","Non, les nœuds et les mineurs ont des rôles différents","Seulement le week-end"],1,"Un nœud peut vérifier et partager les données sans miner."]
   ]}
  ]
 },
 es:{
  ui:{title:"Aprende con cursos estructurados.",intro:"Elige un curso, completa sus lecciones, supera la prueba final y consigue un Premio de Finalización de Curso de MineX.",language:"Elige inglés, francés, español o suajili en el menú de idiomas.",open:"Abrir curso",continue:"Continuar curso",lessons:"lecciones",complete:"Completado",mark:"Marcar lección como completada",marked:"Lección completada ✓",next:"Siguiente lección →",quiz:"Prueba final de conocimientos",quizIntro:"Responde todas las preguntas. Necesitas al menos 2 respuestas correctas de 3 para aprobar.",check:"Comprobar mis respuestas",award:"Has obtenido un Premio de Finalización de Curso de MineX.",awardDesc:"Escribe el nombre del estudiante para preparar un premio imprimible.",prepare:"Preparar mi premio",passed:"Has aprobado la prueba de conocimientos.",failed:"Necesitas al menos 2 respuestas correctas. Repasa las lecciones e inténtalo de nuevo.",finish:"Curso completado",close:"Cerrar curso",progress:"lecciones completadas",name:"Nombre del estudiante",namePlaceholder:"Escribe el nombre del estudiante",awardNote:"Este premio confirma únicamente la finalización de un curso educativo de MineX. No es una cualificación acreditada, licencia profesional, crédito académico ni prueba de identidad. El progreso se guarda en este dispositivo y MineX no lo verifica de forma independiente."},
  courses:[
   {id:"bitcoin-foundations",title:"Fundamentos de Bitcoin",description:"Comprende el dinero digital, Bitcoin y los conceptos básicos de la red.",level:"PRINCIPIANTE",duration:"45–60 minutos",lessons:[
    ["¿Qué es el dinero digital?","El dinero digital es un valor representado y utilizado electrónicamente. Las personas pueden usarlo para pagar, ahorrar o transferir valor mediante sistemas digitales.","Piensa en una transferencia de dinero móvil. El dinero se mueve como un registro digital, aunque no entregues billetes físicos. Cada sistema tiene sus propias reglas."],
    ["¿Qué es Bitcoin?","Bitcoin es un activo digital y una red de pagos presentada bajo el nombre de Satoshi Nakamoto. La red comenzó en 2009 y funciona gracias a participantes que siguen reglas compartidas.","Bitcoin no tiene un único operador central. Su protocolo limita la oferta total a 21 millones de unidades. Su precio puede cambiar mucho; aprender sobre Bitcoin no elimina los riesgos."],
    ["Direcciones y transacciones","Una dirección de Bitcoin es información que se puede compartir para recibir un pago. Una transacción registra el movimiento de bitcoin.","Antes de enviar, comprueba la dirección, la cantidad y la red. Las transacciones de Bitcoin suelen ser difíciles de revertir. No envíes fondos porque alguien te presione."]
   ],quiz:[
    ["¿Qué es Bitcoin?",["Un activo digital y una red de pagos","Una cuenta bancaria del gobierno","Una forma garantizada de ganar dinero"],0,"Bitcoin es un activo digital y una red de pagos. No garantiza ingresos."],
    ["¿Quién controla Bitcoin desde una oficina central?",["Una sola empresa","No hay un operador central único; los participantes siguen reglas compartidas","Un solo banco"],1,"Bitcoin se mantiene mediante una red distribuida de participantes."],
    ["¿Qué debes comprobar antes de enviar bitcoin?",["Solo la foto del perfil","La dirección, la cantidad y la red","Nada, porque los pagos se revierten automáticamente"],1,"Comprueba los datos del destino. Las transacciones suelen ser difíciles de revertir."]
   ]},
   {id:"blockchain-and-mining",title:"Blockchain y minería",description:"Explora bloques, hashes, nodos, minería y prueba de trabajo.",level:"INTERMEDIO",duration:"50–65 minutos",lessons:[
    ["Cómo funciona una blockchain","Una blockchain es un registro de datos conectado y agrupado en bloques. En Bitcoin, los bloques contienen datos de transacciones y una referencia al bloque anterior.","Cada bloque se conecta con el historial anterior. Esto ayuda a detectar cambios en registros antiguos. La seguridad también depende de las reglas de la red y de la prueba de trabajo."],
    ["Hashes y prueba de trabajo","Un hash es una huella digital de longitud fija creada a partir de datos. La minería de Bitcoin calcula muchos hashes para encontrar un resultado inferior al objetivo actual de la red.","La prueba de trabajo exige esfuerzo informático para proponer un bloque. Un pequeño cambio en los datos normalmente produce un hash muy diferente. Un hash no es cifrado."],
    ["Mineros y nodos","Los mineros compiten para proponer bloques mediante la prueba de trabajo. Los nodos comprueban las transacciones y los bloques según las reglas de Bitcoin.","Minar y ejecutar un nodo son tareas diferentes. Puedes ejecutar un nodo sin minar. La minería requiere equipos y electricidad y no garantiza beneficios."]
   ],quiz:[
    ["¿Qué es un hash?",["Una huella digital de los datos","Una contraseña bancaria","Una moneda física"],0,"Un hash es una huella digital de longitud fija creada a partir de datos."],
    ["¿Qué requiere la prueba de trabajo?",["Una cuenta de redes sociales","Trabajo informático para proponer un bloque","Un pago a MineX"],1,"Los mineros realizan trabajo informático para encontrar un hash válido."],
    ["¿Un nodo de Bitcoin también tiene que minar?",["Sí, siempre","No, los nodos y los mineros tienen funciones diferentes","Solo los fines de semana"],1,"Un nodo puede verificar y compartir datos sin minar."]
   ]}
  ]
 },
 sw:{
  ui:{title:"Jifunze kupitia kozi zilizopangwa.",intro:"Chagua kozi, kamilisha masomo yake, faulu jaribio la mwisho na upate Tuzo ya Kukamilisha Kozi ya MineX.",language:"Chagua Kiingereza, Kifaransa, Kihispania au Kiswahili kwenye menyu ya lugha.",open:"Fungua kozi",continue:"Endelea na kozi",lessons:"masomo",complete:"Imekamilika",mark:"Weka somo kuwa limekamilika",marked:"Somo limekamilika ✓",next:"Somo linalofuata →",quiz:"Jaribio la mwisho la maarifa",quizIntro:"Jibu maswali yote. Unahitaji angalau majibu 2 sahihi kati ya 3 ili ufaulu.",check:"Kagua majibu yangu",award:"Umepata Tuzo ya Kukamilisha Kozi ya MineX.",awardDesc:"Andika jina la mwanafunzi ili kuandaa tuzo ya kuchapisha.",prepare:"Andaa tuzo yangu",passed:"Umefaulu jaribio la maarifa.",failed:"Unahitaji angalau majibu 2 sahihi. Pitia masomo kisha ujaribu tena.",finish:"Kozi imekamilika",close:"Funga kozi",progress:"masomo yamekamilika",name:"Jina la mwanafunzi",namePlaceholder:"Andika jina la mwanafunzi",awardNote:"Tuzo hii inathibitisha kukamilika kwa kozi ya elimu ya MineX pekee. Si cheti cha taaluma kilichoidhinishwa, leseni ya kazi, alama za masomo au uthibitisho wa utambulisho. Maendeleo yanahifadhiwa kwenye kifaa hiki na hayathibitishwi kwa kujitegemea na MineX."},
  courses:[
   {id:"bitcoin-foundations",title:"Misingi ya Bitcoin",description:"Elewa fedha za kidijitali, Bitcoin na misingi ya mtandao.",level:"MWANZO",duration:"Dakika 45–60",lessons:[
    ["Fedha za kidijitali ni nini?","Fedha za kidijitali ni thamani inayowakilishwa na kutumiwa kwa njia ya kielektroniki. Watu wanaweza kuzitumia kulipa, kuweka akiba au kuhamisha thamani kupitia mifumo ya kidijitali.","Fikiria kuhusu kutuma pesa kwa simu. Pesa huhamishwa kama rekodi ya kidijitali hata kama hukukabidhi noti. Kila mfumo una sheria zake."],
    ["Bitcoin ni nini?","Bitcoin ni mali ya kidijitali na mtandao wa malipo ulioletwa kwa jina la Satoshi Nakamoto. Mtandao ulianza mwaka 2009 na huendeshwa na washiriki wanaofuata sheria za pamoja.","Bitcoin haina mwendeshaji mkuu mmoja. Itifaki yake inaweka kiwango cha juu cha vitengo milioni 21 vya bitcoin. Bei yake inaweza kubadilika sana; kujifunza hakufuti hatari za kifedha."],
    ["Anwani na miamala","Anwani ya Bitcoin ni taarifa inayoweza kushirikiwa ili kupokea malipo. Muamala huandika uhamisho wa bitcoin kutoka sehemu moja kwenda nyingine.","Kabla ya kutuma, hakiki anwani, kiasi na mtandao. Miamala ya Bitcoin kwa kawaida ni vigumu kuibatilisha. Usitume pesa kwa sababu mtu anakushinikiza."]
   ],quiz:[
    ["Bitcoin ni nini?",["Mali ya kidijitali na mtandao wa malipo","Akaunti ya benki ya serikali","Njia ya uhakika ya kupata pesa"],0,"Bitcoin ni mali ya kidijitali na mtandao wa malipo. Haihakikishi mapato."],
    ["Nani anadhibiti Bitcoin kupitia ofisi moja kuu?",["Kampuni moja","Hakuna mwendeshaji mkuu mmoja; washiriki hufuata sheria za pamoja","Benki moja"],1,"Bitcoin hudumishwa na mtandao uliosambazwa wa washiriki."],
    ["Unapaswa kukagua nini kabla ya kutuma bitcoin?",["Picha ya mtumaji pekee","Anwani, kiasi na mtandao","Hakuna, kwa sababu malipo hubatilishwa moja kwa moja"],1,"Kagua taarifa za mpokeaji. Miamala kwa kawaida ni vigumu kuibatilisha."]
   ]},
   {id:"blockchain-and-mining",title:"Blockchain na uchimbaji",description:"Jifunze kuhusu vitalu, hash, nodi, uchimbaji na uthibitisho wa kazi.",level:"KATI",duration:"Dakika 50–65",lessons:[
    ["Blockchain hufanyaje kazi?","Blockchain ni rekodi ya data iliyounganishwa na kupangwa katika vitalu. Kwenye Bitcoin, vitalu vina taarifa za miamala na rejea ya kitalu kilichotangulia.","Kila kitalu huunganishwa na historia iliyotangulia. Hii husaidia kugundua mabadiliko ya rekodi za zamani. Usalama pia hutegemea sheria za mtandao na mfumo wa uthibitisho wa kazi."],
    ["Hash na uthibitisho wa kazi","Hash ni alama ya kidijitali yenye urefu maalumu inayotengenezwa kutokana na data. Uchimbaji wa Bitcoin huhesabu hash nyingi ili kupata matokeo yaliyo chini ya lengo la sasa la mtandao.","Uthibitisho wa kazi huhitaji kompyuta kufanya kazi ili kupendekeza kitalu. Mabadiliko madogo ya data kwa kawaida hutengeneza hash tofauti sana. Hash si usimbaji fiche."],
    ["Wachimbaji na nodi","Wachimbaji hushindana kupendekeza vitalu kwa kutumia uthibitisho wa kazi. Nodi hukagua miamala na vitalu kulingana na sheria za Bitcoin wanazotumia.","Uchimbaji na kuendesha nodi ni kazi tofauti. Unaweza kuendesha nodi bila kuchimba. Uchimbaji hutumia vifaa na umeme na hauhakikishi faida."]
   ],quiz:[
    ["Hash ni nini?",["Alama ya kidijitali ya data","Nenosiri la benki","Sarafu halisi"],0,"Hash ni alama ya kidijitali yenye urefu maalumu inayotengenezwa kutokana na data."],
    ["Uthibitisho wa kazi huhitaji nini?",["Akaunti ya mitandao ya kijamii","Kazi ya kompyuta ili kupendekeza kitalu","Malipo kwa MineX"],1,"Wachimbaji hufanya kazi ya kompyuta kutafuta hash halali."],
    ["Je, nodi ya Bitcoin lazima ichimbe?",["Ndiyo, kila wakati","Hapana, nodi na wachimbaji wana majukumu tofauti","Mwishoni mwa wiki pekee"],1,"Nodi inaweza kuhakiki na kushiriki data bila kuchimba."]
   ]}
  ]
 }
};


const globalSafetyCourses = {
 en:{id:"digital-safety",title:"Digital Wallet Safety",description:"Practise protecting wallet access, spotting scams and making safer decisions.",level:"SAFETY",duration:"35–45 minutes",lessons:[
  ["Protecting wallet secrets","A recovery phrase and private key are secret. Someone who gets the relevant secret may be able to control funds. Never share them with a support agent, website or person who contacts you.","MineX does not need your real wallet information. Never enter a real recovery phrase into a learning tool, quiz or form."],
  ["Recognising scams","Scammers may promise guaranteed returns, offer to double your Bitcoin, pretend to be support staff or pressure you to pay an upfront fee.","Pause when a message creates urgency. Do not click suspicious links, install unknown apps or send money to claim a prize. Verify claims through a trusted source you find independently."],
  ["Safer transactions and devices","Before sending, check the recipient address, amount and network. Keep your device updated and use a strong screen lock. Download wallet software only from a source you have independently verified.","If a transaction detail changes unexpectedly, stop. A padlock icon does not prove a website is genuine. Never share your PIN, password or one-time code."]
 ],quiz:[
  ["What should you do if someone asks for your recovery phrase?",["Share it to prove ownership","Keep it secret and stop the conversation","Post it in a group"],1,"A recovery phrase must remain secret. Sharing it can put funds at risk."],
  ["A message promises to double the Bitcoin you send. What is safest?",["Send a small amount first","Treat it as a scam warning and do not send funds","Share it with friends"],1,"Promises to multiply funds after you send first are a common scam pattern."],
  ["A payment address looks different from the one you expected. What should you do?",["Stop and verify the address","Send anyway","Ask a stranger to approve it"],0,"Stop and verify the address and payment details before confirming."]
 ]},
 fr:{id:"digital-safety",title:"Sécurité des portefeuilles numériques",description:"Apprendre à protéger l’accès au portefeuille, repérer les arnaques et prendre de meilleures décisions.",level:"SÉCURITÉ",duration:"35 à 45 minutes",lessons:[
  ["Protéger les secrets du portefeuille","Une phrase de récupération et une clé privée sont secrètes. Une personne qui obtient ces informations peut prendre le contrôle des fonds. Ne les partagez jamais avec un agent d’assistance ou un site web.","MineX n’a pas besoin des informations de votre portefeuille. Ne saisissez jamais une vraie phrase de récupération dans un outil ou un formulaire d’apprentissage."],
  ["Reconnaître les arnaques","Les fraudeurs peuvent promettre des gains garantis, proposer de doubler vos bitcoins, se faire passer pour le support ou demander des frais à l’avance.","Méfiez-vous des messages qui vous pressent d’agir. Ne cliquez pas sur des liens suspects et ne payez pas pour réclamer un prétendu prix. Vérifiez les informations par une source fiable trouvée indépendamment."],
  ["Transactions et appareils plus sûrs","Avant un envoi, vérifiez l’adresse du destinataire, le montant et le réseau. Maintenez votre appareil à jour et utilisez un verrouillage solide.","Si un détail change de façon inattendue, arrêtez-vous. Le cadenas du navigateur ne prouve pas qu’un site est authentique. Ne partagez jamais votre code PIN, mot de passe ou code à usage unique."]
 ],quiz:[
  ["Que faire si quelqu’un demande votre phrase de récupération ?",["La partager pour prouver votre identité","La garder secrète et arrêter la conversation","La publier dans un groupe"],1,"La phrase de récupération doit rester secrète."],
  ["Un message promet de doubler les bitcoins envoyés. Que faire ?",["Envoyer une petite somme d’abord","Y voir un signe d’arnaque et ne rien envoyer","Le partager avec des amis"],1,"Les promesses de multiplier les fonds après un premier envoi sont souvent frauduleuses."],
  ["Une adresse de paiement semble différente de celle prévue. Que faire ?",["Arrêter et vérifier l’adresse","Envoyer quand même","Demander à un inconnu de confirmer"],0,"Vérifiez l’adresse et les détails avant de confirmer."]
 ]},
 es:{id:"digital-safety",title:"Seguridad de los monederos digitales",description:"Practica cómo proteger el acceso al monedero, detectar estafas y tomar decisiones más seguras.",level:"SEGURIDAD",duration:"35–45 minutos",lessons:[
  ["Proteger los secretos del monedero","La frase de recuperación y la clave privada son secretas. Quien consiga esos datos puede controlar los fondos. Nunca los compartas con personal de soporte, sitios web ni desconocidos.","MineX no necesita los datos reales de tu monedero. Nunca introduzcas una frase de recuperación real en una actividad, prueba o formulario de aprendizaje."],
  ["Reconocer las estafas","Los estafadores pueden prometer ganancias garantizadas, ofrecer duplicar tus bitcoins, hacerse pasar por soporte o presionarte para pagar una tarifa por adelantado.","Desconfía de los mensajes que te obligan a actuar rápido. No abras enlaces sospechosos ni envíes dinero para reclamar un supuesto premio. Verifica la información por tu cuenta."],
  ["Transacciones y dispositivos más seguros","Antes de enviar, comprueba la dirección del destinatario, la cantidad y la red. Mantén tu dispositivo actualizado y usa un bloqueo seguro.","Si un dato cambia inesperadamente, detente. El candado del navegador no demuestra que una web sea auténtica. Nunca compartas tu PIN, contraseña ni código de un solo uso."]
 ],quiz:[
  ["¿Qué debes hacer si alguien pide tu frase de recuperación?",["Compartirla para demostrar que eres el dueño","Mantenerla en secreto y detener la conversación","Publicarla en un grupo"],1,"La frase de recuperación debe mantenerse en secreto."],
  ["Un mensaje promete duplicar los bitcoins que envíes. ¿Qué es lo más seguro?",["Enviar primero una pequeña cantidad","Tratarlo como una señal de estafa y no enviar fondos","Compartirlo con amigos"],1,"Las promesas de multiplicar fondos después de un primer envío son una señal común de estafa."],
  ["La dirección de pago parece distinta de la esperada. ¿Qué haces?",["Detenerte y verificar la dirección","Enviar de todos modos","Pedir a un desconocido que la apruebe"],0,"Detente y verifica la dirección y los datos antes de confirmar."]
 ]},
 sw:{id:"digital-safety",title:"Usalama wa pochi za kidijitali",description:"Jifunze kulinda taarifa za pochi, kutambua ulaghai na kufanya maamuzi salama.",level:"USALAMA",duration:"Dakika 35–45",lessons:[
  ["Kulinda siri za pochi","Maneno ya kurejesha pochi na ufunguo binafsi ni siri. Mtu anayepata taarifa hizo anaweza kudhibiti fedha. Usizishiriki na mhudumu wa msaada, tovuti au mtu anayekutafuta.","MineX haihitaji taarifa halisi za pochi yako. Usiweke maneno halisi ya kurejesha pochi kwenye somo, jaribio au fomu ya mafunzo."],
  ["Kutambua ulaghai","Walaghai wanaweza kuahidi faida ya uhakika, kusema wataongeza Bitcoin yako mara mbili, kujifanya wahudumu wa msaada au kukushinikiza ulipe ada kwanza.","Kuwa makini na ujumbe unaokuhimiza kufanya haraka. Usibofye viungo vya kutiliwa shaka wala kutuma pesa ili kudai zawadi. Hakiki taarifa kupitia chanzo unachokiamini."],
  ["Miamala na vifaa salama zaidi","Kabla ya kutuma, hakiki anwani ya mpokeaji, kiasi na mtandao. Sasisha kifaa chako na tumia kufuli imara ya skrini.","Ikiwa taarifa ya muamala imebadilika bila kutarajia, simama. Alama ya kufuli kwenye kivinjari haithibitishi kuwa tovuti ni halisi. Usishiriki PIN, nenosiri au msimbo wa matumizi moja."]
 ],quiz:[
  ["Ufanye nini mtu akiomba maneno yako ya kurejesha pochi?",["Yashiriki kuthibitisha umiliki","Yafiche na ukatishe mazungumzo","Yachapishe kwenye kundi"],1,"Maneno ya kurejesha pochi lazima yabaki siri."],
  ["Ujumbe unaahidi kuongeza Bitcoin utakayotuma mara mbili. Nini salama?",["Tuma kiasi kidogo kwanza","Tambua kuwa ni ishara ya ulaghai na usitume pesa","Shiriki na marafiki"],1,"Ahadi za kuongeza fedha baada ya kutuma kwanza ni aina ya ulaghai."],
  ["Anwani ya malipo inaonekana tofauti na uliyotarajia. Ufanye nini?",["Simama na hakiki anwani","Tuma tu","Muulize mtu usiyemjua athibitishe"],0,"Simama na hakiki anwani na taarifa kabla ya kuthibitisha."]
 ]}
};

const COURSE_PROGRESS_KEY="minex_global_course_progress_v1";
const COURSE_LANGUAGE_KEY="minex_course_language_v1";
let selectedCourseLanguage=(["en","fr","es","sw"].includes(localStorage.getItem(COURSE_LANGUAGE_KEY))?localStorage.getItem(COURSE_LANGUAGE_KEY):"en");
let courseProgress={};
try{courseProgress=JSON.parse(localStorage.getItem(COURSE_PROGRESS_KEY))||{}}catch{courseProgress={}}
if(!courseProgress||typeof courseProgress!=="object"||Array.isArray(courseProgress))courseProgress={};
let activeGlobalCourse=null,activeGlobalLesson=0;
const languageSelect=get("languageSelect");
languageSelect.value=selectedCourseLanguage;
function courseDataForLanguage(){
 return [...globalCourseContent[selectedCourseLanguage].courses,globalSafetyCourses[selectedCourseLanguage]];
}
function courseState(courseId){
 const value=courseProgress[courseId];
 if(!value||typeof value!=="object")return {completed:[],quizScore:null};
 return {completed:Array.isArray(value.completed)?value.completed.filter(Number.isInteger):[],quizScore:Number.isInteger(value.quizScore)?value.quizScore:null};
}
function saveCourseProgress(){
 try{localStorage.setItem(COURSE_PROGRESS_KEY,JSON.stringify(courseProgress))}catch(error){console.warn("MineX could not save course progress.",error)}
 renderCourseCards();refreshDashboardExtras();
}
function escapeCourseText(value){
 return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function applyCourseLanguage(){
 const pack=globalCourseContent[selectedCourseLanguage],ui=pack.ui;
 get("globalLearningTitle").textContent=ui.title;
 get("globalLearningIntro").textContent=ui.intro;
 get("languageNote").textContent=ui.language+" The main website navigation and Knowledge Centre are currently in English.";
 get("global-learning").setAttribute("lang",selectedCourseLanguage);
 renderCourseCards();
 if(activeGlobalCourse){const current=courseDataForLanguage().find(c=>c.id===activeGlobalCourse);if(current)openGlobalCourse(activeGlobalCourse,activeGlobalLesson)}
}
function renderCourseCards(){
 const grid=get("courseGrid");grid.innerHTML="";
 courseDataForLanguage().forEach(course=>{
  const state=courseState(course.id),done=state.completed.length,passed=state.quizScore!==null&&state.quizScore>=2;
  const percent=Math.round(done/course.lessons.length*100);
  const card=document.createElement("article");card.className="global-course-card";
  const tag=document.createElement("span");tag.className="course-level-tag";tag.textContent=course.level+" • "+course.duration;
  const title=document.createElement("h3");title.textContent=course.title;
  const desc=document.createElement("p");desc.textContent=course.description;
  const progress=document.createElement("div");progress.className="course-card-progress";
  const label=document.createElement("span");label.textContent=`${done}/${course.lessons.length} ${globalCourseContent[selectedCourseLanguage].ui.lessons}`;
  const bar=document.createElement("div");bar.className="course-progress-track";const fill=document.createElement("div");fill.style.width=percent+"%";bar.append(fill);
  progress.append(label,bar);
  const status=document.createElement("span");status.className="course-card-status";status.textContent=passed?"✓ "+globalCourseContent[selectedCourseLanguage].ui.finish:(done===course.lessons.length?"Final test ready":"Self-paced learning");
  const open=document.createElement("button");open.type="button";open.className="button button-orange";open.textContent=done?globalCourseContent[selectedCourseLanguage].ui.continue:globalCourseContent[selectedCourseLanguage].ui.open;open.addEventListener("click",()=>openGlobalCourse(course.id,0));
  card.append(tag,title,desc,progress,status,open);grid.append(card);
 });
}
function openGlobalCourse(courseId,lessonIndex=0){
 const course=courseDataForLanguage().find(c=>c.id===courseId);if(!course)return;
 activeGlobalCourse=courseId;
 const ui=globalCourseContent[selectedCourseLanguage].ui,state=courseState(courseId);
 activeGlobalLesson=Math.max(0,Math.min(lessonIndex,course.lessons.length-1));
 get("courseWorkspace").hidden=false;
 get("courseLevel").textContent=course.level+" • "+course.duration;
 get("courseTitle").textContent=course.title;get("courseDescription").textContent=course.description;
 const done=state.completed.length,percent=Math.round(done/course.lessons.length*100);
 get("courseProgressText").textContent=`${done} of ${course.lessons.length} ${ui.progress}`;
 get("courseProgressPercent").textContent=percent+"%";get("courseProgressBar").style.width=percent+"%";
 const list=get("courseLessonList");list.innerHTML="";
 course.lessons.forEach((lesson,index)=>{
  const button=document.createElement("button");button.type="button";button.className="course-lesson-nav"+(index===activeGlobalLesson?" active":"")+(state.completed.includes(index)?" done":"");
  button.innerHTML=`<span>${state.completed.includes(index)?"✓":String(index+1).padStart(2,"0")}</span><strong>${escapeCourseText(lesson[0])}</strong>`;
  button.addEventListener("click",()=>openGlobalCourse(courseId,index));list.append(button);
 });
 const lesson=course.lessons[activeGlobalLesson];
 get("courseLessonNumber").textContent=`LESSON ${activeGlobalLesson+1} OF ${course.lessons.length}`;
 get("courseLessonTitle").textContent=lesson[0];
 get("courseLessonBody").innerHTML=`<h5>${escapeCourseText(lesson[0])}</h5><p>${escapeCourseText(lesson[1])}</p><h5>Example</h5><p>${escapeCourseText(lesson[2])}</p><div class="course-reflection"><strong>Think about it:</strong> Explain this idea in your own words before moving on.</div>`;
 const isDone=state.completed.includes(activeGlobalLesson);
 get("completeCourseLesson").textContent=isDone?ui.marked:ui.mark;
 get("completeCourseLesson").disabled=isDone;
 get("nextCourseLesson").textContent=activeGlobalLesson===course.lessons.length-1?ui.quiz:ui.next;
 get("courseQuizPanel").hidden=done!==course.lessons.length;
 get("courseAwardPanel").hidden=!(state.quizScore!==null&&state.quizScore>=2);
 get("courseQuizResult").textContent=state.quizScore!==null?(state.quizScore>=2?`${ui.passed} Score: ${state.quizScore}/3.`:`${ui.failed} Previous score: ${state.quizScore}/3.`):"";
 renderCourseQuiz(course);
 get("courseWorkspace").scrollIntoView({behavior:"smooth",block:"start"});
}
function renderCourseQuiz(course){
 const form=get("courseQuizForm");form.innerHTML="";
 course.quiz.forEach((question,index)=>{
  const fieldset=document.createElement("fieldset");fieldset.className="course-question";
  const legend=document.createElement("legend");legend.textContent=`${index+1}. ${question[0]}`;fieldset.append(legend);
  question[1].forEach((option,choice)=>{
   const label=document.createElement("label");label.className="course-choice";
   const input=document.createElement("input");input.type="radio";input.name=`course-question-${index}`;input.value=String(choice);input.required=true;
   const text=document.createElement("span");text.textContent=option;label.append(input,text);fieldset.append(label);
  });
  form.append(fieldset);
 });
 get("courseQuizHeading").textContent=globalCourseContent[selectedCourseLanguage].ui.quiz;
 get("courseQuizIntro").textContent=globalCourseContent[selectedCourseLanguage].ui.quizIntro;
 get("gradeCourseQuiz").textContent=globalCourseContent[selectedCourseLanguage].ui.check;
}
get("completeCourseLesson").addEventListener("click",()=>{
 if(!activeGlobalCourse)return;
 const course=courseDataForLanguage().find(c=>c.id===activeGlobalCourse),state=courseState(activeGlobalCourse);
 if(!state.completed.includes(activeGlobalLesson))state.completed.push(activeGlobalLesson);
 courseProgress[activeGlobalCourse]=state;saveCourseProgress();openGlobalCourse(activeGlobalCourse,activeGlobalLesson);
});
get("nextCourseLesson").addEventListener("click",()=>{
 if(!activeGlobalCourse)return;
 const course=courseDataForLanguage().find(c=>c.id===activeGlobalCourse);
 if(activeGlobalLesson<course.lessons.length-1)openGlobalCourse(activeGlobalCourse,activeGlobalLesson+1);
 else{get("courseQuizPanel").scrollIntoView({behavior:"smooth",block:"center"})}
});
get("gradeCourseQuiz").addEventListener("click",()=>{
 if(!activeGlobalCourse)return;
 const course=courseDataForLanguage().find(c=>c.id===activeGlobalCourse);
 const form=get("courseQuizForm");if(!form.reportValidity())return;
 let score=0;course.quiz.forEach((q,index)=>{const selected=form.querySelector(`input[name="course-question-${index}"]:checked`);if(selected&&Number(selected.value)===q[2])score++});
 const state=courseState(activeGlobalCourse);state.quizScore=score;courseProgress[activeGlobalCourse]=state;saveCourseProgress();
 const ui=globalCourseContent[selectedCourseLanguage].ui;
 get("courseQuizResult").textContent=score>=2?`${ui.passed} Score: ${score}/3.`:`${ui.failed} Score: ${score}/3.`;
 get("courseAwardPanel").hidden=score<2;
 if(score>=2)get("courseAwardPanel").scrollIntoView({behavior:"smooth",block:"center"});
});
get("closeCourse").addEventListener("click",()=>{get("courseWorkspace").hidden=true;activeGlobalCourse=null;get("global-learning").scrollIntoView({behavior:"smooth",block:"start"})});
languageSelect.addEventListener("change",()=>{
 selectedCourseLanguage=languageSelect.value;
 try{localStorage.setItem(COURSE_LANGUAGE_KEY,selectedCourseLanguage)}catch{}
 applyCourseLanguage();
});
get("makeCourseAward").addEventListener("click",()=>{
 if(!activeGlobalCourse)return;
 const name=get("learnerName").value.trim();if(!name){get("learnerName").focus();get("learnerName").setCustomValidity("Please enter the learner's name.");get("learnerName").reportValidity();get("learnerName").addEventListener("input",()=>get("learnerName").setCustomValidity(""),{once:true});return}
 const course=courseDataForLanguage().find(c=>c.id===activeGlobalCourse),state=courseState(activeGlobalCourse);
 if(state.completed.length!==course.lessons.length||state.quizScore<2)return;
 const ui=globalCourseContent[selectedCourseLanguage].ui;
 const safeName=escapeCourseText(name),safeCourse=escapeCourseText(course.title);
 const issued=new Date(),date=issued.toLocaleDateString(selectedCourseLanguage,{year:"numeric",month:"long",day:"numeric"});
 const awardId=`MX-${activeGlobalCourse.toUpperCase()}-${issued.getFullYear()}${String(issued.getMonth()+1).padStart(2,"0")}${String(issued.getDate()).padStart(2,"0")}-${String(issued.getTime()).slice(-6)}`;
 const win=window.open("","_blank");
 if(!win){alert("Your browser blocked the award window. Allow pop-ups for this website and try again.");return}
 const doc=`<!doctype html><html lang="${selectedCourseLanguage}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MineX Course Completion Award</title><style>
 @page{size:A4 landscape;margin:12mm}*{box-sizing:border-box}body{margin:0;font-family:Georgia,serif;background:#eef1f5;color:#172438}.award{width:100%;min-height:180mm;background:#fff;border:12px solid #172438;outline:3px solid #f7931a;outline-offset:-22px;padding:25mm 20mm;text-align:center;position:relative}.brand{font:900 22px Arial,sans-serif;letter-spacing:3px;color:#172438}.brand span{color:#f7931a}.kicker{font:700 11px Arial,sans-serif;letter-spacing:3px;color:#b36b11;margin-top:24px}.title{font-size:38px;margin:12px 0;color:#172438}.name{font-size:32px;color:#b36b11;border-bottom:1px solid #c9d1dc;display:inline-block;min-width:60%;padding:8px 22px;margin:15px}.course{font-size:25px;margin:12px 0}.body{font:15px/1.6 Arial,sans-serif;max-width:760px;margin:15px auto}.meta{display:flex;justify-content:space-around;gap:20px;margin-top:35px;font:12px Arial,sans-serif}.fine{font:10px/1.5 Arial,sans-serif;color:#536174;margin:25px auto 0;max-width:780px}.print{display:block;margin:20px auto;padding:12px 22px;background:#f7931a;border:0;border-radius:6px;font-weight:bold;cursor:pointer}@media print{body{background:#fff}.award{min-height:180mm}.print{display:none}}</style></head><body><main class="award"><div class="brand">Mine<span>X</span></div><div class="kicker">COURSE COMPLETION AWARD</div><h1 class="title">${escapeCourseText(ui.finish)}</h1><p class="body">This award is presented to</p><div class="name">${safeName}</div><p class="body">for completing the MineX educational course</p><h2 class="course">${safeCourse}</h2><p class="body">and passing the course knowledge check with a score of ${state.quizScore}/3.</p><div class="meta"><span>Issue date: ${escapeCourseText(date)}</span><span>Local award reference: ${escapeCourseText(awardId)}</span></div><p class="fine">${escapeCourseText(ui.awardNote)}</p></main><button class="print" onclick="window.print()">Print / Save as PDF</button></body></html>`;
 win.document.open();win.document.write(doc);win.document.close();
});
languageSelect.setAttribute("aria-label","Choose course language");
applyCourseLanguage();


/* Include structured courses in the learner dashboard and progress backup. */
const previousRefreshDashboardExtras=refreshDashboardExtras;
refreshDashboardExtras=function(){
 previousRefreshDashboardExtras();
 const all=courseDataForLanguage();
 const passed=all.filter(course=>{const state=courseState(course.id);return state.completed.length===course.lessons.length&&state.quizScore!==null&&state.quizScore>=2}).length;
 get("globalDashboardSummary").textContent=`Structured courses completed: ${passed} of ${all.length}.`;
};
if("serviceWorker" in navigator && location.protocol==="https:"){
 window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
refreshDashboardExtras();
