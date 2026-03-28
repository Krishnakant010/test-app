import { Component } from '@angular/core';

@Component({
  selector: 'app-variables',
  imports: [],
  templateUrl: './variables.html',
  styleUrl: './variables.css',
})
export class Variables {

  variable1: string = 'Hello, World!';
  courseName :string ="Angular 21";
  CurrentVersion :number = 21;
  anyData :any = 21;
  IsActive :boolean = true;
  currentDate :Date = new Date();
  cityList :string[] = ['Mumbai', 'Pune', 'Delhi'];
  rollNoArray :number[] = [1,2,3,4,5]   ;


  studentObj ={
    name : 'John Doe',
    age : 25,
    course : 'Angular',
    Email:'john.doe@example.com'
  }
  constructor() {
    this.variable1 = 'Welcome to Angular!';
    console.log('Variable1:', this.variable1);
    this.anyData="Angular is great!";
    console.log('Any Data:', this.anyData);

  }
}
