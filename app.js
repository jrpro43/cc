const API_KEY = "sk-ws-H.IRHEPY.hSui.MEYCIQDiK2-tuF51VD1_O2uN6WudTu_AQK85sXR7Hqo6TVHzJgIhAKJ-3OhGD1TxKyXKjaMhSXSAT5hc629TbFfJul1MHimf";
const API_URL = "https://dashscope-intl.aliyuncs.com/compatible-mode/v1/chat/completions";

let chat = document.getElementById("chat");
let currentChat = Date.now().toString();

let chats = JSON.parse(localStorage.getItem("clowai")) || {};

/* INIT */
window.onload = () => {
if(!chats[currentChat]){
chats[currentChat] = {title:"New Chat",messages:[]};
}
loadChat();
renderList();
autoGrow();
};

/* MENU */
function toggleMenu(){
document.getElementById("sideMenu").classList.toggle("active");
}

/* NEW CHAT */
function newChat(){
currentChat = Date.now().toString();
chats[currentChat] = {title:"New Chat",messages:[]};
save();
loadChat();
renderList();
}

/* CLEAR */
function clearChat(){
chats[currentChat].messages = [];
save();
loadChat();
}

/* SAVE */
function save(){
localStorage.setItem("clowai",JSON.stringify(chats));
}

/* LOAD CHAT */
function loadChat(){
chat.innerHTML = "";
(chats[currentChat].messages || []).forEach(m=>{
let div = document.createElement("div");
div.className = m.role;
div.innerHTML = m.text;
chat.appendChild(div);
});
}

/* RENDER LIST */
function renderList(){
let list = document.getElementById("chatList");
list.innerHTML = "";

Object.keys(chats).forEach(id=>{
let div = document.createElement("button");
div.innerText = chats[id].title;
div.onclick = () => {
currentChat = id;
loadChat();
};
list.appendChild(div);
});
}

/* TITLE AUTO */
function setTitle(text){
if(chats[currentChat].messages.length === 0){
chats[currentChat].title = text.slice(0,20);
}
}

/* SEND */
async function sendMessage(){

let input = document.getElementById("message");
let text = input.value.trim();
if(!text) return;

setTitle(text);

add("user",text);

input.value="";
autoGrow();

/* AI */
let ai = document.createElement("div");
ai.className="ai";
ai.innerText="Thinking...";
chat.appendChild(ai);

try{

let res = await fetch(API_URL,{
method:"POST",
headers:{
"Content-Type":"application/json",
"Authorization":"Bearer "+API_KEY
},
body:JSON.stringify({
model:"qwen-plus",
messages:[
{role:"system",content:"You are ClowAi. Reply in English."},
{role:"user",content:text}
]
})
});

let data = await res.json();
let answer = data.choices[0].message.content;

ai.innerHTML = marked.parse(answer);

add("ai",answer);
save();

}catch(e){
ai.innerText = e.message;
}

}

/* ADD */
function add(role,text){
chats[currentChat].messages.push({role,text});
save();
}

/* AUTO GROW */
function autoGrow(){
let t = document.getElementById("message");
t.style.height="auto";
t.style.height=t.scrollHeight+"px";
}

document.getElementById("message").addEventListener("input",autoGrow);

/* ENTER */
document.getElementById("message").addEventListener("keypress",e=>{
if(e.key==="Enter" && !e.shiftKey){
e.preventDefault();
sendMessage();
}
}); 
