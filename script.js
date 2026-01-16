let facts = [
  "123456 is still one of the most used passwords!",
  "Hackers can try billions of passwords per second!",
  "Long passwords are stronger than complex short ones.",
  "Password managers help store passwords safely.",
  "Two-factor authentication prevents hacking even if your password is weak.",
  "Using a passphrase like 'PurpleTiger$Sky!' is much stronger than a word."
];

// PASSWORD CHECK
function check(){
  let pwd = document.getElementById("pwd").value;
  let score = 0;
  let charset = 0;

  if(pwd.length >= 8) score += 25;
  if(/[A-Z]/.test(pwd)) { score += 20; charset += 26; }
  if(/[a-z]/.test(pwd)) { score += 20; charset += 26; }
  if(/[0-9]/.test(pwd)) { score += 20; charset += 10; }
  if(/[^A-Za-z0-9]/.test(pwd)) { score += 15; charset += 32; }

  let fill = document.getElementById("fill");
  fill.style.width = score + "%";

  let res = document.getElementById("result");
  if(score < 40){ 
    res.innerText = "Weak ❌"; 
    fill.style.background = "red"; 
  } else if(score < 70){ 
    res.innerText = "Medium ⚠"; 
    fill.style.background = "orange"; 
  } else { 
    res.innerText = "Strong ✅"; 
    fill.style.background = "green"; 
  }

  let combos = Math.pow(charset, pwd.length);
  let sec = combos / 1000000000;
  document.getElementById("time").innerText = "Estimated cracking time: " + format(sec);
}

// FORMAT TIME
function format(sec){
  if(sec < 60) return Math.round(sec) + " seconds";
  if(sec < 3600) return Math.round(sec/60) + " minutes";
  if(sec < 86400) return Math.round(sec/3600) + " hours";
  if(sec < 31536000) return Math.round(sec/86400) + " days";
  return Math.round(sec/31536000) + " years";
}

// SHOW/HIDE PASSWORD
function toggle(){
  let box = document.getElementById("pwd");
  let btn = document.getElementById("showBtn");
  if(box.type === "password"){
    box.type = "text";
    btn.innerText = "Hide";
  } else {
    box.type = "password";
    btn.innerText = "Show";
  }
}

// GENERATE PASSWORD
function generate(){
  let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%!";
  let pass = "";
  for(let i = 0; i < 12; i++){
    pass += chars[Math.floor(Math.random() * chars.length)];
  }
  document.getElementById("pwd").value = pass;
  check();
}

// DARK MODE
function dark(){
  document.body.classList.toggle("dark");
}

// EDUCATIONAL SECTION
function more(){
  let edu = document.getElementById("edu");
  let factEl = document.getElementById("fact");

  if(!edu.classList.contains("show")){
    edu.style.display = "block";
    setTimeout(()=>edu.classList.add("show"), 10);
    factEl.innerText = facts[Math.floor(Math.random() * facts.length)];
  } else {
    edu.classList.remove("show");
    setTimeout(()=>edu.style.display = "none", 500);
  }
}

// ------------------ BUTTON EVENT LISTENERS ------------------
document.getElementById("showBtn").addEventListener("click", toggle);
document.getElementById("generateBtn").addEventListener("click", generate);
document.getElementById("darkBtn").addEventListener("click", dark);
document.getElementById("moreBtn").addEventListener("click", more);



