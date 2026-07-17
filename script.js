// ==========================
// STARS
// ==========================

const stars = document.getElementById("stars");

for(let i=0;i<150;i++){

    const star=document.createElement("div");

    star.classList.add("star");

    star.style.left=Math.random()*100+"%";

    star.style.top=Math.random()*100+"%";

    star.style.animationDelay=Math.random()*5+"s";

    star.style.animationDuration=2+Math.random()*4+"s";

    stars.appendChild(star);

}



// ==========================
// ELEMENTS
// ==========================

const container=document.querySelector(".container");

const story=document.querySelector(".story");

const startBtn=document.querySelector(".start-btn");

const nextBtn=document.getElementById("next-btn");

const title=document.getElementById("typing-title");

const line1=document.getElementById("line1");

const line2=document.getElementById("line2");

const photoCard=document.getElementById("photo-card");

const photo=document.getElementById("memory-photo");

const heading=document.getElementById("memory-heading");

const message=document.getElementById("memory-message");

const memoryNumber=document.querySelector(".memory-number");

const cardNext=document.getElementById("card-next");

const moon=document.querySelector(".moon");

const surprisePage=document.getElementById("surprise-page");

const finalBtn=document.getElementById("final-btn");

const finalPage=document.getElementById("final-page");

const finalMessage=document.getElementById("final-message");

const giftBtn=document.getElementById("gift-btn");

const giftPage=document.getElementById("gift-page");

const loadingMessage=document.getElementById("loading-message");

const giftContent=document.getElementById("gift-content");

const loadingTitle=document.getElementById("loading-title");

const loadingText=document.getElementById("loading-text");

const giftBox=document.getElementById("gift-box");

const letterPage=document.getElementById("letter-page");

const letterText=document.getElementById("letter-text");

const endingPage=document.getElementById("ending-page");

const endingLine1=document.getElementById("ending-line1");

const endingLine2=document.getElementById("ending-line2");

const endingLine3=document.getElementById("ending-line3");

const endingSign=document.getElementById("ending-sign");

const bgMusic = document.getElementById("bgMusic");

// ==========================
// CANVAS METEOR SYSTEM
// ==========================

const canvas=document.createElement("canvas");

canvas.id="meteorCanvas";

canvas.style.position="fixed";
canvas.style.top="0";
canvas.style.left="0";
canvas.style.width="100%";
canvas.style.height="100%";
canvas.style.pointerEvents="none";
canvas.style.zIndex="999";

document.body.appendChild(canvas);

const ctx=canvas.getContext("2d");

