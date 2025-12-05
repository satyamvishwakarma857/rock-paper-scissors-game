let circle = document.querySelectorAll(".circle");
let msg = document.querySelector(".btn");
let no1 = document.querySelector("#no1");
let no2 = document.querySelector("#no2");
let msg1 = document.querySelector("#msg1");
let msg2 = document.querySelector("#msg2");

let youWin = 0;
let computerWin = 0;



const computerChoice = (personChoice) => {
    let selectionChoice = ["rock", "paper", "scissors"]
    let idx = Math.floor(Math.random() * 3);
    return selectionChoice[idx];
    // console.log("your choice ",personChoice);
    // console.log("computer choice ", randomChoice);
}

const checkWinner = (personChoice) => {
    const randomChoice = computerChoice();

    if (personChoice === randomChoice) {
        msg.innerText = "Match Draw ! play again"
        msg.style.backgroundColor = "gray";
        msg1.innerText = `Your choice : ${personChoice}`;
        msg2.innerText = `Computer choice : ${personChoice}`;



    }

    else if (personChoice === "rock") {
        //paper scissors
        if (randomChoice === "scissors") {
            msg.innerText = "You won"
            youWin++;
            no1.innerText = youWin;

            msg.style.backgroundColor = "green";
            msg1.innerText = `Your choice : ${personChoice}`;
            msg2.innerText = `Computer choice : ${randomChoice}`;



        }
        else {
            msg.innerText = "You loss";
            computerWin++;
            no2.innerText = computerWin;

            msg.style.backgroundColor = "red";
            msg1.innerText = `Your choice : ${personChoice}`;
            msg2.innerText = `Computer choice : ${randomChoice}`;

        }
    }
    else if (personChoice === "paper") {
        //rock scissors
        if (randomChoice === "scissors") {
            msg.innerText = "You loss";
            computerWin++;
            no2.innerText = computerWin;
            msg.style.backgroundColor = "red";
            msg1.innerText = `Your choice : ${personChoice}`;
            msg2.innerText = `Computer choice : ${randomChoice}`;



        }
        else {
            msg.innerText = "You win";
            youWin++;
            no1.innerText = youWin;
            msg.style.backgroundColor = "green";
            msg1.innerText = `Your choice : ${personChoice}`;
            msg2.innerText = `Computer choice : ${randomChoice}`;

        }
    }
    else if (personChoice === "scissors") {
        //rock paper
        if (randomChoice === "rock") {
            msg.innerText = "You loss";
            computerWin++;
            no2.innerText = computerWin;
            msg.style.backgroundColor = "red";
            msg1.innerText = `Your choice : ${personChoice}`;
            msg2.innerText = `Computer choice : ${randomChoice}`;

        }
        else {
            msg.innerText = "You won";
            youWin++;
            no1.innerText = youWin;
            msg.style.backgroundColor = "green";
            msg1.innerText = `Your choice : ${personChoice}`;
            msg2.innerText = `Computer choice : ${randomChoice}`;

        }
    }



    // console.log(personChoice);
    // console.log(ComputeChoice);
}


circle.forEach((box) => {

    box.addEventListener("click", () => {
        let personChoice = box.getAttribute("id");
        checkWinner(personChoice);

    })
})



