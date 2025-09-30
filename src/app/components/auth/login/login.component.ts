import { F } from '@angular/cdk/keycodes';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonComponent } from "../../../partials/button/button/button.component";
import { HttpClient } from '@angular/common/http';
import { RequestService } from '../../../servisis/request.service';
import { envaiments } from '../../../../envairments/envaiments';
import { AccessTokenInterfeis } from '../../../interfeisis/accessToken';
import { AuthInterseptorService } from '../../../servisis/interseptor/auth.interseptor.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, ButtonComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

   shoueror:boolean = true;
   flag:boolean = false;

  loginForm = new FormGroup({
    email: new FormControl(null,[Validators.required, Validators.email]),
    password: new FormControl(null, [Validators.required, Validators.pattern(/^[A-Z][a-z]+[_][0-9]{4}$/)])
   });

 constructor(private router:Router,
             private request:RequestService,
            private authInterseptorServis: AuthInterseptorService){}


 toggl():void {
  this.flag = !this.flag
 }


 formValidators(): void{
  if(!this.loginForm.valid){
    this.shoueror = false;
  } else{
    this.shoueror = true;
    this.request.post('/auth/login',{...this.loginForm.value}).subscribe({
      next:(respons:AccessTokenInterfeis) => {
        this.authInterseptorServis.saveToken(respons.accessToken);
        this.router.navigate(['/admin/dashbords'])
      }
    })
  }
 }

 

}