function resizeCanvas(){

    canvas.width=window.innerWidth;

    canvas.height=window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize",resizeCanvas);

let meteors=[];

// ==========================
// METEOR CLASS
// ==========================

class Meteor{

    constructor(){

        this.reset();

    }

    reset(){

    const moonX = window.innerWidth - 195;
    
    const moonY = 120;

    this.x = moonX + (Math.random() * 70 - 35);

    this.y = moonY + (Math.random() * 70 - 35);


            this.length = 150 + Math.random() * 120;

            this.speed = 16 + Math.random() * 10;

            this.life=0;

            this.maxLife=42;

    }

    update(){

        this.x-=this.speed;

        this.y+=this.speed;

        this.life++;

    }

    draw(){

        const angle=Math.PI/4;

        const tailX=this.x+Math.cos(angle)*this.length;

        const tailY=this.y-Math.sin(angle)*this.length;

        const gradient=ctx.createLinearGradient(

            this.x,

            this.y,

            tailX,

            tailY

        );

        gradient.addColorStop(0,"rgba(255,255,255,1)");

        gradient.addColorStop(.15,"rgba(255,255,255,1)");
        
        gradient.addColorStop(.55,"rgba(255,255,255,.55)");

        gradient.addColorStop(1,"rgba(255,255,255,0)");

        ctx.strokeStyle=gradient;

        ctx.lineWidth=2.5;

        ctx.beginPath();

        ctx.moveTo(this.x,this.y);

        ctx.lineTo(tailX,tailY);

        ctx.stroke();

        // Head

        ctx.beginPath();

        ctx.fillStyle="white";

        ctx.shadowBlur = 40;

        ctx.shadowColor="white";

       ctx.arc(this.x,this.y,4.8,0,Math.PI*2);

        ctx.fill();

        ctx.shadowBlur=0;

    }

}
// ==========================
// METEOR ENGINE
// ==========================

function createMeteor(delay = 0){

    setTimeout(()=>{

        meteors.push(new Meteor());

    }, delay);

}

function animateMeteor(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    for(let i=meteors.length-1;i>=0;i--){

        meteors[i].update();

        meteors[i].draw();

        if(meteors[i].life>meteors[i].maxLife){

            meteors.splice(i,1);

        }

    }

    requestAnimationFrame(animateMeteor);

}

animateMeteor();

function showEnding(){

    letterPage.style.opacity="0";

    setTimeout(()=>{

        letterPage.classList.add("hidden");

        endingPage.classList.remove("hidden");

        endingPage.classList.add("show");

        endingLine1.innerHTML="See you under the same moon someday... 🌙";

        setTimeout(()=>{

            endingLine1.classList.add("fade-show");

        },500);

        setTimeout(()=>{

            endingLine2.innerHTML="And again...";

            endingLine2.classList.add("fade-show");

        },2200);

        setTimeout(()=>{

            endingLine3.innerHTML="✨ Happiest Birthday,<br>Jana. 🤍";

            endingLine3.classList.add("fade-show");

        },4000);

        setTimeout(()=>{

                endingSign.innerHTML=`

                A Little Journey...


                <br><br>


                A Little Surprise...


                <br><br>


                A Little Gift...


                <br><br>


                Just For You.


                <br><br>


                — Innocent 🤍
`;

            endingSign.classList.add("fade-show");

        },6200);

    },700);

}



// ==========================
// MEMORY DATA
// ==========================

const memories = [

{
image:"images/photo1.jpg",
title:"A Beautiful Smile",
text:"Some smiles don't just brighten a face... they quietly brighten someone's day."
},

{
image:"images/photo2.jpg",
title:"The Calm In Your Eyes",
text:"There is something peaceful about the way you look at the world."
},

{
image:"images/photo3.jpg",
title:"Effortlessly Beautiful",
text:"Some people never try to shine... yet somehow they become the brightest memory."
},

{
image:"images/photo4.jpg",
title:"A Moment Worth Keeping",
text:"Some moments deserve neither filters nor words... only a place in the heart."
},

{
image:"images/photo5.jpg",
title:"A New Chapter",
text:"Some journeys begin with a simple hello... and slowly become memories worth keeping forever."
},

{
image:"images/photo6.jpg",
title:"Under The Same Sky",
text:"No matter how far life takes us, the same sky quietly reminds me of the moments we shared."
},

{
image:"images/photo7.jpg",
title:"A Little Happiness",
text:"Happiness doesn't always arrive with noise... sometimes it simply sits beside you and smiles."
},

{
image:"images/photo8.jpg",
title:"Until The Next Chapter",
text:"Every beautiful journey leaves behind countless memories... and perhaps, this is only the beginning."
}

];


let currentMemory=0;



// ==========================
// TYPEWRITER
// ==========================

const introText="The Journey Begins...";

let index=0;

function typeWriter(){

    if(index<introText.length){

        title.textContent+=introText.charAt(index);

        index++;

        setTimeout(typeWriter,90);

    }

    else{

        setTimeout(()=>{

            line1.classList.add("show");

            setTimeout(()=>{

                line2.classList.add("show");

                setTimeout(()=>{

                    nextBtn.classList.add("show");

                },500);

            },500);

        },500);

    }

}
// ==========================
// START BUTTON
// ==========================

startBtn.addEventListener("click",()=>{

    bgMusic.volume = 0.22;
    bgMusic.play();
    container.style.opacity="0";
    container.style.transform="scale(.92)";
    container.style.pointerEvents="none";

    setTimeout(()=>{

        story.classList.add("show");
        story.style.pointerEvents="auto";

        typeWriter();

    },800);

});



// ==========================
// SHOW FIRST MEMORY
// ==========================

nextBtn.addEventListener("click",()=>{

    story.style.opacity="0";
    story.style.pointerEvents="none";

    setTimeout(()=>{

        photoCard.classList.remove("hidden");
        photoCard.classList.add("show");

        loadMemory(currentMemory);

    },700);

});


// ==========================
// LOAD MEMORY
// ==========================

function loadMemory(index){
memoryNumber.textContent=`✦ Chapter • ${String(index+1).padStart(2,"0")} / 08`;

    photo.src=memories[index].image;

    heading.textContent=memories[index].title;

    message.textContent=memories[index].text;

}
// ==========================
// NEXT MEMORY
// ==========================

cardNext.addEventListener("click",()=>{

    // Fade Out
    photoCard.style.opacity="0";
    photoCard.style.transform="translateY(40px) scale(.96)";

    setTimeout(()=>{

        currentMemory++;

        // Last Memory
       if(currentMemory>=memories.length){

    photoCard.style.opacity="0";

    setTimeout(()=>{

        photoCard.classList.add("hidden");

        surprisePage.classList.remove("hidden");

        surprisePage.classList.add("show");

    },700);

    return;

}
        loadMemory(currentMemory);
if(currentMemory===1){

    createMeteor();

}

else if(currentMemory===3){

    createMeteor();

}

if(currentMemory===5){

    createMeteor(0);
    createMeteor(250);

}

if(currentMemory===7){

    createMeteor(0);
    createMeteor(220);
    createMeteor(440);

    setTimeout(()=>{

    document.body.classList.add("flash");

    moon.classList.add("final-glow");

    setTimeout(()=>{

        document.body.classList.remove("flash");

        moon.classList.remove("final-glow");

    },2000);

},700);

}
        // Fade In
        photoCard.style.opacity="1";
        photoCard.style.transform="translateY(0) scale(1)";

    },450);

});
finalBtn.addEventListener("click",()=>{

    surprisePage.style.opacity="0";

    setTimeout(()=>{

        surprisePage.classList.add("hidden");

        finalPage.classList.remove("hidden");

        finalPage.classList.add("show");

        typeBirthday();

    },700);

});

giftBtn.addEventListener("click",()=>{

    finalPage.style.opacity="0";

    setTimeout(()=>{

        letterPage.style.display = "none";

        finalPage.classList.add("hidden");

        giftPage.classList.remove("hidden");
        giftPage.classList.add("show");

        loadingMessage.style.display="block";
        giftContent.style.display="none";
       

        loadingTitle.innerHTML="✨ Opening your surprise...";
        loadingText.innerHTML="";

        setTimeout(()=>{

    loadingTitle.innerHTML="";

    loadingText.innerHTML=`
    Areee...<br><br>

    Innocent gift lene gaya hai... 🎁
    `;

},3000);

setTimeout(()=>{

    loadingText.innerHTML=`
    Vaise...<br><br>

    Aapki smile bahut pyaari hai.<br><br>

    Tab tak smile karte rahiye. 😊🤍
    `;

},5900);

setTimeout(()=>{

    loadingText.innerHTML+=`

    <br><br>

    <span style="opacity:.7">
    Bas aa hi gaya... ✨
    </span>
    `;

},8000);

setTimeout(()=>{

    loadingMessage.style.display="none";

    giftContent.style.display="block";

},9000);

    },700);

});
giftBox.addEventListener("click",()=>{

    giftBox.classList.add("open");

    setTimeout(()=>{

        giftContent.style.display="none";
        
        letterPage.style.display = "block";
        typeLetter();

        setTimeout(showEnding,18500);

    },800);

});
const birthdayText =
"Some people enter our lives quietly... and before we realize it, they become one of our favorite memories.\n\nMay your smile always stay this beautiful, your dreams always stay alive, and your heart always find reasons to smile.\n\n✨ Happy Birthday, Madam Ji. ✨";

let i=0;

function typeBirthday(){

    if(i<birthdayText.length){

        finalMessage.textContent+=birthdayText.charAt(i);

        i++;

        setTimeout(typeBirthday,35);

    }

}
const finalLetter=`

Some people enter our lives quietly...

and before we even realize it,

they become one of our favourite memories.

Thank you for being a part of this little journey.

I hope this day brings you happiness,

beautiful moments,

and countless reasons to smile.

✨ Happy Birthday,

My Darling Aaru... 🤍🌙

`;

let letterIndex=0;

function typeLetter(){

    letterText.textContent="";

    letterIndex=0;

    function write(){

        if(letterIndex<finalLetter.length){

            letterText.textContent+=finalLetter.charAt(letterIndex);

            letterIndex++;

            setTimeout(write,35);

        }

    }

    write();

}