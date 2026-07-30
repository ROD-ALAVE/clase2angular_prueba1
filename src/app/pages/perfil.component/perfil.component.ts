import { Component } from '@angular/core';
import { Perfil } from '../pages.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-perfil',
  imports: [CommonModule],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css',
})
export class PerfilComponent {
  perfiles: Perfil[] = [{
    id: 1,
    age: 39,
    birthdate: '1956-05-12',
    gender: 'Male',
    name: 'Homer Simpson',
    occupation: 'Safety Inspector',
    portrait_path: '/character/1.webp',
    phrases: [
      'Doh!',
      'Why you little...!',
      'Woo-hoo!',
      'Mmm... (food)... *drooling*'
    ],
    status: 'Alive'
  },
  {
    id: 2,
    age: 34,
    birthdate: '1960-02-15',
    gender: 'Female',
    name: 'Marge Simpson',
    occupation: 'Housewife',
    portrait_path: '/character/2.webp',
    phrases: [
      'Hmm...',
      'The kids are in bed, Homer.',
      'Homer, be nice!'
    ],
    status: 'Alive'
  },
  {
    id: 3,
    age: 10,
    birthdate: '1979-11-24',
    gender: 'Male',
    name: 'Bart Simpson',
    occupation: 'Student',
    portrait_path: '/character/3.webp',
    phrases: [
      'Ay, caramba!',
      'Eat my shorts!',
      'I didnt do it!'
    ],
    status: 'Alive'
  }];
    personajeSeleccionado: Perfil | null = null;

  seleccionarPersonaje(personaje: Perfil) {
    this.personajeSeleccionado = personaje;
  }

  cerrarCard() {
    this.personajeSeleccionado = null;
  }
}
