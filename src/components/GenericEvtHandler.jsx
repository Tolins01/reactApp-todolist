import { useState } from 'react'

export default function GenericEvtHandler() {
    
    const[formData,setFormData] = useState({firstname:"", lastname:""})

    function handleChange(evt){
        const changedEntry = evt.target.name
        const newEntry = evt.target.value
        setFormData((newedit)=>{
            return {...newedit,
                [changedEntry]:newEntry
            }
        })
    }

  return (
    <div>
        <label htmlFor="gen">
            Login Form
        </label>
        <input 
        type="text" 
        name="firstname" 
        id="gen" 
        onChange={handleChange}
        value={formData.firstname}
        placeholder='Login Form'
        />
         <label htmlFor="sign">
            SignUp Form
        </label>
        <input 
        type="text" 
        name="lastname" 
        id="sign" 
        onChange={handleChange}
        value={formData.lastname}
        placeholder='SignUp Form'
        />
      
    </div>
  )
}
