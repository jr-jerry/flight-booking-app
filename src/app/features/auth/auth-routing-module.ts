import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthLogin } from './component/auth-login/auth-login';
import { AuthRegister } from './component/auth-register/auth-register';

const routes: Routes = [
  {
    path:'',redirectTo:'auth',pathMatch:'full'
  },
  {
    path:'auth',component:AuthLogin
  },
  {
    path:'register',component:AuthRegister
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
