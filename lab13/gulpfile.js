const { src, dest, watch, series, parallel } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const cssnano = require('gulp-cssnano');
const rename = require('gulp-rename');
const concat = require('gulp-concat');
const uglify = require('gulp-uglify');
const imagemin = require('gulp-imagemin');
const del = require('del');

function clean() {
  return del(['dist']);
}

function html() {
  return src('src/*.html')
    .pipe(dest('dist'));
}

function styles() {
  return src('src/scss/style.scss')
    .pipe(sass().on('error', sass.logError))
    .pipe(dest('dist/css'))
    .pipe(cssnano())
    .pipe(rename({ suffix: '.min' }))
    .pipe(dest('dist/css'));
}

function scripts() {
  return src('src/js/*.js')
    .pipe(concat('all.js'))
    .pipe(dest('dist/js'))
    .pipe(uglify())
    .pipe(rename({ suffix: '.min' }))
    .pipe(dest('dist/js'));
}

function images() {
  return src('src/img/**/*', { encoding: false })
    .pipe(imagemin())
    .pipe(dest('dist/img'));
}

function watcher() {
  watch('src/*.html', html);
  watch('src/scss/**/*.scss', styles);
  watch('src/js/*.js', scripts);
  watch('src/img/**/*', images);
}

exports.clean = clean;
exports.html = html;
exports.styles = styles;
exports.scripts = scripts;
exports.images = images;
exports.watch = watcher;
exports.build = series(clean, parallel(html, styles, scripts, images));
exports.default = series(exports.build, watcher);