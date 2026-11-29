import { Component } from '@angular/core';
import { SecondaryButton } from '../../components/secondary-button/secondary-button';
import { PrimaryButton } from '../../components/primary-button/primary-button';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [SecondaryButton, PrimaryButton, FormsModule],
  selector: 'app-certificado-form',
  styleUrl: './certificado-form.css',
  templateUrl: './certificado-form.html',
})
export class CertificadoForm {
  nome: string = '';
  atividade: string = '';
  atividades: string[] = ['Angular', 'React'];
}
