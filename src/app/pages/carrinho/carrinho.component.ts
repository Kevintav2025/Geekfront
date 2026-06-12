import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common'; 
import { CarrinhoService } from '../../services/carrinho.service'; 

@Component({
  selector: 'app-carrinho',
  standalone: true,
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './carrinho.component.html',
  styleUrl: './carrinho.component.css'
})
export class CarrinhoComponent implements OnInit {
  itens: any[] = [];
  cepDigitado: string = '';
  valorFrete: number = 0;
  freteCalculado: boolean = false;

  constructor(private carrinhoService: CarrinhoService) {}

  ngOnInit() {
    // 🚀 Ajustado para usar o nome correto do seu serviço: getItens()
    this.itens = this.carrinhoService.getItens();
  }

  aumentarQtd(item: any) {
    item.quantidade++;
  }

  diminuirQtd(item: any) {
    if (item.quantidade > 1) {
      item.quantidade--;
    }
  }

  removerItem(item: any) {
    // 🚀 Ajustado: Passando apenas o item.id como o seu serviço exige!
    this.carrinhoService.removerDoCarrinho(item.id);
    this.itens = this.carrinhoService.getItens();
  }

  obterSubtotalGeral(): number {
    return this.itens.reduce((total, item) => total + (item.preco * item.quantidade), 0);
  }

  calcularFrete() {
    if (this.cepDigitado.trim() !== '') {
      this.valorFrete = 15.90; 
      this.freteCalculado = true;
    } else {
      alert('Por favor, digite um CEP válido!');
    }
  }

  obterTotalGeral(): number {
    return this.obterSubtotalGeral() + (this.freteCalculado ? this.valorFrete : 0);
  }

  finalizarCompra() {
    alert('Pedido finalizado com sucesso! Obrigado por comprar na Geek Store. 🎉');
    // 🚀 Agora essa função existe e vai rodar perfeitamente!
    this.carrinhoService.limparCarrinho();
    this.itens = [];
    this.freteCalculado = false;
    this.cepDigitado = '';
  }
}