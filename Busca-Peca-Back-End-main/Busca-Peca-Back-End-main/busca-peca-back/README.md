# 🔧 Busca Peça - Backend API

API REST para sistema de busca e cadastro de peças automotivas.

**Stack:** Node.js + TypeScript + Express + Prisma + PostgreSQL

---

## 🚀 Como Rodar

### 🪟 Windows (WSL2 - Recomendado)

```powershell
# 1. Instalar WSL2 (se não tiver)
wsl --install
# Reiniciar o computador

# 2. Abrir WSL e navegar até o projeto
wsl
cd /mnt/c/Users/SEU-USUARIO/Desktop/Busca-Peca-Back-End/busca-peca-back

# 3. Instalar Node (se necessário)
node --version  # Se aparecer versão, pular esta etapa
# Se não tiver:
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc
nvm install 20

# 4. Setup
npm install
docker-compose up -d
sleep 15

# 5. Configurar banco
docker cp prisma/init.sql busca-peca-db:/tmp/init.sql
docker exec busca-peca-db psql -U postgres busca_peca -f /tmp/init.sql
npx prisma generate
npm run prisma:seed

# 6. Rodar
npm run dev
```

### 🐧 Linux / 🍎 Mac

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar banco
docker-compose up -d
sleep 10

# 3. Configurar banco
npx prisma migrate dev --name init
npm run prisma:seed

# 4. Rodar
npm run dev
```

### ✅ Pronto!

```
✅ Database connected successfully
🚀 Server is running on port 3000
🌐 API: http://localhost:3000/api/v1
```

**Testar:**
- http://localhost:3000/api/v1/health
- http://localhost:3000/api/v1/brands
- http://localhost:3000/api/v1/vehicles

---

## 📡 Endpoints da API

### Health Check
```
GET /api/v1/health
```

### Marcas (Brands)
```
GET    /api/v1/brands          # Listar todas
GET    /api/v1/brands/:id      # Buscar por ID
POST   /api/v1/brands          # Criar nova
```

### Veículos (Vehicles)
```
GET    /api/v1/vehicles                # Listar todos
GET    /api/v1/vehicles/search?q=      # Buscar
GET    /api/v1/vehicles/:id            # Buscar por ID
GET    /api/v1/vehicles/brand/:brandId # Por marca
POST   /api/v1/vehicles                # Criar novo
```

### Peças (Parts) - CRUD Completo
```
GET    /api/v1/parts/search          # Buscar com filtros
GET    /api/v1/parts/my-parts        # Minhas peças
GET    /api/v1/parts/:id             # Buscar por ID
POST   /api/v1/parts                 # Criar peça
PUT    /api/v1/parts/:id             # Atualizar
PATCH  /api/v1/parts/:id/stock       # Atualizar estoque
DELETE /api/v1/parts/:id             # Remover
```

### Busca Avançada de Peças

Parâmetros disponíveis:
- `search` - Busca por nome, código ou descrição
- `brandId` - Filtrar por marca
- `vehicleId` - Filtrar por veículo compatível
- `minPrice` / `maxPrice` - Faixa de preço
- `inStock` - Apenas em estoque (true/false)
- `page` / `limit` - Paginação (padrão: page=1, limit=20)
- `sortBy` - Ordenar por: name, price, createdAt, stock
- `sortOrder` - Ordem: asc, desc

**Exemplo:**
```
GET /api/v1/parts/search?search=filtro&brandId=xxx&vehicleId=yyy&minPrice=10&maxPrice=100&inStock=true&page=1&limit=10&sortBy=price&sortOrder=asc
```

---

## 📋 Exemplos de Uso

### Criar Marca
```json
POST /api/v1/brands
{
  "name": "Honda"
}
```

### Criar Veículo
```json
POST /api/v1/vehicles
{
  "brandId": "uuid-da-marca",
  "model": "Civic",
  "year": 2023
}
```

### Cadastrar Peça
```json
POST /api/v1/parts
{
  "name": "Filtro de Óleo",
  "code": "FO-12345",
  "brandId": "uuid-da-marca",
  "price": 45.90,
  "stock": 100,
  "description": "Filtro de óleo compatível",
  "compatibleVehicleIds": ["uuid-veiculo-1", "uuid-veiculo-2"]
}
```

### Buscar Peças
```bash
GET /api/v1/parts/search?search=filtro&page=1&limit=10
```

### Atualizar Peça
```json
PUT /api/v1/parts/:id
{
  "name": "Filtro de Óleo Premium",
  "price": 55.90,
  "stock": 150
}
```

---

## 🗄️ Banco de Dados

### Schema

- **suppliers** - Fornecedores
- **brands** - Marcas
- **vehicles** - Veículos
- **parts** - Peças
- **part_vehicles** - Relacionamento N:N (peças ↔ veículos)

### Dados de Teste (Seed)

Após rodar `npm run prisma:seed`:

- **5 marcas:** Volkswagen, Chevrolet, Fiat, Ford, Toyota
- **10 veículos:** Gol, Onix, Argo, Corolla, Ka, etc.
- **1 fornecedor:**
  - Email: `fornecedor@example.com`
  - Senha: `demo123`

---

## 🛠️ Scripts Disponíveis

### Desenvolvimento
```bash
npm run dev              # Iniciar servidor
npm run build            # Compilar TypeScript
npm start                # Servidor em produção
npm run help             # Ver todos os comandos
```

### Banco de Dados
```bash
npm run prisma:generate  # Gerar Prisma Client
npm run prisma:migrate   # Rodar migrations
npm run prisma:seed      # Popular dados
npm run prisma:studio    # Abrir Prisma Studio (GUI)
npm run prisma:reset     # Resetar banco (CUIDADO!)
```

### Docker
```bash
npm run docker:up        # Iniciar PostgreSQL
npm run docker:down      # Parar PostgreSQL
npm run docker:restart   # Reiniciar
npm run docker:logs      # Ver logs
npm run docker:clean     # Remover tudo
```

---

## 📁 Estrutura do Projeto

```
busca-peca-back/
├── prisma/
│   ├── schema.prisma       # Schema do banco
│   ├── init.sql           # SQL de criação
│   └── seed.js            # Dados iniciais
├── src/
│   ├── config/            # Configurações (DB, env)
│   ├── modules/
│   │   ├── parts/         # CRUD de Peças
│   │   ├── brands/        # CRUD de Marcas
│   │   └── vehicles/      # CRUD de Veículos
│   ├── shared/
│   │   ├── middlewares/   # Error handler, async
│   │   └── utils/         # AppError, helpers
│   ├── routes/            # Rotas centralizadas
│   ├── app.ts             # Config do Express
│   └── server.ts          # Servidor
├── docker-compose.yml     # PostgreSQL
├── tsconfig.json          # Config TypeScript
└── package.json           # Dependências
```

Cada módulo segue arquitetura em camadas:
```
módulo/
├── controllers/     # Recebe requisições HTTP
├── services/        # Lógica de negócio
├── repositories/    # Acesso ao banco
├── dto/            # Validações (Zod)
└── routes/         # Definição de rotas
```

---

## ⚠️ Problema Conhecido: Windows + Docker

O Prisma Client tem limitação com Docker Desktop no Windows nativo.

**Solução:** Use WSL2 (instruções acima) - funciona perfeitamente!

**Alternativa:** Instalar PostgreSQL nativo no Windows:
```powershell
# Baixar: https://www.postgresql.org/download/windows/
psql -U postgres -c "CREATE DATABASE busca_peca;"
npm install
npx prisma migrate dev --name init
npm run prisma:seed
npm run dev
```

**Referência:** 
- https://github.com/prisma/prisma/issues/7053
- https://github.com/prisma/prisma/issues/4703

---

## 🧪 Testar a API

### Navegador
Acesse: http://localhost:3000/api/v1/health

### cURL
```bash
curl http://localhost:3000/api/v1/brands
```

### Postman
Importe: `postman_collection.json`

### Exemplos Completos
Veja: `API_EXAMPLES.md`

---

## 🔧 Configuração

### Variáveis de Ambiente (.env)

```env
# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/busca_peca?schema=public"

