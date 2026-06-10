# 📋 Exemplos de Uso da API

Este documento contém exemplos práticos de como usar a API Busca Peça.

## 🔗 Base URL

```
http://localhost:3000/api/v1
```

## 🚀 Fluxo Completo de Uso

### 1. Verificar Saúde da API

```bash
GET /health

# Resposta
{
  "status": "success",
  "message": "Busca Peça API is running",
  "timestamp": "2026-06-04T13:00:00.000Z"
}
```

### 2. Listar Marcas Disponíveis

```bash
GET /brands

# Resposta
{
  "status": "success",
  "data": {
    "brands": [
      {
        "id": "uuid-1",
        "name": "Volkswagen",
        "slug": "volkswagen",
        "createdAt": "2026-06-04T10:00:00.000Z",
        "updatedAt": "2026-06-04T10:00:00.000Z"
      },
      {
        "id": "uuid-2",
        "name": "Chevrolet",
        "slug": "chevrolet",
        "createdAt": "2026-06-04T10:00:00.000Z",
        "updatedAt": "2026-06-04T10:00:00.000Z"
      }
    ]
  }
}
```

### 3. Criar Nova Marca (se necessário)

```bash
POST /brands
Content-Type: application/json

{
  "name": "Honda"
}

# Resposta
{
  "status": "success",
  "data": {
    "brand": {
      "id": "uuid-3",
      "name": "Honda",
      "slug": "honda",
      "createdAt": "2026-06-04T13:00:00.000Z",
      "updatedAt": "2026-06-04T13:00:00.000Z"
    }
  }
}
```

### 4. Listar Veículos de uma Marca

```bash
GET /vehicles/brand/{brandId}

# Resposta
{
  "status": "success",
  "data": {
    "vehicles": [
      {
        "id": "uuid-v1",
        "brandId": "uuid-1",
        "model": "Gol",
        "year": 2020,
        "slug": "gol-2020",
        "brand": {
          "id": "uuid-1",
          "name": "Volkswagen",
          "slug": "volkswagen"
        }
      }
    ]
  }
}
```

### 5. Buscar Veículos

```bash
GET /vehicles/search?q=gol

# Resposta
{
  "status": "success",
  "data": {
    "vehicles": [
      {
        "id": "uuid-v1",
        "model": "Gol",
        "year": 2020,
        "slug": "gol-2020",
        "brand": {
          "id": "uuid-1",
          "name": "Volkswagen"
        }
      },
      {
        "id": "uuid-v2",
        "model": "Gol",
        "year": 2021,
        "slug": "gol-2021",
        "brand": {
          "id": "uuid-1",
          "name": "Volkswagen"
        }
      }
    ]
  }
}
```

### 6. Criar Novo Veículo

```bash
POST /vehicles
Content-Type: application/json

{
  "brandId": "uuid-1",
  "model": "Virtus",
  "year": 2023
}

# Resposta
{
  "status": "success",
  "data": {
    "vehicle": {
      "id": "uuid-v3",
      "brandId": "uuid-1",
      "model": "Virtus",
      "year": 2023,
      "slug": "virtus-2023",
      "brand": {
        "id": "uuid-1",
        "name": "Volkswagen",
        "slug": "volkswagen"
      }
    }
  }
}
```

## 🔧 CRUD de Peças

### 7. Cadastrar Nova Peça

```bash
POST /parts
Content-Type: application/json

{
  "name": "Filtro de Óleo Mann W719/30",
  "code": "W71930",
  "brandId": "uuid-1",
  "price": 45.90,
  "stock": 150,
  "description": "Filtro de óleo original Mann, alta eficiência de filtragem, compatível com motores 1.0 e 1.6",
  "imageUrl": "https://example.com/images/filtro-oleo.jpg",
  "compatibleVehicleIds": ["uuid-v1", "uuid-v2"]
}

# Resposta
{
  "status": "success",
  "data": {
    "part": {
      "id": "uuid-p1",
      "name": "Filtro de Óleo Mann W719/30",
      "code": "W71930",
      "price": 45.9,
      "stock": 150,
      "description": "Filtro de óleo original Mann...",
      "imageUrl": "https://example.com/images/filtro-oleo.jpg",
      "isActive": true,
      "brand": {
        "id": "uuid-1",
        "name": "Volkswagen",
        "slug": "volkswagen"
      },
      "supplier": {
        "id": "uuid-s1",
        "name": "Auto Peças Demo",
        "email": "fornecedor@example.com",
        "city": "São Paulo",
        "state": "SP"
      },
      "compatibleVehicles": [
        {
          "id": "uuid-v1",
          "model": "Gol",
          "year": 2020,
          "brand": {
            "id": "uuid-1",
            "name": "Volkswagen"
          }
        },
        {
          "id": "uuid-v2",
          "model": "Gol",
          "year": 2021,
          "brand": {
            "id": "uuid-1",
            "name": "Volkswagen"
          }
        }
      ],
      "createdAt": "2026-06-04T13:00:00.000Z",
      "updatedAt": "2026-06-04T13:00:00.000Z"
    }
  }
}
```

