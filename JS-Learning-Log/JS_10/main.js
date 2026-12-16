let playgame = confirm("Shall we play rock, paper or scissors?");

if(playgame) {
    let playerChoice = prompt("Please enter rock, paper or scissors.");
    if(playerChoice) {
        let playerOne = playerChoice.trim().toLowerCase();
        if(playerOne === "rock" || playerOne === "paper" || playerOne === "scissors") {
            let computerChoice = Math.floor(Math.random() * 3 + 1);
            let computer= computerChoice === 1 ? "rock" : computerChoice === 2 ? "paper" : "scissors";

            if((computer === "rock" && playerOne === "scissors") || (computer === "scissors" && playerOne === "paper") || (computer === "paper" && playerOne === "rock")) {
                alert("computer Win");
            }else if ((computer === "rock" && playerOne === "rock") || (computer === "scissors" && playerOne === "scissors") || (computer === "paper" && playerOne === "paper")) {
                alert("Draw");
            }else {
                alert("you Win");
            }

            let playAgain = confirm("You wanna play again");
            playAgain ? location.reload() : alert("ok Thank for play");
            
        }
    }else {
        alert("I guess you changed your mind. Maybe next time.")
    }
}else {
    alert("OK,maybe next time");
}