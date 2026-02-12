let boxes = document.querySelectorAll(".box");
let turnO = true;
let winnerMsg= document.querySelector(".winner");
let msgHide=document.querySelector(".msg-hide");
let resetBtn=document.querySelector(".resetBtn");
let winPatterens= [
                   [0,1,2],
                   [3,4,5],
                   [6,7,8],
                   [0,3,6],
                   [1,4,7],
                   [2,5,8],
                   [0,4,8],
                   [2,4,6]
];

const resetGame =() =>{
    turnO=true;
    enableBtn();
    msgHide.classList.add("hide");

};



boxes.forEach((box) => {
     box.addEventListener( "click", () => {
         if (turnO===true){
            box.innerText="O";
            turnO= false;
         }else{
            box.innerText="X";
            turnO= true;
         }
         box.disabled=true;
         checkWinner();
         
    });
    
});
const enableBtn =()=>{
    boxes.forEach((box) =>{
          box.disabled=false;
          box.innerText="";
    });
};
const disableBtn =()=>{
    boxes.forEach((box) => {
         box.disabled=true; 
    });
};
const showWinner = (win)=> {
        winnerMsg.innerText=`Congratulaions! Player ${win} wins`;
        msgHide.classList.remove("hide");
        disableBtn();
    };


const checkWinner=() =>{
    for(let pattern of winPatterens){
        console.log(pattern);
        let pos1=boxes[pattern[0]].innerText;
        let pos2=boxes[pattern[1]].innerText;
        let pos3=boxes[pattern[2]].innerText;
        console.log(pos1,pos2,pos3);
        if (pos1!=""&&pos2!=""&&pos3!=""){
            if(pos1===pos2&& pos2===pos3){     
                console.log("winner");
                disableBtn();
                showWinner(pos1);
            }
        }        
    };
};
resetBtn.addEventListener("click", resetGame);