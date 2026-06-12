
# 🚀 Geek Store - Full Stack Project (Frontend, Backend & Database)
🚀 Demonstração
O projeto está hospedado e pode ser acessado diretamente pelo navegador através do link: https://geekfront-a6a9n753k-kevintav2025s-projects.vercel.app/

Este projeto consiste no desenvolvimento de uma plataforma de e-commerce completa voltada para o público Geek (venda de camisetas, action figures, consoles retrô, etc.). Como estou iniciando na minha jornada na programação, este projeto representa um marco importante na consolidação de conceitos Full Stack, unindo uma interface dinâmica, uma API estruturada e persistência de dados.

---

## 🛠️ Tecnologias Utilizadas & Arquitetura

### **1. Frontend (Angular)**
* **Versão:** Angular 17+ / 18
* **Componentes Standalone:** Arquitetura moderna sem a necessidade de `NgModules`, reduzindo boilerplate e otimizando o carregamento.
* **Injeção de Dependência Moderna:** Uso da nova feature **`inject()`** para um código mais limpo e legível.
* **Rotas Dinâmicas:** Implementação de parâmetros de rotas (`ActivatedRoute`) para capturar o ID da URL (`/produto-detalhe/:id`) e carregar o produto correto dinamicamente.
* **Template Dinâmico:** Uso de Pipes nativos (`currency` para BRL) e o operador de navegação segura (`?.`).

### **2. Backend (Java / Spring Boot)**
* **Tecnologia Base:** Java 17+ com o ecossistema **Spring Framework**.
* **Spring Boot:** Configuração simplificada e servidor embutido (Tomcat) para rodar a API de forma rápida.
* **Spring Data JPA / Hibernate:** Mapeamento Objeto-Relacional (ORM) para interagir com o banco de dados sem a necessidade de escrever queries SQL manuais no código Java.
* **Arquitetura em Camadas:** Estruturação profissional dividida em:
    * `Controller`: Responsável por expor os endpoints REST (`/api/produtos`) que o Angular consome.
    * `Service`: Onde reside a lógica de negócios da aplicação.
    * `Repository`: Interface que gerencia as operações de CRUD diretamente no banco de dados.

### **3. Banco de Dados (SQL Server)**
* **Motor de Banco:** SQL Server (T-SQL).
* **Modelagem Relacional:** Estrutura focada em integridade com chaves primárias auto-incrementais (`IDENTITY`).
* **Mapeamento de Assets:** Caminhos de imagens salvos de forma estratégica para integração perfeita com a pasta raiz do frontend.

---

## 📋 Estrutura do Banco de Dados (`tb_produto`)

```sql
CREATE TABLE tb_produto (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    descricao VARCHAR(MAX),
    preco DECIMAL(10, 2) NOT NULL,
    imagem VARCHAR(255) NOT NULL
);
git clone [https://github.com/Kevintav2025/Geekfront.git]
