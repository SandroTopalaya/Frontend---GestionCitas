import { Injectable } from '@angular/core';
import { CitaService } from '../services/cita.service';
import { Cita } from '../interfaces/cita.interfaces';
import { UsuarioFull } from '../interfaces/usuario.interfaces';

@Injectable({
  providedIn: 'root'
})
export class CitasUsuarioController {

  citas: Cita[] = [];
  usuario?: UsuarioFull;

  constructor(private citaService: CitaService) {}

  cargarCitasUsuario(): void {
    const usuarioString = localStorage.getItem('usuario');
    if (usuarioString) {
      this.usuario = JSON.parse(usuarioString) as UsuarioFull;

      this.citaService.listarPorUsuario(this.usuario.id).subscribe({
        next: (data) => this.citas = data,
        error: (err) => console.error("Error al cargar citas:", err)
      });
    }
  }

  getNombreMedico(cita: Cita): string {
    if (cita.medico?.usuario) {
      return `${cita.medico.usuario.nombre} ${cita.medico.usuario.apellido}`;
    }
    return 'Sin médico asignado';
  }

  getEspecialidad(cita: Cita): string {
    return cita.medico?.especialidad?.nombre ?? 'Sin especialidad';
  }
}
