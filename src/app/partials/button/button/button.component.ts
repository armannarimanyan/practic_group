import { Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-button',
  imports: [MatButtonModule],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss'
})
export class ButtonComponent {



  
  @Input() color: 'primery' | 'accent' | 'warm' = 'primery';

  @Input() buttontType: 'strocked' | 'besic' = 'besic';

  @Input() disebld: boolean =  false;

  @Input() text: string = '';
}
