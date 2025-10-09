import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControlName, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule, MatPrefix, MatSuffix } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { NgIf } from '@angular/common';
import { InputService } from '../../../servisis/input.service.service';
import { ValidationErrorPipe } from "../../../pipe/validation-error-pipe";

@Component({
  selector: 'app-input',
  imports: [MatIconModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, NgIf, MatPrefix, MatSuffix, ValidationErrorPipe],
  templateUrl: './input.component.html',
  styleUrl: './input.component.scss'
})
export class InputComponent {
  @Output() eventEmitter = new EventEmitter();
  @Input() type: 'text' | 'number' | 'password' | 'search' | 'date' = 'text';
  @Input() disabled = false
  @Input() value!: string;
  @Input() label!: string;
  @Input() maxlength!: string;
  @Input() iconSuffix: string | null = null;
  @Input() iconPrefix: string | null = null;
  @Input() set submit(value: boolean) {
    this.submitValue = value;
    if (value) {
      this.control.control.markAsTouched()
    }
  }

   submitValue = false;
   control: FormControlName;

  constructor(private inputservice: InputService) {
    this.control = this.inputservice.injectNgControl()
  }

  onInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.control.control?.setValue(value);
  }  


  

  
}
  
  





 

 





