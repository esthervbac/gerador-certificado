import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Button } from './components/primary-button/primary-button';

@Component({
  imports: [RouterOutlet, Navbar, Button],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('gerador-certificado');
  exibirNavbar: boolean = false;
}
