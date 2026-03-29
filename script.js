let count = 0;

function counter(){
    count+=1;
    clickText.innerHTML = count;
    clickFunction();
}

let clickFunction = () => {

    clickButon.classList.remove("color-orange", "color-purple", "color-pink", "color-green");
    headerMenu.classList.remove("color-orange", "color-purple", "color-pink", "color-green");
    
    if (count >= 100){
        clickStatus.innerHTML = "👑Король кликеров";
        clickButon.classList.add("color-green");
        headerMenu.classList.add("color-green");
        girl.src = "girl5.png"
    }
    else if (count >= 50){
        clickStatus.innerHTML = "💎Грандмастер клика";
        clickButon.classList.add("color-pink");
        headerMenu.classList.add("color-pink");
        girl.src = "girl4.png"
    }
    else if (count >= 20){
        clickStatus.innerHTML = "🔥Уверенный кликер";
        clickButon.classList.add("color-purple");
        headerMenu.classList.add("color-purple");
        girl.src = "girl3.png"
    }
    else if (count >= 5){
        clickStatus.innerHTML = "⭐️Начинающий кликер";
        clickButon.classList.add("color-orange");
        headerMenu.classList.add("color-orange");
        girl.src = "girl2.png"

    }
}

let girl = document.querySelector(".girl");
let clickButon = document.querySelector(".counter-button");
let clickText = document.querySelector(".main-counter");
let clickStatus = document.querySelector(".main-status");
let headerMenu = document.querySelector(".header-menu");
clickButon.addEventListener("click", counter);