import { Component, OnInit } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar implements OnInit {
  ngOnInit(): void {
    this.mensagem();
  }
  mensagem() {
    console.log('Meu component navbar inicializou! (dentro de uma função)');
  }
}
