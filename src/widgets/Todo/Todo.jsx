import { useContext } from "react";
import { TasksContext } from '@/entities/todo'
import AddTaskForm from "@/features/add-task";
import SearchTaskForm from "@/features/search-tasks";
import TodoInfo from "@/features/stats";
import { TodoList } from "@/entities/todo";
import Button from "@/shared/components/Button";

import styles from './Todo.module.scss'


export default function Todo(){

    const {firstInCompleteTaskRef}=useContext(TasksContext)


    return(
            
                <div className={styles.todo}>
                <h1 className={styles.title}>To Do List</h1>
                <AddTaskForm styles={styles}/>
                <SearchTaskForm styles={styles}/>
                <TodoInfo styles={styles}/>
                <Button
                    onClick={()=>firstInCompleteTaskRef.current?.scrollIntoView({behavior:'smooth'})}
                >
                    показать последнюю не выполненую 
                </Button>
                <TodoList styles={styles}/>
            </div>
    )

}
