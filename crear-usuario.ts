import { Component } from '@angular/core';

@Component({
  selector: 'app-crear-usuario',
  templateUrl: './crear-usuario.html',
  styleUrls: ['./crear-usuario.css']
})
export class CrearUsuarioComponent {
  usuario = {
    nombre: '',
    correo: '',
    rol: '',
    contrasena: ''
  };
  mensaje = '';

  crearUsuario() {
    const { nombre, correo, rol, contrasena } = this.usuario;
    if (!nombre || !correo || !rol || !contrasena) {
      this.mensaje = '⚠️ Todos los campos son obligatorios.';
      return;
    }
    this.mensaje = `✅ Usuario "${nombre}" creado exitosamente.`;
    // Aquí podrías agregar lógica para enviar los datos a un backend
  }
}
