import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CitaService } from '../../services/cita.service';
import { MisCitasController } from '../../controller/mis-citas.controller';

@Component({
  selector: 'app-mis-citas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './mis-citas.html',
  styleUrls: ['./mis-citas.css']
})
export class MisCitasComponent implements OnInit {
  ctrl: MisCitasController;

  constructor(private citaService: CitaService) {
    this.ctrl = new MisCitasController(this.citaService);
  }

  ngOnInit(): void {
    this.ctrl.inicializar();
  }
}
