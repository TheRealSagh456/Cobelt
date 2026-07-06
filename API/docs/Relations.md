# Relacionamentos de Entidades

## User

- **Workspace:** Workspaces dos quais o usuário é proprietário.
- **WorkspaceMember:** Workspaces que ele participa.
- **BoardMember:** Boards dos quais o usuário participa.
- **Card:** Cards pelos quais o usuário é responsável.
- **Comment:** Comentários feitos pelo usuário.

---

## Workspace

- **Board:** Boards pertencentes ao Workspace.

---

## Board

- **Workspace:** Workspace ao qual pertence.
- **BoardMember:** Usuários que possuem acesso ao Board.
- **List:** Listas existentes no Board.

---

## List

- **Board:** Board ao qual pertence.
- **Card:** Cards existentes na lista.

---

## Label

- **CardLabel:** Relacionamento entre Labels e Cards.

---

## Card

- **List:** Lista à qual pertence.
- **Comment:** Comentários feitos no Card.
- **User:** Usuário responsável pelo Card (opcional).
- **CardLabel:** Labels associadas ao Card.

---

## Comment

- **User:** Autor do comentário.
- **Card:** Card ao qual pertence.

---

## BoardMember

- **User:** Usuário participante do Board.
- **Board:** Board ao qual a participação pertence.

---

## WorkspaceMember

- **Workspace:** Workspace ao qual se refere.
- **User:** Usuários membros desse Workspace.

---

## CardLabel

- **Card:** Card associado.
- **Label:** Label associada.
