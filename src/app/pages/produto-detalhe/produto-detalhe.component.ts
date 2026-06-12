import { Component, OnInit } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-produto-detalhe',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './produto-detalhe.component.html',
  styleUrl: './produto-detalhe.component.css'
})
export class ProdutoDetalheComponent implements OnInit {

  produto: any;
  quantidadeCarrinho: number = 0;

  private produtosMock = [
    {
      id: 1,
      nome: 'Camiseta Star Wars',
      preco: 89.90,
      descricao: 'Camiseta 100% algodão com estampa minimalista e conforto nerd supremo.',
      imagemUrl: 'assets/camiseta-star-wars.png'
    },
    {
      id: 2,
      nome: 'Funko Pop Yoda - Star Wars',
      preco: 149.90,
      descricao: 'Perfeito para decorar sua mesa de estudos ou trabalho. Que a Força esteja com você.',
      imagemUrl: 'assets/funko-yoda.png'
    },
    {
      id: 3,
      nome: 'Console Retro',
      preco: 299.90,
      descricao: 'Mais de 10.000 jogos clássicos para relembrar a infância e fritar no videogame.',
      imagemUrl: 'assets/console-retro.png'
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {

    const idParam = this.route.snapshot.paramMap.get('id');
    const id = Number(idParam);

    console.log('========================');
    console.log('ID recebido da URL:', id);

    const produtoEncontrado = this.produtosMock.find(
      produto => produto.id === id
    );

    console.log('Produto encontrado:', produtoEncontrado);

    if (produtoEncontrado) {
      this.produto = produtoEncontrado;
    } else {
      console.warn(`Produto com ID ${id} não encontrado.`);
      this.produto = this.produtosMock[0];
    }

    console.log('Produto carregado:', this.produto);
  }

  adicionarAoCarrinho(): void {
    this.quantidadeCarrinho++;

    console.log(
      'Produto adicionado! Quantidade:',
      this.quantidadeCarrinho
    );
  }
}




















