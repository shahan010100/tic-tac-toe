//script file for tic tac toe game.
const Gameboard=(function(){
    const gameBoard=[1,2,3,4,5,6,7,8,9];
    let count=1;
    function setValue(num, value)
    {
        if(num>=0 && num<=8)
        {
            if(typeof gameBoard[num]==='number')
            {gameBoard[num]=value;
                whoWins(value);
                count++;
            }
            
            else{
                console.log('Already filled.');
            }
        }
        else{
            console.log('no such box is present');
        }
        
    }
    function getValue(num)
    {
        if(num>=0 && num<=8)
        console.log(gameBoard[num]);
        else{
            console.log('no such box is present');
        }
    }
    function whoWins(currentValue){
        const gameStatus=document.querySelector('.game-status');
        const header=document.querySelector('.header');
        if((gameBoard[0]===gameBoard[1] && gameBoard[1]===gameBoard[2])
            ||(gameBoard[3]===gameBoard[4] && gameBoard[4]===gameBoard[5])
            ||(gameBoard[6]===gameBoard[7] && gameBoard[7]===gameBoard[8])
            ||(gameBoard[0]===gameBoard[3] && gameBoard[3]===gameBoard[6])
            ||(gameBoard[1]===gameBoard[4] && gameBoard[4]===gameBoard[7])
            ||(gameBoard[2]===gameBoard[5] && gameBoard[5]===gameBoard[8])
            ||(gameBoard[0]===gameBoard[4] && gameBoard[4]===gameBoard[8])
            ||(gameBoard[2]===gameBoard[4] && gameBoard[4]===gameBoard[6]))
            {
                if(currentValue=='X')
                    {
                        console.log('player1 wins!');
                        header.textContent='GAME OVER!';
                        gameStatus.textContent='Player 1 Wins!';
                        
                        
                    }
                else
                {
                    console.log('player2 wins!');
                    header.textContent='GAME OVER!';
                    gameStatus.textContent='Player 2 Wins!';
                    
                }  

            }
            else{
            const itemToCheck=[1,2,3,4,5,6,7,8,9];
            const tie=itemToCheck.some(item=>gameBoard.includes(item));
            if(tie===false)
            {
                console.log('game is draw!');
                header.textContent='GAME OVER!';
                gameStatus.textContent='No one wins!';
                
            }
        }

           
    }
    function reset(){
        for(let i=0; i<=8; i++)
        {
            gameBoard[i]=i+1;
        }
        count=1;
        let divs=document.querySelectorAll('.game-board div');
        
        divs.forEach(div=>div.textContent='');
        
    }
    function getCount(){
        return count;
    }

    return {setValue, getValue, getCount, reset};

}
    
)();
const Player=function(name, value)
{
    const {setValue}=Gameboard;
    return {name, value, setValue};
}
player1=Player('player1', 'X');
player2=Player('player2', 'O');

function display(){

const divs=[0,1,2,3,4,5,6,7,8];
divs.forEach(boxId=>{
    let div=document.querySelector('#b'+boxId);
    div.classList.add('gameStart');
    let gameStatus=document.querySelector('.game-status');
    gameStatus.textContent='Game Started!'
    div.addEventListener('click',()=>{
        let count=Gameboard.getCount();
        let header=document.querySelector('.header');
        if(count%2==0){
            if(div.textContent!=='X' && header.textContent!=='GAME OVER!')
            {div.textContent=player2.value;
            player2.setValue(boxId, player2.value);}
            
            
        }
        else{
            if(div.textContent!=='O' && header.textContent!=='GAME OVER!')
            {div.textContent=player1.value;
            player1.setValue(boxId, player1.value);}
            
            
        }
    });
})
}
const startBtn=document.querySelector('#start');
startBtn.addEventListener('click', ()=>{
    let header=document.querySelector('.header');
    header.textContent='Tic Tac Toe';
    display(); Gameboard.reset();
    const resetBtn=document.querySelector('#restart');
resetBtn.addEventListener('click', ()=>{const gameStatus=document.querySelector('.game-status');
    gameStatus.textContent='Game RESTARTED!';
    const header=document.querySelector('.header');
    header.textContent='Tic Tac Toe';
    Gameboard.reset();
});
});
