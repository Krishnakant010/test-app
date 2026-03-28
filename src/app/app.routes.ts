import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { DataBinding } from './components/data-binding/data-binding';
import { Signal } from './components/signal/signal';
import { Home } from './components/home/home';
import { Notfound } from './components/notfound/notfound';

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
    component: Signal,
  },
  //wildcard route should be the last route in the array because angular matches the routes from top to bottom and if we put wildcard route at the top then it will match all the routes and it will always display notfound component
  {
    path: '**',
    component: Notfound,
  },
];
