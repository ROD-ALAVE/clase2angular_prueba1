import { Component, OnInit, signal } from '@angular/core';
import { Character, Perfil } from '../pages.model';
import { CommonModule } from '@angular/common';
import { RegPerfil } from "../reg-perfil/reg-perfil";
import { SimpsonsService } from '../simpson.service';

@Component({
  selector: 'app-perfil',
  imports: [CommonModule, RegPerfil],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css',
})
export class PerfilComponent implements OnInit {
  ngOnInit(): void {
    this.loadCharacters();
  }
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
  mostrarModal = signal(false);

  characters: Character[] = [];
  loading: boolean = false;
  error: string | null = null;

  constructor(private simpsonsService: SimpsonsService) {}

  abrirModal() {
    this.mostrarModal.set(true);
  }

  cerrarModal() {
    this.mostrarModal.set(false);
  }

  guardarPerfil(datos: any) {
    console.log('Datos recibidos:', datos);
    this.cerrarModal();
  }

  seleccionarPersonaje(personaje: Perfil) {
    this.personajeSeleccionado = personaje;
  }

  cerrarCard() {
    this.personajeSeleccionado = null;
  }
    loadCharacters(): void {
    this.loading = true;
    this.error = null;

    this.simpsonsService.getCharacters()
      .subscribe({
        next: (response) => {
          this.characters = response.results;
          this.loading = false;
        },
        error: (err) => {
          this.error = err.message || 'Error al cargar los personajes';
          this.loading = false;
          console.error('Error:', err);
        }
      });
  }
}
