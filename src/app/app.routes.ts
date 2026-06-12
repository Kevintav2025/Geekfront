import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { ProdutosComponent } from './pages/produtos/produtos.component';
import { LoginComponent } from './pages/login/login.component';
import { CadastroComponent } from './pages/cadastro/cadastro.component';
import { CarrinhoComponent } from './pages/carrinho/carrinho.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

// 🛠️ IMPORTAÇÕES ADICIONADAS: Trazendo as telas de detalhes para o mapa de rotas
import { ProdutoDetalheComponent } from './pages/produto-detalhe/produto-detalhe.component';
import { ConsoleDetalheComponent } from './pages/produto-detalhe/console-detalhe.component';
import { CamisetaDetalheComponent } from './pages/produto-detalhe/camiseta-detalhe.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'produtos', component: ProdutosComponent },
  { path: 'login', component: LoginComponent },
  { path: 'cadastro', component: CadastroComponent },
  { path: 'carrinho', component: CarrinhoComponent },
  { path: 'dashboard', component: DashboardComponent },

  // 🛠️ ROTAS ADICIONADAS: Agora o Angular sabe para onde ir quando você clicar!
  { path: 'produto-detalhe/:id', component: ProdutoDetalheComponent }, // Rota estática para detalhes do produto, com parâmetro de ID
  { path: 'console-detalhe', component: ConsoleDetalheComponent },       // Rota estática do console
  { path: 'camiseta-detalhe', component: CamisetaDetalheComponent }     // Rota estática da camiseta
];