import { NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControlName } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";


@Component({
  selector: 'app-input',
  imports: [NgIf, MatIconModule, MatInputModule,MatFormFieldModule,MatInputModule],
  templateUrl: './input.component.html',
  styleUrl: './input.component.scss'
})
export class InputComponent {

 @Output() eventEmitter = new EventEmitter();
  @Input() type: 'text' | 'number' | 'password' | 'search' | 'date'= 'text';
  @Input() disabled = false
  @Input() value!: string;
  @Input() label!: string;
  @Input() iconSuffix: string | null = null;
  @Input() iconPrefix: string | null = null;




  onInputChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.value = input.value;
    this.eventEmitter.emit(this.value);
  }
  // @Input() set submit(value: boolean) {
  //   this.submitValue = value;
  //   if (value) {
  //     this.control.control.markAsTouched()
  //   }
  // }
  // submitValue = false;
  // control: FormControlName;
  // constructor(private inputService: InputService) {
  //   this.control = this.inputService.injectNgControl()
  // }
  





 
}
 





// import {Component} from '@angular/core';
// import {
//   FormControl,
//   FormGroupDirective,
//   NgForm,
//   Validators,
//   FormsModule,
//   ReactiveFormsModule,
// } from '@angular/forms';
// import {ErrorStateMatcher} from '@angular/material/core';
// import {MatInputModule} from '@angular/material/input';
// import {MatFormFieldModule} from '@angular/material/form-field';

// /** Error when invalid control is dirty, touched, or submitted. */
// export class MyErrorStateMatcher implements ErrorStateMatcher {
//   isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
//     const isSubmitted = form && form.submitted;
//     return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
//   }
// }

// /** @title Input with a custom ErrorStateMatcher */
// @Component({
//   selector: 'input-error-state-matcher-example',
//   templateUrl: './input-error-state-matcher-example.html',
//   styleUrl: './input-error-state-matcher-example.css',
//   imports: [FormsModule, MatFormFieldModule, MatInputModule, ReactiveFormsModule],
// })
// export class InputErrorStateMatcherExample {
//   emailFormControl = new FormControl('', [Validators.required, Validators.email]);

//   matcher = new MyErrorStateMatcher();
// }
