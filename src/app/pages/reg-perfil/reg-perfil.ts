import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-reg-perfil',
  imports: [],
  templateUrl: './reg-perfil.html',
  styleUrl: './reg-perfil.css',
})
export class RegPerfil {
  @Output() guardar = new EventEmitter<any>();
  @Output() cerrar = new EventEmitter<void>();

  guardarDatos(nombre: string, email: string) {
    this.guardar.emit({ nombre, email });
  }

  cancelar() {
    this.cerrar.emit();
  }
}
