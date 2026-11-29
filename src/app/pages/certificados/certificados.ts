import { Component } from '@angular/core';
import { ItemCertificado } from '../../components/item-certificado/item-certificado';

@Component({
  imports: [ItemCertificado],
  selector: 'app-certificados',
  styleUrl: './certificados.css',
  templateUrl: './certificados.html',
})
export class Certificados {}
