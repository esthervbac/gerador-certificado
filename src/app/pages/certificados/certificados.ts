import { Component } from '@angular/core';
import { ItemCertificado } from '../../components/item-certificado/item-certificado';
import { SecondaryButton } from '../../components/secondary-button/secondary-button';
import { RouterLink } from '@angular/router';

@Component({
  imports: [ItemCertificado, SecondaryButton, RouterLink],
  selector: 'app-certificados',
  styleUrl: './certificados.css',
  templateUrl: './certificados.html',
})
export class Certificados {}
