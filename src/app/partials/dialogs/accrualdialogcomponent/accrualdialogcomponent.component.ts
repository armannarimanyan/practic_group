import { NgForOf, NgIf } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule, MatOption } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ButtonComponent } from '../../button/button/button.component';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { InvoiceTypesFilterInterface } from '../../../interfeisis/invoicetypeinterfeis';
import { RequestService } from '../../../servisis/request.service';
import moment from 'moment';
import { endpointConstants } from '../../../../Const/endpointConstant';
import { AccountingInterface } from '../../../interfeisis/accountingInterface';
import { PartnerInterfeise } from '../../../interfeisis/partnerinterface';

@Component({
  selector: 'app-accrualdialogcomponent',
  imports: [
     NgIf,
    NgForOf,
    MatDialogModule,
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    ButtonComponent,
    MatOption,
    MatFormField,
    MatLabel,
     MatInputModule,   
    MatSelectModule,
  ],
  templateUrl: './accrualdialogcomponent.component.html',
  styleUrl: './accrualdialogcomponent.component.scss'
})
export class AccrualdialogcomponentComponent  implements OnInit {

  dialogType: 'invoice' | 'invoiceType' ;
  dialogform!: FormGroup;
  users:Array<InvoiceTypesFilterInterface> = [];
  partners:Array<PartnerInterfeise>=[];

  constructor(
     public dialogRef: MatDialogRef<AccrualdialogcomponentComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private requestService: RequestService
  ) {
    this.postFilter()
    this.dialogType = data.dialogType;
  };

  
  ngOnInit(): void {
    if (this.data.type === 'invoiceType') {
      this.dialogform = new FormGroup({
         invoiceType: new FormControl('', [Validators.required])
      });
    } else if (this.data.type === 'invoice') {
      this.dialogform = new FormGroup({
        invoiceTypeId: new FormControl('', [Validators.required, Validators.pattern('^[0-9]*$')]),
        partnerId: new FormControl('', [Validators.required, Validators.pattern('^[0-9]*$')]),
        amount: new FormControl('', [Validators.required, Validators.pattern('^[0-9]*$'),]),
        for_date: new FormControl( '', [Validators.required]),
        note: new FormControl('',),
      });
    } 
  }


    onInput(event: any) {
      const value = event.target.value;
      const numericValue = value.replace(/\D/g, '');
      if (value !== numericValue) {
        event.target.value = numericValue;
      }
    }
  
    close(): void {
      this.dialogRef.close();
    }
  
    postFilter(){
      const data = {
        transactionType: 'INCOME',
        section:'OUTCOME'
      }
  
      this.requestService.post(`${endpointConstants.invoice_types}/filter`,{data}).subscribe({
        next:(data) =>{
          this.users = data
        },
        error:(error) => {
          console.log(error)
        }
      });

        this.requestService.post(`${endpointConstants.partners}/filter?page=1&size=100`,{filter:{},search:{}})
      .subscribe({
        next: (response) => {
        this.partners= response.content;
        },
        error: (err) => {
          console.error( err);
        },
      });

      
    }
  
    save(type: string): void {
      if (!this.dialogform.valid) {
        this.dialogform.markAllAsTouched();
        return;
      };
  
        if (type === 'invoiceType') {
          const valueFromRequest = {
            name_am: this.dialogform.value.invoiceType,
          };
          this.requestService.post(endpointConstants.invoice_types, valueFromRequest)
            .subscribe({
              next: (response: InvoiceTypesFilterInterface) => {
                console.log(response, 'gnac')
              },
              error: (reject) => {
                console.log(reject)
              }
            })


          this.dialogRef.close()
        } else if (type === 'invoice') {
  
  
       const valueFromRequest = {
        invoiceTypeId: this.dialogform.value.invoiceTypeId,
         transactionType: this.data.transactionType,
        partnerId:  this.dialogform.value.partnerId,
        amount: Number( this.dialogform.value.amount),
        note: this.dialogform.value.note || '',
        for_date: moment( this.dialogform.value.for_date).format("MM/YYYY")
    };
  
          this.requestService.post(endpointConstants.accounting, valueFromRequest)
            .subscribe({
              next: (respons:AccountingInterface) => {
                  this.dialogRef.close();
              },
              error: (reject) => {
                console.log(reject)
              }
            });

  
        }
        window.location.reload()
      }
}


