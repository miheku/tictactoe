import { useEffect, useState } from 'react'
import x from './assets/x.png'
import blank from './assets/blank.png'
import o from './assets/o.png'
function App() {
const [playerOne, setPlayer] = useState(true)
const [pOne, setPOne] = useState([])
const [pTwo, setPTwo] = useState([])
const [count,setCount] = useState(0)
const winning = [ [0,1,2] , [0,3,6] , [0,4,8],
[1,4,7],[2,4,6],[2,5,8],[3,4,5],[6,7,8]]
const[win,setWin] = useState({winner:"No winners", win:false})
function flip(e){
  if(win.win === false){
if(playerOne === true){
e.target.src = x
setPOne(prev => [...prev,parseInt(e.target.id)].sort())
setPlayer(prev => !prev)
setCount(prev => prev+1)
  }else{
    e.target.src = o
    setPlayer(prev => !prev)
    setPTwo(prev => [...prev,parseInt(e.target.id)].sort())
    setCount(prev => prev+1)
  }
  }
  
}
console.log(count)
useEffect(()=>{
winning.forEach(element => {
  if (element.every(w=>pOne.includes(w))){
    setWin({winner:"X", win:true})
  }
  else if(element.every(w=>pTwo.includes(w))){
    setWin({winner:"O",win:true})
  }
});
},[playerOne])
function reset(){
  setCount(0)
  setPlayer(true)
  setPOne([])
  setPTwo([])
  setWin({winner:"No winners", win:false})
  for (let index = 0; index < 9; index++) {
    document.getElementById(index.toString()).src = blank
  }
}
  return (
    <>
    <h1>{playerOne?<span><span style={{fontWeight:"bold"}}>X</span> turn</span>:<span><span style={{fontWeight:"bold"}}>O</span> turn</span>}</h1>
    <div className='container'>
      <img src={blank} width={"100px"} height={"100px"} onClick={flip} id='0'/>
      <img src={blank} width={"100px"} height={"100px"} onClick={flip} id='1'/>
      <img src={blank} width={"100px"} height={"100px"} onClick={flip} id='2'/>
      <img src={blank} width={"100px"} height={"100px"} onClick={flip} id='3'/>
      <img src={blank} width={"100px"} height={"100px"} onClick={flip} id='4'/>
      <img src={blank} width={"100px"} height={"100px"} onClick={flip} id='5'/>
      <img src={blank} width={"100px"} height={"100px"} onClick={flip} id='6'/>
      <img src={blank} width={"100px"} height={"100px"} onClick={flip} id='7'/>
      <img src={blank} width={"100px"} height={"100px"} onClick={flip} id='8'/>
    </div>
    {win.win?<h1>Winner is : <span style={{fontWeight:"bold"}}>{win.winner}</span></h1>:<h1>{win.winner}</h1>}
    {win.win || count === 9?<button onClick={reset}>New Game</button>:null}
      </>
  )
}

export default App
