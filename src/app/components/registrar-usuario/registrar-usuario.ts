import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../../services/usuario.service';
import { PaisService } from '../../services/pais.service';
import { RegistrarUsuarioController } from '../../controller/registrar-usuario.controller';

@Component({
  selector: 'app-registrar-usuario',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './registrar-usuario.html',
  styleUrls: ['./registrar-usuario.css'],
  providers: [RegistrarUsuarioController]
})
export class RegistrarUsuarioComponent {
  ctrl: RegistrarUsuarioController;

  constructor(
    private usuarioService: UsuarioService,
    private paisService: PaisService
  ) {
    this.ctrl = new RegistrarUsuarioController(usuarioService, paisService);
  }
}
