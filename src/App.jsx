import { useState, useEffect } from "react"
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import TodoInput from "./components/TodoInput"
import TodoList from "./components/TodoList"
import GenericEvtHandler from "./components/GenericEvtHandler";
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import NavBar from "./components/NavBar"

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

function App() {


  return (
    <> 
    <div className="main">
      {/* <GenericEvtHandler/> */}
        <NavBar/>
      <TodoList />
    </div>
    </>
  )
}

export default App
