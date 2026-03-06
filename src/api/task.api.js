import axios from "axios"

//ya que usaremos la misma ruta para casi todo, crearemos una variable para no estar repitiendo
const taskApi = axios.create({
    baseURL: 'http://localhost:8000/tasks/api/v1/tasks/'
})
// axios nos permite hacer peticiones http
export const getAllTasks = () => {
    return taskApi.get('/')//recuerda poner el / al final de la ruta, sino no funcionara
}

export const getTasks = (id) => {
    return taskApi.get(`/${id}`)
}

export const createTask = (task) => {
    return taskApi.post('/', task)
}

export const deleteTask = (id) => {
    return taskApi.delete(`/${id}`)
}

export const updateTask = (id, task) => {
    return taskApi.put(`/${id}/`, task)//porque aqui si tengo que sar el / y arriba no?
    //respuesta: django puede manejar peticiones simples(GET/DELETE) sin el / al final, pero no peticiones que ocupen datos, igual siempre es mejor que le pongas los /
}
//estas funciones tambien puden escribirse asi ya que si haces un arrow functiom en una linea puedes omitir el return
//export const createTask = () => return tasApi.post('/')