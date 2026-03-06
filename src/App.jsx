import {BrowserRouter,Route,Routes, Navigate} from "react-router-dom";
import {TaskPage} from "./pages/TaskPage";
import{TaskFormPage} from "./pages/TaskFormPage";
import{Navigation} from "./components/Navigation";
import {Toaster} from 'react-hot-toast'

function App(){
  return(
    <div className="container mx-auto">
      <BrowserRouter>
      
      <Navigation></Navigation>

        <Routes>
          
          <Route path="/" element={<Navigate to="/tasks" />}/>
          <Route path="/tasks" element={<TaskPage/>}/>
          <Route path="/tasks/:id" element={<TaskFormPage/>}/>  
          <Route path="/tasks-create" element={<TaskFormPage/>}/>  
        </Routes>
        <Toaster/>
      </BrowserRouter>
    </div>
    
  )
}

export default App