import { Component, Inject} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { NgFor, NgIf } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule, MatDatepickerToggle } from '@angular/material/datepicker';
import { MatNativeDateModule, NativeDateAdapter, provideNativeDateAdapter } from '@angular/material/core';
import moment from 'moment'
import { Button } from '../../../button/button';
import { RequestService } from '../../../../services/requestservice';
import { InvoiceTypesFilterInterface } from '../../../interface/InvoiceTypesFilterInterface';
import { endpointConstants } from '../../../const/endpointconst';
import { AccountingInterface } from '../../../interface/accountinginterface';


@Component({
  selector: 'app-accrualsdialog',
  providers: [provideNativeDateAdapter()],
  imports: [
    ReactiveFormsModule,
    FormsModule,
    NgIf,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatDialogActions,
    MatDialogModule,
    Button,
    MatDatepickerToggle,
    MatDialogModule,
    MatButtonModule,
    NgFor
  ],
  templateUrl: './accrualsdialog.html',
  styleUrl: './accrualsdialog.scss'
})
export class AccrualsdialogComponent {
  constructor(
    public dialogRef: MatDialogRef<AccrualsdialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private requestservice: RequestService,
  ) { this.postFilter()}
  dialogform!: FormGroup;
  filteredarr: Array<InvoiceTypesFilterInterface> = []

  ngOnInit(): void {
    if (this.data.type === 'invoiceType') {
      this.dialogform = new FormGroup({
        invoiceType: new FormControl('', [Validators.required]),
      })
    } else if (this.data.type === 'invoice') {
      this.dialogform = new FormGroup({
        invoiceTypeId: new FormControl('', [Validators.required]),
        partnerID: new FormControl('', [Validators.required, Validators.pattern('^[0-9]*$')]),
        amount: new FormControl('', [Validators.required, Validators.pattern('^[0-9]*$')]),
        date: new FormControl('', [Validators.required]),
        note: new FormControl(''),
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

  postFilter() {
    const data = {
      transactionType: 'INCOME',
      section: 'OUTCOME'
    }
    this.requestservice.post(`${endpointConstants.invoice_types}/filter`, { data }).subscribe({
      next: (data) => {        
        this.filteredarr = data
      },
      error: (err) => {
        console.error('error with loading user', err);
      }
    })
  }

  save(type: string) {
    if (!this.dialogform.valid) {
      this.dialogform.markAllAsTouched()
      return;
    } else {
      if (type === 'invoiceType') {
        const valueFromRequest = {
          name_am: this.dialogform.value.invoiceType,
        }
        this.requestservice.post(endpointConstants.invoice_types, valueFromRequest)
          .subscribe({
            next: (response: InvoiceTypesFilterInterface) => {
              console.log(response)
              this.dialogRef.close()
            },
            error: (reject) => {
              console.log(reject)
            }
          })
      } else if (type === 'invoice') {
        const valueFromRequest = {
          invoiceTypeId: this.dialogform.value.invoiceTypeId,
          transactionType: this.data.transactionType,
          partnerId: this.dialogform.value.partnerID,
          amount: Number(this.dialogform.value.amount),
          note: this.dialogform.value.note,
          for_date: moment(this.dialogform.value.date).format('MM/YYYY')
        }
        this.requestservice.post(endpointConstants.accounting, valueFromRequest)
          .subscribe({
            next: (response: AccountingInterface) => {
              console.log(response)
              this.dialogRef.close()
            },
            error: (reject) => {
              console.log(reject)
            }
          })
      }
    }
    window.location.reload()
  }

  close() {
    this.dialogRef.close();
  }
}
