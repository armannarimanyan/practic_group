import { ControlValueAccessor, FormControlName, NgControl } from '@angular/forms';
import { inject, Injectable } from '@angular/core';

class NoopValueAccessor implements ControlValueAccessor {
  writeValue(_: any): void { }
  registerOnChange(_: any): void { }
  registerOnTouched(_: any): void { }
}

@Injectable({
  providedIn: 'root',
})
export class InputService {
  injectNgControl(): FormControlName {
    const ngControl = inject(NgControl, { self: true, optional: true });

    if (!ngControl) {
      throw new Error('No NgControl found — this component must be used inside a FormControlName.');
    }

    if (ngControl instanceof FormControlName) {
      ngControl.valueAccessor = new NoopValueAccessor();
      return ngControl;
    }

    throw new Error('NgControl is not an instance of FormControlName.');
  }
}
