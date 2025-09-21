import { Component, Input } from '@angular/core';
import { ControlContainer, FormGroupDirective } from '@angular/forms';

@Component({
  selector: 'app-input-text-default',
  templateUrl: './input-text-default.component.html',
  styleUrls: ['./input-text-default.component.scss'],
  viewProviders:[{provide:ControlContainer, useExisting:FormGroupDirective}]
})
export class InputTextDefaultComponent {

  @Input() name!:string;
  @Input() label!:string;


}
