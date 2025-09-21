import { Component, Input } from '@angular/core';
import { habit, habitFrequency } from 'src/app/shared/models/habit';

@Component({
  selector: 'app-habit',
  templateUrl: './habit.component.html',
  styleUrls: ['./habit.component.scss'],
})
export class HabitComponent {
  @Input() habit!:habit
  frequency!:habitFrequency[]

  constructor(){}

  ngOnInit(){
    this.frequency = this.habit.frequency
  }
}
