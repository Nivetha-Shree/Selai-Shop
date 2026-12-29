import { Routes } from '@angular/router';
import { FirstHome } from './first-home/first-home';
import { SecondHome } from './second-home/second-home';
import { ThirdHome } from './third-home/third-home';
import { ForthHome } from './forth-home/forth-home';
import { FifthHome } from './fifth-home/fifth-home';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'first-home',
    pathMatch: 'full',
  },
  {
    path: 'first-home',
    component: FifthHome,
  },
  {
    path: 'second-home',
    component: ForthHome,
  },
  {
    path: 'third-home',
    component: ThirdHome,
  },
  {
    path: 'fourth-home',
    component: SecondHome,
  },
  {
    path: 'forth-home',
    redirectTo: 'fourth-home',
    pathMatch: 'full',
  },
  {
    path: 'fifth-home',
    component: FirstHome,
  },
  {
    path: '**',
    redirectTo: 'first-home',
  },
];
