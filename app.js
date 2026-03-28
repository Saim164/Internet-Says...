let advice="https://api.adviceslip.com/advice";

let quote=document.querySelector(".quote");
let btn=document.querySelector(".btn");
let count = document.querySelector(".count");


let counter=function() {
    let n=Math.floor(Math.random()*1000 +1);
    count.textContent=`Certified Internet Nonsense#${n}`
}

async function getAdv() {
    try{
     let res=await fetch(advice);
     let data= await res.json();
     let finalQuote=data.slip.advice; 
     quote.textContent=`${finalQuote}`;
    } catch (error) {
        quote.textContent = "Internet says... try again."
    }
    counter();
}

async function handleClick() {
    if (btn.disabled) return;

    btn.disabled = true;

    try {
      await getAdv();
    } catch (err) {
      console.error(err);
    }

    btn.disabled = false;
}

btn.addEventListener("click",handleClick);