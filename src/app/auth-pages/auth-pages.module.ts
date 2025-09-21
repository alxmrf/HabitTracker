import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegisterComponent } from './register/register.component';
import { SharedComponentsModule } from '../shared/components/shared-components.module';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [RegisterComponent],
  imports: [SharedComponentsModule, CommonModule,ReactiveFormsModule],
  exports: [RegisterComponent],
})
export class AuthPagesModule {}
