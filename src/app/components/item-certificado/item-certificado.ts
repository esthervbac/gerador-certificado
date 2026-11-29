import { Component } from '@angular/core';
import { SecondaryButton } from '../secondary-button/secondary-button';
import { Router } from '@angular/router';

@Component({
  imports: [SecondaryButton],
  selector: 'app-item-certificado',
  styleUrl: './item-certificado.css',
  templateUrl: './item-certificado.html',
})
export class ItemCertificado {
  id: string = '6';

  constructor(private router: Router) {}

  redirecionaCertificado() {
    this.router.navigate(['/certificados', 2]);
  }
}
