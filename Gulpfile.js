// =============================================================
//  GULPFILE.JS — Automação de Tarefas
//  Tarefas:
//    1. Compilação do SASS → CSS (com sourcemaps + minificação)
//    2. Compressão de Imagens
//    3. Compressão (minificação) de JavaScript
// =============================================================

'use strict';

const gulp        = require('gulp');
const sass        = require('gulp-sass')(require('sass'));
const imagemin    = require('gulp-imagemin');
const uglify      = require('gulp-uglify');
const concat      = require('gulp-concat');
const sourcemaps  = require('gulp-sourcemaps');
const rename      = require('gulp-rename');
const cleanCSS    = require('gulp-clean-css');
const { deleteAsync } = require('del');

// -------------------------------------------------------------
//  CAMINHOS
// -------------------------------------------------------------
const paths = {
  sass: {
    src:  'src/scss/**/*.scss',
    dest: 'dist/css'
  },
  images: {
    src:  'src/images/**/*.{jpg,jpeg,png,gif,svg}',
    dest: 'dist/images'
  },
  js: {
    src:  'src/js/**/*.js',
    dest: 'dist/js'
  }
};

// -------------------------------------------------------------
//  TAREFA 1 — Compilação do SASS
//  - Compila SCSS → CSS
//  - Gera sourcemap para facilitar debug
//  - Minifica o CSS gerado
//  - Salva versão normal (.css) e minificada (.min.css)
// -------------------------------------------------------------
function compilarSass() {
  return gulp
    .src(paths.sass.src)
    .pipe(sourcemaps.init())
    .pipe(
      sass({ outputStyle: 'expanded' }).on('error', sass.logError)
    )
    .pipe(gulp.dest(paths.sass.dest))          // salva o .css normal
    .pipe(cleanCSS({ compatibility: 'ie8' }))  // minifica
    .pipe(rename({ suffix: '.min' }))          // renomeia para .min.css
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(paths.sass.dest));         // salva o .min.css
}

// -------------------------------------------------------------
//  TAREFA 2 — Compressão de Imagens
//  - Otimiza PNG, JPEG, GIF e SVG
//  - Mantém qualidade visual com máxima redução de tamanho
// -------------------------------------------------------------
function comprimirImagens() {
  return gulp
    .src(paths.images.src)
    .pipe(
      imagemin([
        imagemin.gifsicle({ interlaced: true }),
        imagemin.mozjpeg({ quality: 80, progressive: true }),
        imagemin.optipng({ optimizationLevel: 5 }),
        imagemin.svgo({
          plugins: [
            { name: 'removeViewBox', active: false },
            { name: 'cleanupIDs',    active: false }
          ]
        })
      ], { verbose: true })
    )
    .pipe(gulp.dest(paths.images.dest));
}

// -------------------------------------------------------------
//  TAREFA 3 — Compressão de JavaScript
//  - Concatena todos os arquivos JS em bundle.js
//  - Gera sourcemap
//  - Minifica → bundle.min.js
// -------------------------------------------------------------
function comprimirJS() {
  return gulp
    .src(paths.js.src)
    .pipe(sourcemaps.init())
    .pipe(concat('bundle.js'))
    .pipe(gulp.dest(paths.js.dest))            // salva o bundle normal
    .pipe(uglify())
    .pipe(rename({ suffix: '.min' }))          // renomeia para bundle.min.js
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(paths.js.dest));           // salva o bundle minificado
}

// -------------------------------------------------------------
//  TAREFA UTILITÁRIA — Limpar a pasta dist/
// -------------------------------------------------------------
function limpar() {
  return deleteAsync(['dist']);
}

// -------------------------------------------------------------
//  TAREFA — Watch (monitoramento em tempo real)
//  Fica observando mudanças nos arquivos fonte e recompila
// -------------------------------------------------------------
function watch() {
  console.log('👀  Monitorando arquivos...\n');
  gulp.watch(paths.sass.src,   compilarSass);
  gulp.watch(paths.images.src, comprimirImagens);
  gulp.watch(paths.js.src,     comprimirJS);
}

// -------------------------------------------------------------
//  EXPORTAÇÕES DAS TAREFAS
// -------------------------------------------------------------

// Tarefas individuais (podem ser chamadas via "gulp <nome>")
exports.sass    = compilarSass;
exports.images  = comprimirImagens;
exports.js      = comprimirJS;
exports.clean   = limpar;
exports.watch   = watch;

// Build completo: limpa e recompila tudo em paralelo
exports.build = gulp.series(
  limpar,
  gulp.parallel(compilarSass, comprimirImagens, comprimirJS)
);

// Tarefa padrão: build + watch
exports.default = gulp.series(
  limpar,
  gulp.parallel(compilarSass, comprimirImagens, comprimirJS),
  watch
);
