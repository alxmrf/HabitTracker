import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { RegisterComponent } from './auth-pages/register/register.component';
import { HabitsComponent } from './habits/habits.component';

const routes: Routes = [
  {path:'',component: HomeComponent},
  {path:"register", component:RegisterComponent},
  {path:"habits", component:HabitsComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
