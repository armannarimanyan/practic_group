import { Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';


@Component({
  selector: 'app-button',
  imports: [MatButtonModule],
  templateUrl: './button.html',
  styleUrl: './button.scss'
})
export class Button {
  @Input() color: 'primary' | 'accent' | 'warn' = 'primary';
  @Input() buttonType: 'stroked' | 'basic' = 'basic';
  @Input() disabled: boolean = false;
  @Input() text: string = '';
}