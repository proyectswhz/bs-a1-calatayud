import { Component, input } from '@angular/core';
import { ActividadCard } from '../actividad-card/actividad-card';

@Component({
  selector: 'app-actividades',
  imports: [ActividadCard],
  templateUrl: './actividades.html',
  styleUrl: './actividades.css'
})
export class Actividades {
  actividades = input<any[]>([]);
}
