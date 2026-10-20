import { Component } from '@angular/core';
import { ChatComponent } from './chat.component';

@Component({
  imports: [ChatComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
