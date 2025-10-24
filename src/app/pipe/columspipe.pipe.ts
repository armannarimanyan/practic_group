import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'keysFromColumns'
})
export class KeysFromColumnsPipe implements PipeTransform {
  transform(value: { name: string; key: string }[]): string[] {
    if (!value || !Array.isArray(value)) return [];
    return value.map(col => col.key);
  }
}