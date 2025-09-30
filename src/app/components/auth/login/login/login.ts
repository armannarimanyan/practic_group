import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Button } from '../../../button/button';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, Button],
  standalone: true,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  constructor(private router: Router) {}
  flag: boolean = false;
  showeror: boolean = true;

  loginForm = new FormGroup({
    email: new FormControl(null, [Validators.required, Validators.email]),
    password: new FormControl(null, [
      Validators.required,
      Validators.pattern(/^[A-Za-z0-9]+$/),
    ]),
  });

  toggle(): void {
    this.flag = !this.flag;
  }

  formValidators(): void {
    if (!this.loginForm.valid) {
      this.showeror = false;
    } else {
      this.showeror = true;
      this.router.navigate(['/admin']);
    }
  }
}
