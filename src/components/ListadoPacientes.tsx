import { usePacienteStore } from '../types/store'
import Paciente from './Paciente'

const ListadoPacientes = () => {
  const pacientes = usePacienteStore((state) => state.pacientes)

  return (
    <div className="w-1/2 lg:w-3/5 md:h-screen md:overflow-scroll">
      <h2 className="font-black text-3xl text-center">
          Listado Pacientes
      </h2>

      <p className="text-xl mt-5 mb-10 text-center">
          Administra tus {''}
          <span className="text-indigo-600 font-bold">
              Pacientes y Citas
          </span>
      </p>

      {/* Revisamos cantidad de pacientes usando comparación estricto */
      pacientes.length === 0 ? (
        // Si no hay pacientes...
        <h2 className='text-center text-2xl'>No hay pacientes</h2>
      ) : (
        // Si hay pacientes...

        // Iteramos por cada paciente usando .map, dando cada entrada individual y un índice.
        pacientes.map((paciente) => (
          <Paciente
            key={paciente.id}
            paciente={paciente}
          />
        ))
      )}
    </div>
  )
}

export default ListadoPacientes