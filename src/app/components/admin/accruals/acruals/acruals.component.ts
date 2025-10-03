import { Component } from '@angular/core';
import { TableComponent } from "../../../../partials/table/table/table.component";
import { TableSetingsInterfeis } from '../../../../interfeisis/table-setings.interfeis';
import { MatTabsModule } from '@angular/material/tabs';
import { ButtonComponent } from "../../../../partials/button/button/button.component";
import { MatDialog } from '@angular/material/dialog';
import { StandartdialogComponent } from '../../../../partials/dialogs/standartdialog/standartdialog/standartdialog.component';

@Component({
  selector: 'app-acruals',
  imports: [TableComponent, MatTabsModule, ButtonComponent],
  templateUrl: './acruals.component.html',
  styleUrl: './acruals.component.scss'
})
export class AcrualsComponent {

  savedUser = localStorage.getItem('users');
  selectedAnimal: string | null = null;

  settings:TableSetingsInterfeis = {
    endpoint:'/auth/users',
    dataStructure: [
      {name:'No',key:'id'},
      {name:'Product Title', key: 'title'},
      {name: 'Price', key: 'price'}
    ]
  };


  constructor(private dialog:MatDialog){
   
  }


   openDialog() {
      const dialogRef = this.dialog.open(StandartdialogComponent, {
        width: '400px',
        data: { message: 'Привет!' }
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
