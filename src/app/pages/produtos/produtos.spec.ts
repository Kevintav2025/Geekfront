import { describe, it, expect } from 'vitest';
import { ProdutosComponent } from './produtos.component'; 

describe('ProdutosComponent (Lógica)', () => {
  it('deve iniciar com exatamente 3 produtos na lista mockada', () => {
    const componente = new ProdutosComponent();
    expect(componente.listaProdutos.length).toBe(3);// 'toBe' corrigido aqui
  });
});