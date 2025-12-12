let userscore = 0;
let compscore = 0;
const choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
let userscorepara = document.querySelector("#user-score");
let compscorepara = document.querySelector("#comp-score");
const gencompchoice = () => {
    const option = ["rock", "paper", "scissor"];
    const randomidx = Math.floor(Math.random() * 3);
    return option[randomidx];
}
const drawgame = () => {
    msg.innerText = "Game Was Draw.Play again!"
    msg.style.backgroundColor = "#081b31";
    msg.style.color="#fff";
}
const showwinner = (userwin, userchoice, compchoice) => {
    if (userwin) {
        userscore++;
        msg.innerText = "You Win🎉";
        msg.style.backgroundColor = "green";
        userscorepara.innerText = userscore;
    }
    else {
        compscore++;
        msg.innerText = "You Lose."
        msg.style.backgroundColor = "red";
        compscorepara.innerText = compscore;
    }
}
const playgame = (userchoice) => {
    const compchoice = gencompchoice();
    if (userchoice === compchoice) {
        drawgame();
    }
    else {
        let userwin = true;
        if (userchoice === "paper" && compchoice === "rock") {
            userwin = true;
        }
        else if (userchoice === "scissor" && compchoice === "paper") {
            userwin = true;
        }
        else if (userchoice === "rock" && compchoice === "scissor") {
            userwin = true;
        }
        else {
            userwin = false;
        }
        showwinner(userwin, userchoice, compchoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playgame(userchoice);
    })
})