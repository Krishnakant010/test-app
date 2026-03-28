import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Variables } from './components/variables/variables';
import { DataBinding } from './components/data-binding/data-binding';
import { Sidebar } from './components/sidebar/sidebar';
import { Home } from './components/home/home';

// this below is component decorator which is used to define the component and its metadata
@Component({
  selector: 'app-root',
  imports: [DataBinding, Variables,Sidebar, Home,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
//router outlet is used to display the routed components in the app component
export class App {
  protected readonly title = signal('test-app');
}
