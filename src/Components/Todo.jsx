import React, { useState } from "react";;
import { RiDeleteBin6Line } from "react-icons/ri";

const Todo = ({id, text, onDelete, completed, toggle}) => {

  const isChecked = completed;


  return (
    <li className='flex items-center gap-2 my-4'>
        <div className='flex items-center gap-4 w-full'>
            <input type="checkbox" id={id} className='h-4 w-4' checked={isChecked} onChange={() => toggle(id)} />
        {
          !isChecked ? 
          <div className='bg-[#e6f6ff] flex justify-between items-center w-full'>
            <label htmlFor={id} className='  p-2 rounded-sm border-l-4 border-l-[#096f92]' >{text}</label>
            <RiDeleteBin6Line className='mr-4'onClick={() => onDelete(id)} />  
         </div> : <div className='bg-[#e6f6ff] flex justify-between items-center w-full line-through'>
            <label htmlFor={id} className='  p-2 rounded-sm border-l-4 border-l-[#096f92]' >{text}</label>
            <RiDeleteBin6Line className='mr-4'onClick={() => onDelete(id)} />  
         </div>
        }
         
        </div>   
    </li>
  )
}

export default Todo