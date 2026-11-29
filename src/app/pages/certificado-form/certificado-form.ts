import { Component } from '@angular/core';
import { SecondaryButton } from '../../components/secondary-button/secondary-button';
import { PrimaryButton } from '../../components/primary-button/primary-button';

@Component({
  imports: [SecondaryButton, PrimaryButton],
  selector: 'app-certificado-form',
  styleUrl: './certificado-form.css',
  templateUrl: './certificado-form.html',
})
export class CertificadoForm {}
