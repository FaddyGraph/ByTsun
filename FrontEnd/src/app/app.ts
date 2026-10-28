import { Component } from '@angular/core';
import { ChatComponent } from './chat.component';

const naoUsada = 1;
@Component({
  imports: [ChatComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
