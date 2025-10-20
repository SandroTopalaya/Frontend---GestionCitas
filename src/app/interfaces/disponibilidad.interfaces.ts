import { Medico } from "./medico.interfaces";

export interface Disponibilidad {
  id: number;
  medico: Medico;
  fecha: string;                // yyyy-mm-dd
  horaInicio: string;           // HH:mm:ss
  horaFin: string;              // HH:mm:ss
  estado: 'DISPONIBLE' | 'NO_DISPONIBLE';
  fechaCreacion: string;
}
