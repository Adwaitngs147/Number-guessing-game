let randomNumber = parseInt(Math.random() * 100 + 1);
console.log(randomNumber);

const submit = document.querySelector('#subt');
const userInput = document.querySelector('#guessField');
const guessSlot = document.querySelector('.guesses');
const remaining = document.querySelector('.lastResult');
const lowOrHi = document.querySelector('.lowOrHi');
const startOver = document.querySelector('.resultParas');

const p = document.createElement('p');

let prevGuess = [];
let numGuess = 1;

let playGame = true;

if (playGame) {
  submit.addEventListener('click', function (e) {
    e.preventDefault();
    const guess = parseInt(userInput.value);
    console.log(guess);
    validateGuess(guess);
  });
}
function validateGuess(guess){
  if(isNaN(guess)){
    alert("Error enter a real value")
  
  }else if(guess>100 ){
    alert("number out of bounds")
  }else if(guess<1 ){
    alert("number out of bounds")
  }else{
  prevGuess.push(guess);
  if(numGuess===11){
    displayGuess(guess);
    displayMessage(`The correct value was ${randomNumber} `);
    endgame();
   


  }else{
    displayGuess(guess);
    checkGuess(guess);
  }
  }






}
function checkGuess(guess) {
  if(guess===randomNumber){
    displayMessage("Wohoooo! you guessed it right")

  }else if(guess<randomNumber){
    displayMessage("The number you gussed is less than the Number")
  }else {
    displayMessage("The number you gussed is more than the Number")
  }
}
function displayGuess(guess) {
  guessSlot.innerHTML+= `${guess}, ` ;
  remaining.innerHTML= `${10-numGuess}`

  numGuess++;
 
}
function displayMessage(message) {
  lowOrHi.textContent=`<h2>${message}</h2>`;
}
function endgame() {
 userInput.value= ' '
 userInput.setAttribute('disabled', ' ')
 p.classList.add('button')
 p.innerHTML= `<h2 id="newGame">Start new Game</h2>`;
 startOver.appendChild(p)
 playGame=false;
 newgame()


}
function newgame(){
  const newgamebutton =document.querySelector('#newGame')
  newgamebutton.addEventListener('click', (e)=> {
    randomNumber = parseInt(Math.random() * 100 + 1);
    prevGuess= []
    numGuess=1
    guessSlot.innerHTML= ' '
    remaining.innerHTML= `${11-numGuess}`;
    userInput.removeAttribute('disabled')
    startOver.removeChild(p);
    playGame=true;
  });


}