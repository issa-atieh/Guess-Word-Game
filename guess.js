// Sitteng Game Name
const gameName = "Guess The Word";
document.title = gameName;
document.querySelector("h1").innerHTML = gameName;
document.querySelector(
  "footer"
).innerHTML = `${gameName} Game Created By Issa Mo`;

let numbersOfTries = 5;
let numbersOfLetter = 6;
let currentTry = 1;
let messageArea = document.querySelector(".message");
let btnHint = document.querySelector(".hint");
let spanHint = document.querySelector(".hint span");
let hintNumbers = 2;
let wordToGuess = "";
let words = ["elzero", "update", "delete", "letter", "dotnet"];
wordToGuess = words[Math.floor(Math.random() * words.length)];

spanHint.innerHTML = hintNumbers;

function generateInputs() {
  const inputContainer = document.querySelector(".inputs");

  // Create Container
  for (let i = 1; i <= numbersOfTries; i++) {
    let tryDiv = document.createElement("div");
    tryDiv.classList.add(`try-${i}`);
    tryDiv.innerHTML = `<span>Try ${i}</span>`;
    inputContainer.appendChild(tryDiv);

    if (i !== 1) tryDiv.classList.add("disabled-inputs");

    // Create Inputs
    for (let j = 1; j <= numbersOfLetter; j++) {
      let input = document.createElement("input");
      input.type = "text";
      input.id = `guess-${i}-letter-${j}`;
      input.setAttribute("maxlength", "1");
      tryDiv.appendChild(input);
    }
  }

  // focus in the first input
  inputContainer.childNodes[0].childNodes[1].focus();

  // disable all input except first one
  const inputInDisabledDiv = document.querySelectorAll(
    ".disabled-inputs input"
  );
  inputInDisabledDiv.forEach((input) => (input.disabled = true));

  // Convert letter to upper case
  const inputs = document.querySelectorAll("input");
  inputs.forEach((input, index) => {
    input.addEventListener("input", function () {
      this.value = this.value.toUpperCase();
      // console.log(index);
      const nextInput = inputs[index + 1];
      if (nextInput) nextInput.focus();
    });

    input.addEventListener("keydown", function (event) {
      // console.log(event);
      const currentIndex = Array.from(inputs).indexOf(event.target); // or this
      // console.log(currentIndex);
      if (event.key === "ArrowRight") {
        const nextInput = currentIndex + 1;
        if (nextInput < inputs.length) inputs[nextInput].focus();
      }
    });

    input.addEventListener("keydown", function (event) {
      // console.log(event);
      const currentIndex = Array.from(inputs).indexOf(event.target); // or this
      // console.log(currentIndex);
      if (event.key === "ArrowLeft") {
        const prevInput = currentIndex - 1;
        if (prevInput >= 0) inputs[prevInput].focus();
      }
    });
  });
}

const btnCheck = document.querySelector(".check");
btnCheck.addEventListener("click", handleGuesses);

function handleGuesses() {
  let successGuess = true;

  for (let i = 1; i <= numbersOfLetter; i++) {
    const inputField = document.querySelector(
      `#guess-${currentTry}-letter-${i}`
    );
    const letter = inputField.value.toLowerCase();
    const actualLetter = wordToGuess[i - 1];

    if (letter === actualLetter) {
      inputField.classList.add("in-place");
    } else if (wordToGuess.includes(letter) && letter !== "") {
      inputField.classList.add("not-place");
      successGuess = false;
    } else {
      inputField.classList.add("no");
      successGuess = false;
    }
  }

  if (successGuess) {
    messageArea.innerHTML = `You Win The word is <span>${wordToGuess}</span>`;
    let allDiv = document.querySelectorAll(".inputs > div");
    allDiv.forEach((div) => div.classList.add("disabled-inputs"));
    btnCheck.disabled = true;
    btnHint.disabled = true;
  } else {
    document
      .querySelector(`.try-${currentTry}`)
      .classList.add("disabled-inputs");

    let input = document.querySelectorAll(`.try-${currentTry} input`);
    input.forEach((i) => (i.disabled = true));

    currentTry++;

    let currentIndex = document.querySelectorAll(`.try-${currentTry} input`);
    currentIndex.forEach((i) => (i.disabled = false));
    let el = document.querySelector(`.try-${currentTry}`);
    if (el) {
      document
        .querySelector(`.try-${currentTry}`)
        .classList.remove("disabled-inputs");
    } else {
      btnCheck.disabled = true;
      btnHint.disabled = true;
      messageArea.innerHTML = `You Lose The Word Is <span>${wordToGuess}</span>`;
    }
  }
}

btnHint.addEventListener("click", getHint);

function getHint() {
  if (hintNumbers > 0) {
    hintNumbers--;
    spanHint.innerHTML = hintNumbers;
    if (hintNumbers === 0) btnHint.disabled = true;

    const enabledInputs = document.querySelectorAll("input:not([disabled])");
    // console.log(enabledInputs);
    const emptyEnabledInputs = Array.from(enabledInputs).filter(
      (input) => input.value === ""
    );
    // console.log(emptyEnabledInputs);

    if (emptyEnabledInputs.length > 0) {
      const randomIndex = Math.floor(Math.random() * emptyEnabledInputs.length);
      const randomInput = emptyEnabledInputs[randomIndex];
      const indexToFill = Array.from(enabledInputs).indexOf(randomInput);

      if (indexToFill.length !== -1) {
        randomInput.value = wordToGuess[indexToFill].toUpperCase();
      }
    }
  }
}

function handleBackSpace(event) {
  if (event.key === "Backspace") {
    let inputs = document.querySelectorAll("input:not([disabled])");
    let currentIndex = Array.from(inputs).indexOf(document.activeElement);

    if (currentIndex > 0) {
      const currentInput = inputs[currentIndex];
      const prevInput = inputs[currentIndex - 1];
      currentInput.value = "";
      prevInput.value = "";
      prevInput.focus();
    }
  }
}

document.addEventListener("keydown", handleBackSpace);

window.onload = function () {
  generateInputs();
};
