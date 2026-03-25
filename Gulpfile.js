const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const cleanCSS = require('gulp-clean-css');
const terser = require('gulp-terser');

const paths = {
  scss: 'src/scss/**/*.scss',
  js: 'src/js/**/*.js',
  images: 'images/**/*.{jpg,jpeg,png}',
  cssDest: 'dist/css',
  jsDest: 'dist/js',
  imagesDest: 'dist/images',
};

function compileSass() {
  return gulp
    .src(paths.scss, { allowEmpty: true })
    .pipe(sass().on('error', sass.logError))
    .pipe(cleanCSS({ level: 2 }))
    .pipe(gulp.dest(paths.cssDest));
}

function compressImages() {
  return (async () => {
    // `gulp-imagemin` e dependências mais novas usam ESM; por isso importamos dinamicamente.
    const { default: imagemin } = await import('gulp-imagemin');
    const { default: imageminMozjpeg } = await import('imagemin-mozjpeg');
    const { default: imageminPngquant } = await import('imagemin-pngquant');

    const stream = gulp
      .src(paths.images, { allowEmpty: true })
      .pipe(
        imagemin([
          imageminMozjpeg({
            quality: 75,
            progressive: true,
          }),
          imageminPngquant({
            quality: [0.65, 0.85],
            speed: 1,
          }),
        ])
      )
      .pipe(gulp.dest(paths.imagesDest));

    await new Promise((resolve, reject) => {
      stream.on('finish', resolve);
      stream.on('error', reject);
    });
  })();
}

function compressJs() {
  return gulp
    .src(paths.js, { allowEmpty: true })
    .pipe(
      terser({
        format: {
          comments: false,
        },
      })
    )
    .pipe(gulp.dest(paths.jsDest));
}

const build = gulp.parallel(compileSass, compressImages, compressJs);

exports.sass = compileSass;
exports.images = compressImages;
exports.js = compressJs;
exports.build = build;
exports.default = build;

