import { UsuarioFull } from './usuario.interfaces';
import { Especialidad } from './especialidad.interfaces';

export interface Medico {
  id: number;
  usuario: UsuarioFull;
  especialidad: Especialidad;
  estado?: 'ACTIVO' | 'INACTIVO';
  fechaCreacion?: string;
}
