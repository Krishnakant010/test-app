import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-signal',
  imports: [],
  templateUrl: './signal.html',
  styleUrl: './signal.css',
})
export class SignalComponent {
  // ========== OLD (plain properties) ==========
  // counter = 0;
  // courseName: string = 'Angular';
  // constructor() {
  //   console.log('Initial Counter value:', this.counter);
  //   setTimeout(() => {
  //     this.counter = 10;
  //     this.courseName = 'Angular 21 after 2 seconds';
  //     console.log('Counter updated to:', this.counter);
  //   }, 2000);
  // }

  // ========== NEW (Angular Signals) ==========
  counter = signal(0);
  courseName = signal('Angular');
  student = signal({ name: 'John', age: 25 });

  //courseDuration :Signal<string | null> = signal(null);
  constructor() {
    console.log('Initial Counter value:', this.counter());

    setTimeout(() => {
      // Update signals
      this.counter.set(10);
      this.courseName.set('Angular 21 after 2 seconds');
      console.log('Counter updated to:', this.counter());
    }, 2000);
  }
}
