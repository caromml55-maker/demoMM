import { Component, OnInit } from '@angular/core';
import { GestionSimpsons } from '../../services/gestion-simpsons';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-personajes-simpsons',
  imports: [CommonModule],
  templateUrl: './personajes-simpson.html',
  styleUrl: './personajes-simpson.scss',
})
export class PersonajesSimpson implements OnInit {
  personajes: any[] = [];
  showFrases: boolean[] = [];  // Controla la visibilidad de las frases

  constructor(private gs: GestionSimpsons) {}

  ngOnInit(): void {
    this.gs.getPersonajes().subscribe({
      next: (resp: any) => {
        console.log('Datos recibidos', resp);
        this.personajes = resp.results;

        // Inicializamos las variables para las frases
        this.personajes.forEach((personaje) => {
          // Asegurarse de que las frases sean un array de cadenas
          if (Array.isArray(personaje.phrases)) {
            // Si las frases son un array, las unimos en una cadena
            personaje.phrasesArray = personaje.phrases.join('. ').split('. ');
          } else if (typeof personaje.phrases === 'string') {
            // Si las frases ya son una cadena, las dividimos en frases individuales
            personaje.phrasesArray = personaje.phrases.split('.').map((phrase: string) => phrase.trim());
          } else {
            // Si las frases no son ni un array ni una cadena, asignamos un array vacío
            personaje.phrasesArray = [];
          }
        });

      },
      error: (err) => {
        console.error('Error en la consulta', err);
      },
      complete: () => {
        console.log('Completada la consulta');
      },
    });
  }

  // Alternar entre mostrar u ocultar las frases
  toggleFrases(index: number): void {
    this.showFrases[index] = !this.showFrases[index];
  }
}
