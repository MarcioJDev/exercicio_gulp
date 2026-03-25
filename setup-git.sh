#!/bin/bash
# =============================================================
#  SCRIPT — Inicializar repositório Git e criar branch
#  Execute este script dentro da pasta do projeto
# =============================================================

echo "📁 Inicializando repositório Git..."
git init

echo "📝 Adicionando todos os arquivos..."
git add .

echo "💾 Primeiro commit na branch main..."
git commit -m "chore: estrutura inicial do projeto"

echo "🌿 Criando e mudando para a branch exercicio_gulp..."
git checkout -b exercicio_gulp

echo "✅ Branch exercicio_gulp criada com sucesso!"
echo ""
echo "Agora conecte ao seu repositório remoto e envie:"
echo "  git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git"
echo "  git push -u origin exercicio_gulp"
