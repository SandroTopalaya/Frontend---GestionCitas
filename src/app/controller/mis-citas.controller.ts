import { CitaService } from '../services/cita.service';
import { Cita } from '../interfaces/cita.interfaces';
import { UsuarioFull } from '../interfaces/usuario.interfaces';

export class MisCitasController {
  citas: Cita[] = [];
  usuario: UsuarioFull | null = null;
  cargando = false;
  error = '';

  constructor(private citaService: CitaService) {}

  inicializar() {
    const almacen = localStorage.getItem('usuario');
    if (!almacen) {
      this.error = 'No hay usuario logueado.';
      return;
    }

    try {
      this.usuario = JSON.parse(almacen) as UsuarioFull;
    } catch {
      this.error = 'Usuario inválido en localStorage.';
      return;
    }

    this.cargarCitas();
  }

  cargarCitas() {
    if (!this.usuario?.id) {
      this.error = 'ID de usuario no disponible.';
      return;
    }

    this.cargando = true;
    this.citaService.listarPorUsuario(this.usuario.id).subscribe({
      next: (data: Cita[]) => {
        this.citas = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al obtener citas:', err);
        this.error = 'Error al cargar las citas.';
        this.cargando = false;
      }
    });
  }
}
