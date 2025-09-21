import { Component } from '@angular/core';
import { habit } from '../shared/models/habit';


@Component({
  selector: 'app-habits',
  templateUrl: './habits.component.html',
  styleUrls: ['./habits.component.scss'],
})
export class HabitsComponent {
  habits: habit[] = [
    { habitName: 'teste', frequency: [{ done: true }] },
    { habitName: 'teste', frequency: [{ done: true }] },
    { habitName: 'teste', frequency: [{ done: true }] },

    { habitName: 'teste', frequency: [{ done: true }] },

    { habitName: 'teste', frequency: [{ done: true }] },
  ];
}
