import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CitasUsuarioController } from '../../controller/citas-usuario.controller';
import { Cita } from '../../interfaces/cita.interfaces';

@Component({
  selector: 'app-citas-usuario',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './citas-usuario.html',
  styleUrls: ['./citas-usuario.css']
})
export class CitasUsuarioComponent implements OnInit {

  constructor(public ctrl: CitasUsuarioController) {}

  ngOnInit(): void {
    this.ctrl.cargarCitasUsuario();
  }

  getNombreMedico(cita: Cita): string {
    return this.ctrl.getNombreMedico(cita);
  }

  getEspecialidad(cita: Cita): string {
    return this.ctrl.getEspecialidad(cita);
  }
}