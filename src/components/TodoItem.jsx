import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Checkbox from '@mui/material/Checkbox';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

export default function TodoItem(Props){
     const {todo, remove,toggleTodo, editTodo} = Props 
     const labelId = `checkbox-list-label-${todo.id}`;
     const removeTodo = ()=>{
        remove(todo.id)
     }
     return (
      <ListItem
            secondaryAction={
              <IconButton edge="end" aria-label="comments" onClick={removeTodo}>
                <DeleteIcon 
                />
              </IconButton>
            }
            disablePadding
            
          >
            <ListItemButton role={undefined}  dense>
              <ListItemIcon>
                <Checkbox
                  edge="start"
                  checked={todo.completed}
                  tabIndex={-1}
                  disableRipple
                  onChange={toggleTodo}
                  inputProps={{ 'aria-labelledby': labelId }}
                />
                 
              </ListItemIcon >
              {todo.completed===true? <ListItemText sx = {{ textDecoration:"line-through red",contain:"paint"}} id={labelId} primary={`Line item ${todo.text + 1}`} />: <ListItemText sx = {{contain:"paint"}} id={labelId} primary={`Line item ${todo.text + 1}`} />}
              <EditIcon  onClick={editTodo}/>
            </ListItemButton>
          </ListItem>
    )
  }



