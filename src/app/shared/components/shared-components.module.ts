import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuComponent } from './menu/menu.component';
import { InputTextDefaultComponent } from './input-text-default/input-text-default.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from './button/button.component';
import { AppRoutingModule } from "src/app/app-routing.module";



@NgModule({
  declarations: [
    MenuComponent,
    InputTextDefaultComponent,
    ButtonComponent
  ],
  imports: [
    CommonModule, ReactiveFormsModule,
    AppRoutingModule
],
  exports:[MenuComponent,InputTextDefaultComponent,ButtonComponent]
})
export class SharedComponentsModule { }
