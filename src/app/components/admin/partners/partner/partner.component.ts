import { Component, OnInit } from '@angular/core';
import { ButtonComponent } from "../../../../partials/button/button/button.component";
import { TableComponent } from "../../../../partials/table/table/table.component";
import { MatDialog } from '@angular/material/dialog';
import { RequestService } from '../../../../servisis/request.service';
import { PartnordialogcomponentComponent } from '../../../../partials/dialogs/partnordialogcomponent/partnordialogcomponent.component';
import { endpointConstants } from '../../../../../Const/endpointConstant';
import { TableSetingsInterfeis } from '../../../../interfeisis/table-setings.interfeis';
import { PartnerInterfeise } from '../../../../interfeisis/partnerinterface';


@Component({
  selector: 'app-partner',
  imports: [ButtonComponent, TableComponent,],
  templateUrl: './partner.component.html',
  styleUrl: './partner.component.scss'
})
export class PartnerComponent implements OnInit  {

  settings: Array<PartnerInterfeise>=[];
  displayedColumns: Array<TableSetingsInterfeis> =[
    {name:'Nº', key:"id"},
    {name:'Company Name',key:"name"},
    {name:'Email address', key:"email"},
    {name:'TaxpayerRN',key:"taxpayerRegistrationNumber"},
    {name: 'Bank Account Number', key:"bankAccountNumber"},
    {name:'Type',key:"type"},
    {name: 'Delete', key: 'delete'},];
    delete!:string;
  
  constructor(private dialog:MatDialog,private requestService:RequestService){
    this.loadAccountingData()
  }

  ngOnInit(): void {
    this.delete = endpointConstants.partners;
  }

   openDialog(dialogType:string):void{
     const dialogRef = this.dialog.open(PartnordialogcomponentComponent, {
        width: '500px',
        data:{type:dialogType}
        });
     dialogRef.afterClosed().subscribe(result =>{

     })
   }


  loadAccountingData(){
      this.requestService.post(`${endpointConstants.partners}/filter?page=1&size=9`,{filter:{},search:{}})
      .subscribe({
        next: (response) => {
          console.log(response);
          this.settings = response.content;
          console.log(this.settings)

        },
        error: (err) => {
          console.error('error with loading user', err);
        },
      });
    }

  
}
