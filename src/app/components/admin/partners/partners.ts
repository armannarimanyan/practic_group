import { Component,} from '@angular/core';
import { TableComponent } from '../table/table';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { Button } from '../../button/button';

import { MatDialog } from '@angular/material/dialog';
import { PartnerDialogComponent } from './partnerdialogcomponent/partnerdialogcomponent';
import { AccountingInterface } from '../../interface/accountinginterface';
import { RequestService } from '../../../services/requestservice';
import { endpointConstants } from '../../const/endpointconst';
import { AccountingResponse } from '../../interface/accountingresponse';



@Component({
  selector: 'app-partners',
  imports: [MatTabsModule, MatTableModule, Button, TableComponent,],
  templateUrl: './partners.html',
  styleUrl: './partners.scss'
})
export class Partners {
    usersarr: Array<AccountingInterface>= [];
  constructor(private dialog: MatDialog,private requestservice:RequestService) { 
    this.loadinguser()
  }
   setings: Array<{ key: string, name: string }> = [
    { key: 'id', name: '№' },
    { key: 'name', name: 'Company Name' },
    { key: 'email', name: 'Email' },
    { key: 'taxpayerRegistrationNumber', name: 'Taxpayer Number' },
    { key: 'bankAccountNumber', name: 'Bank Account Number' },
    { key: 'type', name: 'Type' },
    {key: 'actions', name: 'delete'}

  ];
  openDialog(type: string) {
    const dialogRef = this.dialog.open(PartnerDialogComponent, {
      data: { type }

    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog result:', result);
    });
  }
  loadinguser() {
    this.requestservice.post(`${endpointConstants.partners}/filter?page=1&size=10`, { filter: {}, search: {} })
      .subscribe({
        next: (response: AccountingResponse) => {
          this.usersarr = response.content
          console.log(this.usersarr)
        },
        error: (err) => {
          console.error('Error loading user data:', err);
        }
      });
  }
}



