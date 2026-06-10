# Script PowerShell para setup manual do banco de dados
# Útil quando Prisma Client não consegue conectar (Windows + Docker)

Write-Host "🔧 Setup Manual do Banco de Dados" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Verificar se Docker está rodando
try {
    docker ps | Out-Null
} catch {
    Write-Host "❌ Docker não está rodando. Inicie o Docker Desktop primeiro." -ForegroundColor Red
    exit 1
}

# Iniciar container
Write-Host "📦 Iniciando PostgreSQL..." -ForegroundColor Yellow
docker-compose up -d

# Aguardar banco ficar pronto
Write-Host "⏳ Aguardando banco de dados inicializar..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

# Verificar se container está rodando
$container = docker ps --filter "name=busca-peca-db" --format "{{.Names}}"
if (-not $container) {
    Write-Host "❌ Container não está rodando" -ForegroundColor Red
    exit 1
}

# Copiar arquivos SQL
Write-Host "📋 Copiando arquivos SQL..." -ForegroundColor Yellow
docker cp prisma/init.sql busca-peca-db:/tmp/init.sql

# Criar tabelas
Write-Host "🗄️  Criando tabelas..." -ForegroundColor Yellow
docker exec busca-peca-db psql -U postgres busca_peca -f /tmp/init.sql 2>$null | Out-Null

# Popular dados
Write-Host "🌱 Populando dados iniciais..." -ForegroundColor Yellow
$seedSQL = @"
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
  '\$2a\$10\$rOqLp6zMZXqkfHDNX1KCZea/c1xQBGKlhfVQpfMlvbDxzU3LkzQ0u',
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
"@

$seedSQL | docker exec -i busca-peca-db psql -U postgres busca_peca 2>$null | Out-Null

# Verificar dados
Write-Host ""
Write-Host "✅ Setup concluído com sucesso!" -ForegroundColor Green
Write-Host ""
Write-Host "📊 Dados criados:" -ForegroundColor Cyan
docker exec busca-peca-db psql -U postgres busca_peca -c "SELECT COUNT(*) as marcas FROM brands;"
docker exec busca-peca-db psql -U postgres busca_peca -c "SELECT COUNT(*) as veiculos FROM vehicles;"
docker exec busca-peca-db psql -U postgres busca_peca -c "SELECT COUNT(*) as fornecedores FROM suppliers;"

Write-Host ""
Write-Host "🎉 Banco de dados pronto para uso!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Fornecedor de teste:"
Write-Host "   Email: fornecedor@example.com"
Write-Host "   Senha: demo123"
Write-Host ""
Write-Host "🔍 Para acessar o banco:"
Write-Host "   docker exec -it busca-peca-db psql -U postgres busca_peca"
Write-Host ""
