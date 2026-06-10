#!/bin/bash
# Script para setup manual do banco de dados
# Útil quando Prisma Client não consegue conectar (ex: Windows + Docker)

set -e

echo "🔧 Setup Manual do Banco de Dados"
echo "=================================="

# Verificar se Docker está rodando
if ! docker ps > /dev/null 2>&1; then
    echo "❌ Docker não está rodando. Inicie o Docker Desktop primeiro."
    exit 1
fi

# Iniciar container
echo "📦 Iniciando PostgreSQL..."
docker-compose up -d

# Aguardar banco ficar pronto
echo "⏳ Aguardando banco de dados inicializar..."
sleep 10

# Verificar se container está rodando
if ! docker ps | grep -q busca-peca-db; then
    echo "❌ Container não está rodando"
    exit 1
fi

# Copiar arquivos SQL
echo "📋 Copiando arquivos SQL..."
docker cp prisma/init.sql busca-peca-db:/tmp/init.sql
docker cp prisma/seed.js busca-peca-db:/tmp/seed.js

# Criar tabelas
echo "🗄️  Criando tabelas..."
docker exec busca-peca-db psql -U postgres busca_peca -f /tmp/init.sql > /dev/null 2>&1

# Popular dados
echo "🌱 Populando dados iniciais..."
docker exec busca-peca-db psql -U postgres busca_peca <<'EOF'
-- Inserir Marcas
INSERT INTO brands (id, name, slug, created_at, updated_at)
VALUES 
  (gen_random_uuid(), 'Volkswagen', 'volkswagen', NOW(), NOW()),
  (gen_random_uuid(), 'Chevrolet', 'chevrolet', NOW(), NOW()),
  (gen_random_uuid(), 'Fiat', 'fiat', NOW(), NOW()),
  (gen_random_uuid(), 'Ford', 'ford', NOW(), NOW()),
  (gen_random_uuid(), 'Toyota', 'toyota', NOW(), NOW())
ON CONFLICT (slug) DO NOTHING;

-- Inserir Veículos
WITH brand_ids AS (
  SELECT id, slug FROM brands
)
INSERT INTO vehicles (id, brand_id, model, year, slug, created_at, updated_at)
SELECT 
  gen_random_uuid(),
  b.id,
  v.model,
  v.year,
  v.slug,
  NOW(),
  NOW()
FROM (VALUES
  ('volkswagen', 'Gol', 2020, 'gol-2020'),
  ('volkswagen', 'Gol', 2021, 'gol-2021'),
  ('volkswagen', 'Polo', 2022, 'polo-2022'),
  ('chevrolet', 'Onix', 2021, 'onix-2021'),
  ('chevrolet', 'Onix', 2022, 'onix-2022'),
  ('chevrolet', 'Tracker', 2023, 'tracker-2023'),
  ('fiat', 'Uno', 2019, 'uno-2019'),
  ('fiat', 'Argo', 2022, 'argo-2022'),
  ('ford', 'Ka', 2021, 'ka-2021'),
  ('toyota', 'Corolla', 2023, 'corolla-2023')
) AS v(brand_slug, model, year, slug)
JOIN brand_ids b ON b.slug = v.brand_slug
ON CONFLICT (slug) DO NOTHING;

-- Inserir Fornecedor
INSERT INTO suppliers (id, name, email, password, phone, cnpj, address, city, state, zip_code, is_active, created_at, updated_at)
VALUES (
  gen_random_uuid(),
  'Auto Peças Demo',
  'fornecedor@example.com',
  '$2a$10$rOqLp6zMZXqkfHDNX1KCZea/c1xQBGKlhfVQpfMlvbDxzU3LkzQ0u',
  '(11) 98765-4321',
  '12.345.678/0001-90',
  'Rua das Peças, 123',
  'São Paulo',
  'SP',
  '01234-567',
  true,
  NOW(),
  NOW()
)
ON CONFLICT (email) DO NOTHING;
EOF

# Verificar dados
echo ""
echo "✅ Setup concluído com sucesso!"
echo ""
echo "📊 Dados criados:"
docker exec busca-peca-db psql -U postgres busca_peca -c "SELECT COUNT(*) as marcas FROM brands;"
docker exec busca-peca-db psql -U postgres busca_peca -c "SELECT COUNT(*) as veiculos FROM vehicles;"
docker exec busca-peca-db psql -U postgres busca_peca -c "SELECT COUNT(*) as fornecedores FROM suppliers;"

echo ""
echo "🎉 Banco de dados pronto para uso!"
echo ""
echo "📝 Fornecedor de teste:"
echo "   Email: fornecedor@example.com"
echo "   Senha: demo123"
echo ""
echo "🔍 Para acessar o banco:"
echo "   docker exec -it busca-peca-db psql -U postgres busca_peca"
