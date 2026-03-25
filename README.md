# Projeto Gulp — Automação de Tarefas

Projeto de automação de tarefas front-end utilizando **Gulp 4**.

## Tarefas automatizadas

| Tarefa | Descrição |
|--------|-----------|
| `sass` | Compila SCSS → CSS (com sourcemap e minificação) |
| `images` | Comprime imagens PNG, JPEG, GIF e SVG |
| `js` | Concatena e minifica arquivos JavaScript |
| `build` | Executa as três tarefas acima em paralelo |
| `watch` | Monitora mudanças nos arquivos em tempo real |
| `clean` | Remove a pasta `dist/` |

## Estrutura do projeto

```
projeto-gulp/
├── gulpfile.js          # Arquivo de configuração do Gulp
├── package.json         # Dependências do projeto
├── .gitignore
├── src/
│   ├── scss/            # Arquivos SASS/SCSS
│   ├── js/              # Arquivos JavaScript
│   └── images/          # Imagens originais
└── dist/                # Arquivos gerados (criado pelo Gulp)
    ├── css/
    ├── js/
    └── images/
```

## Como usar

### 1. Instalar dependências
```bash
npm install
```

### 2. Build completo (uma única vez)
```bash
npm run build
# ou
gulp build
```

### 3. Desenvolvimento com watch
```bash
npm start
# ou
gulp
```

### 4. Tarefas individuais
```bash
gulp sass       # Apenas SASS
gulp images     # Apenas imagens
gulp js         # Apenas JavaScript
gulp clean      # Limpar dist/
```

## Dependências principais

- **gulp** `^4.0.2` — Task runner
- **gulp-sass** + **sass** — Compilação SCSS → CSS
- **gulp-imagemin** — Compressão de imagens
- **gulp-uglify** — Minificação de JavaScript
- **gulp-concat** — Concatenação de arquivos JS
- **gulp-sourcemaps** — Geração de sourcemaps
- **gulp-clean-css** — Minificação de CSS
- **gulp-rename** — Renomeação de arquivos
- **del** — Limpeza de diretórios

## Branch

Este projeto deve ser commitado na branch `exercicio_gulp`.

```bash
git checkout -b exercicio_gulp
git add .
git commit -m "feat: adiciona Gulpfile com tarefas de SASS, imagens e JS"
git push origin exercicio_gulp
```
