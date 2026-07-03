/* =================================
   PT ISTIFAIYAH BERKAH NUSANTARA
   MAIN JAVASCRIPT
================================= */



// ============================
// NAVBAR SCROLL EFFECT
// ============================


const header = document.querySelector("header");


window.addEventListener("scroll",()=>{


    if(window.scrollY > 50){

        header.style.background =
        "rgba(11,110,79,.95)";

        header.style.boxShadow =
        "0 10px 30px rgba(0,0,0,.3)";


    }else{


        header.style.background =
        "rgba(6,27,39,.65)";


        header.style.boxShadow =
        "none";


    }


});






// ============================
// SMOOTH BUTTON
// ============================


document.querySelectorAll("a").forEach(link=>{


    link.addEventListener("click",function(){


        this.style.transform="scale(.95)";


        setTimeout(()=>{


            this.style.transform="";


        },200);


    });


});






// ============================
// CARD ANIMATION
// ============================


const cards =
document.querySelectorAll(
".box,.card-glass,.stats div"
);



function reveal(){


cards.forEach(card=>{


    const position =
    card.getBoundingClientRect().top;


    if(position < window.innerHeight - 100){


        card.style.opacity="1";

        card.style.transform=
        "translateY(0)";


    }


});


}




cards.forEach(card=>{

    card.style.opacity="1";

    card.style.transform=
    "translateY(0)";

});


window.addEventListener(
"scroll",
reveal
);


window.addEventListener(
"load",
reveal
);






// ============================
// MOBILE MENU (OPTIONAL)
// ============================



const menuButton =
document.querySelector(".logo");

const menu =
document.querySelector(".nav-menu");



if(menuButton){


menuButton.addEventListener(
"click",
()=>{


    menu.classList.toggle(
    "show"
    );


});


}






// ============================
// YEAR FOOTER AUTO
// ============================


const footer =
document.querySelector("footer p:last-child");


if(footer){


footer.innerHTML =
"© " +
new Date().getFullYear() +
" PT Istifaiyah Berkah Nusantara";


}







// ============================
// CONSOLE
// ============================


console.log(
`
PT Istifaiyah Berkah Nusantara
General Trading & Distribution
Website Premium
`
);