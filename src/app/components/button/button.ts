import { CommonModule, NgIf } from '@angular/common';
import { booleanAttribute, Component, EventEmitter, Input, Output } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';


@Component({
  selector: 'app-button',
  imports: [MatButtonModule, MatProgressSpinnerModule, MatIconModule, CommonModule, NgIf],
  templateUrl: './button.html',
  styleUrl: './button.scss'
})
export class Button {
  @Input() color: 'primary' | 'accent' | 'warn' = 'primary';
  @Input() buttontype: 'stroked' | 'basic' | 'flat' = 'basic';
  @Input() width: string = '';
  @Input() height: string = '';
  @Input() disabled: boolean = false;
  @Input({ transform: booleanAttribute }) loading: boolean = false;
  @Input() name: string = 'BUTTON';
  @Input() customClass!: string;
  @Input() iconPrefix: string | null = null;
  @Input() size: 'small' | 'standard' = 'standard';
  @Output() clicked = new EventEmitter<Event>();
  users: any[] = [];

  onClick() {

    if (!this.disabled && !this.loading) {
      this.clicked.emit();
    }
  }


}