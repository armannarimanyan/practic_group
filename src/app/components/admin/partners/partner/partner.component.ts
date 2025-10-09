import { Component } from '@angular/core';
import { ButtonComponent } from "../../../../partials/button/button/button.component";
import { TableComponent } from "../../../../partials/table/table/table.component";
import { StandartdialogComponent } from '../../../../partials/dialogs/standartdialog/standartdialog/standartdialog.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-partner',
  imports: [ButtonComponent, TableComponent],
  templateUrl: './partner.component.html',
  styleUrl: './partner.component.scss'
})
export class PartnerComponent {
  [x: string]: any;

 setings: Array<string> = ['Nº','Company Name','Email address','TaxpayerRN',
  'Bank Account Number','Type','Number of Entries','Number of edges','Balance',];
  selectedAnimal: string | null = null;


  constructor(private dialog:MatDialog){}



   openDialog(dialogType: string) {
        const dialogRef = this.dialog.open(StandartdialogComponent, {
          width: '400px',
          data: {dialogType},
          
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
