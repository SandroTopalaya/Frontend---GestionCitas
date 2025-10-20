import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../interfaces/usuario.interfaces';
import { UsuarioFull } from '../interfaces/usuario.interfaces';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private apiUrl = `${environment.apiUrl}/api/usuarios`;

  constructor(private http: HttpClient) { }

  listarUsuarios(): Observable<UsuarioFull[]> {
    return this.http.get<UsuarioFull[]>(this.apiUrl);
  }

  crearUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(this.apiUrl, usuario);
  }

  eliminarUsuario(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  login(datos: { correo: string, contrasena: string }): Observable<Usuario | { message: string }> {
    return this.http.post<Usuario | { message: string }>(`${this.apiUrl}/login`, datos);
  }
}