import { Component, OnInit } from '@angular/core';
import { TableComponent } from "../../../../partials/table/table/table.component";
import { MatTabsModule } from '@angular/material/tabs';
import { ButtonComponent } from "../../../../partials/button/button/button.component";
import { MatDialog } from '@angular/material/dialog';
import { RequestService } from '../../../../servisis/request.service';
import { endpointConstants } from '../../../../../Const/endpointConstant';
import { AccrualdialogcomponentComponent } from '../../../../partials/dialogs/accrualdialogcomponent/accrualdialogcomponent.component';
import { TableSetingsInterfeis } from '../../../../interfeisis/table-setings.interfeis';
import { InvoiceTypesFilterInterface } from '../../../../interfeisis/invoicetypeinterfeis';


@Component({
  selector: 'app-acruals',
  imports: [TableComponent, MatTabsModule, ButtonComponent],
  templateUrl: './acruals.component.html',
  styleUrl: './acruals.component.scss'
})
export class AcrualsComponent implements OnInit {


  selectedAnimal: string | null = null;
  acitveTabIndex = 0;
  settings: Array<InvoiceTypesFilterInterface>=[];
  displayedColumns: Array<TableSetingsInterfeis> =[
    {name:'Nº', key:'id'},
    {name:'Amout Size',key:"amount"},
    {name:"TansactionType", key:'transactionType'},
    {name:'Partner',key:"partner"},
    {name:'Month Year', key:"for_date"},
    {name:'A was crested',key:'createdAt'},
    {name:'Comment',key:'note'},
    { name: 'Delete', key: 'delete' }, 
    { name: 'Edit', key: 'edit' } ];

    delete!:string;
    

  constructor(private dialog:MatDialog,private requestService:RequestService){
    this.loadAccountingData();
  }

  ngOnInit(): void {
    this.delete = endpointConstants.accounting;
  }


get currenTrasactionType(): 'INCOME' | 'OUTCOME' {
  return this.acitveTabIndex === 0 ? 'INCOME' : 'OUTCOME' ;
}


openDialog(dialogType: string) {
      const dialogRef = this.dialog.open(AccrualdialogcomponentComponent, {
        width: '400px',
        data: {
          type:dialogType,
          transactionType: this.currenTrasactionType
        },
      });
      
  
      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.selectedAnimal = result;
          console.log( result);
        } else {
          console.log('Диалог закрыт без выбора');
        }
      });
  }

loadAccountingData(){
    const requestBody = {
      filter: {
        transactionType: this.currenTrasactionType,
      },
      page: 1,
      size: 10,
      sort: 'createdAt',
      direction: 'ASC'
    };
    this.requestService.post(`${endpointConstants.accounting}/filter`, requestBody).subscribe({
      next: (data) => {
        this.settings = data.content
      },
      error: (err) => {
        console.error( err);
      },
    });
  }





}


