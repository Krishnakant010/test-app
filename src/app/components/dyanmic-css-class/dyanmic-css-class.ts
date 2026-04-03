import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
@Component({
  selector: 'app-dyanmic-css-class',
  standalone: true,
  imports: [CommonModule], // ✅ THIS FIXES IT
  templateUrl: './dyanmic-css-class.html',
})
export class DyanmicCssClass {
  isActive = false;
  isError = false;
  classColor = "bg-gray-300 text-black'";
  toggle() {
    this.isActive = !this.isActive;
  }
  toggleError() {
    this.isError = !this.isError;
  }
}
