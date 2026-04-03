import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-master',
  imports: [FormsModule, JsonPipe],
  templateUrl: './user-master.html',
  styleUrl: './user-master.css',
})
export class UserMaster {
  userObj = {
    id: 0,
    name: '',
    username: '',
    email: '',
    password: '',
  };
  onSubmit() {
    console.log('User Object:', this.userObj);
  }
}
export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  password: string; // optional emoji/icon
}
