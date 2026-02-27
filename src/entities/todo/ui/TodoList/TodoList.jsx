import TodoItem from "../TodoItem/TodoItem";
import { memo, useContext } from "react";
import { TasksContext } from "../../modal/TasksContext"



function TodoList(props){


    const {styles}=props

    const {
            tasks,
            filteredTasks
        }=useContext(TasksContext)

    const hasTasks=tasks.length>0
    const isEmptyFilteredTasks=filteredTasks?.length===0

    if(!hasTasks){
        return (
            <div className={styles.emptyMessage}>задач пока нет</div>
        )
    }

    if(hasTasks && isEmptyFilteredTasks){
        return (<div className={styles.emptyMessage}>задача не найдена</div>)
    }

    return(
    <ul className={styles.list}>
        {/* {tasks.map((task)=>(
            <TodoItem
                className="todo__item"
                id={task.id}
                isDone={task.isDone}
                title={task.title}
                key={task.id}
            />
        ))} */}    {/* можно записать и так, это правильно, но можно короче с тем же смыслом */}
        {(filteredTasks ?? tasks).map((task)=>(
            <TodoItem
                className={styles.item}
                {...task}
                key={task.id}
            />
        ))}
    </ul>
    )
}

export default memo(TodoList)