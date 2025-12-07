let board=["","","","","","","","",""]
let currentplayer="X"

const wincombo=[
   [0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]

]


function makemove(c,i){
console.log(c,i)
c.innerHTML=currentplayer
board[i] = currentplayer;
if (checkWinner()) {
    alert(currentplayer + " wins!");
    gameOver = true;
    return;
}
currentplayer=currentplayer==="X"?"O":"X"

}
  

 function checkWinner(){
  return wincombo.some(pattern =>{
    let [a,b,c] = pattern;
    return board[a] !== "" &&
    board[a] === board[b] &&
    board[a] === board[c];
  })
 };

