import Router from "./routing/Router"
import TaskPage from "@/pages/TaskPage"
import TasksPage from "@/pages/TasksPage"
import './styles'

export default function App(){

  const routes = {
    '/': TasksPage,
    '/tasks/:id': TaskPage,
    '*': () => <div>404 Page not found</div>,
  }

  return(

    <>
      <Router routes={routes}/>
    </>
  )
}

