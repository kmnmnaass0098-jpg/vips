const text = [
    "Cybersecurity Specialist",
    "GRC Analyst",
    "Risk & Compliance Enthusiast",
    "AI Developer"
];

let index = 0;
let char = 0;
let deleting = false;

const typing = document.getElementById("typing");


function typeEffect(){

    let current = text[index];

    if(!deleting){

        typing.textContent = current.substring(0,char++);
        
        if(char > current.length){

            deleting = true;

            setTimeout(typeEffect,1200);
            return;
        }

    }else{

        typing.textContent = current.substring(0,char--);

        if(char === 0){

            deleting = false;
            index++;

            if(index >= text.length){
                index = 0;
            }

        }

    }

    setTimeout(typeEffect,deleting ? 50 : 100);

}


typeEffect();



// Scroll Reveal

const hiddenElements = document.querySelectorAll(".hidden");


const observer = new IntersectionObserver(
(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},
{
threshold:.15
});


hiddenElements.forEach(el=>{

observer.observe(el);

});




// Mouse Cursor

const cursor = document.querySelector(".cursor");


document.addEventListener("mousemove",(e)=>{

cursor.style.left = e.clientX+"px";
cursor.style.top = e.clientY+"px";

});




// تأثير بسيط عند تحريك الماوس على الكروت

const cards = document.querySelectorAll(".card");


cards.forEach(card=>{


card.addEventListener("mousemove",(e)=>{

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;

const y = e.clientY - rect.top;


const centerX = rect.width/2;
const centerY = rect.height/2;


const rotateX = (y-centerY)/15;
const rotateY = (centerX-x)/15;


card.style.transform =
`perspective(800px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-10px)`;

});



card.addEventListener("mouseleave",()=>{

card.style.transform="";

});


});



// Smooth navigation

document.querySelectorAll("a[href^='#']")
.forEach(link=>{


link.addEventListener("click",function(e){

e.preventDefault();


document.querySelector(this.getAttribute("href"))
.scrollIntoView({

behavior:"smooth"

});


});


});
