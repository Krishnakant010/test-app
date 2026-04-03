import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { DataBinding } from './components/data-binding/data-binding';
import { SignalComponent } from './components/signal/signal';
import { Home } from './components/home/home';
import { Notfound } from './components/notfound/notfound';
import { DyanmicCssClass } from './components/dyanmic-css-class/dyanmic-css-class';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    component: Home,
  },
  {
    path: 'data-binding',
    component: DataBinding,
  },
  {
    path: 'signal',
    component: SignalComponent,
  },
  {
    //componenet is loaded lazily when the user navigates to the route for the first time and it is not loaded when the application starts which helps in reducing the initial load time of the application and it improves the performance of the application
    path: 'controlflow',
    loadComponent: () =>
      import('./components/control-flow/control-flow').then((m) => m.ControlFlow),
  },
  {
    path: 'dynamicCss',
    component: DyanmicCssClass,
  },
  {
    path: 'users',
    loadComponent: () => import('./components/user-master/user-master').then((m) => m.UserMaster),
  },
  //wildcard route should be the last route in the array because angular matches the routes from top to bottom and if we put wildcard route at the top then it will match all the routes and it will always display notfound component
  {
    path: '**',
    component: Notfound,
  },
];
