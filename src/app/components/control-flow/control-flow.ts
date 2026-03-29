import { CommonModule } from '@angular/common';
import { Component, Signal, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-control-flow',
  imports: [FormsModule, CommonModule],
  templateUrl: './control-flow.html',
  styleUrl: './control-flow.css',
})
export class ControlFlow {
  isOfferAvailable = true;
  // writable signal is a type of signal that allows you to update its value using the set method and it is used when you want to create a signal that can be updated from within the component and it is useful for creating interactive components where the state can change based on user actions or other events
  isTrafficSignalGreen: WritableSignal<boolean> = signal(true);
  marksValue: number = 85;
  products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      price: 999.99,
      description: 'Powerful laptop for work and gaming',
      icon: '💻',
    },
    {
      id: 2,
      name: 'Smartphone',
      price: 699.99,
      description: 'Latest model with 5G and OLED display',
      icon: '📱',
    },
    {
      id: 3,
      name: 'Headphones',
      price: 199.99,
      description: 'Noise-cancelling wireless headphones',
      icon: '🎧',
    },
    {
      id: 4,
      name: 'Camera',
      price: 499.99,
      description: 'High‑resolution mirrorless camera',
      icon: '📷',
    },
    {
      id: 5,
      name: 'Smartwatch',
      price: 299.99,
      description: 'Track your fitness and stay connected',
      icon: '⌚',
    },
    {
      id: 5,
      name: 'Smartwatch2',
      price: 299.99,
      description: 'Track your fitness and stay connected',
      icon: '⌚⌚',
    },
  ];
  toggleTrafficSignal() {
    this.isTrafficSignalGreen.update((v) => !v);
  }
}
export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  icon?: string; // optional emoji/icon
}
