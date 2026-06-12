import { Injectable } from '@angular/core';

export interface Produto {
  id: number;
  nome: string;
  preco: number;
  imagem: string;
  quantidade: number;
}

@Injectable({
  providedIn: 'root'
})
export class CarrinhoService {
  private itens: Produto[] = [];

  getItens() {
    return this.itens;
  }

  adicionarAoCarrinho(produtoVitrine: any) {
    const itemExistente = this.itens.find(item => item.id === produtoVitrine.id);

    if (itemExistente) {
      itemExistente.quantidade++;
    } else {
      this.itens.push({
        id: produtoVitrine.id,
        nome: produtoVitrine.nome,
        preco: produtoVitrine.preco,
        imagem: produtoVitrine.imagem,
        quantidade: 1
      });
    }
  }

  removerDoCarrinho(id: number) {
    this.itens = this.itens.filter(item => item.id !== id);
  }

  // 🚀 ADICIONADO: Função que faltava para limpar o carrinho ao finalizar!
  limparCarrinho() {
    this.itens = [];
  }
}