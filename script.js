/* ====================================
   GOOGLE CLONE PRO
   Developed by Hiranya Das
==================================== */

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const luckyBtn = document.getElementById("luckyBtn");
const themeBtn = document.getElementById("themeBtn");
const clock = document.getElementById("clock");
const historyList = document.getElementById("historyList");
const clearHistory = document.getElementById("clearHistory");
const suggestions = document.getElementById("suggestions");

/* ===========================
      LIVE CLOCK
=========================== */

function updateClock() {

const now = new Date();

const options = {
weekday: "long",
year: "numeric",
month: "long",
day: "numeric"
};

const date = now.toLocaleDateString("en-IN", options);

const time = now.toLocaleTimeString();

clock.innerHTML = `${date}<br>${time}`;

}

setInterval(updateClock,1000);

updateClock();

/* ===========================
      GOOGLE SEARCH
=========================== */

function googleSearch(){

const query = searchInput.value.trim();

if(query===""){

alert("Please enter something to search.");

searchInput.focus();

return;

}

saveSearch(query);

window.open(
`https://www.google.com/search?q=${encodeURIComponent(query)}`,
"_blank"
);

}

searchBtn.addEventListener("click",googleSearch);

/* ===========================
      ENTER KEY SEARCH
=========================== */

searchInput.addEventListener("keypress",function(e){

if(e.key==="Enter"){

googleSearch();

}

});

/* ===========================
      I'M FEELING LUCKY
=========================== */

luckyBtn.addEventListener("click",function(){

const query=searchInput.value.trim();

if(query===""){

alert("Please enter something.");

return;

}

saveSearch(query);

window.open(

`https://www.google.com/search?btnI=I&q=${encodeURIComponent(query)}`,

"_blank"

);

});

/* ===========================
      DARK MODE
=========================== */

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

const icon=themeBtn.querySelector("i");

if(document.body.classList.contains("dark")){

icon.className="fa-solid fa-sun";

localStorage.setItem("theme","dark");

}else{

icon.className="fa-solid fa-moon";

localStorage.setItem("theme","light");

}

});

if(localStorage.getItem("theme")==="dark"){

document.body.classList.add("dark");

themeBtn.querySelector("i").className="fa-solid fa-sun";

}
/* ===========================
      SEARCH HISTORY
=========================== */

function getHistory(){

return JSON.parse(localStorage.getItem("history")) || [];

}

function saveSearch(query){

let history = getHistory();

history = history.filter(item => item !== query);

history.unshift(query);

if(history.length > 8){

history.pop();

}

localStorage.setItem("history", JSON.stringify(history));

displayHistory();

}

function displayHistory(){

const history = getHistory();

historyList.innerHTML = "";

history.forEach(item => {

const li = document.createElement("li");

li.innerHTML = `<i class="fa-solid fa-clock-rotate-left"></i> ${item}`;

li.style.cursor = "pointer";

li.onclick = function(){

searchInput.value = item;

};

historyList.appendChild(li);

});

}

displayHistory();

/* ===========================
      CLEAR HISTORY
=========================== */

clearHistory.addEventListener("click",()=>{

if(confirm("Clear all search history?")){

localStorage.removeItem("history");

displayHistory();

}

});

/* ===========================
      SEARCH SUGGESTIONS
=========================== */

const suggestionData=[

"Weather Today",

"YouTube",

"GitHub",

"JavaScript Tutorial",

"HTML CSS",

"React JS",

"Node JS",

"Python",

"OpenAI",

"ChatGPT",

"Assam Weather",

"Google Maps",

"VS Code",

"Programming",

"AI Engineering"

];

searchInput.addEventListener("input",()=>{

const value=searchInput.value.toLowerCase();

suggestions.innerHTML="";

if(value===""){

return;

}

const result=suggestionData.filter(item=>

item.toLowerCase().includes(value)

);

result.forEach(item=>{

const div=document.createElement("div");

div.className="suggestion-item";

div.innerHTML=`<i class="fa-solid fa-magnifying-glass"></i> ${item}`;

div.onclick=function(){

searchInput.value=item;

suggestions.innerHTML="";

};

suggestions.appendChild(div);

});

});

/* ===========================
      MICROPHONE
=========================== */

document.querySelector(".mic").addEventListener("click",()=>{

alert("🎤 Voice Search feature coming soon!");

});

/* ===========================
      GOOGLE LENS
=========================== */

document.querySelector(".lens").addEventListener("click",()=>{

alert("📷 Google Lens feature coming soon!");

});

/* ===========================
      QUICK LINKS
=========================== */

const cards=document.querySelectorAll(".card");

cards[0].onclick=()=>{

window.open("https://youtube.com","_blank");

};

cards[1].onclick=()=>{

window.open("https://github.com","_blank");

};

cards[2].onclick=()=>{

window.open("https://linkedin.com","_blank");

};

cards[3].onclick=()=>{

window.open("https://weather.com","_blank");

};

/* ===========================
      ANIMATIONS
=========================== */

window.addEventListener("load",()=>{

document.querySelector(".main-card").style.opacity="1";

});

/* ===========================
      RANDOM PLACEHOLDER
=========================== */

const placeholders=[

"Search Google or type a URL",

"Search AI Engineering",

"Search JavaScript",

"Search HTML CSS",

"Search Weather",

"Search GitHub",

"Search Programming"

];

setInterval(()=>{

const random=Math.floor(Math.random()*placeholders.length);

searchInput.placeholder=placeholders[random];

},4000);

/* ===========================
      WELCOME MESSAGE
=========================== */

console.log("Google Clone Pro");
console.log("Developed by Hiranya Das");
console.log("AI Engineering Challenge 1");