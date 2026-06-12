import { Component, OnInit, inject } from '@angular/core'; // 🚀 IMPORTANTE: Adicionado o 'inject' aqui!
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; // 🚀 IMPORTANTE: Garante o funcionamento do botão de detalhes
import { ProdutoService } from '../../services/produto.service'; // 🚀 IMPORTANTE: Ajuste o caminho do seu service se necessário

@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule, RouterLink], 
  templateUrl: './produtos.html', 
  styleUrl: './produtos.css'
})
export class ProdutosComponent implements OnInit {
  
  // 👈 Agora o inject vai funcionar perfeitamente porque foi importado lá em cima!
  private produtoService = inject(ProdutoService);

  listaProdutos: any[] = [];

  // Construtor limpo
  constructor() {}

  ngOnInit(): void {
    this.produtoService.listarProdutos().subscribe({
      next: (dados) => {
        this.listaProdutos = dados;
        console.log('Produtos vindos do Java com sucesso!', dados);
      },
      error: (erro) => {
        console.error('Erro ao conectar no Back-end:', erro);
      }
    });
  }

  adicionarAoCarrinho(produto: any) {
    alert(`${produto.nome} adicionado ao carrinho!`);
  }
}