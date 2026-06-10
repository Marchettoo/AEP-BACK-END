#!/bin/bash
# Script de setup automático para WSL2
# Execute este script dentro do WSL

set -e

echo "🚀 Setup Automático - Busca Peça API (WSL2)"
echo "=========================================="
echo ""

# Verificar se está no WSL
if ! grep -qi microsoft /proc/version; then
    echo "⚠️  Este script deve ser executado dentro do WSL2"
    echo "   Digite 'wsl' no PowerShell e tente novamente"
    exit 1
fi

echo "✅ WSL2 detectado"
echo ""

# Verificar Node.js
echo "📦 Verificando Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não encontrado"
    echo "   Instalando via NVM..."
    
    # Instalar NVM
    curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
    export NVM_DIR="$HOME/.nvm"
    [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
    
    # Instalar Node 20
    nvm install 20
    nvm use 20
    nvm alias default 20
fi

NODE_VERSION=$(node --version)
echo "✅ Node.js $NODE_VERSION instalado"
echo ""

# Verificar Docker
echo "🐳 Verificando Docker..."
if ! command -v docker &> /dev/null; then
    echo "❌ Docker não encontrado"
    echo "   Por favor, instale o Docker Desktop no Windows"
    echo "   Link: https://www.docker.com/products/docker-desktop"
    exit 1
fi

if ! docker ps &> /dev/null; then
    echo "❌ Docker não está rodando"
    echo "   Por favor, inicie o Docker Desktop no Windows"
    exit 1
fi

echo "✅ Docker está rodando"
echo ""

# Instalar dependências
echo "📚 Instalando dependências npm..."
npm install
echo "✅ Dependências instaladas"
echo ""

# Iniciar Docker Compose
echo "🐳 Iniciando PostgreSQL..."
docker-compose up -d
echo "✅ PostgreSQL iniciado"
echo ""

# Aguardar banco
echo "⏳ Aguardando banco de dados inicializar..."
sleep 15
echo ""

# Criar tabelas
echo "🗄️  Criando tabelas..."
docker cp prisma/init.sql busca-peca-db:/tmp/init.sql 2>/dev/null || true
docker exec busca-peca-db psql -U postgres busca_peca -f /tmp/init.sql > /dev/null 2>&1
echo "✅ Tabelas criadas"
echo ""

# Gerar Prisma Client
echo "⚙️  Gerando Prisma Client..."
npx prisma generate > /dev/null
echo "✅ Prisma Client gerado"
echo ""

# Popular dados
echo "🌱 Populando dados iniciais..."
npm run prisma:seed
echo ""

# Verificar dados
echo "📊 Verificando dados criados..."
BRANDS=$(docker exec busca-peca-db psql -U postgres busca_peca -t -c "SELECT COUNT(*) FROM brands;")
VEHICLES=$(docker exec busca-peca-db psql -U postgres busca_peca -t -c "SELECT COUNT(*) FROM vehicles;")
SUPPLIERS=$(docker exec busca-peca-db psql -U postgres busca_peca -t -c "SELECT COUNT(*) FROM suppliers;")

echo "   ✅ $BRANDS marcas"
echo "   ✅ $VEHICLES veículos"
echo "   ✅ $SUPPLIERS fornecedor(es)"
echo ""

echo "🎉 Setup concluído com sucesso!"
echo ""
echo "📝 Dados de teste:"
echo "   Email: fornecedor@example.com"
echo "   Senha: demo123"
echo ""
echo "🚀 Para iniciar o servidor, execute:"
echo "   npm run dev"
echo ""
echo "🌐 A API estará disponível em:"
echo "   http://localhost:3000/api/v1"
echo ""
echo "💡 Dica: Mantenha este terminal WSL aberto com o servidor rodando"
