import { useState } from "react";

import DialogModal from "./DialogModal";

import type { Patient } from "../types"
import { usePacienteStore } from '../types/store'


const eliminarPaciente = usePacienteStore((state) => state.eliminarPaciente)

type PacienteProps = {
    paciente: Patient
}

const DialogModalTester = ({ paciente }: PacienteProps) => {
  const [isOpened, setIsOpened] = useState(false);

  const onProceed = () => {
    eliminarPaciente(paciente.id)
      
    console.log("Paciente eliminado");
  };

  return (
    <div>
      <button onClick={() => setIsOpened(true)}>Open "dialog" modal</button>

      <DialogModal
        title="Dialog modal example"
        isOpened={isOpened}
        onProceed={onProceed}
        onClose={() => setIsOpened(false)}
      >
        <p>To close: click Close, press Escape, or click outside.</p>
      </DialogModal>
    </div>
  );
};

export default DialogModalTester;