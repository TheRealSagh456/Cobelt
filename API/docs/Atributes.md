# Atributos das Entidades

# User

| Campo        | Obrigatório | Tipo   |
| ------------ | ----------- | ------ |
| id           | ✅          | UUID   |
| nome         | ✅          | String |
| email        | ✅          | Email  |
| passwordHash | ✅          | Hash   |
| avatarUrl    | ❌          | String |
| createdAt    | ✅          | Date   |
| updatedAt    | ✅          | Date   |

---

# Workspace

| Campo     | Obrigatório | Tipo   |
| --------- | ----------- | ------ |
| id        | ✅          | UUID   |
| nome      | ✅          | String |
| ownerId   | ✅          | UUID   |
| createdAt | ✅          | Date   |
| updatedAt | ✅          | Date   |

---

# Board

| Campo       | Obrigatório | Tipo   |
| ----------- | ----------- | ------ |
| id          | ✅          | UUID   |
| workspaceId | ✅          | UUID   |
| titulo      | ✅          | String |
| descricao   | ✅          | String |
| cor         | ✅          | String |
| createdAt   | ✅          | Date   |
| updatedAt   | ✅          | Date   |

---

# List

| Campo     | Obrigatório | Tipo   |
| --------- | ----------- | ------ |
| id        | ✅          | UUID   |
| boardId   | ✅          | UUID   |
| titulo    | ✅          | String |
| posicao   | ✅          | Number |
| createdAt | ✅          | Date   |
| updatedAt | ✅          | Date   |

---

# Label

| Campo | Obrigatório | Tipo   |
| ----- | ----------- | ------ |
| id    | ✅          | UUID   |
| nome  | ✅          | String |
| cor   | ✅          | String |

---

# Card

| Campo         | Obrigatório | Tipo   |
| ------------- | ----------- | ------ |
| id            | ✅          | UUID   |
| listId        | ✅          | UUID   |
| titulo        | ✅          | String |
| descricao     | ✅          | String |
| prazo         | ❌          | Date   |
| posicao       | ✅          | Number |
| responsavelId | ❌          | UUID   |
| createdAt     | ✅          | Date   |
| updatedAt     | ✅          | Date   |

> **Observação:** As etiquetas são representadas através da entidade `CardLabel`, permitindo que um Card possua várias Labels.

---

# CardLabel

| Campo   | Obrigatório | Tipo |
| ------- | ----------- | ---- |
| cardId  | ✅          | UUID |
| labelId | ✅          | UUID |

> A chave primária será composta por `(cardId, labelId)`.

---

# Comment

| Campo     | Obrigatório | Tipo   |
| --------- | ----------- | ------ |
| id        | ✅          | UUID   |
| userId    | ✅          | UUID   |
| cardId    | ✅          | UUID   |
| texto     | ✅          | String |
| createdAt | ✅          | Date   |
| updatedAt | ✅          | Date   |

---

# BoardMember

| Campo    | Obrigatório | Tipo |
| -------- | ----------- | ---- |
| id       | ✅          | UUID |
| boardId  | ✅          | UUID |
| userId   | ✅          | UUID |
| role     | ✅          | Enum |
| joinedAt | ✅          | Date |

# WorkspaceMember

| Campo       | Obrigatório | Tipo |
| ----------- | ----------- | ---- |
| id          | ✅          | UUID |
| workspaceId | ✅          | UUID |
| userId      | ✅          | UUID |
| role        | ✅          | Enum |
| joinedAt    | ✅          | Date |
