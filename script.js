let pturn = true;
let board = [
	[null, null, null],
	[null, null, null],
	[null, null, null],
];
function add(btnID) {
	let [x, y] = mapArray(btnID);
	console.log(x, y);
	if (board[x][y] != null) {
		console.log(board[x][y]);
		console.log("Not null in board");
		console.log(board);
		return;
	}
	if (pturn == true) {
		addx(x, y);
	} else {
		addo(x, y);
	}
	checkWin();
	pturn = !pturn;
	console.log(board);
	setValues();
}

function addx(x, y) {
	board[x][y] = "X";
}

function addo(x, y) {
	board[x][y] = "O";
}

function mapArray(btnID) {
	console.log(btnID);
	switch (btnID) {
		case 1:
			return [0, 0];
			break;
		case 2:
			return [0, 1];
			break;
		case 3:
			return [0, 2];
			break;
		case 4:
			return [1, 0];
			break;
		case 5:
			return [1, 1];
			break;
		case 6:
			return [1, 2];
			break;
		case 7:
			return [2, 0];
			break;
		case 8:
			return [2, 1];
			break;
		case 9:
			return [2, 2];
			break;
	}
}

function setValues() {
	counter = 1;
	while (counter <= 9) {
		let [x, y] = mapArray(counter);
		if (board[x][y] != null) {
			document.getElementById(counter).innerHTML = board[x][y];
		}
		counter += 1;
	}
	return;
}

function checkWin() {
	if (
		(board[0][0] == board[0][1] &&
			board[0][1] == board[0][2] &&
			board[0][0] != null) ||
		(board[1][0] == board[1][1] &&
			board[1][1] == board[1][2] &&
			board[1][0] != null) ||
		(board[2][0] == board[2][1] &&
			board[2][1] == board[2][2] &&
			board[1][0] != null) ||
		(board[0][0] == board[1][1] &&
			board[0][1] == board[2][2] &&
			board[0][0] != null)
	) {
		alert("WINNER!!!!");
	}
}
