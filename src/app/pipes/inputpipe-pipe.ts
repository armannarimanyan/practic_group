

import { Pipe, PipeTransform } from '@angular/core';
import { ValidationErrors } from '@angular/forms';


@Pipe({
  name: 'validationError',
  standalone: true
})
export class ValidationErrorPipe implements PipeTransform {
  // constructor(private translateService: TranslateService) {
  // }
  transform(errors: ValidationErrors | null, label: string): string {
    if (!errors) return '';

    // if (errors['required']) {
    //   return ${this.translateService.instant('required_field' , {LABEL: label})};
    // }
    for (const key in errors) {
      if (errors.hasOwnProperty(key)) {
        const errorValue = errors[key];
        if (typeof errorValue === 'string') {
        //   return this.translateService.instant(errorValue);
        }
        if (typeof errorValue === 'object' && errorValue.message) {
        //   return this.translateService.instant(errorValue.message);
        }
      }
    }

    return 'Invalidinput.';
}
}