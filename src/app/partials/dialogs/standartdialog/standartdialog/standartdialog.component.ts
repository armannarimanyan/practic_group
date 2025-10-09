



import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, provideNativeDateAdapter } from '@angular/material/core';
import { ButtonComponent } from "../../../button/button/button.component";
import { RequestService } from '../../../../servisis/request.service';
import { endpointConstants } from '../../../../../Const/endpointConstant';
import { InvoiceTypesFilterInterface } from '../../../../interfeisis/invoicetypeinterfeis';

@Component({
  selector: 'app-standartdialog',
  standalone: true,
  imports: [
    MatDialogModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    ButtonComponent
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './standartdialog.component.html',
  styleUrls: ['./standartdialog.component.scss']
})
export class StandartdialogComponent implements OnInit {
  dialogType: 'invoice' | 'invoiceType' | 'partner';
  dialogform!: FormGroup;

  constructor(
    public dialogRef: MatDialogRef<StandartdialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private requestService: RequestService
  ) {
    this.dialogType = data.dialogType;
  };

  ngOnInit(): void {
    if (this.data?.dialogType === 'invoiceType') {
      this.dialogform = new FormGroup({
        invoiceType: new FormControl('', [Validators.required]),
      });
    } else if (this.data?.dialogType === 'invoice') {
      this.dialogform = new FormGroup({
        invoiceTypeId: new FormControl('', [Validators.required, Validators.pattern('^[0-9]*$')]),
        partnerID: new FormControl('', [Validators.required, Validators.pattern('^[0-9]*$')]),
        transactionType: new FormControl('', [Validators.required]),
        amount: new FormControl('', [Validators.required, Validators.pattern('^[0-9]*$')]),
        date: new FormControl('', [Validators.required]),
        note: new FormControl('', [Validators.required]),
      });
    } else if(this.dialogType === 'partner') {
      this.dialogform = new FormGroup({
        partnerType: new FormControl('')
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

  close():void {
    this.dialogRef.close();
  }

  save():void {
    if (!this.dialogform.valid) {
      this.dialogform.markAllAsTouched();
      return;
    } else{
      const valueFromRequest = {
         name_am: this.dialogform.value.invoiceType,
         transactionType: "OUTCOME",
         section: "ACCOUNTING",
         data:{ ...this.dialogform.value }
    };

    this.requestService.post(endpointConstants.invoice_types, valueFromRequest)
      .subscribe({
        next: (response: InvoiceTypesFilterInterface) => {
          console.log( response);
        },
        error: (reject) => {
          console.log( reject);
        }
      });
      this.dialogRef.close();
    }
  }
}
