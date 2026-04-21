// import React from 'react'
import { useForm } from "react-hook-form"
import { usePacienteStore } from '../types/store'
import type { DraftPatient } from '../types'
import Error from "./Error"
import { useEffect } from "react"


const Formulario = () => {
    const {register, handleSubmit, formState: {errors}, setValue, reset} = useForm<DraftPatient>()

    const pacienteActivo = usePacienteStore((state) => state.pacienteActivo)
    const agregarPaciente = usePacienteStore((state) => state.agregarPaciente)
    const actualizarPaciente = usePacienteStore((state) => state.actualizarPaciente)
    const limpiarPacienteActivo = usePacienteStore((state) => state.limpiarPacienteActivo)
    

    useEffect(() => {
        if (pacienteActivo) {
            setValue('name', pacienteActivo.name)
            setValue('caretaker', pacienteActivo.caretaker)
            setValue('email', pacienteActivo.email)
            setValue('date', pacienteActivo.date)
            setValue('symptoms', pacienteActivo.symptoms)
        }
    }, [pacienteActivo]) // Se ejecuta cada vez que cambia pacienteActivo

    const registrarPaciente = (data: DraftPatient) => {
        if (pacienteActivo) {
            actualizarPaciente(data) // Modo edicion
        } else {
            agregarPaciente(data) // Modo agregar
        }
        reset()
    }

    const handleCancelar = () => {
        limpiarPacienteActivo()
        reset()
    }



    return (
        <div className="md:w-1/2 lg:w-2/5 mx-5">
            <h2 className="font-black text-3xl text-center">Seguimiento Pacientes</h2>

            <p className="text-lg mt-5 text-center mb-10">
                {pacienteActivo ? 'Edita el Paciente y ' : 'Anade Pacientes y '} {''}
                <span className="text-indigo-600 font-bold">
                    {pacienteActivo ? 'Guarda los Cambios' : 'Administralos'}
                </span>
            </p>

            <form 
                className="bg-white shadow-md rounded-lg py-10 px-5 mb-10"
                noValidate
                onSubmit={handleSubmit(registrarPaciente)}
            >
                <div className="mb-5">
                    <label htmlFor="name" className="text-sm uppercase font-bold">
                        Paciente 
                    </label>
                    <input  
                        id="name"
                        className="w-full p-3  border border-gray-100"  
                        type="text" 
                        placeholder="Nombre del Paciente" 
                        {...register('name', {
                            required: "El nombre del paciente es obligatorio.",
                            maxLength: {value: 20, message: "El nombre no puede exceder de 20 caracteres."}
                        })}
                    />
                    {/* Si existe un error, muestra la etiqueta Error... */}
                    {errors.name && <Error>{errors.name?.message?.toString()}</Error>}
                </div>

                <div className="mb-5">
                    <label htmlFor="caretaker" className="text-sm uppercase font-bold">
                        Propietario 
                    </label>
                    <input  
                        id="caretaker"
                        className="w-full p-3  border border-gray-100"  
                        type="text" 
                        placeholder="Nombre del Propietario" 
                        {...register('caretaker', {
                            required: "El nombre del propietario es obligatorio.",
                            maxLength: {value: 50, message: "El nombre del propietario no puede exceder de 50 caracteres."}
                        })}
                    />
                    {errors.caretaker && <Error>{errors.caretaker?.message?.toString()}</Error>}
                </div>

                <div className="mb-5">
                    <label htmlFor="email" className="text-sm uppercase font-bold">
                        Email 
                    </label>
                    <input  
                        id="email"
                        className="w-full p-3  border border-gray-100"  
                        type="email" 
                        placeholder="Email de Registro" 
                        {...register('email', {
                            required: "El Email del propietario es obligatorio.",
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: "El Email no es válido."
                            }
                        })}
                    />
                    {errors.email && <Error>{errors.email?.message?.toString()}</Error>}
                </div>

                <div className="mb-5">
                    <label htmlFor="date" className="text-sm uppercase font-bold">
                        Fecha Alta 
                    </label>
                    <input  
                        id="date"
                        className="w-full p-3  border border-gray-100"  
                        type="date" 
                        {...register('date', {
                            required: "La fecha de alta es obligatorio."
                        })}
                    />
                    {errors.date && <Error>{errors.date?.message?.toString()}</Error>}
                </div>
                
                <div className="mb-5">
                    <label htmlFor="symptoms" className="text-sm uppercase font-bold">
                        Síntomas 
                    </label>
                    <textarea  
                        id="symptoms"
                        className="w-full p-3  border border-gray-100"  
                        placeholder="Síntomas del paciente" 
                        {...register('symptoms', {
                            required: "Las síntomas del paciente es obligatorio.",
                            minLength: {value: 5, message: "La descripción debe ser más de 5 caracteres."}
                        })}
                    ></textarea>
                    {errors.symptoms && <Error>{errors.symptoms?.message?.toString()}</Error>}
                </div>

                <input
                    type="submit"
                    className="bg-indigo-600 w-full p-3 text-white uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-colors"
                    value={pacienteActivo ? 'Actualizar Paciente' : 'Guardar Paciente'}
                />

                {pacienteActivo && (
                    <button
                        type="button"
                        className="bg-gray-600 w-full p-3 text-white uppercase font-bold hover:bg-gray-700 cursor-pointer transition-colors"
                        onClick={handleCancelar}>
                            Cancelar
                    </button>
                )}
            </form> 
        </div>
    )

}

export default Formulario