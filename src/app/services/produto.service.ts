import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({

  providedIn: 'root'

})
export class ProdutoService {

  // URL da API que criamos no Spring Boot
  private apiUrl = 'http://localhost:8080/api/produtos';
  constructor(private http: HttpClient) { }
  // Método que já existe (traz todos)

  listarProdutos(): Observable<any[]> {

    return this.http.get<any[]>(this.apiUrl);

  }
  // 🚀 ADICIONE ESTE MÉTODO NOVO AQUI:

  buscarPorId(id: number): Observable<any> {
    // Isso vai gerar o endereço: http://localhost:8080/api/produtos/3

    return this.http.get<any>(`${this.apiUrl}/${id}`);

  }

}