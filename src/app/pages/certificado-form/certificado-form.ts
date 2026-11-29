import { Component } from '@angular/core';
import { SecondaryButton } from '../../components/secondary-button/secondary-button';
import { PrimaryButton } from '../../components/primary-button/primary-button';
import { FormsModule, NgModel } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  imports: [SecondaryButton, PrimaryButton, FormsModule, CommonModule],
  selector: 'app-certificado-form',
  styleUrl: './certificado-form.css',
  templateUrl: './certificado-form.html',
})
export class CertificadoForm {
  nome: string = '';
  atividade: string = '';
  atividades: string[] = ['Angular', 'React'];

  campoInvalido(control: NgModel) {
    return control.invalid && control.touched;
  }
}
