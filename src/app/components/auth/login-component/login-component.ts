import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Buttoncomponent } from "../../partials/buttoncomponentfile/buttoncomponent/buttoncomponent";
import { Router } from '@angular/router';
import { RequestService } from '../../services/requesservice';
import { AccesTokenIterface } from '../../interfaces/AccesTokenInterface';


@Component({
  selector: 'app-login-component',
  imports: [ReactiveFormsModule,Buttoncomponent],
  templateUrl: './login-component.html',
  styleUrl: './login-component.scss'
})
export class LoginComponent {
  constructor(private requestService: RequestService, private router: Router){}
  showpassword: boolean = false;
  togglevalidator:boolean = true
  passwordtoggle(){
    this.showpassword = !this.showpassword
  }

  validatorGroup = new FormGroup({
    email: new FormControl(null,[Validators.required,Validators.pattern('^[a-zA-Z0-9._%+-]+@gmail\.com$')]),
    password: new FormControl(null,[Validators.required,Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/)])
  })

  formValidator(){
    if(!this.validatorGroup.valid){
      this.togglevalidator = false
    }else{
      this.requestService.post(`/auth/login`,{...this.validatorGroup.value})
      .subscribe({
        next: (response: AccesTokenIterface) => {
          localStorage.setItem('accessToken',response.accessToken)
          this.router.navigate(['/admin'])
          this.togglevalidator = true
        },
        error: (error) => {
          console.error(error,'xndir ka')
        }
      })
    }
  }

  createpasswordpage(){
    this.router.navigate(['/passwordpage'])
  }
}



