import { Injectable } from '@angular/core';
import { UsuarioService } from '../services/usuario.service';
import { UsuarioFull } from '../interfaces/usuario.interfaces';

@Injectable({
  providedIn: 'root'
})
export class ListaUsuariosController {

  usuarios: UsuarioFull[] = [];                   // Todos los usuarios
  usuariosFiltrados: UsuarioFull[] = [];          // Usuarios después del filtro
  usuariosPaginados: (UsuarioFull | null)[] = []; // Usuarios para la página actual, relleno con null si falta

  filtro: string = '';                             // Texto del buscador
  paginaActual: number = 1;                        // Página actual
  itemsPorPagina: number = 10;                     // Usuarios por página
  totalPaginas: number = 1;                        // Total de páginas

  menuAbierto: number | null = null;               // ID del usuario cuyo menú está abierto

  constructor(private usuarioService: UsuarioService) { }

  /** Cargar todos los usuarios desde el servicio */
  cargarUsuarios(): void {
    this.usuarioService.listarUsuarios().subscribe({
      next: (data) => {
        this.usuarios = data.map(u => ({
          id: u.id ?? 0,
          nombre: u.nombre ?? '',
          apellido: u.apellido ?? '',
          correo: u.correo ?? '',
          rol: u.rol ?? 'PACIENTE',
          fechaRegistro: u.fechaRegistro ?? new Date().toISOString(),
          estado: u.estado ?? 'ACTIVADO',
          telefono: u.telefono ?? '',
          fechaNacimiento: u.fechaNacimiento ?? '',
          dni: u.dni ?? '',
          pais: u.pais ?? { id: 0, nombre: '', prefijo_telefono: '', estado: 'ACTIVO' }
        }));
        this.aplicarFiltroYPaginacion();
      },
      error: (err) => console.error('Error al cargar usuarios:', err)
    });
  }

  /** Filtrado en tiempo real */
  filtrarUsuarios(): void {
    this.paginaActual = 1; // Reinicia a primera página
    this.aplicarFiltroYPaginacion();
  }

  /** Aplica filtro y recalcula paginación */
  private aplicarFiltroYPaginacion(): void {
    const texto = this.filtro.toLowerCase();
    this.usuariosFiltrados = this.usuarios.filter(u =>
      u.nombre.toLowerCase().includes(texto) ||
      u.apellido.toLowerCase().includes(texto) ||
      u.correo.toLowerCase().includes(texto) ||
      u.rol.toLowerCase().includes(texto) ||
      u.pais.nombre.toLowerCase().includes(texto)
    );

    this.totalPaginas = Math.ceil(this.usuariosFiltrados.length / this.itemsPorPagina) || 1;
    this.actualizarPagina();
  }

  /** Actualiza la página actual y rellena filas vacías */
  actualizarPagina(): void {
    const inicio = (this.paginaActual - 1) * this.itemsPorPagina;
    const fin = inicio + this.itemsPorPagina;

    // Forzamos que "pagina" pueda contener null
    const pagina: (UsuarioFull | null)[] = this.usuariosFiltrados.slice(inicio, fin);

    // Rellenar hasta 10 elementos con null
    while (pagina.length < this.itemsPorPagina) {
      pagina.push(null);
    }

    this.usuariosPaginados = pagina;
  }


  /** Navegación de páginas */
  siguientePagina(): void {
    if (this.paginaActual < this.totalPaginas) {
      this.paginaActual++;
      this.actualizarPagina();
    }
  }

  anteriorPagina(): void {
    if (this.paginaActual > 1) {
      this.paginaActual--;
      this.actualizarPagina();
    }
  }

  /** Menú de acciones */
  toggleMenu(usuario: UsuarioFull | null): void {
    if (!usuario) return;

    if (this.menuAbierto === usuario.id) {
      this.menuAbierto = null;
    } else {
      this.menuAbierto = usuario.id;
    }
  }

  /** Acciones de usuario: solo si existe */
  editarUsuario(usuario: UsuarioFull | null): void {
    if (!usuario) return;
    console.log('Editar usuario', usuario);
  }

  eliminarUsuario(usuario: UsuarioFull | null): void {
    if (!usuario) return;

    // Confirmar acción
    const confirmacion = confirm(`¿Estás seguro de eliminar al usuario ${usuario.nombre} ${usuario.apellido}?`);
    if (!confirmacion) return;

    // Desactivar menú para este usuario mientras se procesa
    this.menuAbierto = null;

    // Llamada al servicio
    this.usuarioService.eliminarUsuario(usuario.id).subscribe({
      next: () => {
        // Quitar usuario de la lista principal
        this.usuarios = this.usuarios.filter(u => u.id !== usuario.id);

        // Reaplicar filtro y paginación
        this.aplicarFiltroYPaginacion();

        // Mensaje de éxito
        alert(`Usuario ${usuario.nombre} ${usuario.apellido} eliminado correctamente.`);
        console.log(`Usuario ${usuario.nombre} eliminado correctamente.`);
      },
      error: (err) => {
        console.error('Error al eliminar usuario:', err);
        alert('No se pudo eliminar el usuario. Por favor, revisa que no tenga citas asociadas.');
      }
    });
  }
}
