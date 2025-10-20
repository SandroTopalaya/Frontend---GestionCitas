import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Historial } from '../interfaces/historial.interfaces';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class HistorialService {
  private apiUrl = `${environment.apiUrl}/api/historiales`;

  constructor(private http: HttpClient) {}

  listar(): Observable<Historial[]> {
    return this.http.get<Historial[]>(this.apiUrl);
  }

  obtenerPorId(id: number): Observable<Historial> {
    return this.http.get<Historial>(`${this.apiUrl}/${id}`);
  }

  crear(historial: Historial): Observable<Historial> {
    return this.http.post<Historial>(this.apiUrl, historial);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
