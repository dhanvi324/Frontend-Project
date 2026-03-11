import React from 'react'
import AddTaskForm from './AddTaskForm'
import TaskList from './TaskList'
import { useState } from 'react'

export default function TaskManager() {
    let [Task,setTask]=useState([])
    const addTask=(prop)=>{
        const newtask={
            id:Date.now(),
            task:prop.task,
            priority:prop.priority,
            completed:false
        }
        setTask(prev=>[...prev,newtask])
    }
    const deleteTask=(prop)=>{
        setTask(prev=>prev.filter(obj=>obj.id!=prop.id))
    }
    const toggle=(prop)=>{
        setTask(prev=>prev.map(obj=>obj.id==prop.id?{...obj,completed:!obj.completed}:obj))
    }
    const TaskLength=Task.length
    const CompletedCount=Task.filter(obj=>obj.completed).length
  return (
    <div >
        <AddTaskForm addTask={addTask} />
        <TaskList tasks={Task} 
  deleteTask={deleteTask} 
  toggle={toggle}  />
  <h2 className="text-center text-xl font-bold mt-6">
      Total Tasks: {TaskLength} | Completed: {CompletedCount} </h2>
    </div>
  )
}
