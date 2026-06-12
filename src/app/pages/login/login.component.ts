import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Para capturar o que o usuário digita
import { Router } from '@angular/router'; // Para navegar entre as páginas

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule], // Importamos o FormsModule aqui
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  // Criamos o serviço de navegação do Angular
  private router = inject(Router);

  // Variáveis para guardar o que for digitado
  email: string = '';
  senha: string = '';

  // Função que roda quando clica em Entrar
  fazerLogin() {
    if (this.email && this.senha) {
      alert(`Login feito com sucesso com o e-mail: ${this.email}`);
      
      // Mágica do Angular: Redireciona para a rota vazia (''), que é a nossa Home!
      this.router.navigate(['/']);
    } else {
      alert('Por favor, preencha todos os campos!');
    }
  }
}