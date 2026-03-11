import React from 'react'

export default function TaskItem({ task, deleteTask, toggle }) {
  return (
    <div className='flex justify-around items-center'>
      <input type="checkbox" checked={task.completed} onChange={() => toggle(task)} className="mt-1 w-4 h-4"/>
      <div className='flex flex-col p-2 m-2 border-2 bg-amber-50 w-2xl text-center'>
      <h4 className='text-3xl'> {task.task}</h4>
      <h4>Priority:{task.priority}</h4>
      </div>
      <button onClick={()=>deleteTask(task)} className='bg-blue-400 border-2'>Delete-Task</button>
    </div>
  )
}
