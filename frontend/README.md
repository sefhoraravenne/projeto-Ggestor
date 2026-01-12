
# SR Empresas - Sistema de Gerenciamento de Projetos

Este é um projeto frontend em Angular para o sistema de gerenciamento de projetos "SR Empresas".

## Como Rodar o Projeto

1.  **Instalar dependências:**
    ```bash
    npm install
    ```

2.  **Iniciar o servidor de desenvolvimento:**
    ```bash
    ng serve
    ```
    O aplicativo estará disponível em `http://localhost:4200/`. A aplicação usa roteamento por hash, então os URLs serão no formato `http://localhost:4200/#/login`.

## Mock API vs Real API

Atualmente, o projeto utiliza um serviço de mock que usa o `localStorage` do navegador para simular um backend. Todos os dados são persistidos na sua sessão do navegador.

Para alternar para uma API real, você precisará modificar os services em `src/services/` (ex: `project.service.ts`, `user.service.ts`) para fazer chamadas HTTP reais usando o `HttpClient` do Angular, em vez de interagir com o `DataService` local.

## Credenciais de Mock

Use as seguintes credenciais para fazer login nos diferentes perfis:

-   **Perfil: Diretor(a)**
    -   **Email:** `diretor@srempresas.com`
    -   **Senha:** `password123`

-   **Perfil: Gerente de Delivery**
    -   **Email:** `gerente@srempresas.com`
    -   **Senha:** `password123`

-   **Perfil: Scrum Master**
    -   Este perfil não possui credenciais de login. É um cargo atribuído a usuários.

## Documentação do Modelo de Dados

As interfaces que definem o modelo de dados da aplicação estão localizadas em `src/models/`.

-   `User`: Representa um usuário (Diretor, Gerente, Scrum Master).
-   `Project`: Representa um projeto.
-   `ChangeRequest`: Representa uma solicitação de troca de Scrum Master.

## Endpoints Mock (Simulados via `DataService`)

O `DataService` em `src/services/data.service.ts` simula a seguinte API REST:

-   **Users:**
    -   `GET /users`
    -   `GET /users/:id`
    -   `POST /users`
    -   `PUT /users/:id`
    -   `DELETE /users/:id`
-   **Projects:**
    -   `GET /projects`
    -   `GET /projects/:id`
    -   `POST /projects`
    -   `PUT /projects/:id`
    -   `DELETE /projects/:id`
-   **Change Requests:**
    -   `GET /requests`
    -   `POST /requests`
    -   `PUT /requests/:id`

## Pontos Futuros

-   Integração com backend real.
-   Autenticação via JWT (JSON Web Tokens).
-   Upload real de avatares para um serviço de armazenamento (ex: S3, Firebase Storage).
-   Implementação de testes de ponta a ponta (E2E) com Cypress ou Playwright.
-   Expandir a cobertura de testes unitários.