# Server
PORT=3000
NODE_ENV=development

# JWT (32+ caracteres)
JWT_SECRET=busca-peca-secret-key-dev-only-super-secret-2026
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:3000
```

---

## 🆘 Problemas Comuns

### Docker não inicia
```bash
# Verifique se Docker Desktop está rodando
docker ps
```

### Porta 3000 em uso
```bash
npx kill-port 3000
```

### Resetar tudo
```bash
docker-compose down -v
docker-compose up -d
sleep 15
# Rodar passos 5 e 6 do setup novamente
```

### Prisma Client não conecta (Windows)
Use WSL2 (veja instruções no início)

---

## 🚀 Próximos Passos

O que pode ser implementado:
- [ ] Sistema de autenticação (JWT)
- [ ] Upload de imagens
- [ ] Testes automatizados
- [ ] CI/CD
- [ ] WebSocket para chat
- [ ] Painel administrativo

---

## 📖 Recursos

- **Documentação Prisma:** https://www.prisma.io/docs
- **Express:** https://expressjs.com
- **TypeScript:** https://www.typescriptlang.org
- **Zod:** https://zod.dev

---

## 📄 Licença

MIT

---

**Desenvolvido com ❤️ para o projeto Busca Peça**

🌐 API: http://localhost:3000/api/v1  
📧 Fornecedor teste: `fornecedor@example.com` / `demo123`  
📦 Postman Collection: `postman_collection.json`
