import { useContext } from "react";
import Field from "@/shared/components/Field";
import { TasksContext } from "@/entities/todo";





export default function SearchTaskForm(props){

    const {styles}=props

    const{
        searchQuery,
        setSearchQuery,
    }=useContext(TasksContext)

    const onSubmit=(event)=>{
        event.preventDefault()
    }

    return( 
    <form className={styles.form} onSubmit={onSubmit}>
        <Field
            id="new Task-2"
            label='Search task'
            className={styles.field}
            type='text'
            value={searchQuery}
            onInput={(event)=>setSearchQuery(event.target.value)}
        />
    </form>
    )
}