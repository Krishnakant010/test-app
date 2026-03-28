import { Component } from '@angular/core';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [NgClass,FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {
  courseName: string = 'Angular 21';
  price: number = 1000;
  isAvailable: boolean = true;
  cityName: string = 'Mumbai';
  propertyBindingExample: string = 'Angular Data Property Binding Example';
  className = 'primary';  twoWayBindingExample: string = '';
  inputClass =
    'border border-gray-400 px-4 py-2 text-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400';
  classNameBindingExample: string = 'THE CSS IS DONE BY JS';
  showAlert() {
    alert('Hi Lol');
  }
  ChangeVariables() {
    this.courseName = 'Angular 21 Updated';
    this.price = 2000;
    this.isAvailable = false;
    this.cityName = 'Pune';
    this.propertyBindingExample = 'Angular Data Property Binding Example Updated';
    this.className = 'secondary';
    this.classNameBindingExample = 'THE CSS IS DONE BY JS(Button was clicked) Updated';

  }
  onStateChange() {

    alert('State Changed');
  }
}
