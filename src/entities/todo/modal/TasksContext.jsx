import { createContext,useMemo } from "react";
import useTasks from './useTasks'
import useIncompleteTasksScroll from "./useIncompleteTasksScroll";


export const TasksContext= createContext({})

export const TasksProvider=(props)=>{
    const {children}=props

    const {
        tasks,
        filteredTasks,
        deleteTask,
        deleteAllTasks,
        toggletaskComplete,

        newTaskTitle,
        setNewTaskTitle,
        searchQuery,
        setSearchQuery,
        newTaskInputRef,
        addTask,
        disappearingTaskId,
        appearingTaskId,
    }=useTasks()

    const {
        firstInCompleteTaskId,
        firstInCompleteTaskRef,
    }=useIncompleteTasksScroll(tasks)

    const value=useMemo(()=>({
        tasks,
        filteredTasks,
        deleteTask,
        deleteAllTasks,
        toggletaskComplete,
        newTaskTitle,
        setNewTaskTitle,
        searchQuery,
        setSearchQuery,
        newTaskInputRef,
        addTask,
        disappearingTaskId,
        appearingTaskId,
        firstInCompleteTaskId,
        firstInCompleteTaskRef,
    }),[
        tasks,
        filteredTasks,
        deleteTask,
        deleteAllTasks,
        toggletaskComplete,
        newTaskTitle,
        setNewTaskTitle,
        searchQuery,
        setSearchQuery,
        newTaskInputRef,
        addTask,
        disappearingTaskId,
        appearingTaskId,
        firstInCompleteTaskId,
        firstInCompleteTaskRef,
    ])

    return(
        <TasksContext.Provider value={value}>
        {children}
        </TasksContext.Provider>
    )
}