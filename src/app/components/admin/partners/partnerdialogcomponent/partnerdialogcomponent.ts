import { Component, Inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormsModule,
} from '@angular/forms';
import {MAT_DIALOG_DATA,MatDialogModule,MatDialogRef,} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { NgIf } from '@angular/common';
import { Button } from '../../../button/button';
import { RequestService } from '../../../../services/requestservice';
import { endpointConstants } from '../../../const/endpointconst';
import { PartnerIterface } from '../../../interface/partnerinterface';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';


@Component({
  selector: 'app-partner-dialog',
  standalone: true,
  imports: [
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    ReactiveFormsModule,
    NgIf,
    Button,    
    MatButtonModule,
    FormsModule,
    MatDatepickerModule,
    MatNativeDateModule,
  ],
 templateUrl: './partnerdialogcomponent.html',
  styleUrl: './partnerdialogcomponent.scss'
})
export class PartnerDialogComponent {
  dialogform: FormGroup = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    partnerControl: new FormControl('', [Validators.required]),
    texPayer: new FormControl('', [Validators.required]),
    bankCardNum: new FormControl('', [Validators.required]),
    nameofPhyrm: new FormControl('', [Validators.required]),
  });

  constructor(
    public dialogRef: MatDialogRef<PartnerDialogComponent>,
    private requestservice: RequestService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  get isLegalEntity(): boolean {
    const value = this.dialogform.get('partnerControl')?.value;
    return ['IE', 'LLC', 'CJSC'].includes(value);
  }

  get natperson(): boolean {
    const value = this.dialogform.get('partnerControl')?.value;
    return value === 'natPerson';
  }
    onInput(event: any) {
    const value = event.target.value;

    const numericValue = value.replace(/\D/g, '');
    if (value !== numericValue) {
      event.target.value = numericValue;
    }
  }

  save(): void {
    if (!this.dialogform.valid) {
      this.dialogform.markAllAsTouched();
      return;
    }

    const payload = {
      type: this.dialogform.value.partnerControl,
      email: this.dialogform.value.email,
      taxpayerRegistrationNumber: this.dialogform.value.texPayer,
      bankAccountNumber: this.dialogform.value.bankCardNum,
      name: this.dialogform.value.nameofPhyrm,
    };

    this.requestservice.post(endpointConstants.partners, payload).subscribe({
      next: (response: PartnerIterface) => {
        console.log('Partner saved:', response);
        this.dialogRef.close(response);
      },
      error: (error) => console.error('Error saving partner:', error),
    });
    window.location.reload()
  }

  close(): void {
    this.dialogRef.close();
  }
}


