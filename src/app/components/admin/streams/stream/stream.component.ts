import { Component } from '@angular/core';
import { TableComponent } from "../../../../partials/table/table/table.component";
import { MatTab, MatTabGroup } from '@angular/material/tabs';
import { ButtonComponent } from "../../../../partials/button/button/button.component";
import { MatDialog } from '@angular/material/dialog';
import { AccrualdialogcomponentComponent } from '../../../../partials/dialogs/accrualdialogcomponent/accrualdialogcomponent.component';


@Component({
  selector: 'app-stream',
  imports: [TableComponent, ButtonComponent, MatTab, MatTabGroup],
  templateUrl:'./stream.component.html',
  styleUrl: './stream.component.scss'
})
export class StreamComponent {


  selectedAnimal: string | null = null;
   settings: Array<string> = ['Nº','Amout Size','TansactionType',
        'Partner','Month Year','A was crested','Comment',];

  constructor(private dialog:MatDialog){
  }


  openDialog(dialogType: string) {
      const dialogRef = this.dialog.open(AccrualdialogcomponentComponent, {
        width: '400px',
        data: {type:dialogType,},
        
      });
  
      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.selectedAnimal = result;
          console.log('Диалог вернул:', result);
        } else {
          console.log('Диалог закрыт без выбора');
        }
      });
  }


}
