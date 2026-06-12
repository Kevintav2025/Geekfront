import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; 
import { CarrinhoService } from '../../services/carrinho.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  produtosVitrine = [
    // 🚀 Trocado para carregar a imagem local da pasta assets
    { id: 1, nome: 'Camiseta Star Wars', preco: 89.90, imagem: 'assets/camiseta.jpg' },

    { id: 2, nome: 'Funko Pop Yoda - Star Wars', preco: 149.90, imagem: 'https://images.unsplash.com/photo-1601814933824-fd0b574dd592?q=80&w=500' },

    // 🚀 Trocado para carregar a imagem local da pasta assets
    { id: 3, nome: 'Console Retro', preco: 299.90, imagem: 'assets/console.jpg' }
  ];

  constructor(private carrinhoService: CarrinhoService) {}

  adicionarAoCarrinho(produto: any) {
    this.carrinhoService.adicionarAoCarrinho(produto);
    alert(`${produto.nome} foi adicionado ao seu carrinho! 🛒`);
  }
}