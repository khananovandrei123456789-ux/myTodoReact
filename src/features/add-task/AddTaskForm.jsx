import { useContext, useState } from "react";
import Button from "@/shared/components/Button";
import Field from "@/shared/components/Field";
import { TasksContext } from "@/entities/todo";





export default function AddTaskForm(props){

    const {styles}=props


    const {
        addTask,
        setNewTaskTitle,
        newTaskTitle,
        newTaskInputRef,
    }=useContext(TasksContext)


    const [error,setError]=useState('')
    
    const onInput=(event)=>{
        const { value } = event.target
        const clearValue=value.trim()
        const hasOnlySpaces=value.length>0 && clearValue.length===0

        setNewTaskTitle(value)
        setError(hasOnlySpaces ? 'The task cennot be empty' : '' )
    }

    const clearNewTaskTitle=newTaskTitle.trim()
    const isNewTaskTitleEmpty=clearNewTaskTitle.length===0


    const onSubmit=(event)=>{
        event.preventDefault()

        if(!isNewTaskTitleEmpty){
            addTask(clearNewTaskTitle)
        }
    }

    return(
    <form className={styles.form} onSubmit={onSubmit}>
            <Field
                id='new task'
                className={styles.field}
                label='New Task Title'
                value={newTaskTitle}
                onInput={onInput}
                ref={newTaskInputRef}
                error={error}
            />
            <Button
                children='Add'
                className='button'
                type='submit'
                isDisabled={isNewTaskTitleEmpty}
            ></Button>
        </form>
    )
}