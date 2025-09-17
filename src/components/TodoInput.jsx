import TextField from "@mui/material/TextField"
import { useState } from "react"

export default function TodoInput(props) {

const {handleAddTodos,todos,text} = props
    
  return (
    <div className="main">
      <TextField style={{marginTop:"1em"}} type="text" 
      id="outlined-basic"
      label="Todo-input"
      value={text} 
      placeholder='New To-do'
      variant="outlined"
      />
      <button type="submit" onClick={()=>handleAddTodos(text)}>
        Add Todo
      </button>
    </div>
  )
}
