import { Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login/login.component';
import { AdminComponent } from './components/admin/admin/admin.component';
import { DashbordComponent } from './components/admin/dashbords/dashbord/dashbord.component';
import { StreamComponent } from './components/admin/streams/stream/stream.component';
import { PartnerComponent } from './components/admin/partners/partner/partner.component';
import { EmploeeComponent } from './components/admin/emploees/emploee/emploee.component';
import { AcrualsComponent } from './components/admin/accruals/acruals/acruals.component';
import { CreidpasvotdComponent } from './components/auth/creidpasvotd/creidpasvotd.component';
import { authguardsGuard } from './components/guards/authguards.guard';


export const routes: Routes = [
    {path:'', component:LoginComponent, canActivate:[authguardsGuard]},
    {path:'admin', component:AdminComponent, canActivate:[authguardsGuard],
      children:[
        {path:'dashbords',component:DashbordComponent},
        {path:'streams', component:StreamComponent},
        {path:'employees', component:EmploeeComponent},
        {path:'partners', component:PartnerComponent},
        {path:'accruals', component:AcrualsComponent},
    ]}
];
