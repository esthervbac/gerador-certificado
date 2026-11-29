import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { BaseUi } from './components/base-ui/base-ui';
import { Certificados } from './pages/certificados/certificados';
import { PrimaryButton } from './components/primary-button/primary-button';
import { ItemCertificado } from './components/item-certificado/item-certificado';
import { CertificadoForm } from './pages/certificado-form/certificado-form';
import { Certificado } from './pages/certificado/certificado';

@Component({
  imports: [
    RouterOutlet,
    Navbar,
    PrimaryButton,
    ItemCertificado,
    BaseUi,
    Certificados,
    CertificadoForm,
    Certificado,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('gerador-certificado');
  exibirNavbar: boolean = false;
}
