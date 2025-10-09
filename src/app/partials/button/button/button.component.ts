import { CommonModule } from '@angular/common';
import {booleanAttribute, Component, EventEmitter, Input, Output} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';



@Component({
  selector: 'app-button',
  imports: [MatButtonModule, MatProgressSpinnerModule, CommonModule, MatIconModule,],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss'
})
export class ButtonComponent { 
    
@Input() color: 'primary' | 'accent' | 'warn' = 'primary';
@Input() disabled: boolean = false;
@Input() size: 'small' | 'standard' = 'standard';
@Input({transform: booleanAttribute}) loading: boolean = false;
@Input() name: string = 'BUTTON';
@Input() customClass!: string;
@Input() type: 'stroked' | 'basic' | 'accent' | 'raised' | 'flat'  = 'basic'
@Input() iconPrefix: string | null = null;
@Input() width: string = '';
@Input() height: string = '';
@Output() clicked = new EventEmitter<Event>();







onClick() {
    if (!this.disabled && !this.loading) {
      this.clicked.emit();
    }
  }


}
