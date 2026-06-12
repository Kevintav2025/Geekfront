import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-console-detalhe',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './console-detalhe.component.html',
  styleUrl: './produto-detalhe.component.css'
})
export class ConsoleDetalheComponent {
  quantidadeCarrinho: number = 0;

  adicionarAoCarrinho() {
    this.quantidadeCarrinho++;
  }
}
