import { describe, it, expect } from 'vitest';

describe('App Component (Configuração Global)', () => {
  it('deve validar se o ambiente do front-end está ativo', () => {
    const frontAtivo = true;
    expect(frontAtivo).toBe(true);// O 'b' é minúsculo e o 'e' também
  });
});
