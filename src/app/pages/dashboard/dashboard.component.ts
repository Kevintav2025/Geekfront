import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // Certifique-se de ter essa importação

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css' // <-- ADICIONE O ".component" AQUI!
})
export class DashboardComponent {
}