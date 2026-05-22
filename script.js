let userScore=0;
let compScore=0;
const choices= document.querySelectorAll(".choice")
let userScorePara=document.querySelector("#user-score");
let compScorePara= document.querySelector("#comp-score");


const genCompChoice=()=>{
    const options=["rock", "paper" , "scissor"]
    const randomIndx= Math.floor(Math.random()*3);
    return options[randomIndx];
}

const gameDraw=()=>{
    console.log("game is draw.")
     msg.innerText= "game was draw.Play again";
     msg.style.backgroundColor="black";
}

const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        console.log("you win")
         msg.innerText= `you win! your ${userChoice} beats ${compChoice}`;
         msg.style.backgroundColor="green";
    }else{
        compScore++;
        compScorePara.innerText=compScore;
        console.log("you lose")
         msg.innerText= `you lose! ${compChoice} beats your ${userChoice}`;
         msg.style.backgroundColor="red";
    }
}

const playGame=(userChoice)=>{
   console.log("user choice =" , userChoice)
   //generate comp choice
   const compChoice= genCompChoice();
   console.log("comp choice" , compChoice)

   if(userChoice===compChoice){
    //draw game
    gameDraw();
   }else{
     let userWin = true;
     if(userChoice==="rock"){
        userWin= compChoice==="paper" ?false : true;
     }else if(userChoice==="paper"){
        userWin= compChoice==="scissor" ? false : true;
     }else{
        userWin= compChoice==="rock"? false : true;
     }
     showWinner(userWin,userChoice,compChoice);
   }
}


choices.forEach((choice)=>{
   
    choice.addEventListener("click", ()=>{
         const userChoice= choice.getAttribute("id")
        console.log("item is clicked" , userChoice)
        playGame(userChoice);
    })
})
