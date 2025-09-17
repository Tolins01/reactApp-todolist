import ListItem from '@mui/material/ListItem'
import TextField from '@mui/material/TextField'
import { DeleteOutlineRounded, Send } from '@mui/icons-material';
import { useState,useEffect } from 'react'
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton'
import Box from '@mui/material/Box';

export default function TodoForm({addTodo,editText}) {
   
   const [text,setText]=useState("")
   
    useEffect(()=>{
      if(editText){
        setText(editText)
        editText=""
      }
    },[editText])
  
   const handlechange= (evt)=>{
    setText(evt.target.value)
    }
   
    const handleSubmit = (evt)=>{
    evt.preventDefault();
    addTodo(text)
    setText("")
 }
  
 

  return (
    <Box sx={{display:'flex'}}>
    <ListItem sx={{flexGrow:1, justifyContent:"center"}}>
        <form onSubmit={handleSubmit} action="Submit">
         <TextField
         sx={{width:365, mt:2}}  
         id= "outlined-basic"
         label="Outlined"
         variant="outlined"
         onChange={handlechange}
         value={text}
        slotProps = {{
            input:{endAdornment:
              <InputAdornment position="end">
                <IconButton
                  aria-label={ 'Create Todo'}
                   type="submit"
                >
               <Send/>
                </IconButton>
              </InputAdornment>
            }}}
         />
         </form>
    </ListItem>
   </Box>
  )
}
