let b = document.getElementById("cgame");
let board = [];
let data = "";
let count = 0;
for (let i = 0; i < 5; i++) {
    board[i] = [".",".",".",".","."];
}
for (let i = 0; i < 5; i++) {
    data += "<br/>";
    for (let j = 0; j < 5; j++) {
        data += board[i][j] + "&nbsp;&nbsp;&nbsp;&nbsp;";
    }
}
b.innerHTML = data;
function changeValue() {
    let X = prompt("X: ");
    let Y = prompt("Y: ");
    data = "";
    if (count % 2 === 0) {
        board[X][Y] = "x";
    } else {
        board[X][Y] = "o";
    }
    for (let i = 0; i < 5; i++) {
        data += "<br/>";
        for (let j = 0; j < 5; j++) {
            data += board[i][j] + "&nbsp;&nbsp;&nbsp;&nbsp;";
        }
    }
    b.innerHTML = "<hr/>" + data;
    count++;
    for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
            if (board[i][j] === "x" && board[i][j+1] === "x" && board[i][j+2] === "x" ||
                board[i][j] === "x" && board[i+1][j] === "x" && board[i+2][j] === "x" ||
                board[i][j] === "x" && board[i+1][j+1] === "x" && board[i+2][j+2] === "x" ||
                board[i][j] === "x" && board[i+1][j-1] === "x" && board[i+2][j-2] === "x") {
                alert("x thắng!!!");
            } else if (board[i][j] === "o" && board[i][j+1] === "o" && board[i][j+2] === "o" ||
                board[i][j] === "o" && board[i+1][j] === "o" && board[i+2][j] === "o" ||
                board[i][j] === "o" && board[i+1][j+1] === "o" && board[i+2][j+2] === "o" ||
                board[i][j] === "o" && board[i+1][j-1] === "o" && board[i+2][j-2] === "o") {
                alert("o thắng!!!")
            }
        }
    }
}