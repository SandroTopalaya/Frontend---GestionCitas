export interface Especialidad {
  id: number;
  nombre: string;
  descripcion?: string;
  estado: 'ACTIVA' | 'INACTIVA';
  fechaCreacion: string;
}
