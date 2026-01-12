
# Requisitos e Critérios de Aceitação para QA

Este documento detalha os critérios que devem ser validados para garantir a qualidade e a corretude da aplicação SR Empresas.

## Critérios de Aceitação Gerais

1.  **Layout e Responsividade:** A aplicação deve ser visualmente consistente com o design especificado (cores, fontes, background) e ser funcional em desktops e dispositivos móveis.
2.  **Notificações:** Todas as ações de sucesso (criação, atualização), erro e confirmação (exclusão) devem usar o componente `SweetAlert2`.
3.  **Datas:** As datas devem ser salvas no formato ISO, mas exibidas para o usuário no formato `dd/MM/yyyy`.

## Fluxo de Autenticação

1.  **Login Válido:**
    -   [ ] Um usuário com o perfil `DIRETOR` (ex: `diretor@srempresas.com`) consegue fazer login e é redirecionado para `/diretor/dashboard`.
    -   [ ] Um usuário com o perfil `GERENTE_DELIVERY` (ex: `gerente@srempresas.com`) consegue fazer login e é redirecionado para `/gerente/dashboard`.
2.  **Login Inválido:**
    -   [ ] Tentar fazer login com credenciais incorretas exibe uma mensagem de erro.
    -   [ ] Um usuário com o cargo `SCRUM_MASTER` não pode fazer login.
3.  **Proteção de Rotas (Guards):**
    -   [ ] Um usuário não autenticado que tenta acessar `/diretor` ou `/gerente` é redirecionado para `/login`.
    -   [ ] Um `GERENTE_DELIVERY` logado que tenta acessar `/diretor` é redirecionado para `/login` (ou sua própria dashboard).
    -   [ ] Um `DIRETOR` logado que tenta acessar `/gerente` é redirecionado para `/login` (ou sua própria dashboard).

## Fluxo do Diretor(a)

1.  **Dashboard de Solicitações:**
    -   [ ] O dashboard exibe 3 abas: "Pendentes", "Aprovadas", "Reprovadas".
    -   [ ] Cada aba filtra e exibe corretamente as solicitações de troca de Scrum Master pelo seu status.
2.  **Aprovação de Solicitação:**
    -   [ ] Clicar em "Aprovar" em uma solicitação pendente exibe um `SweetAlert2` de confirmação.
    -   [ ] Após a confirmação, o `scrumMasterId` do projeto correspondente é atualizado para o novo Scrum Master.
    -   [ ] O status da solicitação muda para `APROVADO`.
    -   [ ] A solicitação aprovada move-se da aba "Pendentes" para a "Aprovadas".
3.  **Reprovação de Solicitação:**
    -   [ ] Clicar em "Reprovar" abre um modal que exige um motivo.
    -   [ ] O botão de confirmação do modal fica desabilitado até que um motivo seja inserido.
    -   [ ] Após confirmar, o status da solicitação muda para `REPROVADO` e o motivo é salvo.
    -   [ ] A solicitação reprovada move-se da aba "Pendentes" para a "Reprovadas".
4.  **CRUD de Projetos:**
    -   [ ] O diretor pode criar um novo projeto, preenchendo todos os campos obrigatórios.
    -   [ ] O diretor pode editar as informações de um projeto existente.
    -   [ ] O diretor pode deletar um projeto, com uma confirmação via `SweetAlert2`.
5.  **CRUD de Usuários:**
    -   [ ] O diretor pode criar um novo usuário. Se o cargo for `GERENTE_DELIVERY`, o campo de senha deve aparecer e ser obrigatório.
    -   [ ] O diretor pode editar as informações de um usuário existente.
    -   [ ] O diretor pode deletar um usuário, com uma confirmação via `SweetAlert2`.

## Fluxo do Gerente de Delivery

1.  **Dashboard de Projetos:**
    -   [ ] O dashboard exibe uma lista de cards, contendo apenas os projetos associados a este gerente.
    -   [ ] Cada card de projeto exibe o status da última solicitação de troca (se houver).
2.  **Solicitação de Troca de Scrum Master:**
    -   [ ] Clicar em "Alterar Scrum Master" abre um modal.
    -   [ ] O campo "Motivo" no modal é obrigatório.
    -   [ ] O campo "Data da Mudança" não permite selecionar uma data anterior à data atual + 14 dias. A validação deve impedir o envio do formulário.
    -   [ ] Após o envio bem-sucedido, uma nova solicitação é criada com o status `PENDENTE`.
    -   [ ] Uma notificação de sucesso é exibida.
3.  **Visualização de Reprovação:**
    -   [ ] Se a última solicitação de troca para um projeto foi `REPROVADA`, um ícone de interrogação (?) deve aparecer no card do projeto.
    -   [ ] Passar o mouse sobre este ícone deve exibir um tooltip com o motivo da reprovação.
