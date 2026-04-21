import Formulario from "./components/Formulario"
import ListadoPacientes from "./components/ListadoPacientes"

// Para notificación de tipo toast
// import { toast } from "react-toastify";
import Toast from 'typescript-toastify';


function App() {
  

  return (
    <>
      <div className="container mx-auto mt-20">
          <h1 className="font-black text-5xl text-center md:w-2/3 md:mx-auto">
            Seguimiento de Pacientes {''}
            <span className="text-indigo-700">Veterinaria</span>
          </h1>

          <div className="mt-12 md:flex">
              <Formulario />
              <ListadoPacientes />
          </div>
      </div>
    </>
  )
}

export default App

// Notificación Toast
// Puesto aqui para que aparezca en toda la pantalla
// this is stupid
export const notifyError = () => {
  // toast.success('Paciente Eliminado')

  new Toast({
    position: "top-right",
    toastMsg: "Paciente Eliminado",
    autoCloseTime: 4500,
    canClose: true,
    showProgress: true,
    pauseOnHover: true,
    pauseOnFocusLoss: true,
    type: "success",
    theme: "light"
  });


  // console.log("Toast hecho")  // DEBUG
}