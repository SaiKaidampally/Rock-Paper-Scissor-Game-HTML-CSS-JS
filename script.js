let userScorePara = document.querySelector('#user-score');
let compScorePara = document.querySelector('#com-score');
let gameBtns = document.querySelectorAll('.game-btn');
let winMsg = document.querySelector('.turn-msg');

let userScore = 0;
let compScore = 0;
gameBtns.forEach((btn)=>{
    btn.addEventListener('click', ()=>{
        let choice =btn.getAttribute('id')
        playGame(choice);
    })
});

const playGame = (userChoice) => {
    let compChoice =genCompChoice();
    console.log('user choice ', userChoice);
    console.log('computer choice ', compChoice);
    if(userChoice === compChoice){
        drawGame();
    }else{
        let userWin = true;
            if(userChoice === 'Rock' && compChoice == 'Scissor' || userChoice === 'Scissor' && compChoice == 'Paper' || userChoice ===  'Paper' && compChoice == 'Rock'){
            userWin = true;
        }else{
            userWin = false;
        }
        showWinner(userWin, userChoice, compChoice);
    }
}

const genCompChoice = () => {
    const options = ['Rock', 'Paper', 'Scissor'];
    let idx = Math.floor((Math.random() *3));
    console.log(idx)
    return options[idx];
    
}

const drawGame = () =>{
    winMsg.innerHTML = 'Draw';
    winMsg.style.backgroundColor = 'yellow';
    winMsg.style.color = 'black';
}
const showWinner = (result, userChoice, compChoice) => {
    if(result == true){
        winMsg.innerHTML = `You Win! ${userChoice} beats ${compChoice}` ;
        winMsg.style.backgroundColor = 'green';
        winMsg.style.color = 'white';
        userScore++;
        userScorePara.innerHTML = userScore
        
    }else{
        winMsg.innerHTML = `Computer Won! ${compChoice} beats ${userChoice}`;
        winMsg.style.backgroundColor = 'red';
        winMsg.style.color = 'white';
        compScore++;
        compScorePara.innerHTML = compScore
    }
}