### 8. Buscar Peças (Busca Pública)

```bash
# Busca simples
GET /parts/search?search=filtro

# Busca com filtros avançados
GET /parts/search?search=filtro&brandId=uuid-1&vehicleId=uuid-v1&minPrice=20&maxPrice=100&inStock=true&page=1&limit=10&sortBy=price&sortOrder=asc

# Resposta
{
  "status": "success",
  "data": {
    "parts": [
      {
        "id": "uuid-p1",
        "name": "Filtro de Óleo Mann W719/30",
        "code": "W71930",
        "price": 45.9,
        "stock": 150,
        "description": "Filtro de óleo original Mann...",
        "imageUrl": "https://example.com/images/filtro-oleo.jpg",
        "isActive": true,
        "brand": {
          "id": "uuid-1",
          "name": "Volkswagen",
          "slug": "volkswagen"
        },
        "supplier": {
          "id": "uuid-s1",
          "name": "Auto Peças Demo",
          "city": "São Paulo",
          "state": "SP"
        },
        "compatibleVehicles": [
          {
            "id": "uuid-v1",
            "model": "Gol",
            "year": 2020,
            "brand": {
              "id": "uuid-1",
              "name": "Volkswagen"
            }
          }
        ],
        "createdAt": "2026-06-04T13:00:00.000Z",
        "updatedAt": "2026-06-04T13:00:00.000Z"
      }
    ],
    "pagination": {
      "total": 1,
      "page": 1,
      "limit": 10,
      "totalPages": 1
    }
  }
}
```

### 9. Buscar Peça por ID

```bash
GET /parts/{id}

# Resposta (mesmo formato do cadastro)
```

### 10. Listar Minhas Peças (Fornecedor)

```bash
GET /parts/my-parts

# Resposta
{
  "status": "success",
  "data": {
    "parts": [
      // Array com todas as peças do fornecedor autenticado
    ]
  }
}
```

### 11. Atualizar Peça

```bash
PUT /parts/{id}
Content-Type: application/json

{
  "name": "Filtro de Óleo Mann W719/30 Premium",
  "price": 49.90,
  "stock": 200,
  "description": "Filtro de óleo original Mann - versão premium com maior durabilidade",
  "compatibleVehicleIds": ["uuid-v1", "uuid-v2", "uuid-v3"]
}

# Resposta
{
  "status": "success",
  "data": {
    "part": {
      // Dados atualizados da peça
    }
  }
}
```

### 12. Atualizar Apenas o Estoque

```bash
PATCH /parts/{id}/stock
Content-Type: application/json

{
  "stock": 175
}

# Resposta
{
  "status": "success",
  "data": {
    "part": {
      // Dados da peça com estoque atualizado
    }
  }
}
```

### 13. Remover Peça

```bash
DELETE /parts/{id}

# Resposta: 204 No Content
```

## 🔍 Cenários de Busca

### Buscar peças por nome

```bash
GET /parts/search?search=freio
```

### Buscar peças de uma marca específica

```bash
GET /parts/search?brandId=uuid-volkswagen
```

### Buscar peças compatíveis com um veículo

```bash
GET /parts/search?vehicleId=uuid-gol-2020
```

### Buscar peças em uma faixa de preço

```bash
GET /parts/search?minPrice=50&maxPrice=200
```

### Buscar apenas peças em estoque

```bash
GET /parts/search?inStock=true
```

### Busca combinada

```bash
GET /parts/search?search=filtro&brandId=uuid-vw&vehicleId=uuid-gol-2020&minPrice=30&maxPrice=80&inStock=true&sortBy=price&sortOrder=asc
```

## ⚠️ Tratamento de Erros

### Validação falhou

```json
{
  "status": "error",
  "message": "Validation error",
  "errors": [
    {
      "field": "price",
      "message": "Price must be positive"
    },
    {
      "field": "compatibleVehicleIds",
      "message": "At least one compatible vehicle is required"
    }
  ]
}
```

### Recurso não encontrado

```json
{
  "status": "error",
  "message": "Part not found"
}
```

### Código duplicado

```json
{
  "status": "error",
  "message": "A part with this code already exists"
}
```

### Sem permissão

```json
{
  "status": "error",
  "message": "You do not have permission to update this part"
}
```

## 🔐 Autenticação (Futura Implementação)

Quando implementada, a autenticação funcionará assim:

### Login

```bash
POST /auth/login
Content-Type: application/json

{
  "email": "fornecedor@example.com",
  "password": "senha123"
}

# Resposta
{
  "status": "success",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "supplier": {
      "id": "uuid",
      "name": "Auto Peças Demo",
      "email": "fornecedor@example.com"
    }
  }
}
```

### Usando o Token

```bash
POST /parts
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  // dados da peça
}
```

---

**Dica:** Você pode importar estes exemplos no Postman ou Insomnia para testar rapidamente!
