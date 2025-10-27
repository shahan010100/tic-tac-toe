//script file for tic tac toe game.
const Gameboard=(function(){
    const gameBoard=[1,2,3,4,5,6,7,8,9];
    function setValue(num, value)
    {
        if(num>=0 && num<=8)
        {
            if(gameBoard[num]!=='X' && gameBoard[num]!=='O')
        gameBoard[num]=value;
            else{
                console.log('Already filled.');
            }
        }
        else{
            console.log('no such box is present');
        }
        whoWins(value);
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
                        reset();
                    }
                else
                {
                    console.log('player2 wins!');
                    reset();
                }                
            }
            else{
            const itemToCheck=[1,2,3,4,5,6,7,8,9];
            const tie=itemToCheck.some(item=>gameBoard.includes(item));
            if(tie===false)
            {
                console.log('game is draw!');
            }
        }

           
    }
    function reset(){
        for(let i=0; i<=8; i++)
        {
            gameBoard[i]=i+1;
        }
    }

    return {setValue, getValue};

}
    
)();
const Player=function(name, value)
{
    const {setValue}=Gameboard;
    return {name, value, setValue};
}
player1=Player('player1', 'X');
player2=Player('player2', 'O');
