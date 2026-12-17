// import { Routes } from '@angular/router';
// import { AddEmployee } from './pages/add-employee/add-employee';
// import { EmployeeList } from './pages/employee-list/employee-list';

// export const routes: Routes = [
//     { 
//         path: '', 
//         redirectTo: 'add-employees', 
//         pathMatch: 'full' 
//     },
//     {
//         path: 'add-employees',
//         component: AddEmployee
//     },
//     {
//         path: 'employee-list',
//         component: EmployeeList
//     }
// ];



import { Routes } from '@angular/router';

import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { EmployeeList } from './pages/employee-list/employee-list';
import { AddEmployee } from './pages/add-employee/add-employee';

import { authGuard } from './guards/auth.guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'register',
    component: Register
  },

  {
    path: 'employee-list',
    component: EmployeeList,
    canActivate: [authGuard]
  },

  {
    path: 'add-employees',
    component: AddEmployee,
    canActivate: [authGuard]
  }

];
