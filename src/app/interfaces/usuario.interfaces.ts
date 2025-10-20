// Para login y registro
export interface UsuarioLogin {
  correo: string;
  contrasena: string;
}

// Datos opcionales para formularios o peticiones parciales
export interface Usuario {
  id?: number;
  nombre?: string;
  apellido?: string;
  correo: string;
  contrasena?: string; // opcional fuera de login
  rol?: 'ADMIN' | 'MEDICO' | 'PACIENTE' | 'RECEPCION';
  fechaRegistro?: string;
  estado?: 'ACTIVADO' | 'DESACTIVADO';
  paisId?: number;           // relación con país
  telefono?: string;
  fechaNacimiento?: string;
  dni?: string;
}

// Datos completos del backend
export interface UsuarioFull {
  id: number;
  nombre: string;
  apellido: string;
  correo: string;
  rol: 'ADMIN' | 'MEDICO' | 'PACIENTE' | 'RECEPCION';
  fechaRegistro: string;
  estado: 'ACTIVADO' | 'DESACTIVADO';
  pais: {
    id: number;
    nombre: string;
    prefijoTelefono: string;
    estado: 'ACTIVO' | 'INACTIVO';
  };
  telefono: string;
  fechaNacimiento: string;
  dni: string;
}
