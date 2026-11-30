import { CertificadoService } from './../../services/certificado.service';
import { Component, OnInit } from '@angular/core';
import { SecondaryButton } from '../../components/secondary-button/secondary-button';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Certificado as CertificadoModel } from '../../interfaces/certificado';

@Component({
  imports: [SecondaryButton, RouterLink],
  selector: 'app-certificado',
  styleUrl: './certificado.css',
  templateUrl: './certificado.html',
})
export class Certificado implements OnInit {
  id: string | null = null;
  certificado: CertificadoModel | undefined;

  constructor(
    private certificadoService: CertificadoService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.id = params.get('id');
      this.certificado = this.certificadoService.certificados.find((item) => item.id === this.id);
      console.log(this.certificado);
    });
  }
}
