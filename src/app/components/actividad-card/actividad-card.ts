import { Component, input } from '@angular/core';

@Component({
  selector: 'app-actividad-card',
  imports: [],
  templateUrl: './actividad-card.html',
  styleUrl: './actividad-card.css'
})
export class ActividadCard {
  actividad = input<any>();
}
