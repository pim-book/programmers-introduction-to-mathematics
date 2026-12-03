"use strict";

const path = require("path");
const browserify = require("browserify");
const exorcist = require("exorcist");
const gulp = require("gulp");
const source = require("vinyl-source-stream");
const log = require("fancy-log");

const outDir = path.join(__dirname, "build");

function build() {
  // set up the browserify instance on a task basis
  const b = browserify({
    entries: "./main.js",
    debug: true
  });

  return (
    b
      // d3 v7 is published as ES modules only, so its sources in node_modules
      // must also be transpiled for browserify to bundle them.
      .transform("babelify", {
        presets: ["@babel/preset-env"],
        global: true,
        ignore: [/\/node_modules\/(?!(d3|d3-[^/]+|internmap|delaunator|robust-predicates)\/)/]
      })
      .bundle()
      .on("error", function(err) {
        log.error(err.message);
        this.emit("end");
      })
      // Move the inline source map to an external file.
      .pipe(exorcist(path.join(outDir, "main.bundle.js.map")))
      .pipe(source("main.bundle.js"))
      .pipe(gulp.dest(outDir))
  );
}

function watch() {
  gulp.watch(["*.js", "!gulpfile.js"], build);
}

exports.build = build;
exports.watch = gulp.series(build, watch);
