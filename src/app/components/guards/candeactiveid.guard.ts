import { CanDeactivateFn } from '@angular/router';

export const candeactiveidGuard: CanDeactivateFn<unknown> = (component, currentRoute, currentState, nextState) => {
  return true;
};
