import { Component, input } from '@angular/core';

@Component({
  selector: 'app-equipo',
  imports: [],
  templateUrl: './equipo.html',
  styleUrl: './equipo.css'
})
export class Equipo {
  monitores = input<any[]>([]);
}
