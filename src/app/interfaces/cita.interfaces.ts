import { UsuarioFull } from './usuario.interfaces';
import { Medico } from './medico.interfaces';

export interface Cita {
  id: number;
  paciente: UsuarioFull;
  medico: Medico;
  fecha: string;
  estado: 'PENDIENTE' | 'CONFIRMADA' | 'REPROGRAMADA' | 'CANCELADA';
  motivo?: string;
  fechaCreacion: string;
  fechaActualizacion: string;
}
