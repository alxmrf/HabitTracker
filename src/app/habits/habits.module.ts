import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HabitsComponent } from './habits.component';
import { SharedComponentsModule } from '../shared/components/shared-components.module';
import { HabitComponent } from './habit/habit.component';

@NgModule({
  declarations: [HabitsComponent, HabitComponent],
  imports: [CommonModule,SharedComponentsModule],
  exports: [HabitsComponent],
})
export class HabitsModule {}
