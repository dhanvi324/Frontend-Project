import React from 'react'
import { useForm } from 'react-hook-form'

function AddTaskForm ({addTask}) 
{
    const {register,handleSubmit,reset,formState: { errors }}=useForm({ mode: "onChange" })
    const submitForm=(obj)=>{
        addTask(obj)
        reset()
    }
  return (
    <div className='flex-col bg-gray-400 justify-between p-10 m-10'>
        <h3 className='text-center text-4xl'> Add Task</h3>
        <form onSubmit={handleSubmit(submitForm)} className='text-center flex justify-around'>
        <div className='flex flex-col '>
            <input type="text" className='border-2 bg-amber-50' placeholder='add task' {...register("task",{required:true,minLength:3})} />
            {
                        errors.task?.type==='required' && <p className="text-red-600">task required</p>
            }
            {
                        errors.task?.type==='minLength' && <p className="text-red-600">Min length is 3</p>
            }
            </div>
            <div className='flex flex-col'>
            <select className='border-2 bg-amber-50' {...register("priority", { required: true })}>
                <option value="low">low</option>
                <option value="medium">medium</option>
                <option value="high">high</option>
                  
            </select>
            {errors.priority && (<p className="text-red-600">Priority required</p>)}
            </div>
            <div className='flex flex-col'>
            <button className="border-2 bg-blue-400"type='submit'>AddTask</button>
            </div>

        </form>
    </div>
  )
}
export default AddTaskForm;