import type { Patient } from "../types"
import PacienteDetalle from "./PacienteDetalle"
import { usePacienteStore } from '../types/store'

import { useState } from "react";
import DialogModal from "./DialogModal";

// Para notificación de tipo toast
import { notifyError } from "../App"


type PacienteProps = {
    paciente: Patient
}

const Paciente = ({ paciente }: PacienteProps) => {
    const eliminarPaciente = usePacienteStore((state) => state.eliminarPaciente)
    const establecerPacienteActivo = usePacienteStore((state) => state.establecerPacienteActivo)
    //const getPatientById = usePacienteStore((state) => state.getPatientById)

    // Notificación Toast
    // const notify = () => toast.error('Paciente Eliminado');
    // const notifyError = () => {
    //     toast.success('Paciente Eliminado')
    //     console.log("Toast hecho")
    // }
    
    const handleClickEliminar = () => {
        eliminarPaciente(paciente.id)
        notifyError()
    }

    const handleClickEditar = () => {
        establecerPacienteActivo(paciente)
    }

    const [isOpened, setIsOpened] = useState(false);

    const onProceed = () => {
        handleClickEliminar();
        
        // console.log("Paciente eliminado");  // DEBUG
    };

    return (
        <div className="mx-5 my-10 px-5 py-10 bg-white shadow-md rounded-xl">
            <PacienteDetalle label="ID" data={paciente.id} />
            <PacienteDetalle label="Nombre" data={paciente.name} />
            <PacienteDetalle label="Propietario" data={paciente.caretaker} />
            <PacienteDetalle label="Email" data={paciente.email} />
            <PacienteDetalle label="Fecha Alta" data={paciente.date || ''} />
            <PacienteDetalle label="Síntomas" data={paciente.symptoms} />

            <div className="flex flex-col lg:flex-row gap-3 justify-between mt-10">
                <button
                    type="button"
                    className="py-2 px-10 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase rounded-lg"
                    onClick={handleClickEditar}
                >Editar</button>

                <button
                    type="button"
                    className="py-2 px-10 bg-red-600 hover:bg-red-700 text-white font-bold uppercase rounded-lg"
                    onClick={() => setIsOpened(true)}
                >Eliminar</button>
                <DialogModal
                    title="¿Estás seguro/a de que quieres eliminar a este paciente?"
                    isOpened={isOpened}
                    onProceed={onProceed}
                    onClose={() => setIsOpened(false)}
                >
                    <p>¿Estás seguro/a de que quieres eliminar a {paciente.name} de {paciente.caretaker}? Lleva registrado/a desde {paciente.date}.</p>
                </DialogModal>
            </div>
        </div>
    )
}

export default Paciente