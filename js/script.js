// let one = document.querySelector(".one");

// let btn = document.getElementById("btn");

// function HandleClick(){
//     // // one.classList.add("two")
//     // one.classList.remove("two")
//     one.classList.toggle("two")

// }

// btn.addEventListener("click", HandleClick)


// var state = false;

// function HandleClick(){
//     if(state == true){
//         document.getElementById("bulb").src="images/pngimg.com - bulb_PNG1243.png";
//         state = false;
//     }
//     else{
//         document.getElementById("bulb").src="images/lightbulb-png-830.png";
//         state = true;
//     }
//     }
//     document.getElementById("btn").addEventListener("click", HandleClick);


var state = false;

function HandleClick(){
    if(state == true){
        document.getElementById("pass").type="password";
        document.getElementById("eye").className="fa-solid fa-eye-slash";
        state = false;
    }
    else{
        document.getElementById("pass").type="text";
        document.getElementById("eye").className="fa-solid fa-eye";
        state = true;
    }
    }
    document.getElementById("btn").addEventListener("click", HandleClick);