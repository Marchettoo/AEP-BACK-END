#!/bin/bash
set -e

# Script executado na inicialização do PostgreSQL
# Configura autenticação para aceitar conexões locais e externas

echo "Configurando PostgreSQL para aceitar conexões..."

# Backup do pg_hba.conf original
cp /var/lib/postgresql/data/pg_hba.conf /var/lib/postgresql/data/pg_hba.conf.bak 2>/dev/null || true

# Configurar pg_hba.conf para aceitar conexões com autenticação md5
cat > /var/lib/postgresql/data/pg_hba.conf << EOF
# PostgreSQL Client Authentication Configuration File
# TYPE  DATABASE        USER            ADDRESS                 METHOD

# "local" is for Unix domain socket connections only
local   all             all                                     trust
# IPv4 local connections:
host    all             all             127.0.0.1/32            md5
host    all             all             0.0.0.0/0               md5
# IPv6 local connections:
host    all             all             ::1/128                 md5
host    all             all             ::0/0                   md5
EOF

echo "PostgreSQL configurado com sucesso!"
