# Regras de Negócio

## Globais

- Rotas privadas exigem token JWT válido
- Usuários autenticados são identificados pelo token
- Token expirado é recusado

## Permissões

### Owner

- Cria Boards
- Remove Membros
- Altera Roles

### Editor

- Cria Cards
- Move Cards
- Comenta

### Viewer

- Apenas visualiza

### Auditoria

- Datas de criação, atualização e entrada são definidas automaticamente

## Limites

- Nome do Workspace: máximo 80 caracteres
- Nome do Board: máximo 100 caracteres
- Título do Card: máximo 120 caracteres
- Comentário: máximo 5000 caracteres

## User

- E-mail deve ser Único
- Senha deve ser armazenada em Hash
- Avatar é opcional

### Acesso

- Registro deve ser feito antes de acessar a plataforma
- No login, deve haver autenticação com atribuição de token

### Atualização

- Apenas o próprio usuário pode atualizar sua conta
- O e-mail não pode ser alterado a um já existente
- Data de atualização registrada

### Restrições

- Não pode acessar com senha incorreta
- Não pode acessar caso esteja desativado

### Exclusão

- Não pode ser excluído caso seja o único owner de um Workspace

## Workspace

### Criação

- Todo Workspace deve possuir um dono
- O dono é quem criou o Workspace (ou quem receber o cargo) // TODO

### Atualização

- Apenas o owner pode atualizar o nome

### Restrições

- Não pode existir sem owner
- Nome não pode ser vazio

### Exclusão

- Exclui Boards

## Board

### Criação

- Deve pertencer a um Workspace
- Apenas o dono do Workspace pode criar

### Atualização

- Apenas o owner ou o editor tem permissão
- Cor pode ser alterada

### Restrições

- Deve possuir ao menos um membro (Owner inserido automaticamente)
- Todo Board possui Owner

### Exclusão

- Exclui Lists

## WorkspaceMember

### Criação

- O owner adiciona/convida ou remove membros no workspace
- O usuário não pode participar duas vezes do mesmo Workspace

### Atualização

- Para um usuário ser BoardMember, antes ele deve ser WorkspaceMember

### Exclusão

- Ao remover um usuário de um Workspace:
  - Ele perde acesso a todos os Boards daquele Workspace.
  - Todos os seus BoardMembers naquele Workspace são removidos automaticamente.
  - Os Cards atribuídos a ele ficam sem responsável.

## BoardMember

### Criação

- Convite por Owner (pode ser aceito ou recusado) // TODO
- Usuário não pode entrar duas vezes

### Atualização

- Apenas o Owner altera Roles

### Restrições

- User deve existir
- Board deve existir
- Um owner por Board

### Exclusão

- Owner não pode remover a sí mesmo caso seja o último

## List

### Criação

- Apenas Owner e Editor
- Sempre pertence a um Board

### Atualização

- Posição mutável

### Restrições

- Nome obrigatório
- Ordem única no Board

### Exclusão

- Exclui Cards

## Card

### Invariantes

- Todo Card pertence a exatamente uma List.
- Todo Card pertence indiretamente a um Board.
- Um responsável deve ser membro do Board.
- Um Card pode possuir zero ou mais Labels.
- Um Card pode possuir zero ou mais Comentários.

### Criação

- Só pode ser criado dentro de uma lista existente
- O usuário que criar deve ser Editor ou Owner
- Posicionado no final da lista inicialmente

### Atualização

- Campos mutáveis: título, descrição, prazo, etiquetas.
- Sua posição é recalculada
- Data de atualização registrada
- Só pode ser atualizado pelo responsável, pelo Owner ou Editor
- O card pode ser arquivado
- Caso o responsável seja mudado, o novo responsável deve ser membro do board
- O responsável pode ser removido

### Restrições

- Não pode existir sem uma Lista
- Não pode ser alterado por Viewers
- Não pode receber comentários de quem não é do Board
- Não pode ser atribuído a quem não é do Board

### Exclusão

- Todos os dependentes são excluídos (comentários e relações com labels/etiquetas)
- Apenas o Owner e o Editor podem excluir

## Comment

### Criação

- Por usuário membro do Board
- Texto obrigatório

### Atualização

- Apenas autor

### Restrições

- Não pode existir vazio
- Não existe sem o Card
- Limite de caracteres

### Exclusão

- Autor e Owner

## Label

### Criação

- Padrões (por Seed) e específica do Workspace criadas pelo Owner

### Atualização

- Não permitida

### Exclusão

- Apenas as específicas do Workspace, não as padrões
