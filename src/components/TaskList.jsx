import { useEffect, useState } from "react"
import {getAllTasks} from "../api/task.api"
import { TaskCard } from "./TaskCard";

export function TaskList() {

    //useState se usa para guardar variables
    const [tasks, setTasks] = useState([]);//los [] en usestate indican que inicia como arreglo vacio y ya despues lo va llenando

    // useEffect hace una accion en cuanto carga la pagina, en este caso avisar por consola que ya se cargo 
    useEffect(() =>{
        //tenemos que llamar las tareas de forma asincrona, para eso son el async y await
        async function loadTask(){
            const res = await getAllTasks(); //traemos las tareas
            console.log(res);//mostramos en consola las tareas
            setTasks(res.data);
        }
        loadTask();

        
    }, []);
    //por cada task crearemos un div que contenga el titulo y su descripcion
    return <div className="grid grid-cols-3 gap-3">
                {tasks.map( task =>(
                    <TaskCard key={task.id} task={task}/>
                ))}
            </div>
            
    
}
