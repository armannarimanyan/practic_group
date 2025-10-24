import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'arrayToString'
})
export class ArrayToStringPipe implements PipeTransform {
  transform(value: any): string {
    if (!value) {
      return '';
    }

    if (Array.isArray(value)) {
      return value.map(item => this.transform(item)).join(', ');
    }

    if (typeof value === 'object' && 'name' in value) {
      return value.name;
    }

    return String(value);
  }
}