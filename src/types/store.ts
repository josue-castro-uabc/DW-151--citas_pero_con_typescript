import { create } from 'zustand'
import { persist } from 'zustand/middleware'    // Para la implementación de localstorage
import type { DraftPatient, Patient } from '../types'
import { v4 as uuidv4 } from 'uuid'


// 1. Definir el tipo del estado
type PacientesState = {
    pacientes: Patient[];
    pacienteActivo: Patient | null;

    agregarPaciente: (data: DraftPatient) => void;
    eliminarPaciente: (id: Patient['id']) => void;
    establecerPacienteActivo: (paciente: Patient) => void;
    actualizarPaciente: (data: DraftPatient) => void;
    limpiarPacienteActivo: () => void;
}


// 2. Función auxiliar para crear un paciente con ID
const crearPaciente = (data: DraftPatient): Patient => {
    return {
        id: uuidv4(),
        ...data
    }
}


// 3. Crear el store
// El segundo paréntesis es para que TypeScript pueda inferir correctamente los tipos.
export const usePacienteStore = create<PacientesState>()(
    persist((set) => ({
        pacientes: [],
        pacienteActivo: null,
    
        agregarPaciente: (data) =>
            set((state) => ({ pacientes: [...state.pacientes, crearPaciente(data)] })),
    
        eliminarPaciente: (id) => {
            set((state) => ({
                // reemplazamos los pacientes con el resultado de filtrar los pacientes obteniendo los que no tienen el mismo id (todos menos el que queremos eliminar)
                pacientes: state.pacientes.filter(paciente => paciente.id !== id)
            }))
        },

        establecerPacienteActivo: (paciente) => {
            set(() => ({
                pacienteActivo: paciente
            }))
        },

        actualizarPaciente: (data) => {
            set((state) => ({
                pacientes: state.pacientes.map(paciente =>
                    paciente.id === state.pacienteActivo?.id
                    // Buscamos que exista el paciente con id del paciente activo - si existe, metemos la informacion nueva
                        ? { id: paciente.id, ...data }
                        : paciente
                ),
                // Una vez que actualizamos la informacion, limpiamos el paciente activo para poder crear uno nuevo
                pacienteActivo: null
            }))
        },

        // Para cuando cancelamos la edicion de un paciente
        limpiarPacienteActivo: () => {
            set(() => ({
                pacienteActivo: null
            }))
        }
    }),
    { name: 'pacientes-storage', }) // nombre de la clave en localStorage, necesita ser único, descriptivo y estable (que no se cambie)
)