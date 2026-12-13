import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Actividades } from './components/actividades/actividades';
import { Horario } from './components/horario/horario';
import { Equipo } from './components/equipo/equipo';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, Actividades, Horario, Equipo, Footer],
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

  horarios = [
    { dia: 'Lunes', actividad: 'Fútbol', hora: '18:00 - 20:00' },
    { dia: 'Martes', actividad: 'Natación', hora: '17:00 - 19:00' },
    { dia: 'Miércoles', actividad: 'Baloncesto', hora: '18:30 - 20:30' },
    { dia: 'Jueves', actividad: 'Pádel', hora: '17:00 - 19:00' },
    { dia: 'Viernes', actividad: 'Fútbol', hora: '18:00 - 20:00' }
  ];

  monitores = [
    { id: 1, nombre: 'Laura Pérez', especialidad: 'Natación', foto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop' },
    { id: 2, nombre: 'Carlos Ruiz', especialidad: 'Fútbol', foto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop' },
    { id: 3, nombre: 'Ana Gómez', especialidad: 'Baloncesto', foto: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop' }
  ];

  contacto = {
    direccion: 'Polideportivo Municipal, Calatayud',
    telefono: '976 11 22 33',
    email: 'info@clubdeportivocalatayud.es'
  };
}
