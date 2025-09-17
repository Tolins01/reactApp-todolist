import * as React from 'react';
import { useState, useEffect } from "react"
import TodoItem from './TodoItem';
import List from '@mui/material/List';
import Box from '@mui/material/Box';
import TodoForm from './TodoForm';
import {v4 as uuid} from 'uuid'
import Typography from '@mui/material/Typography';
let editText ="";
const getInitialData = ()=>{
     const data = JSON.parse(localStorage.getItem('todos'),)
     if(data){
      return data;
     }else{
     return [];
     }
    }


    export default function TodoList() {
    const [todos, setTodos] = useState(getInitialData);
    const [checked, setChecked] = React.useState([0]);
    
    

    useEffect(()=>{
      localStorage.setItem('todos', JSON.stringify(todos));
    },
    [todos])
    const removeTodo = (id)=>{
      setTodos((prevTodos)=>{
        return prevTodos.filter((t)=> t.id !== id);
      })

    }

    const toggleTodo = (id)=>{
      setTodos((prevTodos)=>{
          return prevTodos.map((todo) =>{
            if(todo.id===id){
              return{...todo,completed:!todo.completed}
            }else{
            return todo;
          }
      });
    });
    };

    const addTodo = (text)=>{
      setTodos(prevTodo=>{
      return [...prevTodo, {text:text, id:uuid(), completed:false}]
      })
    }

    const editTodo = (todo)=>{
         editText = todo.text 
         removeTodo(todo.id)
    }

    return (
      <Box sx={{ display:"flex", 
      justifyContent:"center"}}
      >
       <List sx={{ width: '100%', maxWidth: 400, bgcolor: 'background.paper' }}>
       <Typography sx={{fontWeight:"bold", fontSize:"1.5em", ml:"1em"}}>
         Todos
       </Typography>
       {todos.map((todo) => {

       return (
        <TodoItem todo={todo} key ={todo.id}  remove={removeTodo} editTodo={()=>editTodo(todo)}    toggleTodo={()=> toggleTodo(todo.id)}/>
       )
          
      })}
      <TodoForm addTodo={addTodo} editText={editText}/> 
    </List>
    </Box>
  );
}