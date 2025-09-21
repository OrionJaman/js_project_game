let box=document.querySelectorAll(".box");
let rs=document.querySelector("#reset");
let player0=true;
let newgame=document.querySelector("#newgame");
let msg=document.querySelector("#msg");


const win=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]
const checkWinner=()=>{
   for(let el of win){
    let f1=box[el[0]].innerText;
    let f2=box[el[1]].innerText;
    let f3=box[el[2]].innerText;
    // console.log(f1,f2,f3);
    
    if(f1===f2 && f2===f3 && f1!="" && f2!="" && f3!=""){
      
        return true;
    }
   }
   return false;
}
const showWinner=(winner)=>{
        msg.innerText=`Congratulations,Winner is player ${winner}`;
        msg.classList.remove("hide");
      }
const disableAll= ()=>{
          for(let bx of box){
            
            bx.disabled=true;
          }          

 }
 const enableAll= ()=>{
          for(let bx of box){
            
            bx.disabled=false;
            bx.innerText="";
            bx.style.backgroundColor="white";
            msg.classList.add("hide");
          }          

 }
box.forEach((vl)=>{
    vl.addEventListener("click",()=>{
        if(player0==true){
            vl.innerText="O";
            vl.style.backgroundColor="green";
        }
        else{
            vl.innerText="X";
            vl.style.backgroundColor="pink";
        }
        
        player0=!player0;
        vl.disabled=true;
        let iswin=checkWinner();
        if(iswin){
            let who=player0==true?2: 1;
            
          showWinner(who);
        disableAll();
          
        }
    })
});
const resetGame=()=>{
        
    player0=true;
    enableAll();
 }
 rs.addEventListener("click",resetGame);
 newgame.addEventListener("click",resetGame);