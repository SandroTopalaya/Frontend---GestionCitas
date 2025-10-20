import { Cita } from "./cita.interfaces";

export interface Historial {
  id: number;
  cita: Cita;
  diagnostico?: string;
  receta?: string;
  notas?: string;
  fechaRegistro: string;
  fechaActualizacion: string;
}
