/*const start_btn = document.querySelector(".start_quiz");
const popInfo = document.querySelector(".pop-info");
const exitBtn = document.querySelector(".exit-btn");
const main = document.querySelector(".main");
const Continue = document.querySelector(".continue-btn");
const app = document.querySelector(".quiz");

start_btn.onclick=()=>{
    popInfo.classList.add('active');
    main.classList.add('active');

}

exitBtn.onclick=()=>{
    popInfo.classList.remove('active');
    main.classList.remove('active');

}

Continue.onclick=()=>{
    /*quiz.classList.add("active");
    popInfo.classList.add("active");
    main.classList.add("active"); 
    app.classList.remove("inactive");
    Continue.classList.add('inactive');
    
}
*/


const start_btn = document.querySelector(".start_quiz");
const app = document.querySelector(".app");
const home = document.querySelector(".home") 

start_btn.onclick = ()=>{

    app.classList.remove("inactive");
    start_btn.classList.add("inactive");
    home.classList.add("inactive");

}