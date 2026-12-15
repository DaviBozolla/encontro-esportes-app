# ⚽ Encontro Esportes

> Aplicação web full stack (API REST + front-end) para encontrar parceiros e fechar times para praticar esportes.

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
[![CI](https://github.com/DaviBozolla/encontro-esportes-app/actions/workflows/ci.yml/badge.svg)](https://github.com/DaviBozolla/encontro-esportes-app/actions/workflows/ci.yml)
![Java](https://img.shields.io/badge/Java-21-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.1-brightgreen)
![MySQL](https://img.shields.io/badge/MySQL-8.4-blue)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-puro-F7DF1E?logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

## 💡 Motivação

Para uma partida completa de futebol são necessárias 12 pessoas - e reunir todo esse pessoal costuma ser a parte mais difícil. Durante a graduação, eu e meus colegas vivíamos tentando fechar time, e quase sempre faltava gente.

O **Encontro Esportes** nasceu desse problema: um app onde as pessoas montam um perfil com os esportes que praticam, seguem outros jogadores e criam ou entram em partidas com vagas limitadas.

## 🚧 Status do projeto

- ✅ **Backend concluído:** os módulos de **perfil, busca, conexões, esportes e partidas** estão implementados e cobrem todas as histórias de usuário do [`PLANEJAMENTO.md`](PLANEJAMENTO.md).
- ✅ **Front-end concluído:** é possível criar uma conta, entrar como um usuário, gerenciar o próprio perfil e esportes, buscar pessoas com filtros, seguir e gerenciar conexões, ver na página inicial as partidas de quem você segue, criar partidas, ver os detalhes e os inscritos de cada partida (entrar, sair e cancelar) e acompanhar as partidas que criou e as que entrou, com layout de barra lateral que se adapta ao celular.
- ✅ **Conteinerização concluída:** o front-end, a API e o MySQL sobem juntos com um único comando (`docker compose up`).
- ✅ **Deploy concluído:** o app está no ar em uma VM Linux na Azure.
- 🌐 **Demo online:** http://52.162.181.164
- ⚠️ **Versão de demonstração:** ainda não há autenticação (qualquer pessoa pode agir como outro usuário). Use apenas dados fictícios. O login com Spring Security está no roadmap.
- 🗓️ **Próximas etapas:** CI/CD e autenticação (ver [roadmap](#-roadmap)).

## 🛠️ Tecnologias

**Backend**
- **Java 21**
- **Spring Boot 4.1** (Spring Web MVC, Spring Data JPA, Bean Validation)
- **Hibernate** (ORM)
- **MySQL 8.4**
- **Lombok**
- **Maven**

**Front-end**
- **HTML5** e **CSS3** (variáveis CSS, Flexbox, layout responsivo)
- **JavaScript puro**, sem frameworks

**Infraestrutura**
- **Docker** (imagem da API com build multi-stage)
- **Docker Compose** (nginx + API + MySQL, com volume e healthcheck)
- **nginx** (serve o front-end e faz proxy reverso para a API)
- **Microsoft Azure** (VM Ubuntu 24.04 administrada via SSH)
- **Linux** (configuração do servidor: SSH com chaves, firewall `ufw`, swap, `systemd`)

**Segurança**
- **BCrypt** (`spring-security-crypto`) para guardar as senhas como hash

**Ferramentas**
- **Postman** (testes manuais da API)
- **VS Code** com **Live Server** (desenvolvimento do front-end)
- **Git** e **GitHub**

## 📁 Estrutura do projeto

```
encontro-esportes-app/
├── backend/                  API REST em Spring Boot
│   ├── Dockerfile            receita da imagem da API (build em duas etapas)
│   └── src/main/java/com/davi/encontro_esportes/
│       ├── config/           configuração de CORS e do hash de senhas
│       ├── controller/       recebe as requisições HTTP
│       ├── service/          regras de negócio
│       ├── repository/       acesso ao banco (Spring Data JPA)
│       ├── entity/           tabelas do banco
│       ├── dto/              formatos de entrada e saída da API
│       └── exception/        tratamento global de erros
├── frontend/                 front-end em HTML, CSS e JavaScript
│   ├── compartilhado/        estilos e scripts usados por todas as telas
│   └── *.html / *.css / *.js uma trinca de arquivos por tela
├── nginx/
│   └── default.conf          entrega o front-end e repassa /api/ para a API
├── compose.yaml              sobe nginx, API e MySQL juntos
├── PLANEJAMENTO.md           épicos e histórias de usuário
└── README.md
```

## ✅ Funcionalidades

**Perfil e busca**
- [x] Cadastro de usuário com validação dos campos (e-mail único, senha com número e símbolo)
- [x] Ver, atualizar e excluir perfil
- [x] Busca de usuários com filtros combináveis: nome, gênero, faixa de idade, localização e esporte

**Conexões**
- [x] Seguir e deixar de seguir usuários
- [x] Remover um seguidor
- [x] Listar quem o usuário segue e quem o segue

**Esportes do perfil**
- [x] Catálogo de esportes carregado automaticamente ao iniciar a aplicação
- [x] Adicionar esportes ao perfil com nível (iniciante, intermediário, avançado) e data de início
- [x] Listar e remover esportes do perfil

**Partidas**
- [x] Criar partida (o criador entra automaticamente como participante)
- [x] Entrar em partida com controle de vagas (sem inscrição duplicada e sem partidas que já aconteceram)
- [x] Sair de partida (o criador não pode sair)
- [x] Cancelar partida (apenas o criador)
- [x] Listar minhas próximas partidas (inclui as que criei), ordenadas por data
- [x] Página inicial com as próximas partidas criadas por quem eu sigo
- [x] Lista de inscritos de uma partida

**Front-end**
- [x] Lista de usuários com opção de entrar como um deles (sessão temporária até a autenticação)
- [x] Cadastro de usuário com as mensagens de erro da API exibidas abaixo de cada campo
- [x] Página inicial protegida (redireciona quem não entrou) com opção de sair
- [x] Visual base responsivo, com cores centralizadas em variáveis CSS
- [x] Perfil: ver os dados, editar com o formulário já preenchido e excluir a conta com confirmação
- [x] Esportes do perfil: listar, adicionar (catálogo carregado da API) e remover
- [x] Busca de usuários com filtros combináveis, sem mostrar o próprio usuário
- [x] Seguir usuários direto pela busca (o botão já mostra "Seguindo" para quem o usuário segue)
- [x] Tela de conexões: quem eu sigo e quem me segue, com contagem, deixar de seguir e remover seguidor
- [x] Página inicial com as próximas partidas de quem eu sigo, com data por extenso e vagas preenchidas
- [x] Criar partida, com as mensagens de erro da API em cada campo
- [x] Detalhes da partida: dados, inscritos e o botão certo para cada usuário (entrar, sair, cancelar ou "lotada")
- [x] Minhas partidas, separadas entre as que criei e as que entrei, com atalho para criar uma nova
- [x] Página inicial com barra lateral e pesquisa de pessoas pelo nome no topo (filtros completos sob demanda)
- [x] Perfil com totais de seguidores e seguindo (clicáveis) e formulário de edição que abre só quando pedido
- [x] Layout responsivo: no celular, a barra lateral vira uma barra no topo

## 🗂️ Modelo de dados

```mermaid
erDiagram
    USUARIOS ||--o{ CONEXOES : "segue / é seguido"
    USUARIOS ||--o{ USUARIO_ESPORTES : pratica
    ESPORTES ||--o{ USUARIO_ESPORTES : "é praticado em"
    USUARIOS ||--o{ PARTIDAS : cria
    ESPORTES ||--o{ PARTIDAS : "é jogado em"
    PARTIDAS ||--o{ PARTICIPACOES : tem
    USUARIOS ||--o{ PARTICIPACOES : participa

    USUARIOS {
        bigint id PK
        varchar nome
        date data_nascimento
        varchar localizacao
        varchar email UK
        varchar senha
        varchar genero
    }
    CONEXOES {
        bigint id PK
        bigint seguidor_id FK
        bigint seguido_id FK
        datetime criado_em
    }
    ESPORTES {
        bigint id PK
        varchar nome UK
    }
    USUARIO_ESPORTES {
        bigint id PK
        bigint usuario_id FK
        bigint esporte_id FK
        varchar nivel
        date pratica_desde
    }
    PARTIDAS {
        bigint id PK
        bigint criador_id FK
        bigint esporte_id FK
        varchar local
        datetime data_hora
        int max_participantes
        varchar descricao
        datetime criado_em
    }
    PARTICIPACOES {
        bigint id PK
        bigint partida_id FK
        bigint usuario_id FK
        datetime entrou_em
    }
```

As tabelas `conexoes`, `usuario_esportes` e `participacoes` são **entidades de associação**: em vez de um `@ManyToMany`, cada uma é uma entidade própria com dois `@ManyToOne`, o que permite guardar dados da relação (data da conexão, nível no esporte, data de entrada na partida). Todas têm restrição de unicidade no par de chaves estrangeiras.

## 📡 Endpoints

**Usuários**

| Método | Rota | Descrição | Sucesso |
|---|---|---|---|
| `POST` | `/usuarios` | Cadastrar usuário | `201` |
| `GET` | `/usuarios/{id}` | Ver perfil | `200` |
| `PUT` | `/usuarios/{id}` | Atualizar perfil | `200` |
| `DELETE` | `/usuarios/{id}` | Excluir conta (remove também conexões, esportes, inscrições e as partidas criadas) | `204` |
| `GET` | `/usuarios?nome=&genero=&idadeMin=&idadeMax=&localizacao=&esporteId=&usuarioId=` | Buscar usuários (todos os filtros são opcionais) | `200` |

**Conexões**

| Método | Rota | Descrição | Sucesso |
|---|---|---|---|
| `POST` | `/usuarios/{usuarioId}/seguindo/{seguidoId}` | Seguir usuário | `201` |
| `DELETE` | `/usuarios/{usuarioId}/seguindo/{seguidoId}` | Deixar de seguir | `204` |
| `DELETE` | `/usuarios/{usuarioId}/seguidores/{seguidorId}` | Remover seguidor | `204` |
| `GET` | `/usuarios/{usuarioId}/seguindo` | Listar quem o usuário segue | `200` |
| `GET` | `/usuarios/{usuarioId}/seguidores` | Listar seguidores | `200` |

**Esportes**

| Método | Rota | Descrição | Sucesso |
|---|---|---|---|
| `GET` | `/esportes` | Listar catálogo de esportes | `200` |
| `POST` | `/usuarios/{usuarioId}/esportes` | Adicionar esporte ao perfil | `201` |
| `GET` | `/usuarios/{usuarioId}/esportes` | Listar esportes do perfil | `200` |
| `DELETE` | `/usuarios/{usuarioId}/esportes/{esporteId}` | Remover esporte do perfil | `204` |

**Partidas**

| Método | Rota | Descrição | Sucesso |
|---|---|---|---|
| `POST` | `/usuarios/{usuarioId}/partidas` | Criar partida | `201` |
| `DELETE` | `/usuarios/{usuarioId}/partidas/{partidaId}` | Cancelar partida (só o criador) | `204` |
| `POST` | `/partidas/{partidaId}/participantes/{usuarioId}` | Entrar em partida | `201` |
| `DELETE` | `/partidas/{partidaId}/participantes/{usuarioId}` | Sair de partida | `204` |
| `GET` | `/partidas/{partidaId}` | Ver detalhes de uma partida | `200` |
| `GET` | `/partidas/{partidaId}/participantes` | Listar inscritos da partida | `200` |
| `GET` | `/usuarios/{usuarioId}/partidas` | Minhas próximas partidas | `200` |
| `GET` | `/usuarios/{usuarioId}/feed` | Página inicial: próximas partidas de quem eu sigo | `200` |

> ℹ️ Por enquanto o usuário que executa a ação é identificado pelo `usuarioId` na URL. Com a implementação do Spring Security (ver [roadmap](#-roadmap)), ele passará a ser identificado pelo login.

**Exemplo — criar partida**

```http
POST /usuarios/2/partidas
Content-Type: application/json

{
  "esporteId": 1,
  "local": "Quadra da UEM - Bloco 5",
  "dataHora": "2026-12-05T19:00:00",
  "maxParticipantes": 12,
  "descricao": "Racha da quadra R$10"
}
```

```json
{
  "id": 1,
  "criadorId": 2,
  "criador": "Cleiton",
  "esporteId": 1,
  "esporte": "Futebol",
  "local": "Quadra da UEM - Bloco 5",
  "dataHora": "2026-12-05T19:00:00",
  "maxParticipantes": 12,
  "participantes": 1,
  "descricao": "Racha da quadra R$10"
}
```

**Formato dos erros**

```jsonc
// 400 — validação dos campos
{ "local": "A localização é obrigatória", "maxParticipantes": "A partida deve ter no mínimo dois participantes" }

// 404 / 409 / 403 — regras de negócio
{ "erro": "Essa partida está lotada." }
```

## 🧠 Decisões técnicas

- **Arquitetura em camadas** (`controller` → `service` → `repository`): os controllers só recebem e respondem requisições; as regras de negócio ficam nos services.
- **DTOs com `record`**: as entidades nunca são expostas diretamente. Isso impede, por exemplo, que a senha apareça em alguma resposta, e permite ter DTOs diferentes para cadastro e atualização (o e-mail e a senha não são alterados pelo `PUT`).
- **Tratamento global de erros** com `@RestControllerAdvice`: validação, regras de negócio, parâmetros com tipo inválido e JSON malformado sempre retornam um JSON limpo e com o status HTTP correto, sem expor stack traces.
- **Status HTTP semânticos**: `201` ao criar, `204` ao remover, `400` para dados inválidos, `403` para falta de permissão, `404` para recurso inexistente e `409` para conflitos (e-mail já cadastrado, inscrição duplicada, partida lotada).
- **Busca com filtros opcionais em uma única consulta JPQL**, usando o padrão `(:filtro IS NULL OR ...)`. O filtro por esporte usa `EXISTS` em vez de `JOIN`, para que um usuário com vários esportes não apareça repetido. A mesma técnica monta a página inicial (partidas cujo criador é seguido pelo usuário).
- **`@Transactional` em operações com várias escritas** (excluir conta, criar e cancelar partida): ou todas as alterações acontecem, ou nenhuma.
- **Front-end sem frameworks**: HTML, CSS e JavaScript puros, para dominar os fundamentos (requisições HTTP com `fetch`, manipulação do DOM e eventos) antes de adotar uma biblioteca.
- **Listas sempre vindas da API**: o catálogo de esportes do formulário é carregado do endpoint `/esportes`, então um esporte novo no banco aparece na tela sem alterar o HTML.
- **Confirmação antes de ações irreversíveis**: excluir a conta, remover um esporte, deixar de seguir, remover um seguidor, sair e cancelar uma partida pedem confirmação ao usuário.
- **Proteção contra XSS no front-end**: dados digitados por usuários (nomes, local e descrição das partidas) são inseridos na tela com `textContent`, nunca com `innerHTML`, para que nenhum HTML ou script injetado seja executado.
- **Código compartilhado entre telas**: funções usadas em várias telas (sessão do usuário, catálogo de esportes e card de partida) ficam em `frontend/compartilhado/` e são escritas uma única vez. Uma só tela de detalhes atende todas as partidas, recebendo o id pela URL (`partida.html?id=7`). O endereço da API fica num único arquivo (`compartilhado/config.js`), para trocar de ambiente mudando uma linha.
- **Docker com build em duas etapas**: a primeira etapa compila o projeto com JDK e Maven; a imagem final leva só o Java de execução (JRE) e o `.jar`, ficando menor e sem ferramentas de compilação. As dependências são baixadas antes de copiar o código-fonte, para aproveitar o cache do Docker a cada novo build. No Compose, a API só sobe depois que o MySQL passa no healthcheck, os dados ficam num volume (sobrevivem à recriação dos contêineres) e a senha do banco vem de um arquivo `.env` fora do Git. O `application.yaml` não muda: o endereço do banco é sobrescrito por variável de ambiente.
- **Deploy em VM Linux com nginx na frente**: a VM Ubuntu na Azure foi configurada do zero via SSH (chaves ed25519, firewall `ufw`, swap, Docker Engine). Só a porta 80 fica aberta: o nginx entrega o front e repassa `/api/` para a API pela rede interna do Docker, então a API e o MySQL não ficam expostos à internet. Os contêineres usam `restart: unless-stopped` para voltar sozinhos se o servidor reiniciar. Como front e API ficam na mesma origem, não é preciso liberar CORS para o endereço de produção; o nginx repassa o cabeçalho `Host` original para o Spring não confundir os POSTs com requisições de outra origem. O `config.js` escolhe o endereço da API sozinho: `http://localhost:8080` no Live Server e `/api` em produção.
- **Senhas com hash BCrypt**: a senha nunca é guardada como foi digitada. O BCrypt gera um hash irreversível, com sal aleatório (duas senhas iguais geram hashes diferentes) e propositalmente lento, para dificultar ataques de força bruta.

## ▶️ Como rodar

### Opção 1: com Docker (recomendado)

**Pré-requisito:** Docker com o Docker Compose (por exemplo, Docker Desktop).

1. Na raiz do projeto, crie um arquivo `.env` com a senha que o MySQL do contêiner vai usar:
   ```bash
   DB_PASSWORD=escolha-uma-senha
   ```
2. Suba tudo (nginx, API e banco):
   ```bash
   docker compose up -d --build
   ```
3. Abra `http://localhost` no navegador. O nginx entrega o front-end e repassa as chamadas de `/api/` para a API; a API e o MySQL não ficam expostos fora do Docker. Para desligar: `docker compose down` (os dados continuam no volume).

Nesta opção não é preciso rodar o front-end separadamente.

### Opção 2: sem Docker

**Pré-requisitos:** Java 21, MySQL 8 e um editor com servidor local para o front-end (por exemplo, VS Code com a extensão Live Server).

#### Backend

1. Crie o banco de dados:
   ```sql
   CREATE DATABASE encontro_esportes;
   ```
2. Defina a senha do MySQL na variável de ambiente `DB_PASSWORD` (o usuário padrão é `root`, configurado em `backend/src/main/resources/application.yaml`).
3. Na pasta `backend`, execute:
   ```bash
   ./mvnw spring-boot:run
   ```
   No Windows: `mvnw.cmd spring-boot:run`
4. A API estará disponível em `http://localhost:8080`. As tabelas são criadas automaticamente e o catálogo de esportes é carregado pelo `data.sql`.

### Front-end

1. Com o backend rodando, abra a pasta `frontend` no VS Code.
2. Abra o `index.html` com o **Live Server** (botão "Go Live").
3. O app abrirá em `http://localhost:5500`, que é uma das origens liberadas no CORS da API.

## 🗺️ Roadmap

- [x] Planejamento (épicos e histórias de usuário com critérios de aceitação — ver [`PLANEJAMENTO.md`](PLANEJAMENTO.md))
- [x] Perfil de usuário, validação e tratamento de erros
- [x] Busca com filtros
- [x] Conexões entre usuários
- [x] Esportes do perfil
- [x] Partidas
- [x] Front-end responsivo em HTML, CSS e JavaScript
- [x] Conteinerização com Docker e Docker Compose
- [x] Deploy (VM na Azure com nginx como proxy reverso)
- [ ] CI/CD com GitHub Actions (testes automatizados e deploy contínuo)
- [ ] Autenticação e autorização com Spring Security

## 👤 Autor

**Davi Bozolla**

[![GitHub](https://img.shields.io/badge/GitHub-DaviBozolla-181717?logo=github)](https://github.com/DaviBozolla)
<!-- Adicione seu LinkedIn: [![LinkedIn](https://img.shields.io/badge/LinkedIn-Davi%20Bozolla-0A66C2?logo=linkedin)](https://www.linkedin.com/in/SEU-USUARIO) -->
