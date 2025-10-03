import { F } from '@angular/cdk/keycodes';
import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonComponent } from "../../../partials/button/button/button.component";
import { HttpClient } from '@angular/common/http';
import { RequestService } from '../../../servisis/request.service';
import { envaiments } from '../../../../envairments/envaiments';
import { AccessTokenInterfeis } from '../../../interfeisis/accessToken';
import { AuthInterseptorService } from '../../../servisis/interseptor/auth.interseptor.service';
import { AuthService } from '../../../servisis/auth.service';
import { InputComponent } from "../../../partials/input/input/input.component";

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, ButtonComponent, InputComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

   shoueror:boolean = true;
   flag:boolean = false;
   form: FormGroup;

   user!:{ id:number,
          email: string,
          role: string};

  // loginForme = new FormGroup({
  //   email: new FormControl(null,[Validators.required, Validators.email]),
  //   password: new FormControl(null, [Validators.required, Validators.pattern(/^[A-Z][a-z]+[_][0-9]{4}$/)])
  //  });

 constructor(private router:Router,
             private request:RequestService,
             private autServis:AuthService,
             private authInterseptorServis: AuthInterseptorService,
             private fb: FormBuilder){
               this.form = this.fb.group({
               email: ['', Validators.required,Validators.email],
               password: ['', Validators.required,Validators.pattern(/^[A-Z][a-z]+[_][0-9]{4}$/)],
    });
      
}



 onSubmit() {
    if (this.form.valid) {
      console.log('Login form:', this.form.value);
    }
  }




 toggl():void {
  this.flag = !this.flag
   console.log(this.form.value,'barev')
 }


 formValidators(): void{
  if(!this.form.valid){
    this.shoueror = false;
  } else{
    this.shoueror = true;
    this.request.post('/auth/login',{...this.form.value}).subscribe({
      next:(respons:AccessTokenInterfeis) => {
        this.authInterseptorServis.saveToken(respons.accessToken);
        this.router.navigate(['/admin/dashbords']);
      }
    })
  }
 }

// onButtonClick() {
//     this.submitFlag = true;
//     if (this.isPasswordChanging) {
//       return;
//     }

//     if (!this.form.valid || this.isSubmitting) {
//       this.form.markAllAsTouched();
//       return;
//     }

//     this.isSubmitting = true;
//     this.isLoading = true;
//     const loginInterface = this.form.value;

//     this.requestService.post<AccessTokenInterfeis>(${endpointConstants.auth}/${endpointConstants.login}, 
//       {...loginInterface}).pipe(
//       finalize(() => {
//         this.isSubmitting = false;
//         this.isLoading = false;
//       })
//     ).subscribe({
//       next: (response: TokenInterface) => {
//         if (response.accessToken) {
//           this.authService.saveData('authData', response);
//           this.showMessagesService.showMessagesByVariable('login', true);

//           this.router.navigate(['/admin']);
//         }
//       }
//     });
//   }
 

}


