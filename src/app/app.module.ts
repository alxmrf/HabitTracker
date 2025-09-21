import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { SharedComponentsModule } from './shared/components/shared-components.module';
import { AuthPagesModule } from './auth-pages/auth-pages.module';
import { ButtonComponent } from './shared/components/button/button.component';
import { HabitComponent } from './habits/habit/habit.component';
import { HabitsModule } from './habits/habits.module';

@NgModule({
  declarations: [AppComponent, HomeComponent],
  imports: [BrowserModule, AppRoutingModule,AuthPagesModule,SharedComponentsModule,HabitsModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
