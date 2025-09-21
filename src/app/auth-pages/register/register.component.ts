import { Component } from '@angular/core';
import { Form, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {

  userRegisterForm!: FormGroup

  constructor(private fb:FormBuilder){}

  ngOnInit(){

    this.userRegisterForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
      email: ['', [Validators.required,Validators.email]]
        });
  }


  rawValues(){
    
    console.log(this.userRegisterForm.value)



  }




}
