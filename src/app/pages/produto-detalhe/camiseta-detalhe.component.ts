import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-camiseta-detalhe',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './camiseta-detalhe.component.html',
  styleUrl: './produto-detalhe.component.css'
})
export class CamisetaDetalheComponent {
  quantidadeCarrinho: number = 0;

  adicionarAoCarrinho() {
    this.quantidadeCarrinho++;
  }
}