const USERNAME = "sara";
const PASSWORD = "1234";

function login() {
  const name = document.getElementById("username").value.trim().toLowerCase();
  const pass = document.getElementById("password").value.trim();
  const msg = document.getElementById("message");
  if(name===USERNAME.toLowerCase() && pass===PASSWORD){
    localStorage.setItem("loggedIn","true");
    window.location.href="memories.html";
  }else{
    msg.innerText="Name or Password is incorrect ❌";
    msg.style.color="red";
  }
}

function logout(){
  localStorage.removeItem("loggedIn");
  window.location.href="index.html";
}

function startHearts(){
  const container = document.getElementById("hearts-container");
  setInterval(()=>{
    const heart=document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML="❤️";
    heart.style.left=Math.random()*100+"vw";
    heart.style.fontSize=(16+Math.random()*20)+"px";
    heart.style.animationDuration=(4+Math.random()*3)+"s";
    container.appendChild(heart);
    setTimeout(()=>heart.remove(),7000);
  },500);
}

// hearts only in memories page
if(window.location.pathname.endsWith("memories.html")){
  const loggedIn=localStorage.getItem("loggedIn");
  if(!loggedIn) window.location.href="index.html";
  else startHearts();
}

// Message page functionality
if(window.location.pathname.endsWith("message.html")){
  const messages=["You are my love","You are my wallet","You are my heart"];
  const msgElem=document.getElementById("message-text");
  let index=0;
  function showNextMessage(){
    msgElem.innerText=messages[index];
    index=(index+1)%messages.length;
  }
  showNextMessage();
  setInterval(showNextMessage,1500);
}

function goToMessage(){ window.location.href="message.html"; }
function goBack(){ window.location.href="memories.html"; }
