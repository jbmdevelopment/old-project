function fetchElement(id) {
return document.getElementById(id);
}
const answerRev = fetchElement("answer"),
startGame = fetchElement("startGame"),
guide = fetchElement("intro"),
triesText = fetchElement("tries");
let alphabet = ["A", "B", "C", "D", "E", "F", "G", "H", "I",
"J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V",
"W", "X", "Y", "Z"],
rawArray = ["A", "B", "C", "D", "E", "F", "G", "H", "I",
"J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V",
"W", "X", "Y", "Z"];
const buttons = [],
words = [
"cheeseburger",
"lemon",
"moon",
"sunshine",
"sailor",
"mango",
"red",
"blue",
"green",
"violet",
"purple",
"orange",
"spain",
"england"
],
hexCodes = ["#ade88e", "#8ee8b5", "#8ee8d5", "#8ebbe8",
"#8e8ee8", "#b28ee8", "#df8ee8", "#e88ecc", "#e88ea0",
"#e88e8e", "#afe88e", "#d1e88e", "#e8dd8e", "#e8b58e",
"#e8b58e", "#e8968e"];
function getHex() {
return hexCodes[Math.floor(hexCodes.length *
Math.random())];
}
function generateWord() { // fetch random word from the words array
return words[Math.floor(words.length * Math.random())];
}
function createButtons(arr) { // parameter, which takes in rawArray.
for (let i = 0; i < arr.length; i++) {
arr[i] = document.createElement("BUTTON");
arr[i].id = i; // set the id.
arr[i].style.backgroundColor = getHex(); // make the background a hex
arr[i].style.borderRadius = "10px"; // make it appear round
arr[i].style.width = "55px";
const alphaText =
document.createTextNode(alphabet[i]);
arr[i].appendChild(alphaText);
document.body.appendChild(arr[i]);
buttons.push(arr[i]);
}
}
function createImages() {
for (let i = 1; i < 11; i++) {
let abc = new Image(40, 70);
abc.id = `sprite${i}`;
abc.src = `images/sprite${i}.png`;
//"images/sprite1.png";
abc.style.display = "none";
// set its display to hidden, no need to use it atm.
document.body.appendChild(abc);
}
}
let word = generateWord();
let wordToList = word.split("");
let foundCount = 0;
let wrongCount = 0;
let oldWrongCount = 0;
let tries = 10;
let revealingArr = new Array(word.length).fill("?");
function processGuess(guessedLetter) {
if (tries > 0) {
let isCorrect = false;
for (let i = 0; i < wordToList.length; i++) {
if (guessedLetter == wordToList[i]) {
foundCount++;
isCorrect = true;
let indexFound = alphabet.findIndex(x => x
== guessedLetter.toUpperCase()); // capitialize guessedLetter because it is lowercase and the alphabet list has capital letters only.
fetchElement(indexFound).style.display =
"none";
// get rid of the button (letter that was correct, to make it easier for the player.)
revealingArr[i] = wordToList[i];
// replace the question marks at the index that the letter was found
}
}
if (!isCorrect) {
oldWrongCount = wrongCount;
wrongCount++;
tries--;
fetchElement(`sprite${wrongCount}`).style.display
= "block";
}
if (oldWrongCount <= wrongCount) {
fetchElement(`sprite${foundCount > 0 &&
oldWrongCount == 0 ? 1 : oldWrongCount}`).style.display =
"none";
}
}
answerRev.innerText = revealingArr.join("");
triesText.innerText = `Tries: ${tries}`;
if (revealingArr.join("") === word) { // they guessed correctly.
triesText.innerText = `Congratulations! You guessed
the word!`;
} else if (tries < 1) {
answerRev.innerText = `Sadly you could not guess the
word, the correct word was ${word}`;
}
}
startGame.onclick = function() {
guide.style.display = "none";
startGame.style.display = "none";
triesText.style.display = "block";
answerRev.style.display = "block";
answerRev.innerText = revealingArr.join("");
createImages();
createButtons(rawArray);
for (let i = 0; i < buttons.length; i++) {
buttons[i].onclick = function() {
console.log("test");
// turn it into lowercase, because the value is///
processGuess(buttons[i].innerText.toLowerCase());
}
}
}