import { Component } from '@angular/core';
import { OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';  
import { GestionSimpsons } from '../../services/gestion-simpsons'; 

@Component({
  selector: 'app-mover',
  imports: [CommonModule],
  templateUrl: './mover.html',
  styleUrl: './mover.scss',
})
export class Mover implements OnInit{
  
  personajes: any[] = [];
  showFrases: boolean[] = [];  // Controla la visibilidad de las frases

  // 👉 Variable para el carrusel
  currentImageIndex: number = 0;

  constructor(private gs: GestionSimpsons) {}

  ngOnInit(): void {
    this.gs.getPersonajes().subscribe({
      next: (resp: any) => {
        console.log('Datos recibidos', resp);
        
        // La API devuelve "results"
        this.personajes = resp.results;

        // Preparamos las frases
        this.personajes.forEach((personaje) => {
          if (Array.isArray(personaje.phrases)) {
            personaje.phrasesArray = personaje.phrases.join('. ').split('. ');
          } else if (typeof personaje.phrases === 'string') {
            personaje.phrasesArray = personaje.phrases
              .split('.')
              .map((p: string) => p.trim());
          } else {
            personaje.phrasesArray = [];
          }
        });

        console.log('Personajes procesados', this.personajes);
      },
      error: (err) => {
        console.error('Error en la consulta', err);
      },
      complete: () => {
        console.log('Completada la consulta');
      },
    });
  }

  // 👉 Alternar mostrar/ocultar frases
  toggleFrases(index: number): void {
    this.showFrases[index] = !this.showFrases[index];
  }

  // 👉 CARRUSEL: imagen siguiente
  nextImage() {
    if (this.personajes.length > 0) {
      this.currentImageIndex =
        (this.currentImageIndex + 1) % this.personajes.length;
    }
  }

  // 👉 CARRUSEL: imagen anterior
  prevImage() {
    if (this.personajes.length > 0) {
      this.currentImageIndex =
        (this.currentImageIndex - 1 + this.personajes.length) %
        this.personajes.length;
    }
  }
}