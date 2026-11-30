import { Component, OnInit } from '@angular/core';
import { ItemCertificado } from '../../components/item-certificado/item-certificado';
import { SecondaryButton } from '../../components/secondary-button/secondary-button';
import { RouterLink } from '@angular/router';
import { CertificadoService } from '../../services/certificado.service';
import { Certificado } from '../../interfaces/certificado';

@Component({
  imports: [ItemCertificado, SecondaryButton, RouterLink],
  selector: 'app-certificados',
  styleUrl: './certificados.css',
  templateUrl: './certificados.html',
})
export class Certificados implements OnInit {
  certificados: Certificado[] = [];

  constructor(private certificadoService: CertificadoService) {}

  ngOnInit(): void {
    this.certificados = this.certificadoService.certificados;
    console.log(this.certificados);
  }
}
