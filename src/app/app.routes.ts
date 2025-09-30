import { Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login-component/login-component';
import { Admin } from './components/admin/admin';
import { Streamcoponent } from './components/admin/streams/streamcoponent/streamcoponent';
import { Dashboardcomponent } from './components/admin/dashboard/dashboardcomponent/dashboardcomponent';
import { Accrualscomponent } from './components/admin/accruals/accrualscomponent/accrualscomponent';
import { Partnerscomponent } from './components/admin/partners/partnerscomponent/partnerscomponent';
import { Employeescomponent } from './components/admin/employees/employeescomponent/employeescomponent';
import { Createpassword } from './components/auth/createpassword/createpassword';
import { authguardsGuard } from './components/guards/authguards-guard';

export const routes: Routes = [
    {path: '', component: LoginComponent},
    {path: 'admin', component: Admin, canActivate: [authguardsGuard],
    children: [ 
        {path: '', redirectTo: 'dashboard',pathMatch: 'full'},
        {path: 'dashboard', component: Dashboardcomponent, },
        {path: 'accrual', component: Accrualscomponent},
        {path: 'streams', component: Streamcoponent},
        {path: 'partners', component: Partnerscomponent},
        {path: 'employees', component: Employeescomponent},
    ]
    },
    {path: 'passwordpage', component: Createpassword}
   
];
