const buttons = document.querySelectorAll("button");
const lcd = document.querySelector("#lcd");

let string = "";

let arraybtns = Array.from(buttons);

arraybtns.forEach((btns) => {
    btns.addEventListener("click" , (e) => {
        if(e.target.innerHTML === "DEL"){
            string = string.substring(0 , string.length - 1);
            lcd.value = string;
        } else if(e.target.innerHTML === "AC"){
            string = "";
            lcd.value = string;
        }else if(e.target.innerHTML === "="){
            string = eval(string);
            lcd.value = string;
        }else{
            string += e.target.innerHTML;
            lcd.value = string;
        }
    })
});