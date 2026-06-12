import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css'
})
export class CadastroComponent {
  private router = inject(Router);

  nome: string = '';
  email: string = '';
  senha: string = '';

  fazerCadastro() {
    if (this.nome && this.email && this.senha) {
      alert(`Conta criada com sucesso para ${this.nome}!`);
      this.router.navigate(['/login']); // Após cadastrar, joga para o Login
    } else {
      alert('Preencha todos os campos!');
    }
  }
}