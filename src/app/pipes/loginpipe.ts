import { Pipe, PipeTransform } from '@angular/core';
import { ValidationErrors } from '@angular/forms';

@Pipe({
  name: 'validationErrorPipe'
})
export class ValidationErrorPipePipe implements PipeTransform {
 constructor() {
  }
  transform(errors: ValidationErrors | null, label: string): string {
    if (!errors) return '';

    if (errors['required']) {
      // return this.translateService.instant('required_field', { LABEL: label });
    }
    for (const key in errors) {
      if (errors.hasOwnProperty(key)) {
        const errorValue = errors[key];
        if (typeof errorValue === 'string') {
          // return this.translateService.instant(errorValue);
        }
        if (typeof errorValue === 'object' && errorValue.message) {
          // return this.translateService.instant(errorValue.message);
        }
      }
    }

    return 'fill requiredfileds';
}
}

