import { Component } from '@angular/core';
import { Citas } from './citas/citas';

@Component({
  selector: 'app-root',
  imports: [Citas],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}