import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators, FormBuilder } from '@angular/forms';
import { Button } from '../../../button/button';
import { Router } from '@angular/router';
import { RequestService } from '../../../../services/requestservice';
import { accesToken } from '../../../interface/accestokeninterface';
import { authservice } from '../../../../services/authservice';
import { Inputcomponent } from '../../../partials/input/inputcomponent/inputcomponent';
import { NgIf } from '@angular/common';
import { endpointConstants } from '../../../const/endpointconst';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, Button, Inputcomponent,NgIf,],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  flag: boolean = false;
  showeror: boolean = true;
  toggleValidator: boolean = true;
  loginForm: FormGroup;

  constructor(
    private router: Router,
    private requestservice: RequestService,
    private authservice: authservice,
    private fb: FormBuilder
  ) {
    // build the form here
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],

      // if you want a strict gmail regex, use Validators.pattern instead
      // email: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9._%+-]+@gmail\.com$')]],

      password: [
        '',
        [
          Validators.required,
          Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/),
        ],
      ],
    });
  }

  toggle(): void {
    this.flag = !this.flag;
  }

  formValidators(): void {
    if (!this.loginForm.valid) {
      this.showeror = false;
    } else {
      this.router.navigate(['/admin']);
       this.requestservice.post(`${endpointConstants.auth}/${endpointConstants.login}`,{...this.loginForm.value})
       .subscribe({
        next:(response:accesToken) => {
          this.router.navigate(['/admin'])
          this.authservice.saveToken(response.accessToken);
          this.toggleValidator = true
          },
          error: (error)=>{
            console.error(error);
            
          }
      })
  
     
      
    }
  }
  // onButtonClick() {
  //   this.submitFlag = true;
  //   if (this.isPasswordChanging) {
  //     return;
  //   }

  //   if (!this.form.valid || this.isSubmitting) {
  //     this.form.markAllAsTouched();
  //     return;
  //   }

  //   this.isSubmitting = true;
  //   this.isLoading = true;
  //   const loginInterface = this.form.value;

  //   this.requestservice.post<accesToken>(${endpointConstants.auth}/${endpointConstants.login}, {...loginInterface}).pipe(
  //     finalize(() => {
  //       this.isSubmitting = false;
  //       this.isLoading = false;
  //     })
  //   ).subscribe({
  //     next: (response: accesToken) => {
  //       if (response.accessToken) {
  //         this.authservice.saveData('authData', response);
  //         this.showMessagesService.showMessagesByVariable('login', true);

  //         this.router.navigate(['/admin']);
  //       }
  //     }
  //   });
  // }
}
  