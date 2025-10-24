import { Routes } from '@angular/router';
import { Dashboard } from './components/admin/dashboard/dashboard';
import { Accruals } from './components/admin/accruals/accruals';
import { Streams } from './components/admin/streams/streams';
import { Partners } from './components/admin/partners/partners';
import { Employees } from './components/admin/employees/employees';
import { Admin } from './components/admin/admin';
import { Login } from './components/auth/login/login/login';
import { authguardconuards } from './guards/authguard.guard';

export const routes: Routes = [
  { path: '', component: Login },
  {
    path: 'admin', component: Admin,
    canActivate: [authguardconuards],
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'accruals', component: Accruals },
      { path: 'streams', component: Streams },
      { path: 'partners', component: Partners },
      { path: 'employees', component: Employees },
    ],
  },
];
