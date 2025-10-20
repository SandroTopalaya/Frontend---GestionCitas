import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Disponibilidad } from '../interfaces/disponibilidad.interfaces';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DisponibilidadService {
  private apiUrl = `${environment.apiUrl}/api/disponibilidades`;

  constructor(private http: HttpClient) {}

  listar(): Observable<Disponibilidad[]> {
    return this.http.get<Disponibilidad[]>(this.apiUrl);
  }

  obtenerPorId(id: number): Observable<Disponibilidad> {
    return this.http.get<Disponibilidad>(`${this.apiUrl}/${id}`);
  }

  crear(disp: Disponibilidad): Observable<Disponibilidad> {
    return this.http.post<Disponibilidad>(this.apiUrl, disp);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
