import { Component, input } from '@angular/core';

@Component({
  selector: 'app-horario',
  imports: [],
  templateUrl: './horario.html',
  styleUrl: './horario.css'
})
export class Horario {
  horarios = input<any[]>([]);
}
