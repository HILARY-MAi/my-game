// function for condition for playgame
let score = JSON.parse(localStorage.getItem
  ('score')) ||  {
    wins: 0;
    lose: 0;
    tie:0;
  };

  document.querySelector('js-score')
  .inner.HTML =`wins: ${score.wins}, lose: ${score.lose}. tie: ${score.tie}`;
      
         localStorage.getItem('message')
         console.log(JSON.parse(localStorage.getItem('score')))    

function playGame(playerMove) {
const computerMove = pickComputerMove();

  let result = '';

  if (playerMove === 'rock' ) {
    
    if (computerMove === 'rock'){
      result = 'tie'
      } 
      else if (computerMove === 'paper'){
      result ='you lose'   
      }

      else if (computerMove === 'scissors'){
      result = 'you win'   
      }

  }else if (playerMove === 'paper') {
      
    if (computerMove === 'rock'){
    result = 'you win'
    } 
    else if (computerMove === 'paper'){
    result ='tie'   
    }

    else if (computerMove === 'scissors'){
    result = 'you lose'   
    } 

  }else if (playerMove === 'scissors') {
    if (computerMove === 'rock'){
    result = 'you lose'
   } 
    else if (computerMove === 'paper'){
    result ='you win'   
    }

    else if (computerMove === 'scissors'){
    result = 'tie'   
    }
  }
if (result === 'you win') {
  score.wins += 1
}
else if (result === 'you lose') {
  score.lose += 1
}
else if (result === 'you tie') {
  score.tie += 1
}
localStorage.setItem('score', JSON.stringify(score));
  alert(`You picked ${playerMove}. computer Picked ${computerMove}. ${result}
    wins: ${score.wins}, lose: ${score.lose}. tie: ${score.tie}`);

updateScoreElement()


}
      function updateScoreElement() {
          document.querySelector('js-score')
       .inner.HTML =`wins: ${score.wins}, lose: ${score.lose}. tie: ${score.tie}`;
      }


    document.querySelector('js-result').
    inner.HTML = result

        document.querySelector('js-moves').
    inner.HTML = `You
        <img src="./image.com/${playerMove}.png" class="move-icon"> 
        <img src="./image.com/${computerMove}.png" class="move-icon">
         computer `;
    




let computerMove = "";
function pickComputerMove() {
  const randomNumber = Math.random()
  if (randomNumber >= 0 && randomNumber< 1/3){
    computerMove = 'rock';
  }
  else if (randomNumber >= 1/3 && randomNumber < 2/3) {
    computerMove = 'paper';
  }
   else if (randomNumber >= 2/3 && randomNumber< 1) {
    computerMove = 'scissors';
   }
   return computerMove;
}