 // سوییچ پروژه‌ها
 const menuItems=document.querySelectorAll(".menu-item");
 const projects=document.querySelectorAll(".project");
 menuItems.forEach(item=>{
   item.addEventListener("click",()=>{
     menuItems.forEach(i=>i.classList.remove("active"));
     projects.forEach(p=>p.classList.remove("active"));
     item.classList.add("active");
     document.getElementById(item.dataset.target).classList.add("active");
   })
 });

 /* پروژه 1 */
 let btn=document.querySelector("div.color>div>button");
 let color=document.querySelectorAll("div.color>div>div");
 let parent=document.querySelector("div.color");
 color.forEach(elem=>{
   elem.addEventListener('click',e=>{
     parent.className="color";
     parent.classList.add(e.target.attributes.name.value);
   })
 })
 btn.addEventListener("click",()=>{parent.className="color"})

 /* پروژه 2 */
 function pad(n){return n.toString().padStart(2,"0")}
 const timeEl=document.getElementById("time");
 const dateEl=document.getElementById("date");
 const daysFa=["یکشنبه","دوشنبه","سه‌شنبه","چهارشنبه","پنجشنبه","جمعه","شنبه"];
 const months=["ژانویه","فوریه","مارس","آوریل","می","ژوئن","ژوئیه","اوت","سپتامبر","اکتبر","نوامبر","دسامبر"];
 function updateClock(){
   const now=new Date();
   timeEl.textContent=`${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
   dateEl.textContent=`${daysFa[now.getDay()]} , ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
 }
 setInterval(updateClock,1000);updateClock();

 /* پروژه 3 */
 let chars="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
 let clickBtn=document.querySelector("button.click");
 let captcha=document.querySelector("div.captcha");
 let capt=document.querySelector("#capt");
 let btnCapt=document.querySelector("button.captBtn");
 let text=document.querySelector("div.box p");
 let span=document.querySelector("div.box span");
 let code="";
 function generateData(){code="";for(let i=0;i<5;i++){code+=chars.charAt(Math.floor(Math.random()*62));}captcha.textContent=code;}
 generateData();
 clickBtn.addEventListener("click",()=>{generateData()});
 btnCapt.addEventListener("click",()=>{
   if(capt.value.trim()==""){text.textContent="empty";}
   else if(capt.value.trim()==code){alert("ok");}
   else{capt.value="";text.textContent="error";generateData();}
 })
 capt.addEventListener("keyup",()=>{text.textContent="";})
 span.addEventListener("click",()=>{capt.type=(capt.type=="text")?"password":"text";})

 /* پروژه 4 */
 const picker=document.getElementById("picker");
 const display=document.getElementById("display");
 picker.addEventListener("input",()=>{display.style.background=picker.value;})

 /* پروژه 5 */
 let count=0;
 document.getElementById("inc").onclick=()=>{count++;document.getElementById("count").textContent=count;}
 document.getElementById("dec").onclick=()=>{count--;document.getElementById("count").textContent=count;}

 /* پروژه 6 */
 const box=document.getElementById("mouseBox");
 const coords=document.getElementById("coords");
 box.addEventListener("mousemove",e=>{coords.textContent=`X: ${e.offsetX} , Y: ${e.offsetY}`;})
 box.addEventListener("mouseleave",()=>{coords.textContent="X: 0 , Y: 0";})

 /* پروژه 7 */
 const secret=Math.floor(Math.random()*10)+1;
 document.getElementById("check").onclick=()=>{
   const val=+document.getElementById("guess").value;
   if(val===secret) document.getElementById("gResult").textContent="درست حدس زدی!";
   else document.getElementById("gResult").textContent="اشتباهه دوباره تلاش کن.";
 }

 /* پروژه 8 */
 const subjects=["من","تو","او","ما","شما"];
 const verbs=["می‌خورم","می‌نویسم","می‌خوانم","می‌روم","می‌سازم"];
 const objects=["کتاب","سیب","موز","ماشین","خانه"];
 document.getElementById("makeSentence").onclick=()=>{
   let s=subjects[Math.floor(Math.random()*subjects.length)];
   let v=verbs[Math.floor(Math.random()*verbs.length)];
   let o=objects[Math.floor(Math.random()*objects.length)];
   document.getElementById("sentence").textContent=`${s} ${v} ${o}`;
 }

 /* پروژه 9 */
 document.getElementById("reverseBtn").onclick=()=>{
   const txt=document.getElementById("revInput").value;
   document.getElementById("revResult").textContent=txt.split("").reverse().join("");
 }