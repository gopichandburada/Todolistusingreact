import { useState } from 'react'
import './App.css'
function App() {
  const[tot,Settask]=useState("");
  const [list,Setlist]=useState([
    {
      id:1,
      task:"learn react"
    },
    {
      id:2,
      task:"lean angular"
    }
  ])
  const handle=()=>{
    if(tot===""){
      alert("please enter any task")
    }else{
    let  newtodo=[...list,{
          id:list.length+1,
          task:tot
      }]
      Setlist(newtodo)
      Settask("")
    }
  }
  const deletet=(id)=>{
    const newlist=list.filter((item)=>item.id!=id);
    Setlist(newlist);
  }
  return (
   <div className='container mt-5 w-50'>
    <h1 className='text-center'>Todo App using React</h1>
   <div className='input-group'>
    <input className='form-control' value={tot} onChange={(e)=>Settask(e.target.value)}/>
    <button className='btn btn-primary' onClick={handle}>Add</button>
   </div>
   <ul className='list-group mt-4'>
    {
      list.map((d)=>(
        <li className='list-group-item'>
      <p>{d.task}</p>
      <button className='btn' onClick={()=>deletet(d.id)}>❌</button>
    </li>
      ))
    }
   </ul>
   </div>
  )
}
export default App
