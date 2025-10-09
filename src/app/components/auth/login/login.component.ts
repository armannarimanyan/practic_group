
import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonComponent } from "../../../partials/button/button/button.component";
import { HttpClient } from '@angular/common/http';
import { RequestService } from '../../../servisis/request.service';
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

 constructor(private router:Router,
             private request:RequestService,
             private autServis:AuthService,
             private authInterseptorServis: AuthInterseptorService,
             private fb: FormBuilder){
               this.form = this.fb.group({
               email: ['', [Validators.required,Validators.email]],
               password: ['', [Validators.required,Validators.pattern(/^[A-Z][a-z]+[_][0-9]{4}$/)]],
    });
      
}



 onSubmit() {
    if (this.form.valid) {
      console.log('Login form:', this.form.value);
    }
  }




 toggl():void {
  this.flag = !this.flag
 }


 formValidators(): void{
  if(!this.form.valid){
    this.shoueror = false;
  } else{
    this.shoueror = true;
    this.request.post('auth/login',{...this.form.value}).subscribe({
      next:(respons:AccessTokenInterfeis) => {
        this.authInterseptorServis.saveToken(respons.accessToken);
        this.router.navigate(['admin/dashbords']);
      }
    })
  }
 }



}


