import { NgIf } from '@angular/common';
import { Component, EventEmitter, forwardRef, Input, Output } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule, MatPrefix, MatSuffix } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { ValidationErrorPipe } from '../../../../pipes/inputpipe-pipe';

@Component({
  selector: 'app-inputcomponent',
  imports: [
    MatIconModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    NgIf,
    MatPrefix,
    MatSuffix,
 
  ],
  templateUrl: './inputcomponent.html',
  styleUrl: './inputcomponent.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Inputcomponent),
      multi: true,
    },
  ],
})
export class Inputcomponent implements ControlValueAccessor {
  @Output() eventEmitter = new EventEmitter<string>();
  @Input() type: 'text' | 'number' | 'password' | 'search' | 'date' = 'text';
  @Input() disabled = false;
  @Input() label!: string;
  @Input() iconSuffix: string | null = null;
  @Input() iconPrefix: string | null = null;

  value: string = '';

  // Angular ControlValueAccessor callbacks
  onChange = (value: any) => {};
  onTouched = () => {};

  // Called by Angular when formControl value changes
  writeValue(value: any): void {
    this.value = value ?? '';
  }

  // Called when user types in input
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  // Emit event manually (still supports your previous logic)
  onInputChange(event: any): void {
    const newValue = event.target.value;
    this.value = newValue;
    this.onChange(newValue);
    this.eventEmitter.emit(newValue);
  }
}
