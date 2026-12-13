import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Actividades } from './components/actividades/actividades';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, Actividades],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  actividades = [
    { id: 1, nombre: 'Fútbol', descripcion: 'Entrenamientos y partidos para todas las edades.', imagen: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&h=600&fit=crop', nivel: 'Todos los niveles' },
    { id: 2, nombre: 'Natación', descripcion: 'Clases de natación en piscina cubierta.', imagen: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&h=600&fit=crop', nivel: 'Iniciación y avanzado' },
    { id: 3, nombre: 'Baloncesto', descripcion: 'Mejora técnica y trabajo en equipo en la cancha.', imagen: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=600&fit=crop', nivel: 'Juvenil y adulto' },
    { id: 4, nombre: 'Pádel', descripcion: 'Reserva pista y participa en torneos internos.', imagen: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&h=600&fit=crop', nivel: 'Todos los niveles' }
  ];
}
