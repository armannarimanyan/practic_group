import { CanDeactivateFn } from '@angular/router';

export const deactivateguardsGuard: CanDeactivateFn<unknown> = (component, currentRoute, currentState, nextState) => {
  return true;
};
