import React from 'react'
import TaskItem from './TaskItem'
export default function TaskList({ tasks, deleteTask, toggle }) {
  return (
    <div className="m-10 bg-gray-400 ">
       <h3 className='text-center text-4xl p-3'>Task-Item</h3>
    {
      tasks.length === 0 ? (
        <p className="text-center text-gray-500">No Tasks Yet</p>
      ) : (
        tasks.map((obj) => (
          <TaskItem
            key={obj.id}
            task={obj}
            deleteTask={deleteTask}
            toggle={toggle}
          />
        ))
      )
    }
  </div>
  )
}
