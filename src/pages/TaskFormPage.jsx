import {useForm} from "react-hook-form";
import { useEffect } from "react";
import { createTask, deleteTask, updateTask, getTasks } from "../api/task.api";  
import { useNavigate, useParams } from "react-router-dom";//useparams es para obtener parametros de la url
import { toast } from "react-hot-toast";

export function TaskFormPage() {
    
    //register nos sirve para guardar cada campo, mientras que handlesubmit para el envio del formulario
    const {register, handleSubmit, formState: {errors}, setValue} = useForm();
    const navigate = useNavigate();
    const params = useParams();

    //creamos una funcion que maneje el envio de datos al enviar el formulario
    const onSubmit = handleSubmit(async (data) =>{
        if(params.id){
            console.log('actualizando');
            await updateTask(params.id, data);
            toast.success('tarea actualizada', {position: 'bottom-right'});
        } else{
            console.log(data);
            await createTask(data);     
            toast.success('tarea creada', {position: 'bottom-right'});
        }
        navigate("/tasks");
    });

    useEffect(() => {
        async function loadTask(){
            if (params.id){
                console.log('obteniendo datos');
                const res = await getTasks(params.id);
                setValue('title', res.data.title);
                setValue('description', res.data.description);
                console.log(res);
            }
        }
        loadTask();
    }, [])

    return (
        <div className="max-w-lg mx-auto">
            
            <form onSubmit={onSubmit}>
                <input className="bg-zinc-700 rounded-lg block w-full mb-3"
                    type="text"
                    placeholder="title"
                    {...register("title",{ required:true})}
                />
                {errors.title && <span>este campo es requerido</span>}

                <textarea rows="3" className="bg-zinc-700 rounded-lg block w-full mb-3"
                    placeholder="Description"
                    {...register("description",{required:true})}
                />
                {errors.description && <span>este campo es requerido</span>}

                <button className="bg-indigo-500 p-3 rounded-lg block w-full mt-3">Save</button>
            </form>

            {params.id && <div className="flex justify-end">
                <button className="bg-red-500 p-3  rounded-lg w-48 mt-3" onClick={async () =>{
                const acepted = window.confirm('seguro que deseas eliminar este task?')
                if(acepted){
                    await deleteTask(params.id);
                    toast.success('tarea eliminada', {position: 'bottom-right'});
                    navigate('/tasks');
                }
                }}>Delete</button>
            </div>
            }
            

        </div>
    )
}

