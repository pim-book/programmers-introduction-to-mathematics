(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __knownSymbol = (name, symbol) => (symbol = Symbol[name]) ? symbol : /* @__PURE__ */ Symbol.for("Symbol." + name);
  var __typeError = (msg) => {
    throw TypeError(msg);
  };
  var __pow = Math.pow;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __await = function(promise, isYieldStar) {
    this[0] = promise;
    this[1] = isYieldStar;
  };
  var __yieldStar = (value2) => {
    var obj = value2[__knownSymbol("asyncIterator")], isAwait = false, method, it = {};
    if (obj == null) {
      obj = value2[__knownSymbol("iterator")]();
      method = (k2) => it[k2] = (x3) => obj[k2](x3);
    } else {
      obj = obj.call(value2);
      method = (k2) => it[k2] = (v) => {
        if (isAwait) {
          isAwait = false;
          if (k2 === "throw") throw v;
          return v;
        }
        isAwait = true;
        return {
          done: false,
          value: new __await(new Promise((resolve) => {
            var x3 = obj[k2](v);
            if (!(x3 instanceof Object)) __typeError("Object expected");
            resolve(x3);
          }), 1)
        };
      };
    }
    return it[__knownSymbol("iterator")] = () => it, method("next"), "throw" in obj ? method("throw") : it.throw = (x3) => {
      throw x3;
    }, "return" in obj && method("return"), it;
  };

  // geometry.js
  var require_geometry = __commonJS({
    "geometry.js"(exports, module) {
      function innerProduct(a4, b) {
        return a4.x * b.x + a4.y * b.y;
      }
      var Vector = class _Vector {
        constructor(x3, y3, arrowheadSize2 = 100) {
          this.x = x3;
          this.y = y3;
          this.arrowheadSize = arrowheadSize2;
        }
        add(other) {
          return new _Vector(this.x + other.x, this.y + other.y);
        }
        subtract(other) {
          return new _Vector(this.x - other.x, this.y - other.y);
        }
        scale(scalar) {
          return new _Vector(this.x * scalar, this.y * scalar);
        }
        toString() {
          let roundedX = Math.round(this.x * 100) / 100;
          let roundedY = Math.round(this.y * 100) / 100;
          return `(${roundedX}, ${roundedY})`;
        }
        arrowheadOffset() {
          let angleFromHorizontal = Math.atan2(this.y, this.x);
          let angleFromVertical = Math.PI / 2 - angleFromHorizontal;
          let angleDeg = parseInt(angleFromVertical * 180 / Math.PI);
          let halfLength = Math.sqrt(this.arrowheadSize) / 2;
          let arrowheadOffsetX = -halfLength * Math.cos(angleFromHorizontal);
          let arrowheadOffsetY = halfLength * Math.sin(angleFromHorizontal);
          return [arrowheadOffsetX, arrowheadOffsetY, angleDeg];
        }
        normalized() {
          let norm = this.norm();
          return new _Vector(this.x / norm, this.y / norm);
        }
        norm() {
          return Math.sqrt(this.x * this.x + this.y * this.y);
        }
        project(w) {
          let normalizedW = w.normalized();
          let signedLength = innerProduct(this, normalizedW);
          return new _Vector(
            normalizedW.x * signedLength,
            normalizedW.y * signedLength
          );
        }
      };
      module.exports = {
        Vector,
        innerProduct
      };
    }
  });

  // springs.js
  var require_springs = __commonJS({
    "springs.js"(exports, module) {
      var import_geometry = __toESM(require_geometry());
      var displayScaling = 1;
      var Bead = class {
        constructor(x3, y3, id2, mass = 20) {
          this.id = id2;
          this.mass = mass;
          this.position = new import_geometry.Vector(x3, y3);
          this.velocity = new import_geometry.Vector(0, 0);
          this.acceleration = new import_geometry.Vector(0, 0);
          this.force = new import_geometry.Vector(0, 0);
        }
        displayForce() {
          return this.position.add(this.force.scale(displayScaling));
        }
        simulateStep() {
          this.acceleration = this.force.scale(1 / this.mass);
          this.velocity = this.velocity.add(this.acceleration);
          this.position = this.position.add(this.velocity);
        }
        toString() {
          return `${this.id}: (p: ${this.position}, v: ${this.velocity}, a: ${this.acceleration})`;
        }
      };
      var SpringForce = class {
        constructor(bead1, bead2, equilibriumLength, springConstant = 1) {
          let displacementVector = bead2.position.subtract(bead1.position);
          this.distance = displacementVector.norm();
          this.forceMagnitude = springConstant * Math.max(0, this.distance - equilibriumLength);
          this.forceOnBead1 = displacementVector.normalized().scale(this.forceMagnitude);
          this.forceOnBead2 = displacementVector.normalized().scale(-this.forceMagnitude);
        }
      };
      var System2 = class {
        // Coordinate system has (0,0) in the center.
        constructor(width2, numBeads = 10, equilibriumLength = 5) {
          this.beads = [];
          this.distanceBetween = 150;
          this.equilibriumLength = equilibriumLength;
          let leftEndpoint = [-width2 / 2 + 25, 0];
          for (let i = 0; i < numBeads + 2; i++) {
            this.beads.push(
              new Bead(
                leftEndpoint[0] + i * this.distanceBetween,
                leftEndpoint[1],
                "bead" + i
              )
            );
          }
        }
        updateForces() {
          this.forces = {};
          for (let i = 0; i < this.beads.length - 1; i++) {
            if (i == 0) {
              this.forces[i] = [];
            }
            this.forces[i + 1] = [];
            let jointForce = new SpringForce(
              this.beads[i],
              this.beads[i + 1],
              this.equilibriumLength
            );
            this.forces[i].push(jointForce.forceOnBead1);
            this.forces[i + 1].push(jointForce.forceOnBead2);
          }
          for (let i = 1; i < this.beads.length - 1; i++) {
            let finalForce = new import_geometry.Vector(0, 0);
            for (let force of this.forces[i]) {
              finalForce = finalForce.add(force);
            }
            this.beads[i].force = finalForce;
          }
        }
        updateBeads() {
          for (let i = 1; i < this.beads.length - 1; i++) {
            this.beads[i].simulateStep();
          }
        }
        simulateStep() {
          this.updateForces();
          this.updateBeads();
        }
      };
      module.exports = {
        System: System2
      };
    }
  });

  // node_modules/d3/dist/d3.mjs
  var d3_exports = {};
  __export(d3_exports, {
    Adder: () => Adder,
    Delaunay: () => Delaunay,
    FormatSpecifier: () => FormatSpecifier,
    InternMap: () => InternMap,
    InternSet: () => InternSet,
    Node: () => Node$1,
    Path: () => Path,
    Voronoi: () => Voronoi,
    ZoomTransform: () => Transform,
    active: () => active,
    arc: () => arc,
    area: () => area4,
    areaRadial: () => areaRadial,
    ascending: () => ascending,
    autoType: () => autoType,
    axisBottom: () => axisBottom,
    axisLeft: () => axisLeft,
    axisRight: () => axisRight,
    axisTop: () => axisTop,
    bin: () => bin,
    bisect: () => bisectRight,
    bisectCenter: () => bisectCenter,
    bisectLeft: () => bisectLeft,
    bisectRight: () => bisectRight,
    bisector: () => bisector,
    blob: () => blob,
    blur: () => blur,
    blur2: () => blur2,
    blurImage: () => blurImage,
    brush: () => brush_default,
    brushSelection: () => brushSelection,
    brushX: () => brushX,
    brushY: () => brushY,
    buffer: () => buffer,
    chord: () => chord_default,
    chordDirected: () => chordDirected,
    chordTranspose: () => chordTranspose,
    cluster: () => cluster,
    color: () => color,
    contourDensity: () => density,
    contours: () => Contours,
    count: () => count,
    create: () => create,
    creator: () => creator,
    cross: () => cross,
    csv: () => csv2,
    csvFormat: () => csvFormat,
    csvFormatBody: () => csvFormatBody,
    csvFormatRow: () => csvFormatRow,
    csvFormatRows: () => csvFormatRows,
    csvFormatValue: () => csvFormatValue,
    csvParse: () => csvParse,
    csvParseRows: () => csvParseRows,
    cubehelix: () => cubehelix,
    cumsum: () => cumsum,
    curveBasis: () => basis2,
    curveBasisClosed: () => basisClosed2,
    curveBasisOpen: () => basisOpen,
    curveBumpX: () => bumpX,
    curveBumpY: () => bumpY,
    curveBundle: () => bundle,
    curveCardinal: () => cardinal,
    curveCardinalClosed: () => cardinalClosed,
    curveCardinalOpen: () => cardinalOpen,
    curveCatmullRom: () => catmullRom,
    curveCatmullRomClosed: () => catmullRomClosed,
    curveCatmullRomOpen: () => catmullRomOpen,
    curveLinear: () => curveLinear,
    curveLinearClosed: () => linearClosed,
    curveMonotoneX: () => monotoneX,
    curveMonotoneY: () => monotoneY,
    curveNatural: () => natural,
    curveStep: () => step,
    curveStepAfter: () => stepAfter,
    curveStepBefore: () => stepBefore,
    descending: () => descending,
    deviation: () => deviation,
    difference: () => difference,
    disjoint: () => disjoint,
    dispatch: () => dispatch,
    drag: () => drag,
    dragDisable: () => nodrag,
    dragEnable: () => yesdrag,
    dsv: () => dsv2,
    dsvFormat: () => dsv,
    easeBack: () => backInOut,
    easeBackIn: () => backIn,
    easeBackInOut: () => backInOut,
    easeBackOut: () => backOut,
    easeBounce: () => bounceOut,
    easeBounceIn: () => bounceIn,
    easeBounceInOut: () => bounceInOut,
    easeBounceOut: () => bounceOut,
    easeCircle: () => circleInOut,
    easeCircleIn: () => circleIn,
    easeCircleInOut: () => circleInOut,
    easeCircleOut: () => circleOut,
    easeCubic: () => cubicInOut,
    easeCubicIn: () => cubicIn,
    easeCubicInOut: () => cubicInOut,
    easeCubicOut: () => cubicOut,
    easeElastic: () => elasticOut,
    easeElasticIn: () => elasticIn,
    easeElasticInOut: () => elasticInOut,
    easeElasticOut: () => elasticOut,
    easeExp: () => expInOut,
    easeExpIn: () => expIn,
    easeExpInOut: () => expInOut,
    easeExpOut: () => expOut,
    easeLinear: () => linear2,
    easePoly: () => polyInOut,
    easePolyIn: () => polyIn,
    easePolyInOut: () => polyInOut,
    easePolyOut: () => polyOut,
    easeQuad: () => quadInOut,
    easeQuadIn: () => quadIn,
    easeQuadInOut: () => quadInOut,
    easeQuadOut: () => quadOut,
    easeSin: () => sinInOut,
    easeSinIn: () => sinIn,
    easeSinInOut: () => sinInOut,
    easeSinOut: () => sinOut,
    every: () => every,
    extent: () => extent,
    fcumsum: () => fcumsum,
    filter: () => filter,
    flatGroup: () => flatGroup,
    flatRollup: () => flatRollup,
    forceCenter: () => center2,
    forceCollide: () => collide,
    forceLink: () => link,
    forceManyBody: () => manyBody,
    forceRadial: () => radial,
    forceSimulation: () => simulation,
    forceX: () => x,
    forceY: () => y,
    format: () => format,
    formatDefaultLocale: () => defaultLocale,
    formatLocale: () => formatLocale,
    formatPrefix: () => formatPrefix,
    formatSpecifier: () => formatSpecifier,
    fsum: () => fsum,
    geoAlbers: () => albers,
    geoAlbersUsa: () => albersUsa,
    geoArea: () => area2,
    geoAzimuthalEqualArea: () => azimuthalEqualArea,
    geoAzimuthalEqualAreaRaw: () => azimuthalEqualAreaRaw,
    geoAzimuthalEquidistant: () => azimuthalEquidistant,
    geoAzimuthalEquidistantRaw: () => azimuthalEquidistantRaw,
    geoBounds: () => bounds,
    geoCentroid: () => centroid,
    geoCircle: () => circle,
    geoClipAntimeridian: () => clipAntimeridian,
    geoClipCircle: () => clipCircle,
    geoClipExtent: () => extent2,
    geoClipRectangle: () => clipRectangle,
    geoConicConformal: () => conicConformal,
    geoConicConformalRaw: () => conicConformalRaw,
    geoConicEqualArea: () => conicEqualArea,
    geoConicEqualAreaRaw: () => conicEqualAreaRaw,
    geoConicEquidistant: () => conicEquidistant,
    geoConicEquidistantRaw: () => conicEquidistantRaw,
    geoContains: () => contains2,
    geoDistance: () => distance,
    geoEqualEarth: () => equalEarth,
    geoEqualEarthRaw: () => equalEarthRaw,
    geoEquirectangular: () => equirectangular,
    geoEquirectangularRaw: () => equirectangularRaw,
    geoGnomonic: () => gnomonic,
    geoGnomonicRaw: () => gnomonicRaw,
    geoGraticule: () => graticule,
    geoGraticule10: () => graticule10,
    geoIdentity: () => identity5,
    geoInterpolate: () => interpolate2,
    geoLength: () => length2,
    geoMercator: () => mercator,
    geoMercatorRaw: () => mercatorRaw,
    geoNaturalEarth1: () => naturalEarth1,
    geoNaturalEarth1Raw: () => naturalEarth1Raw,
    geoOrthographic: () => orthographic,
    geoOrthographicRaw: () => orthographicRaw,
    geoPath: () => index3,
    geoProjection: () => projection,
    geoProjectionMutator: () => projectionMutator,
    geoRotation: () => rotation,
    geoStereographic: () => stereographic,
    geoStereographicRaw: () => stereographicRaw,
    geoStream: () => geoStream,
    geoTransform: () => transform,
    geoTransverseMercator: () => transverseMercator,
    geoTransverseMercatorRaw: () => transverseMercatorRaw,
    gray: () => gray,
    greatest: () => greatest,
    greatestIndex: () => greatestIndex,
    group: () => group,
    groupSort: () => groupSort,
    groups: () => groups,
    hcl: () => hcl,
    hierarchy: () => hierarchy,
    histogram: () => bin,
    hsl: () => hsl,
    html: () => html,
    image: () => image,
    index: () => index,
    indexes: () => indexes,
    interpolate: () => value,
    interpolateArray: () => array3,
    interpolateBasis: () => basis$1,
    interpolateBasisClosed: () => basisClosed,
    interpolateBlues: () => Blues,
    interpolateBrBG: () => BrBG,
    interpolateBuGn: () => BuGn,
    interpolateBuPu: () => BuPu,
    interpolateCividis: () => cividis,
    interpolateCool: () => cool,
    interpolateCubehelix: () => cubehelix_default,
    interpolateCubehelixDefault: () => cubehelix3,
    interpolateCubehelixLong: () => cubehelixLong,
    interpolateDate: () => date,
    interpolateDiscrete: () => discrete,
    interpolateGnBu: () => GnBu,
    interpolateGreens: () => Greens,
    interpolateGreys: () => Greys,
    interpolateHcl: () => hcl_default,
    interpolateHclLong: () => hclLong,
    interpolateHsl: () => hsl_default,
    interpolateHslLong: () => hslLong,
    interpolateHue: () => hue,
    interpolateInferno: () => inferno,
    interpolateLab: () => lab2,
    interpolateMagma: () => magma,
    interpolateNumber: () => number3,
    interpolateNumberArray: () => numberArray,
    interpolateObject: () => object,
    interpolateOrRd: () => OrRd,
    interpolateOranges: () => Oranges,
    interpolatePRGn: () => PRGn,
    interpolatePiYG: () => PiYG,
    interpolatePlasma: () => plasma,
    interpolatePuBu: () => PuBu,
    interpolatePuBuGn: () => PuBuGn,
    interpolatePuOr: () => PuOr,
    interpolatePuRd: () => PuRd,
    interpolatePurples: () => Purples,
    interpolateRainbow: () => rainbow,
    interpolateRdBu: () => RdBu,
    interpolateRdGy: () => RdGy,
    interpolateRdPu: () => RdPu,
    interpolateRdYlBu: () => RdYlBu,
    interpolateRdYlGn: () => RdYlGn,
    interpolateReds: () => Reds,
    interpolateRgb: () => rgb2,
    interpolateRgbBasis: () => rgbBasis,
    interpolateRgbBasisClosed: () => rgbBasisClosed,
    interpolateRound: () => round,
    interpolateSinebow: () => sinebow,
    interpolateSpectral: () => Spectral,
    interpolateString: () => string,
    interpolateTransformCss: () => interpolateTransformCss,
    interpolateTransformSvg: () => interpolateTransformSvg,
    interpolateTurbo: () => turbo,
    interpolateViridis: () => viridis,
    interpolateWarm: () => warm,
    interpolateYlGn: () => YlGn,
    interpolateYlGnBu: () => YlGnBu,
    interpolateYlOrBr: () => YlOrBr,
    interpolateYlOrRd: () => YlOrRd,
    interpolateZoom: () => zoom,
    interrupt: () => interrupt,
    intersection: () => intersection,
    interval: () => interval,
    isoFormat: () => formatIso,
    isoParse: () => parseIso,
    json: () => json,
    lab: () => lab,
    lch: () => lch,
    least: () => least,
    leastIndex: () => leastIndex,
    line: () => line,
    lineRadial: () => lineRadial_default,
    link: () => link3,
    linkHorizontal: () => linkHorizontal,
    linkRadial: () => linkRadial,
    linkVertical: () => linkVertical,
    local: () => local,
    map: () => map,
    matcher: () => matcher,
    max: () => max,
    maxIndex: () => maxIndex,
    mean: () => mean,
    median: () => median,
    medianIndex: () => medianIndex,
    merge: () => merge,
    min: () => min,
    minIndex: () => minIndex,
    mode: () => mode,
    namespace: () => namespace,
    namespaces: () => namespaces,
    nice: () => nice,
    now: () => now,
    pack: () => index$1,
    packEnclose: () => enclose,
    packSiblings: () => siblings,
    pairs: () => pairs,
    partition: () => partition,
    path: () => path,
    pathRound: () => pathRound,
    permute: () => permute,
    pie: () => pie,
    piecewise: () => piecewise,
    pointRadial: () => pointRadial,
    pointer: () => pointer,
    pointers: () => pointers,
    polygonArea: () => area3,
    polygonCentroid: () => centroid2,
    polygonContains: () => contains3,
    polygonHull: () => hull,
    polygonLength: () => length3,
    precisionFixed: () => precisionFixed,
    precisionPrefix: () => precisionPrefix,
    precisionRound: () => precisionRound,
    quadtree: () => quadtree,
    quantile: () => quantile,
    quantileIndex: () => quantileIndex,
    quantileSorted: () => quantileSorted,
    quantize: () => quantize,
    quickselect: () => quickselect,
    radialArea: () => areaRadial,
    radialLine: () => lineRadial_default,
    randomBates: () => bates,
    randomBernoulli: () => bernoulli,
    randomBeta: () => beta,
    randomBinomial: () => binomial,
    randomCauchy: () => cauchy,
    randomExponential: () => exponential2,
    randomGamma: () => gamma2,
    randomGeometric: () => geometric,
    randomInt: () => int,
    randomIrwinHall: () => irwinHall,
    randomLcg: () => lcg3,
    randomLogNormal: () => logNormal,
    randomLogistic: () => logistic,
    randomNormal: () => normal,
    randomPareto: () => pareto,
    randomPoisson: () => poisson,
    randomUniform: () => uniform,
    randomWeibull: () => weibull,
    range: () => range,
    rank: () => rank,
    reduce: () => reduce,
    reverse: () => reverse,
    rgb: () => rgb,
    ribbon: () => ribbon_default,
    ribbonArrow: () => ribbonArrow,
    rollup: () => rollup,
    rollups: () => rollups,
    scaleBand: () => band,
    scaleDiverging: () => diverging,
    scaleDivergingLog: () => divergingLog,
    scaleDivergingPow: () => divergingPow,
    scaleDivergingSqrt: () => divergingSqrt,
    scaleDivergingSymlog: () => divergingSymlog,
    scaleIdentity: () => identity6,
    scaleImplicit: () => implicit,
    scaleLinear: () => linear3,
    scaleLog: () => log2,
    scaleOrdinal: () => ordinal,
    scalePoint: () => point,
    scalePow: () => pow3,
    scaleQuantile: () => quantile2,
    scaleQuantize: () => quantize2,
    scaleRadial: () => radial2,
    scaleSequential: () => sequential,
    scaleSequentialLog: () => sequentialLog,
    scaleSequentialPow: () => sequentialPow,
    scaleSequentialQuantile: () => sequentialQuantile,
    scaleSequentialSqrt: () => sequentialSqrt,
    scaleSequentialSymlog: () => sequentialSymlog,
    scaleSqrt: () => sqrt2,
    scaleSymlog: () => symlog,
    scaleThreshold: () => threshold,
    scaleTime: () => time,
    scaleUtc: () => utcTime,
    scan: () => scan,
    schemeAccent: () => Accent,
    schemeBlues: () => scheme$5,
    schemeBrBG: () => scheme$q,
    schemeBuGn: () => scheme$h,
    schemeBuPu: () => scheme$g,
    schemeCategory10: () => category10,
    schemeDark2: () => Dark2,
    schemeGnBu: () => scheme$f,
    schemeGreens: () => scheme$4,
    schemeGreys: () => scheme$3,
    schemeObservable10: () => observable10,
    schemeOrRd: () => scheme$e,
    schemeOranges: () => scheme,
    schemePRGn: () => scheme$p,
    schemePaired: () => Paired,
    schemePastel1: () => Pastel1,
    schemePastel2: () => Pastel2,
    schemePiYG: () => scheme$o,
    schemePuBu: () => scheme$c,
    schemePuBuGn: () => scheme$d,
    schemePuOr: () => scheme$n,
    schemePuRd: () => scheme$b,
    schemePurples: () => scheme$2,
    schemeRdBu: () => scheme$m,
    schemeRdGy: () => scheme$l,
    schemeRdPu: () => scheme$a,
    schemeRdYlBu: () => scheme$k,
    schemeRdYlGn: () => scheme$j,
    schemeReds: () => scheme$1,
    schemeSet1: () => Set1,
    schemeSet2: () => Set2,
    schemeSet3: () => Set3,
    schemeSpectral: () => scheme$i,
    schemeTableau10: () => Tableau10,
    schemeYlGn: () => scheme$8,
    schemeYlGnBu: () => scheme$9,
    schemeYlOrBr: () => scheme$7,
    schemeYlOrRd: () => scheme$6,
    select: () => select,
    selectAll: () => selectAll,
    selection: () => selection,
    selector: () => selector,
    selectorAll: () => selectorAll,
    shuffle: () => shuffle,
    shuffler: () => shuffler,
    some: () => some,
    sort: () => sort,
    stack: () => stack,
    stackOffsetDiverging: () => diverging2,
    stackOffsetExpand: () => expand,
    stackOffsetNone: () => none$1,
    stackOffsetSilhouette: () => silhouette,
    stackOffsetWiggle: () => wiggle,
    stackOrderAppearance: () => appearance,
    stackOrderAscending: () => ascending4,
    stackOrderDescending: () => descending2,
    stackOrderInsideOut: () => insideOut,
    stackOrderNone: () => none2,
    stackOrderReverse: () => reverse2,
    stratify: () => stratify,
    style: () => styleValue,
    subset: () => subset,
    sum: () => sum,
    superset: () => superset,
    svg: () => svg,
    symbol: () => Symbol2,
    symbolAsterisk: () => asterisk,
    symbolCircle: () => circle2,
    symbolCross: () => cross3,
    symbolDiamond: () => diamond,
    symbolDiamond2: () => diamond2,
    symbolPlus: () => plus,
    symbolSquare: () => square2,
    symbolSquare2: () => square22,
    symbolStar: () => star,
    symbolTimes: () => times,
    symbolTriangle: () => triangle,
    symbolTriangle2: () => triangle2,
    symbolWye: () => wye,
    symbolX: () => times,
    symbols: () => symbolsFill,
    symbolsFill: () => symbolsFill,
    symbolsStroke: () => symbolsStroke,
    text: () => text,
    thresholdFreedmanDiaconis: () => thresholdFreedmanDiaconis,
    thresholdScott: () => thresholdScott,
    thresholdSturges: () => thresholdSturges,
    tickFormat: () => tickFormat,
    tickIncrement: () => tickIncrement,
    tickStep: () => tickStep,
    ticks: () => ticks,
    timeDay: () => timeDay,
    timeDays: () => timeDays,
    timeFormat: () => timeFormat,
    timeFormatDefaultLocale: () => defaultLocale2,
    timeFormatLocale: () => formatLocale2,
    timeFriday: () => timeFriday,
    timeFridays: () => timeFridays,
    timeHour: () => timeHour,
    timeHours: () => timeHours,
    timeInterval: () => timeInterval,
    timeMillisecond: () => millisecond,
    timeMilliseconds: () => milliseconds,
    timeMinute: () => timeMinute,
    timeMinutes: () => timeMinutes,
    timeMonday: () => timeMonday,
    timeMondays: () => timeMondays,
    timeMonth: () => timeMonth,
    timeMonths: () => timeMonths,
    timeParse: () => timeParse,
    timeSaturday: () => timeSaturday,
    timeSaturdays: () => timeSaturdays,
    timeSecond: () => second,
    timeSeconds: () => seconds,
    timeSunday: () => timeSunday,
    timeSundays: () => timeSundays,
    timeThursday: () => timeThursday,
    timeThursdays: () => timeThursdays,
    timeTickInterval: () => timeTickInterval,
    timeTicks: () => timeTicks,
    timeTuesday: () => timeTuesday,
    timeTuesdays: () => timeTuesdays,
    timeWednesday: () => timeWednesday,
    timeWednesdays: () => timeWednesdays,
    timeWeek: () => timeSunday,
    timeWeeks: () => timeSundays,
    timeYear: () => timeYear,
    timeYears: () => timeYears,
    timeout: () => timeout,
    timer: () => timer,
    timerFlush: () => timerFlush,
    transition: () => transition,
    transpose: () => transpose,
    tree: () => tree,
    treemap: () => index4,
    treemapBinary: () => binary,
    treemapDice: () => treemapDice,
    treemapResquarify: () => resquarify,
    treemapSlice: () => treemapSlice,
    treemapSliceDice: () => sliceDice,
    treemapSquarify: () => squarify,
    tsv: () => tsv2,
    tsvFormat: () => tsvFormat,
    tsvFormatBody: () => tsvFormatBody,
    tsvFormatRow: () => tsvFormatRow,
    tsvFormatRows: () => tsvFormatRows,
    tsvFormatValue: () => tsvFormatValue,
    tsvParse: () => tsvParse,
    tsvParseRows: () => tsvParseRows,
    union: () => union,
    unixDay: () => unixDay,
    unixDays: () => unixDays,
    utcDay: () => utcDay,
    utcDays: () => utcDays,
    utcFormat: () => utcFormat,
    utcFriday: () => utcFriday,
    utcFridays: () => utcFridays,
    utcHour: () => utcHour,
    utcHours: () => utcHours,
    utcMillisecond: () => millisecond,
    utcMilliseconds: () => milliseconds,
    utcMinute: () => utcMinute,
    utcMinutes: () => utcMinutes,
    utcMonday: () => utcMonday,
    utcMondays: () => utcMondays,
    utcMonth: () => utcMonth,
    utcMonths: () => utcMonths,
    utcParse: () => utcParse,
    utcSaturday: () => utcSaturday,
    utcSaturdays: () => utcSaturdays,
    utcSecond: () => second,
    utcSeconds: () => seconds,
    utcSunday: () => utcSunday,
    utcSundays: () => utcSundays,
    utcThursday: () => utcThursday,
    utcThursdays: () => utcThursdays,
    utcTickInterval: () => utcTickInterval,
    utcTicks: () => utcTicks,
    utcTuesday: () => utcTuesday,
    utcTuesdays: () => utcTuesdays,
    utcWednesday: () => utcWednesday,
    utcWednesdays: () => utcWednesdays,
    utcWeek: () => utcSunday,
    utcWeeks: () => utcSundays,
    utcYear: () => utcYear,
    utcYears: () => utcYears,
    variance: () => variance,
    version: () => version,
    window: () => defaultView,
    xml: () => xml,
    zip: () => zip,
    zoom: () => zoom2,
    zoomIdentity: () => identity8,
    zoomTransform: () => transform2
  });

  // node_modules/d3-array/dist/d3-array.mjs
  function ascending(a4, b) {
    return a4 == null || b == null ? NaN : a4 < b ? -1 : a4 > b ? 1 : a4 >= b ? 0 : NaN;
  }
  function descending(a4, b) {
    return a4 == null || b == null ? NaN : b < a4 ? -1 : b > a4 ? 1 : b >= a4 ? 0 : NaN;
  }
  function bisector(f) {
    let compare1, compare2, delta;
    if (f.length !== 2) {
      compare1 = ascending;
      compare2 = (d, x3) => ascending(f(d), x3);
      delta = (d, x3) => f(d) - x3;
    } else {
      compare1 = f === ascending || f === descending ? f : zero;
      compare2 = f;
      delta = f;
    }
    function left2(a4, x3, lo = 0, hi = a4.length) {
      if (lo < hi) {
        if (compare1(x3, x3) !== 0) return hi;
        do {
          const mid = lo + hi >>> 1;
          if (compare2(a4[mid], x3) < 0) lo = mid + 1;
          else hi = mid;
        } while (lo < hi);
      }
      return lo;
    }
    function right2(a4, x3, lo = 0, hi = a4.length) {
      if (lo < hi) {
        if (compare1(x3, x3) !== 0) return hi;
        do {
          const mid = lo + hi >>> 1;
          if (compare2(a4[mid], x3) <= 0) lo = mid + 1;
          else hi = mid;
        } while (lo < hi);
      }
      return lo;
    }
    function center3(a4, x3, lo = 0, hi = a4.length) {
      const i = left2(a4, x3, lo, hi - 1);
      return i > lo && delta(a4[i - 1], x3) > -delta(a4[i], x3) ? i - 1 : i;
    }
    return { left: left2, center: center3, right: right2 };
  }
  function zero() {
    return 0;
  }
  function number(x3) {
    return x3 === null ? NaN : +x3;
  }
  function* numbers(values, valueof) {
    if (valueof === void 0) {
      for (let value2 of values) {
        if (value2 != null && (value2 = +value2) >= value2) {
          yield value2;
        }
      }
    } else {
      let index5 = -1;
      for (let value2 of values) {
        if ((value2 = valueof(value2, ++index5, values)) != null && (value2 = +value2) >= value2) {
          yield value2;
        }
      }
    }
  }
  var ascendingBisect = bisector(ascending);
  var bisectRight = ascendingBisect.right;
  var bisectLeft = ascendingBisect.left;
  var bisectCenter = bisector(number).center;
  function blur(values, r) {
    if (!((r = +r) >= 0)) throw new RangeError("invalid r");
    let length4 = values.length;
    if (!((length4 = Math.floor(length4)) >= 0)) throw new RangeError("invalid length");
    if (!length4 || !r) return values;
    const blur3 = blurf(r);
    const temp = values.slice();
    blur3(values, temp, 0, length4, 1);
    blur3(temp, values, 0, length4, 1);
    blur3(values, temp, 0, length4, 1);
    return values;
  }
  var blur2 = Blur2(blurf);
  var blurImage = Blur2(blurfImage);
  function Blur2(blur3) {
    return function(data, rx, ry = rx) {
      if (!((rx = +rx) >= 0)) throw new RangeError("invalid rx");
      if (!((ry = +ry) >= 0)) throw new RangeError("invalid ry");
      let { data: values, width: width2, height: height2 } = data;
      if (!((width2 = Math.floor(width2)) >= 0)) throw new RangeError("invalid width");
      if (!((height2 = Math.floor(height2 !== void 0 ? height2 : values.length / width2)) >= 0)) throw new RangeError("invalid height");
      if (!width2 || !height2 || !rx && !ry) return data;
      const blurx = rx && blur3(rx);
      const blury = ry && blur3(ry);
      const temp = values.slice();
      if (blurx && blury) {
        blurh(blurx, temp, values, width2, height2);
        blurh(blurx, values, temp, width2, height2);
        blurh(blurx, temp, values, width2, height2);
        blurv(blury, values, temp, width2, height2);
        blurv(blury, temp, values, width2, height2);
        blurv(blury, values, temp, width2, height2);
      } else if (blurx) {
        blurh(blurx, values, temp, width2, height2);
        blurh(blurx, temp, values, width2, height2);
        blurh(blurx, values, temp, width2, height2);
      } else if (blury) {
        blurv(blury, values, temp, width2, height2);
        blurv(blury, temp, values, width2, height2);
        blurv(blury, values, temp, width2, height2);
      }
      return data;
    };
  }
  function blurh(blur3, T, S, w, h) {
    for (let y3 = 0, n = w * h; y3 < n; ) {
      blur3(T, S, y3, y3 += w, 1);
    }
  }
  function blurv(blur3, T, S, w, h) {
    for (let x3 = 0, n = w * h; x3 < w; ++x3) {
      blur3(T, S, x3, x3 + n, w);
    }
  }
  function blurfImage(radius) {
    const blur3 = blurf(radius);
    return (T, S, start2, stop, step2) => {
      start2 <<= 2, stop <<= 2, step2 <<= 2;
      blur3(T, S, start2 + 0, stop + 0, step2);
      blur3(T, S, start2 + 1, stop + 1, step2);
      blur3(T, S, start2 + 2, stop + 2, step2);
      blur3(T, S, start2 + 3, stop + 3, step2);
    };
  }
  function blurf(radius) {
    const radius0 = Math.floor(radius);
    if (radius0 === radius) return bluri(radius);
    const t = radius - radius0;
    const w = 2 * radius + 1;
    return (T, S, start2, stop, step2) => {
      if (!((stop -= step2) >= start2)) return;
      let sum4 = radius0 * S[start2];
      const s0 = step2 * radius0;
      const s1 = s0 + step2;
      for (let i = start2, j = start2 + s0; i < j; i += step2) {
        sum4 += S[Math.min(stop, i)];
      }
      for (let i = start2, j = stop; i <= j; i += step2) {
        sum4 += S[Math.min(stop, i + s0)];
        T[i] = (sum4 + t * (S[Math.max(start2, i - s1)] + S[Math.min(stop, i + s1)])) / w;
        sum4 -= S[Math.max(start2, i - s0)];
      }
    };
  }
  function bluri(radius) {
    const w = 2 * radius + 1;
    return (T, S, start2, stop, step2) => {
      if (!((stop -= step2) >= start2)) return;
      let sum4 = radius * S[start2];
      const s2 = step2 * radius;
      for (let i = start2, j = start2 + s2; i < j; i += step2) {
        sum4 += S[Math.min(stop, i)];
      }
      for (let i = start2, j = stop; i <= j; i += step2) {
        sum4 += S[Math.min(stop, i + s2)];
        T[i] = sum4 / w;
        sum4 -= S[Math.max(start2, i - s2)];
      }
    };
  }
  function count(values, valueof) {
    let count3 = 0;
    if (valueof === void 0) {
      for (let value2 of values) {
        if (value2 != null && (value2 = +value2) >= value2) {
          ++count3;
        }
      }
    } else {
      let index5 = -1;
      for (let value2 of values) {
        if ((value2 = valueof(value2, ++index5, values)) != null && (value2 = +value2) >= value2) {
          ++count3;
        }
      }
    }
    return count3;
  }
  function length$1(array7) {
    return array7.length | 0;
  }
  function empty(length4) {
    return !(length4 > 0);
  }
  function arrayify(values) {
    return typeof values !== "object" || "length" in values ? values : Array.from(values);
  }
  function reducer(reduce2) {
    return (values) => reduce2(...values);
  }
  function cross(...values) {
    const reduce2 = typeof values[values.length - 1] === "function" && reducer(values.pop());
    values = values.map(arrayify);
    const lengths = values.map(length$1);
    const j = values.length - 1;
    const index5 = new Array(j + 1).fill(0);
    const product = [];
    if (j < 0 || lengths.some(empty)) return product;
    while (true) {
      product.push(index5.map((j2, i2) => values[i2][j2]));
      let i = j;
      while (++index5[i] === lengths[i]) {
        if (i === 0) return reduce2 ? product.map(reduce2) : product;
        index5[i--] = 0;
      }
    }
  }
  function cumsum(values, valueof) {
    var sum4 = 0, index5 = 0;
    return Float64Array.from(values, valueof === void 0 ? (v) => sum4 += +v || 0 : (v) => sum4 += +valueof(v, index5++, values) || 0);
  }
  function variance(values, valueof) {
    let count3 = 0;
    let delta;
    let mean2 = 0;
    let sum4 = 0;
    if (valueof === void 0) {
      for (let value2 of values) {
        if (value2 != null && (value2 = +value2) >= value2) {
          delta = value2 - mean2;
          mean2 += delta / ++count3;
          sum4 += delta * (value2 - mean2);
        }
      }
    } else {
      let index5 = -1;
      for (let value2 of values) {
        if ((value2 = valueof(value2, ++index5, values)) != null && (value2 = +value2) >= value2) {
          delta = value2 - mean2;
          mean2 += delta / ++count3;
          sum4 += delta * (value2 - mean2);
        }
      }
    }
    if (count3 > 1) return sum4 / (count3 - 1);
  }
  function deviation(values, valueof) {
    const v = variance(values, valueof);
    return v ? Math.sqrt(v) : v;
  }
  function extent(values, valueof) {
    let min4;
    let max5;
    if (valueof === void 0) {
      for (const value2 of values) {
        if (value2 != null) {
          if (min4 === void 0) {
            if (value2 >= value2) min4 = max5 = value2;
          } else {
            if (min4 > value2) min4 = value2;
            if (max5 < value2) max5 = value2;
          }
        }
      }
    } else {
      let index5 = -1;
      for (let value2 of values) {
        if ((value2 = valueof(value2, ++index5, values)) != null) {
          if (min4 === void 0) {
            if (value2 >= value2) min4 = max5 = value2;
          } else {
            if (min4 > value2) min4 = value2;
            if (max5 < value2) max5 = value2;
          }
        }
      }
    }
    return [min4, max5];
  }
  var Adder = class {
    constructor() {
      this._partials = new Float64Array(32);
      this._n = 0;
    }
    add(x3) {
      const p = this._partials;
      let i = 0;
      for (let j = 0; j < this._n && j < 32; j++) {
        const y3 = p[j], hi = x3 + y3, lo = Math.abs(x3) < Math.abs(y3) ? x3 - (hi - y3) : y3 - (hi - x3);
        if (lo) p[i++] = lo;
        x3 = hi;
      }
      p[i] = x3;
      this._n = i + 1;
      return this;
    }
    valueOf() {
      const p = this._partials;
      let n = this._n, x3, y3, lo, hi = 0;
      if (n > 0) {
        hi = p[--n];
        while (n > 0) {
          x3 = hi;
          y3 = p[--n];
          hi = x3 + y3;
          lo = y3 - (hi - x3);
          if (lo) break;
        }
        if (n > 0 && (lo < 0 && p[n - 1] < 0 || lo > 0 && p[n - 1] > 0)) {
          y3 = lo * 2;
          x3 = hi + y3;
          if (y3 == x3 - hi) hi = x3;
        }
      }
      return hi;
    }
  };
  function fsum(values, valueof) {
    const adder = new Adder();
    if (valueof === void 0) {
      for (let value2 of values) {
        if (value2 = +value2) {
          adder.add(value2);
        }
      }
    } else {
      let index5 = -1;
      for (let value2 of values) {
        if (value2 = +valueof(value2, ++index5, values)) {
          adder.add(value2);
        }
      }
    }
    return +adder;
  }
  function fcumsum(values, valueof) {
    const adder = new Adder();
    let index5 = -1;
    return Float64Array.from(
      values,
      valueof === void 0 ? (v) => adder.add(+v || 0) : (v) => adder.add(+valueof(v, ++index5, values) || 0)
    );
  }
  var InternMap = class extends Map {
    constructor(entries, key = keyof) {
      super();
      Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: key } });
      if (entries != null) for (const [key2, value2] of entries) this.set(key2, value2);
    }
    get(key) {
      return super.get(intern_get(this, key));
    }
    has(key) {
      return super.has(intern_get(this, key));
    }
    set(key, value2) {
      return super.set(intern_set(this, key), value2);
    }
    delete(key) {
      return super.delete(intern_delete(this, key));
    }
  };
  var InternSet = class extends Set {
    constructor(values, key = keyof) {
      super();
      Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: key } });
      if (values != null) for (const value2 of values) this.add(value2);
    }
    has(value2) {
      return super.has(intern_get(this, value2));
    }
    add(value2) {
      return super.add(intern_set(this, value2));
    }
    delete(value2) {
      return super.delete(intern_delete(this, value2));
    }
  };
  function intern_get({ _intern, _key }, value2) {
    const key = _key(value2);
    return _intern.has(key) ? _intern.get(key) : value2;
  }
  function intern_set({ _intern, _key }, value2) {
    const key = _key(value2);
    if (_intern.has(key)) return _intern.get(key);
    _intern.set(key, value2);
    return value2;
  }
  function intern_delete({ _intern, _key }, value2) {
    const key = _key(value2);
    if (_intern.has(key)) {
      value2 = _intern.get(key);
      _intern.delete(key);
    }
    return value2;
  }
  function keyof(value2) {
    return value2 !== null && typeof value2 === "object" ? value2.valueOf() : value2;
  }
  function identity(x3) {
    return x3;
  }
  function group(values, ...keys) {
    return nest(values, identity, identity, keys);
  }
  function groups(values, ...keys) {
    return nest(values, Array.from, identity, keys);
  }
  function flatten$1(groups2, keys) {
    for (let i = 1, n = keys.length; i < n; ++i) {
      groups2 = groups2.flatMap((g) => g.pop().map(([key, value2]) => [...g, key, value2]));
    }
    return groups2;
  }
  function flatGroup(values, ...keys) {
    return flatten$1(groups(values, ...keys), keys);
  }
  function flatRollup(values, reduce2, ...keys) {
    return flatten$1(rollups(values, reduce2, ...keys), keys);
  }
  function rollup(values, reduce2, ...keys) {
    return nest(values, identity, reduce2, keys);
  }
  function rollups(values, reduce2, ...keys) {
    return nest(values, Array.from, reduce2, keys);
  }
  function index(values, ...keys) {
    return nest(values, identity, unique, keys);
  }
  function indexes(values, ...keys) {
    return nest(values, Array.from, unique, keys);
  }
  function unique(values) {
    if (values.length !== 1) throw new Error("duplicate key");
    return values[0];
  }
  function nest(values, map3, reduce2, keys) {
    return (function regroup(values2, i) {
      if (i >= keys.length) return reduce2(values2);
      const groups2 = new InternMap();
      const keyof2 = keys[i++];
      let index5 = -1;
      for (const value2 of values2) {
        const key = keyof2(value2, ++index5, values2);
        const group2 = groups2.get(key);
        if (group2) group2.push(value2);
        else groups2.set(key, [value2]);
      }
      for (const [key, values3] of groups2) {
        groups2.set(key, regroup(values3, i));
      }
      return map3(groups2);
    })(values, 0);
  }
  function permute(source, keys) {
    return Array.from(keys, (key) => source[key]);
  }
  function sort(values, ...F) {
    if (typeof values[Symbol.iterator] !== "function") throw new TypeError("values is not iterable");
    values = Array.from(values);
    let [f] = F;
    if (f && f.length !== 2 || F.length > 1) {
      const index5 = Uint32Array.from(values, (d, i) => i);
      if (F.length > 1) {
        F = F.map((f2) => values.map(f2));
        index5.sort((i, j) => {
          for (const f2 of F) {
            const c5 = ascendingDefined(f2[i], f2[j]);
            if (c5) return c5;
          }
        });
      } else {
        f = values.map(f);
        index5.sort((i, j) => ascendingDefined(f[i], f[j]));
      }
      return permute(values, index5);
    }
    return values.sort(compareDefined(f));
  }
  function compareDefined(compare = ascending) {
    if (compare === ascending) return ascendingDefined;
    if (typeof compare !== "function") throw new TypeError("compare is not a function");
    return (a4, b) => {
      const x3 = compare(a4, b);
      if (x3 || x3 === 0) return x3;
      return (compare(b, b) === 0) - (compare(a4, a4) === 0);
    };
  }
  function ascendingDefined(a4, b) {
    return (a4 == null || !(a4 >= a4)) - (b == null || !(b >= b)) || (a4 < b ? -1 : a4 > b ? 1 : 0);
  }
  function groupSort(values, reduce2, key) {
    return (reduce2.length !== 2 ? sort(rollup(values, reduce2, key), (([ak, av], [bk, bv]) => ascending(av, bv) || ascending(ak, bk))) : sort(group(values, key), (([ak, av], [bk, bv]) => reduce2(av, bv) || ascending(ak, bk)))).map(([key2]) => key2);
  }
  var array = Array.prototype;
  var slice = array.slice;
  function constant(x3) {
    return () => x3;
  }
  var e10 = Math.sqrt(50);
  var e5 = Math.sqrt(10);
  var e2 = Math.sqrt(2);
  function tickSpec(start2, stop, count3) {
    const step2 = (stop - start2) / Math.max(0, count3), power = Math.floor(Math.log10(step2)), error = step2 / Math.pow(10, power), factor = error >= e10 ? 10 : error >= e5 ? 5 : error >= e2 ? 2 : 1;
    let i1, i2, inc2;
    if (power < 0) {
      inc2 = Math.pow(10, -power) / factor;
      i1 = Math.round(start2 * inc2);
      i2 = Math.round(stop * inc2);
      if (i1 / inc2 < start2) ++i1;
      if (i2 / inc2 > stop) --i2;
      inc2 = -inc2;
    } else {
      inc2 = Math.pow(10, power) * factor;
      i1 = Math.round(start2 / inc2);
      i2 = Math.round(stop / inc2);
      if (i1 * inc2 < start2) ++i1;
      if (i2 * inc2 > stop) --i2;
    }
    if (i2 < i1 && 0.5 <= count3 && count3 < 2) return tickSpec(start2, stop, count3 * 2);
    return [i1, i2, inc2];
  }
  function ticks(start2, stop, count3) {
    stop = +stop, start2 = +start2, count3 = +count3;
    if (!(count3 > 0)) return [];
    if (start2 === stop) return [start2];
    const reverse3 = stop < start2, [i1, i2, inc2] = reverse3 ? tickSpec(stop, start2, count3) : tickSpec(start2, stop, count3);
    if (!(i2 >= i1)) return [];
    const n = i2 - i1 + 1, ticks2 = new Array(n);
    if (reverse3) {
      if (inc2 < 0) for (let i = 0; i < n; ++i) ticks2[i] = (i2 - i) / -inc2;
      else for (let i = 0; i < n; ++i) ticks2[i] = (i2 - i) * inc2;
    } else {
      if (inc2 < 0) for (let i = 0; i < n; ++i) ticks2[i] = (i1 + i) / -inc2;
      else for (let i = 0; i < n; ++i) ticks2[i] = (i1 + i) * inc2;
    }
    return ticks2;
  }
  function tickIncrement(start2, stop, count3) {
    stop = +stop, start2 = +start2, count3 = +count3;
    return tickSpec(start2, stop, count3)[2];
  }
  function tickStep(start2, stop, count3) {
    stop = +stop, start2 = +start2, count3 = +count3;
    const reverse3 = stop < start2, inc2 = reverse3 ? tickIncrement(stop, start2, count3) : tickIncrement(start2, stop, count3);
    return (reverse3 ? -1 : 1) * (inc2 < 0 ? 1 / -inc2 : inc2);
  }
  function nice(start2, stop, count3) {
    let prestep;
    while (true) {
      const step2 = tickIncrement(start2, stop, count3);
      if (step2 === prestep || step2 === 0 || !isFinite(step2)) {
        return [start2, stop];
      } else if (step2 > 0) {
        const i = Math.ceil(start2 / step2);
        const j = Math.floor(stop / step2);
        start2 = (i - (i * step2 > start2)) * step2;
        stop = (j + (j * step2 < stop)) * step2;
      } else if (step2 < 0) {
        const s2 = -step2;
        const i = Math.ceil(start2 * s2);
        const j = Math.floor(stop * s2);
        start2 = (i - (i / s2 > start2)) / s2;
        stop = (j + (j / s2 < stop)) / s2;
      }
      prestep = step2;
    }
  }
  function thresholdSturges(values) {
    return Math.max(1, Math.ceil(Math.log(count(values)) / Math.LN2) + 1);
  }
  function bin() {
    var value2 = identity, domain = extent, threshold2 = thresholdSturges;
    function histogram(data) {
      if (!Array.isArray(data)) data = Array.from(data);
      var i, n = data.length, x3, step2, values = new Array(n);
      for (i = 0; i < n; ++i) {
        values[i] = value2(data[i], i, data);
      }
      var xz = domain(values), x02 = xz[0], x12 = xz[1], tz = threshold2(values, x02, x12);
      if (!Array.isArray(tz)) {
        const max5 = x12, tn = +tz;
        if (domain === extent) [x02, x12] = nice(x02, x12, tn);
        tz = ticks(x02, x12, tn);
        if (tz[0] <= x02) step2 = tickIncrement(x02, x12, tn);
        if (tz[tz.length - 1] >= x12) {
          if (max5 >= x12 && domain === extent) {
            const step3 = tickIncrement(x02, x12, tn);
            if (isFinite(step3)) {
              if (step3 > 0) {
                x12 = (Math.floor(x12 / step3) + 1) * step3;
              } else if (step3 < 0) {
                x12 = (Math.ceil(x12 * -step3) + 1) / -step3;
              }
            }
          } else {
            tz.pop();
          }
        }
      }
      var m3 = tz.length, a4 = 0, b = m3;
      while (tz[a4] <= x02) ++a4;
      while (tz[b - 1] > x12) --b;
      if (a4 || b < m3) tz = tz.slice(a4, b), m3 = b - a4;
      var bins = new Array(m3 + 1), bin2;
      for (i = 0; i <= m3; ++i) {
        bin2 = bins[i] = [];
        bin2.x0 = i > 0 ? tz[i - 1] : x02;
        bin2.x1 = i < m3 ? tz[i] : x12;
      }
      if (isFinite(step2)) {
        if (step2 > 0) {
          for (i = 0; i < n; ++i) {
            if ((x3 = values[i]) != null && x02 <= x3 && x3 <= x12) {
              bins[Math.min(m3, Math.floor((x3 - x02) / step2))].push(data[i]);
            }
          }
        } else if (step2 < 0) {
          for (i = 0; i < n; ++i) {
            if ((x3 = values[i]) != null && x02 <= x3 && x3 <= x12) {
              const j = Math.floor((x02 - x3) * step2);
              bins[Math.min(m3, j + (tz[j] <= x3))].push(data[i]);
            }
          }
        }
      } else {
        for (i = 0; i < n; ++i) {
          if ((x3 = values[i]) != null && x02 <= x3 && x3 <= x12) {
            bins[bisectRight(tz, x3, 0, m3)].push(data[i]);
          }
        }
      }
      return bins;
    }
    histogram.value = function(_) {
      return arguments.length ? (value2 = typeof _ === "function" ? _ : constant(_), histogram) : value2;
    };
    histogram.domain = function(_) {
      return arguments.length ? (domain = typeof _ === "function" ? _ : constant([_[0], _[1]]), histogram) : domain;
    };
    histogram.thresholds = function(_) {
      return arguments.length ? (threshold2 = typeof _ === "function" ? _ : constant(Array.isArray(_) ? slice.call(_) : _), histogram) : threshold2;
    };
    return histogram;
  }
  function max(values, valueof) {
    let max5;
    if (valueof === void 0) {
      for (const value2 of values) {
        if (value2 != null && (max5 < value2 || max5 === void 0 && value2 >= value2)) {
          max5 = value2;
        }
      }
    } else {
      let index5 = -1;
      for (let value2 of values) {
        if ((value2 = valueof(value2, ++index5, values)) != null && (max5 < value2 || max5 === void 0 && value2 >= value2)) {
          max5 = value2;
        }
      }
    }
    return max5;
  }
  function maxIndex(values, valueof) {
    let max5;
    let maxIndex2 = -1;
    let index5 = -1;
    if (valueof === void 0) {
      for (const value2 of values) {
        ++index5;
        if (value2 != null && (max5 < value2 || max5 === void 0 && value2 >= value2)) {
          max5 = value2, maxIndex2 = index5;
        }
      }
    } else {
      for (let value2 of values) {
        if ((value2 = valueof(value2, ++index5, values)) != null && (max5 < value2 || max5 === void 0 && value2 >= value2)) {
          max5 = value2, maxIndex2 = index5;
        }
      }
    }
    return maxIndex2;
  }
  function min(values, valueof) {
    let min4;
    if (valueof === void 0) {
      for (const value2 of values) {
        if (value2 != null && (min4 > value2 || min4 === void 0 && value2 >= value2)) {
          min4 = value2;
        }
      }
    } else {
      let index5 = -1;
      for (let value2 of values) {
        if ((value2 = valueof(value2, ++index5, values)) != null && (min4 > value2 || min4 === void 0 && value2 >= value2)) {
          min4 = value2;
        }
      }
    }
    return min4;
  }
  function minIndex(values, valueof) {
    let min4;
    let minIndex2 = -1;
    let index5 = -1;
    if (valueof === void 0) {
      for (const value2 of values) {
        ++index5;
        if (value2 != null && (min4 > value2 || min4 === void 0 && value2 >= value2)) {
          min4 = value2, minIndex2 = index5;
        }
      }
    } else {
      for (let value2 of values) {
        if ((value2 = valueof(value2, ++index5, values)) != null && (min4 > value2 || min4 === void 0 && value2 >= value2)) {
          min4 = value2, minIndex2 = index5;
        }
      }
    }
    return minIndex2;
  }
  function quickselect(array7, k2, left2 = 0, right2 = Infinity, compare) {
    k2 = Math.floor(k2);
    left2 = Math.floor(Math.max(0, left2));
    right2 = Math.floor(Math.min(array7.length - 1, right2));
    if (!(left2 <= k2 && k2 <= right2)) return array7;
    compare = compare === void 0 ? ascendingDefined : compareDefined(compare);
    while (right2 > left2) {
      if (right2 - left2 > 600) {
        const n = right2 - left2 + 1;
        const m3 = k2 - left2 + 1;
        const z = Math.log(n);
        const s2 = 0.5 * Math.exp(2 * z / 3);
        const sd = 0.5 * Math.sqrt(z * s2 * (n - s2) / n) * (m3 - n / 2 < 0 ? -1 : 1);
        const newLeft = Math.max(left2, Math.floor(k2 - m3 * s2 / n + sd));
        const newRight = Math.min(right2, Math.floor(k2 + (n - m3) * s2 / n + sd));
        quickselect(array7, k2, newLeft, newRight, compare);
      }
      const t = array7[k2];
      let i = left2;
      let j = right2;
      swap(array7, left2, k2);
      if (compare(array7[right2], t) > 0) swap(array7, left2, right2);
      while (i < j) {
        swap(array7, i, j), ++i, --j;
        while (compare(array7[i], t) < 0) ++i;
        while (compare(array7[j], t) > 0) --j;
      }
      if (compare(array7[left2], t) === 0) swap(array7, left2, j);
      else ++j, swap(array7, j, right2);
      if (j <= k2) left2 = j + 1;
      if (k2 <= j) right2 = j - 1;
    }
    return array7;
  }
  function swap(array7, i, j) {
    const t = array7[i];
    array7[i] = array7[j];
    array7[j] = t;
  }
  function greatest(values, compare = ascending) {
    let max5;
    let defined = false;
    if (compare.length === 1) {
      let maxValue;
      for (const element of values) {
        const value2 = compare(element);
        if (defined ? ascending(value2, maxValue) > 0 : ascending(value2, value2) === 0) {
          max5 = element;
          maxValue = value2;
          defined = true;
        }
      }
    } else {
      for (const value2 of values) {
        if (defined ? compare(value2, max5) > 0 : compare(value2, value2) === 0) {
          max5 = value2;
          defined = true;
        }
      }
    }
    return max5;
  }
  function quantile(values, p, valueof) {
    values = Float64Array.from(numbers(values, valueof));
    if (!(n = values.length) || isNaN(p = +p)) return;
    if (p <= 0 || n < 2) return min(values);
    if (p >= 1) return max(values);
    var n, i = (n - 1) * p, i0 = Math.floor(i), value0 = max(quickselect(values, i0).subarray(0, i0 + 1)), value1 = min(values.subarray(i0 + 1));
    return value0 + (value1 - value0) * (i - i0);
  }
  function quantileSorted(values, p, valueof = number) {
    if (!(n = values.length) || isNaN(p = +p)) return;
    if (p <= 0 || n < 2) return +valueof(values[0], 0, values);
    if (p >= 1) return +valueof(values[n - 1], n - 1, values);
    var n, i = (n - 1) * p, i0 = Math.floor(i), value0 = +valueof(values[i0], i0, values), value1 = +valueof(values[i0 + 1], i0 + 1, values);
    return value0 + (value1 - value0) * (i - i0);
  }
  function quantileIndex(values, p, valueof = number) {
    if (isNaN(p = +p)) return;
    numbers2 = Float64Array.from(values, (_, i2) => number(valueof(values[i2], i2, values)));
    if (p <= 0) return minIndex(numbers2);
    if (p >= 1) return maxIndex(numbers2);
    var numbers2, index5 = Uint32Array.from(values, (_, i2) => i2), j = numbers2.length - 1, i = Math.floor(j * p);
    quickselect(index5, i, 0, j, (i2, j2) => ascendingDefined(numbers2[i2], numbers2[j2]));
    i = greatest(index5.subarray(0, i + 1), (i2) => numbers2[i2]);
    return i >= 0 ? i : -1;
  }
  function thresholdFreedmanDiaconis(values, min4, max5) {
    const c5 = count(values), d = quantile(values, 0.75) - quantile(values, 0.25);
    return c5 && d ? Math.ceil((max5 - min4) / (2 * d * Math.pow(c5, -1 / 3))) : 1;
  }
  function thresholdScott(values, min4, max5) {
    const c5 = count(values), d = deviation(values);
    return c5 && d ? Math.ceil((max5 - min4) * Math.cbrt(c5) / (3.49 * d)) : 1;
  }
  function mean(values, valueof) {
    let count3 = 0;
    let sum4 = 0;
    if (valueof === void 0) {
      for (let value2 of values) {
        if (value2 != null && (value2 = +value2) >= value2) {
          ++count3, sum4 += value2;
        }
      }
    } else {
      let index5 = -1;
      for (let value2 of values) {
        if ((value2 = valueof(value2, ++index5, values)) != null && (value2 = +value2) >= value2) {
          ++count3, sum4 += value2;
        }
      }
    }
    if (count3) return sum4 / count3;
  }
  function median(values, valueof) {
    return quantile(values, 0.5, valueof);
  }
  function medianIndex(values, valueof) {
    return quantileIndex(values, 0.5, valueof);
  }
  function* flatten(arrays) {
    for (const array7 of arrays) {
      yield* __yieldStar(array7);
    }
  }
  function merge(arrays) {
    return Array.from(flatten(arrays));
  }
  function mode(values, valueof) {
    const counts = new InternMap();
    if (valueof === void 0) {
      for (let value2 of values) {
        if (value2 != null && value2 >= value2) {
          counts.set(value2, (counts.get(value2) || 0) + 1);
        }
      }
    } else {
      let index5 = -1;
      for (let value2 of values) {
        if ((value2 = valueof(value2, ++index5, values)) != null && value2 >= value2) {
          counts.set(value2, (counts.get(value2) || 0) + 1);
        }
      }
    }
    let modeValue;
    let modeCount = 0;
    for (const [value2, count3] of counts) {
      if (count3 > modeCount) {
        modeCount = count3;
        modeValue = value2;
      }
    }
    return modeValue;
  }
  function pairs(values, pairof = pair) {
    const pairs2 = [];
    let previous;
    let first = false;
    for (const value2 of values) {
      if (first) pairs2.push(pairof(previous, value2));
      previous = value2;
      first = true;
    }
    return pairs2;
  }
  function pair(a4, b) {
    return [a4, b];
  }
  function range(start2, stop, step2) {
    start2 = +start2, stop = +stop, step2 = (n = arguments.length) < 2 ? (stop = start2, start2 = 0, 1) : n < 3 ? 1 : +step2;
    var i = -1, n = Math.max(0, Math.ceil((stop - start2) / step2)) | 0, range4 = new Array(n);
    while (++i < n) {
      range4[i] = start2 + i * step2;
    }
    return range4;
  }
  function rank(values, valueof = ascending) {
    if (typeof values[Symbol.iterator] !== "function") throw new TypeError("values is not iterable");
    let V = Array.from(values);
    const R = new Float64Array(V.length);
    if (valueof.length !== 2) V = V.map(valueof), valueof = ascending;
    const compareIndex = (i, j) => valueof(V[i], V[j]);
    let k2, r;
    values = Uint32Array.from(V, (_, i) => i);
    values.sort(valueof === ascending ? (i, j) => ascendingDefined(V[i], V[j]) : compareDefined(compareIndex));
    values.forEach((j, i) => {
      const c5 = compareIndex(j, k2 === void 0 ? j : k2);
      if (c5 >= 0) {
        if (k2 === void 0 || c5 > 0) k2 = j, r = i;
        R[j] = r;
      } else {
        R[j] = NaN;
      }
    });
    return R;
  }
  function least(values, compare = ascending) {
    let min4;
    let defined = false;
    if (compare.length === 1) {
      let minValue;
      for (const element of values) {
        const value2 = compare(element);
        if (defined ? ascending(value2, minValue) < 0 : ascending(value2, value2) === 0) {
          min4 = element;
          minValue = value2;
          defined = true;
        }
      }
    } else {
      for (const value2 of values) {
        if (defined ? compare(value2, min4) < 0 : compare(value2, value2) === 0) {
          min4 = value2;
          defined = true;
        }
      }
    }
    return min4;
  }
  function leastIndex(values, compare = ascending) {
    if (compare.length === 1) return minIndex(values, compare);
    let minValue;
    let min4 = -1;
    let index5 = -1;
    for (const value2 of values) {
      ++index5;
      if (min4 < 0 ? compare(value2, value2) === 0 : compare(value2, minValue) < 0) {
        minValue = value2;
        min4 = index5;
      }
    }
    return min4;
  }
  function greatestIndex(values, compare = ascending) {
    if (compare.length === 1) return maxIndex(values, compare);
    let maxValue;
    let max5 = -1;
    let index5 = -1;
    for (const value2 of values) {
      ++index5;
      if (max5 < 0 ? compare(value2, value2) === 0 : compare(value2, maxValue) > 0) {
        maxValue = value2;
        max5 = index5;
      }
    }
    return max5;
  }
  function scan(values, compare) {
    const index5 = leastIndex(values, compare);
    return index5 < 0 ? void 0 : index5;
  }
  var shuffle = shuffler(Math.random);
  function shuffler(random) {
    return function shuffle3(array7, i0 = 0, i1 = array7.length) {
      let m3 = i1 - (i0 = +i0);
      while (m3) {
        const i = random() * m3-- | 0, t = array7[m3 + i0];
        array7[m3 + i0] = array7[i + i0];
        array7[i + i0] = t;
      }
      return array7;
    };
  }
  function sum(values, valueof) {
    let sum4 = 0;
    if (valueof === void 0) {
      for (let value2 of values) {
        if (value2 = +value2) {
          sum4 += value2;
        }
      }
    } else {
      let index5 = -1;
      for (let value2 of values) {
        if (value2 = +valueof(value2, ++index5, values)) {
          sum4 += value2;
        }
      }
    }
    return sum4;
  }
  function transpose(matrix) {
    if (!(n = matrix.length)) return [];
    for (var i = -1, m3 = min(matrix, length), transpose2 = new Array(m3); ++i < m3; ) {
      for (var j = -1, n, row = transpose2[i] = new Array(n); ++j < n; ) {
        row[j] = matrix[j][i];
      }
    }
    return transpose2;
  }
  function length(d) {
    return d.length;
  }
  function zip() {
    return transpose(arguments);
  }
  function every(values, test) {
    if (typeof test !== "function") throw new TypeError("test is not a function");
    let index5 = -1;
    for (const value2 of values) {
      if (!test(value2, ++index5, values)) {
        return false;
      }
    }
    return true;
  }
  function some(values, test) {
    if (typeof test !== "function") throw new TypeError("test is not a function");
    let index5 = -1;
    for (const value2 of values) {
      if (test(value2, ++index5, values)) {
        return true;
      }
    }
    return false;
  }
  function filter(values, test) {
    if (typeof test !== "function") throw new TypeError("test is not a function");
    const array7 = [];
    let index5 = -1;
    for (const value2 of values) {
      if (test(value2, ++index5, values)) {
        array7.push(value2);
      }
    }
    return array7;
  }
  function map(values, mapper) {
    if (typeof values[Symbol.iterator] !== "function") throw new TypeError("values is not iterable");
    if (typeof mapper !== "function") throw new TypeError("mapper is not a function");
    return Array.from(values, (value2, index5) => mapper(value2, index5, values));
  }
  function reduce(values, reducer2, value2) {
    if (typeof reducer2 !== "function") throw new TypeError("reducer is not a function");
    const iterator = values[Symbol.iterator]();
    let done, next, index5 = -1;
    if (arguments.length < 3) {
      ({ done, value: value2 } = iterator.next());
      if (done) return;
      ++index5;
    }
    while ({ done, value: next } = iterator.next(), !done) {
      value2 = reducer2(value2, next, ++index5, values);
    }
    return value2;
  }
  function reverse(values) {
    if (typeof values[Symbol.iterator] !== "function") throw new TypeError("values is not iterable");
    return Array.from(values).reverse();
  }
  function difference(values, ...others) {
    values = new InternSet(values);
    for (const other of others) {
      for (const value2 of other) {
        values.delete(value2);
      }
    }
    return values;
  }
  function disjoint(values, other) {
    const iterator = other[Symbol.iterator](), set4 = new InternSet();
    for (const v of values) {
      if (set4.has(v)) return false;
      let value2, done;
      while ({ value: value2, done } = iterator.next()) {
        if (done) break;
        if (Object.is(v, value2)) return false;
        set4.add(value2);
      }
    }
    return true;
  }
  function intersection(values, ...others) {
    values = new InternSet(values);
    others = others.map(set);
    out: for (const value2 of values) {
      for (const other of others) {
        if (!other.has(value2)) {
          values.delete(value2);
          continue out;
        }
      }
    }
    return values;
  }
  function set(values) {
    return values instanceof InternSet ? values : new InternSet(values);
  }
  function superset(values, other) {
    const iterator = values[Symbol.iterator](), set4 = /* @__PURE__ */ new Set();
    for (const o of other) {
      const io = intern(o);
      if (set4.has(io)) continue;
      let value2, done;
      while ({ value: value2, done } = iterator.next()) {
        if (done) return false;
        const ivalue = intern(value2);
        set4.add(ivalue);
        if (Object.is(io, ivalue)) break;
      }
    }
    return true;
  }
  function intern(value2) {
    return value2 !== null && typeof value2 === "object" ? value2.valueOf() : value2;
  }
  function subset(values, other) {
    return superset(other, values);
  }
  function union(...others) {
    const set4 = new InternSet();
    for (const other of others) {
      for (const o of other) {
        set4.add(o);
      }
    }
    return set4;
  }

  // node_modules/d3-axis/dist/d3-axis.mjs
  function identity2(x3) {
    return x3;
  }
  var top = 1;
  var right = 2;
  var bottom = 3;
  var left = 4;
  var epsilon = 1e-6;
  function translateX(x3) {
    return "translate(" + x3 + ",0)";
  }
  function translateY(y3) {
    return "translate(0," + y3 + ")";
  }
  function number2(scale) {
    return (d) => +scale(d);
  }
  function center(scale, offset) {
    offset = Math.max(0, scale.bandwidth() - offset * 2) / 2;
    if (scale.round()) offset = Math.round(offset);
    return (d) => +scale(d) + offset;
  }
  function entering() {
    return !this.__axis;
  }
  function axis(orient, scale) {
    var tickArguments = [], tickValues = null, tickFormat2 = null, tickSizeInner = 6, tickSizeOuter = 6, tickPadding = 3, offset = typeof window !== "undefined" && window.devicePixelRatio > 1 ? 0 : 0.5, k2 = orient === top || orient === left ? -1 : 1, x3 = orient === left || orient === right ? "x" : "y", transform3 = orient === top || orient === bottom ? translateX : translateY;
    function axis2(context) {
      var values = tickValues == null ? scale.ticks ? scale.ticks.apply(scale, tickArguments) : scale.domain() : tickValues, format2 = tickFormat2 == null ? scale.tickFormat ? scale.tickFormat.apply(scale, tickArguments) : identity2 : tickFormat2, spacing = Math.max(tickSizeInner, 0) + tickPadding, range4 = scale.range(), range0 = +range4[0] + offset, range1 = +range4[range4.length - 1] + offset, position = (scale.bandwidth ? center : number2)(scale.copy(), offset), selection2 = context.selection ? context.selection() : context, path2 = selection2.selectAll(".domain").data([null]), tick = selection2.selectAll(".tick").data(values, scale).order(), tickExit = tick.exit(), tickEnter = tick.enter().append("g").attr("class", "tick"), line2 = tick.select("line"), text2 = tick.select("text");
      path2 = path2.merge(path2.enter().insert("path", ".tick").attr("class", "domain").attr("stroke", "currentColor"));
      tick = tick.merge(tickEnter);
      line2 = line2.merge(tickEnter.append("line").attr("stroke", "currentColor").attr(x3 + "2", k2 * tickSizeInner));
      text2 = text2.merge(tickEnter.append("text").attr("fill", "currentColor").attr(x3, k2 * spacing).attr("dy", orient === top ? "0em" : orient === bottom ? "0.71em" : "0.32em"));
      if (context !== selection2) {
        path2 = path2.transition(context);
        tick = tick.transition(context);
        line2 = line2.transition(context);
        text2 = text2.transition(context);
        tickExit = tickExit.transition(context).attr("opacity", epsilon).attr("transform", function(d) {
          return isFinite(d = position(d)) ? transform3(d + offset) : this.getAttribute("transform");
        });
        tickEnter.attr("opacity", epsilon).attr("transform", function(d) {
          var p = this.parentNode.__axis;
          return transform3((p && isFinite(p = p(d)) ? p : position(d)) + offset);
        });
      }
      tickExit.remove();
      path2.attr("d", orient === left || orient === right ? tickSizeOuter ? "M" + k2 * tickSizeOuter + "," + range0 + "H" + offset + "V" + range1 + "H" + k2 * tickSizeOuter : "M" + offset + "," + range0 + "V" + range1 : tickSizeOuter ? "M" + range0 + "," + k2 * tickSizeOuter + "V" + offset + "H" + range1 + "V" + k2 * tickSizeOuter : "M" + range0 + "," + offset + "H" + range1);
      tick.attr("opacity", 1).attr("transform", function(d) {
        return transform3(position(d) + offset);
      });
      line2.attr(x3 + "2", k2 * tickSizeInner);
      text2.attr(x3, k2 * spacing).text(format2);
      selection2.filter(entering).attr("fill", "none").attr("font-size", 10).attr("font-family", "sans-serif").attr("text-anchor", orient === right ? "start" : orient === left ? "end" : "middle");
      selection2.each(function() {
        this.__axis = position;
      });
    }
    axis2.scale = function(_) {
      return arguments.length ? (scale = _, axis2) : scale;
    };
    axis2.ticks = function() {
      return tickArguments = Array.from(arguments), axis2;
    };
    axis2.tickArguments = function(_) {
      return arguments.length ? (tickArguments = _ == null ? [] : Array.from(_), axis2) : tickArguments.slice();
    };
    axis2.tickValues = function(_) {
      return arguments.length ? (tickValues = _ == null ? null : Array.from(_), axis2) : tickValues && tickValues.slice();
    };
    axis2.tickFormat = function(_) {
      return arguments.length ? (tickFormat2 = _, axis2) : tickFormat2;
    };
    axis2.tickSize = function(_) {
      return arguments.length ? (tickSizeInner = tickSizeOuter = +_, axis2) : tickSizeInner;
    };
    axis2.tickSizeInner = function(_) {
      return arguments.length ? (tickSizeInner = +_, axis2) : tickSizeInner;
    };
    axis2.tickSizeOuter = function(_) {
      return arguments.length ? (tickSizeOuter = +_, axis2) : tickSizeOuter;
    };
    axis2.tickPadding = function(_) {
      return arguments.length ? (tickPadding = +_, axis2) : tickPadding;
    };
    axis2.offset = function(_) {
      return arguments.length ? (offset = +_, axis2) : offset;
    };
    return axis2;
  }
  function axisTop(scale) {
    return axis(top, scale);
  }
  function axisRight(scale) {
    return axis(right, scale);
  }
  function axisBottom(scale) {
    return axis(bottom, scale);
  }
  function axisLeft(scale) {
    return axis(left, scale);
  }

  // node_modules/d3-dispatch/dist/d3-dispatch.mjs
  var noop = { value: () => {
  } };
  function dispatch() {
    for (var i = 0, n = arguments.length, _ = {}, t; i < n; ++i) {
      if (!(t = arguments[i] + "") || t in _ || /[\s.]/.test(t)) throw new Error("illegal type: " + t);
      _[t] = [];
    }
    return new Dispatch(_);
  }
  function Dispatch(_) {
    this._ = _;
  }
  function parseTypenames(typenames, types) {
    return typenames.trim().split(/^|\s+/).map(function(t) {
      var name = "", i = t.indexOf(".");
      if (i >= 0) name = t.slice(i + 1), t = t.slice(0, i);
      if (t && !types.hasOwnProperty(t)) throw new Error("unknown type: " + t);
      return { type: t, name };
    });
  }
  Dispatch.prototype = dispatch.prototype = {
    constructor: Dispatch,
    on: function(typename, callback) {
      var _ = this._, T = parseTypenames(typename + "", _), t, i = -1, n = T.length;
      if (arguments.length < 2) {
        while (++i < n) if ((t = (typename = T[i]).type) && (t = get(_[t], typename.name))) return t;
        return;
      }
      if (callback != null && typeof callback !== "function") throw new Error("invalid callback: " + callback);
      while (++i < n) {
        if (t = (typename = T[i]).type) _[t] = set2(_[t], typename.name, callback);
        else if (callback == null) for (t in _) _[t] = set2(_[t], typename.name, null);
      }
      return this;
    },
    copy: function() {
      var copy2 = {}, _ = this._;
      for (var t in _) copy2[t] = _[t].slice();
      return new Dispatch(copy2);
    },
    call: function(type2, that) {
      if ((n = arguments.length - 2) > 0) for (var args = new Array(n), i = 0, n, t; i < n; ++i) args[i] = arguments[i + 2];
      if (!this._.hasOwnProperty(type2)) throw new Error("unknown type: " + type2);
      for (t = this._[type2], i = 0, n = t.length; i < n; ++i) t[i].value.apply(that, args);
    },
    apply: function(type2, that, args) {
      if (!this._.hasOwnProperty(type2)) throw new Error("unknown type: " + type2);
      for (var t = this._[type2], i = 0, n = t.length; i < n; ++i) t[i].value.apply(that, args);
    }
  };
  function get(type2, name) {
    for (var i = 0, n = type2.length, c5; i < n; ++i) {
      if ((c5 = type2[i]).name === name) {
        return c5.value;
      }
    }
  }
  function set2(type2, name, callback) {
    for (var i = 0, n = type2.length; i < n; ++i) {
      if (type2[i].name === name) {
        type2[i] = noop, type2 = type2.slice(0, i).concat(type2.slice(i + 1));
        break;
      }
    }
    if (callback != null) type2.push({ name, value: callback });
    return type2;
  }

  // node_modules/d3-selection/dist/d3-selection.mjs
  var xhtml = "http://www.w3.org/1999/xhtml";
  var namespaces = {
    svg: "http://www.w3.org/2000/svg",
    xhtml,
    xlink: "http://www.w3.org/1999/xlink",
    xml: "http://www.w3.org/XML/1998/namespace",
    xmlns: "http://www.w3.org/2000/xmlns/"
  };
  function namespace(name) {
    var prefix = name += "", i = prefix.indexOf(":");
    if (i >= 0 && (prefix = name.slice(0, i)) !== "xmlns") name = name.slice(i + 1);
    return namespaces.hasOwnProperty(prefix) ? { space: namespaces[prefix], local: name } : name;
  }
  function creatorInherit(name) {
    return function() {
      var document2 = this.ownerDocument, uri = this.namespaceURI;
      return uri === xhtml && document2.documentElement.namespaceURI === xhtml ? document2.createElement(name) : document2.createElementNS(uri, name);
    };
  }
  function creatorFixed(fullname) {
    return function() {
      return this.ownerDocument.createElementNS(fullname.space, fullname.local);
    };
  }
  function creator(name) {
    var fullname = namespace(name);
    return (fullname.local ? creatorFixed : creatorInherit)(fullname);
  }
  function none() {
  }
  function selector(selector2) {
    return selector2 == null ? none : function() {
      return this.querySelector(selector2);
    };
  }
  function selection_select(select2) {
    if (typeof select2 !== "function") select2 = selector(select2);
    for (var groups2 = this._groups, m3 = groups2.length, subgroups = new Array(m3), j = 0; j < m3; ++j) {
      for (var group2 = groups2[j], n = group2.length, subgroup = subgroups[j] = new Array(n), node, subnode, i = 0; i < n; ++i) {
        if ((node = group2[i]) && (subnode = select2.call(node, node.__data__, i, group2))) {
          if ("__data__" in node) subnode.__data__ = node.__data__;
          subgroup[i] = subnode;
        }
      }
    }
    return new Selection(subgroups, this._parents);
  }
  function array2(x3) {
    return x3 == null ? [] : Array.isArray(x3) ? x3 : Array.from(x3);
  }
  function empty2() {
    return [];
  }
  function selectorAll(selector2) {
    return selector2 == null ? empty2 : function() {
      return this.querySelectorAll(selector2);
    };
  }
  function arrayAll(select2) {
    return function() {
      return array2(select2.apply(this, arguments));
    };
  }
  function selection_selectAll(select2) {
    if (typeof select2 === "function") select2 = arrayAll(select2);
    else select2 = selectorAll(select2);
    for (var groups2 = this._groups, m3 = groups2.length, subgroups = [], parents = [], j = 0; j < m3; ++j) {
      for (var group2 = groups2[j], n = group2.length, node, i = 0; i < n; ++i) {
        if (node = group2[i]) {
          subgroups.push(select2.call(node, node.__data__, i, group2));
          parents.push(node);
        }
      }
    }
    return new Selection(subgroups, parents);
  }
  function matcher(selector2) {
    return function() {
      return this.matches(selector2);
    };
  }
  function childMatcher(selector2) {
    return function(node) {
      return node.matches(selector2);
    };
  }
  var find = Array.prototype.find;
  function childFind(match) {
    return function() {
      return find.call(this.children, match);
    };
  }
  function childFirst() {
    return this.firstElementChild;
  }
  function selection_selectChild(match) {
    return this.select(match == null ? childFirst : childFind(typeof match === "function" ? match : childMatcher(match)));
  }
  var filter2 = Array.prototype.filter;
  function children() {
    return Array.from(this.children);
  }
  function childrenFilter(match) {
    return function() {
      return filter2.call(this.children, match);
    };
  }
  function selection_selectChildren(match) {
    return this.selectAll(match == null ? children : childrenFilter(typeof match === "function" ? match : childMatcher(match)));
  }
  function selection_filter(match) {
    if (typeof match !== "function") match = matcher(match);
    for (var groups2 = this._groups, m3 = groups2.length, subgroups = new Array(m3), j = 0; j < m3; ++j) {
      for (var group2 = groups2[j], n = group2.length, subgroup = subgroups[j] = [], node, i = 0; i < n; ++i) {
        if ((node = group2[i]) && match.call(node, node.__data__, i, group2)) {
          subgroup.push(node);
        }
      }
    }
    return new Selection(subgroups, this._parents);
  }
  function sparse(update) {
    return new Array(update.length);
  }
  function selection_enter() {
    return new Selection(this._enter || this._groups.map(sparse), this._parents);
  }
  function EnterNode(parent, datum2) {
    this.ownerDocument = parent.ownerDocument;
    this.namespaceURI = parent.namespaceURI;
    this._next = null;
    this._parent = parent;
    this.__data__ = datum2;
  }
  EnterNode.prototype = {
    constructor: EnterNode,
    appendChild: function(child) {
      return this._parent.insertBefore(child, this._next);
    },
    insertBefore: function(child, next) {
      return this._parent.insertBefore(child, next);
    },
    querySelector: function(selector2) {
      return this._parent.querySelector(selector2);
    },
    querySelectorAll: function(selector2) {
      return this._parent.querySelectorAll(selector2);
    }
  };
  function constant2(x3) {
    return function() {
      return x3;
    };
  }
  function bindIndex(parent, group2, enter, update, exit, data) {
    var i = 0, node, groupLength = group2.length, dataLength = data.length;
    for (; i < dataLength; ++i) {
      if (node = group2[i]) {
        node.__data__ = data[i];
        update[i] = node;
      } else {
        enter[i] = new EnterNode(parent, data[i]);
      }
    }
    for (; i < groupLength; ++i) {
      if (node = group2[i]) {
        exit[i] = node;
      }
    }
  }
  function bindKey(parent, group2, enter, update, exit, data, key) {
    var i, node, nodeByKeyValue = /* @__PURE__ */ new Map(), groupLength = group2.length, dataLength = data.length, keyValues = new Array(groupLength), keyValue;
    for (i = 0; i < groupLength; ++i) {
      if (node = group2[i]) {
        keyValues[i] = keyValue = key.call(node, node.__data__, i, group2) + "";
        if (nodeByKeyValue.has(keyValue)) {
          exit[i] = node;
        } else {
          nodeByKeyValue.set(keyValue, node);
        }
      }
    }
    for (i = 0; i < dataLength; ++i) {
      keyValue = key.call(parent, data[i], i, data) + "";
      if (node = nodeByKeyValue.get(keyValue)) {
        update[i] = node;
        node.__data__ = data[i];
        nodeByKeyValue.delete(keyValue);
      } else {
        enter[i] = new EnterNode(parent, data[i]);
      }
    }
    for (i = 0; i < groupLength; ++i) {
      if ((node = group2[i]) && nodeByKeyValue.get(keyValues[i]) === node) {
        exit[i] = node;
      }
    }
  }
  function datum(node) {
    return node.__data__;
  }
  function selection_data(value2, key) {
    if (!arguments.length) return Array.from(this, datum);
    var bind = key ? bindKey : bindIndex, parents = this._parents, groups2 = this._groups;
    if (typeof value2 !== "function") value2 = constant2(value2);
    for (var m3 = groups2.length, update = new Array(m3), enter = new Array(m3), exit = new Array(m3), j = 0; j < m3; ++j) {
      var parent = parents[j], group2 = groups2[j], groupLength = group2.length, data = arraylike(value2.call(parent, parent && parent.__data__, j, parents)), dataLength = data.length, enterGroup = enter[j] = new Array(dataLength), updateGroup = update[j] = new Array(dataLength), exitGroup = exit[j] = new Array(groupLength);
      bind(parent, group2, enterGroup, updateGroup, exitGroup, data, key);
      for (var i0 = 0, i1 = 0, previous, next; i0 < dataLength; ++i0) {
        if (previous = enterGroup[i0]) {
          if (i0 >= i1) i1 = i0 + 1;
          while (!(next = updateGroup[i1]) && ++i1 < dataLength) ;
          previous._next = next || null;
        }
      }
    }
    update = new Selection(update, parents);
    update._enter = enter;
    update._exit = exit;
    return update;
  }
  function arraylike(data) {
    return typeof data === "object" && "length" in data ? data : Array.from(data);
  }
  function selection_exit() {
    return new Selection(this._exit || this._groups.map(sparse), this._parents);
  }
  function selection_join(onenter, onupdate, onexit) {
    var enter = this.enter(), update = this, exit = this.exit();
    if (typeof onenter === "function") {
      enter = onenter(enter);
      if (enter) enter = enter.selection();
    } else {
      enter = enter.append(onenter + "");
    }
    if (onupdate != null) {
      update = onupdate(update);
      if (update) update = update.selection();
    }
    if (onexit == null) exit.remove();
    else onexit(exit);
    return enter && update ? enter.merge(update).order() : update;
  }
  function selection_merge(context) {
    var selection2 = context.selection ? context.selection() : context;
    for (var groups0 = this._groups, groups1 = selection2._groups, m0 = groups0.length, m1 = groups1.length, m3 = Math.min(m0, m1), merges = new Array(m0), j = 0; j < m3; ++j) {
      for (var group0 = groups0[j], group1 = groups1[j], n = group0.length, merge2 = merges[j] = new Array(n), node, i = 0; i < n; ++i) {
        if (node = group0[i] || group1[i]) {
          merge2[i] = node;
        }
      }
    }
    for (; j < m0; ++j) {
      merges[j] = groups0[j];
    }
    return new Selection(merges, this._parents);
  }
  function selection_order() {
    for (var groups2 = this._groups, j = -1, m3 = groups2.length; ++j < m3; ) {
      for (var group2 = groups2[j], i = group2.length - 1, next = group2[i], node; --i >= 0; ) {
        if (node = group2[i]) {
          if (next && node.compareDocumentPosition(next) ^ 4) next.parentNode.insertBefore(node, next);
          next = node;
        }
      }
    }
    return this;
  }
  function selection_sort(compare) {
    if (!compare) compare = ascending2;
    function compareNode(a4, b) {
      return a4 && b ? compare(a4.__data__, b.__data__) : !a4 - !b;
    }
    for (var groups2 = this._groups, m3 = groups2.length, sortgroups = new Array(m3), j = 0; j < m3; ++j) {
      for (var group2 = groups2[j], n = group2.length, sortgroup = sortgroups[j] = new Array(n), node, i = 0; i < n; ++i) {
        if (node = group2[i]) {
          sortgroup[i] = node;
        }
      }
      sortgroup.sort(compareNode);
    }
    return new Selection(sortgroups, this._parents).order();
  }
  function ascending2(a4, b) {
    return a4 < b ? -1 : a4 > b ? 1 : a4 >= b ? 0 : NaN;
  }
  function selection_call() {
    var callback = arguments[0];
    arguments[0] = this;
    callback.apply(null, arguments);
    return this;
  }
  function selection_nodes() {
    return Array.from(this);
  }
  function selection_node() {
    for (var groups2 = this._groups, j = 0, m3 = groups2.length; j < m3; ++j) {
      for (var group2 = groups2[j], i = 0, n = group2.length; i < n; ++i) {
        var node = group2[i];
        if (node) return node;
      }
    }
    return null;
  }
  function selection_size() {
    let size = 0;
    for (const node of this) ++size;
    return size;
  }
  function selection_empty() {
    return !this.node();
  }
  function selection_each(callback) {
    for (var groups2 = this._groups, j = 0, m3 = groups2.length; j < m3; ++j) {
      for (var group2 = groups2[j], i = 0, n = group2.length, node; i < n; ++i) {
        if (node = group2[i]) callback.call(node, node.__data__, i, group2);
      }
    }
    return this;
  }
  function attrRemove(name) {
    return function() {
      this.removeAttribute(name);
    };
  }
  function attrRemoveNS(fullname) {
    return function() {
      this.removeAttributeNS(fullname.space, fullname.local);
    };
  }
  function attrConstant(name, value2) {
    return function() {
      this.setAttribute(name, value2);
    };
  }
  function attrConstantNS(fullname, value2) {
    return function() {
      this.setAttributeNS(fullname.space, fullname.local, value2);
    };
  }
  function attrFunction(name, value2) {
    return function() {
      var v = value2.apply(this, arguments);
      if (v == null) this.removeAttribute(name);
      else this.setAttribute(name, v);
    };
  }
  function attrFunctionNS(fullname, value2) {
    return function() {
      var v = value2.apply(this, arguments);
      if (v == null) this.removeAttributeNS(fullname.space, fullname.local);
      else this.setAttributeNS(fullname.space, fullname.local, v);
    };
  }
  function selection_attr(name, value2) {
    var fullname = namespace(name);
    if (arguments.length < 2) {
      var node = this.node();
      return fullname.local ? node.getAttributeNS(fullname.space, fullname.local) : node.getAttribute(fullname);
    }
    return this.each((value2 == null ? fullname.local ? attrRemoveNS : attrRemove : typeof value2 === "function" ? fullname.local ? attrFunctionNS : attrFunction : fullname.local ? attrConstantNS : attrConstant)(fullname, value2));
  }
  function defaultView(node) {
    return node.ownerDocument && node.ownerDocument.defaultView || node.document && node || node.defaultView;
  }
  function styleRemove(name) {
    return function() {
      this.style.removeProperty(name);
    };
  }
  function styleConstant(name, value2, priority) {
    return function() {
      this.style.setProperty(name, value2, priority);
    };
  }
  function styleFunction(name, value2, priority) {
    return function() {
      var v = value2.apply(this, arguments);
      if (v == null) this.style.removeProperty(name);
      else this.style.setProperty(name, v, priority);
    };
  }
  function selection_style(name, value2, priority) {
    return arguments.length > 1 ? this.each((value2 == null ? styleRemove : typeof value2 === "function" ? styleFunction : styleConstant)(name, value2, priority == null ? "" : priority)) : styleValue(this.node(), name);
  }
  function styleValue(node, name) {
    return node.style.getPropertyValue(name) || defaultView(node).getComputedStyle(node, null).getPropertyValue(name);
  }
  function propertyRemove(name) {
    return function() {
      delete this[name];
    };
  }
  function propertyConstant(name, value2) {
    return function() {
      this[name] = value2;
    };
  }
  function propertyFunction(name, value2) {
    return function() {
      var v = value2.apply(this, arguments);
      if (v == null) delete this[name];
      else this[name] = v;
    };
  }
  function selection_property(name, value2) {
    return arguments.length > 1 ? this.each((value2 == null ? propertyRemove : typeof value2 === "function" ? propertyFunction : propertyConstant)(name, value2)) : this.node()[name];
  }
  function classArray(string2) {
    return string2.trim().split(/^|\s+/);
  }
  function classList(node) {
    return node.classList || new ClassList(node);
  }
  function ClassList(node) {
    this._node = node;
    this._names = classArray(node.getAttribute("class") || "");
  }
  ClassList.prototype = {
    add: function(name) {
      var i = this._names.indexOf(name);
      if (i < 0) {
        this._names.push(name);
        this._node.setAttribute("class", this._names.join(" "));
      }
    },
    remove: function(name) {
      var i = this._names.indexOf(name);
      if (i >= 0) {
        this._names.splice(i, 1);
        this._node.setAttribute("class", this._names.join(" "));
      }
    },
    contains: function(name) {
      return this._names.indexOf(name) >= 0;
    }
  };
  function classedAdd(node, names) {
    var list = classList(node), i = -1, n = names.length;
    while (++i < n) list.add(names[i]);
  }
  function classedRemove(node, names) {
    var list = classList(node), i = -1, n = names.length;
    while (++i < n) list.remove(names[i]);
  }
  function classedTrue(names) {
    return function() {
      classedAdd(this, names);
    };
  }
  function classedFalse(names) {
    return function() {
      classedRemove(this, names);
    };
  }
  function classedFunction(names, value2) {
    return function() {
      (value2.apply(this, arguments) ? classedAdd : classedRemove)(this, names);
    };
  }
  function selection_classed(name, value2) {
    var names = classArray(name + "");
    if (arguments.length < 2) {
      var list = classList(this.node()), i = -1, n = names.length;
      while (++i < n) if (!list.contains(names[i])) return false;
      return true;
    }
    return this.each((typeof value2 === "function" ? classedFunction : value2 ? classedTrue : classedFalse)(names, value2));
  }
  function textRemove() {
    this.textContent = "";
  }
  function textConstant(value2) {
    return function() {
      this.textContent = value2;
    };
  }
  function textFunction(value2) {
    return function() {
      var v = value2.apply(this, arguments);
      this.textContent = v == null ? "" : v;
    };
  }
  function selection_text(value2) {
    return arguments.length ? this.each(value2 == null ? textRemove : (typeof value2 === "function" ? textFunction : textConstant)(value2)) : this.node().textContent;
  }
  function htmlRemove() {
    this.innerHTML = "";
  }
  function htmlConstant(value2) {
    return function() {
      this.innerHTML = value2;
    };
  }
  function htmlFunction(value2) {
    return function() {
      var v = value2.apply(this, arguments);
      this.innerHTML = v == null ? "" : v;
    };
  }
  function selection_html(value2) {
    return arguments.length ? this.each(value2 == null ? htmlRemove : (typeof value2 === "function" ? htmlFunction : htmlConstant)(value2)) : this.node().innerHTML;
  }
  function raise() {
    if (this.nextSibling) this.parentNode.appendChild(this);
  }
  function selection_raise() {
    return this.each(raise);
  }
  function lower() {
    if (this.previousSibling) this.parentNode.insertBefore(this, this.parentNode.firstChild);
  }
  function selection_lower() {
    return this.each(lower);
  }
  function selection_append(name) {
    var create3 = typeof name === "function" ? name : creator(name);
    return this.select(function() {
      return this.appendChild(create3.apply(this, arguments));
    });
  }
  function constantNull() {
    return null;
  }
  function selection_insert(name, before) {
    var create3 = typeof name === "function" ? name : creator(name), select2 = before == null ? constantNull : typeof before === "function" ? before : selector(before);
    return this.select(function() {
      return this.insertBefore(create3.apply(this, arguments), select2.apply(this, arguments) || null);
    });
  }
  function remove() {
    var parent = this.parentNode;
    if (parent) parent.removeChild(this);
  }
  function selection_remove() {
    return this.each(remove);
  }
  function selection_cloneShallow() {
    var clone = this.cloneNode(false), parent = this.parentNode;
    return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
  }
  function selection_cloneDeep() {
    var clone = this.cloneNode(true), parent = this.parentNode;
    return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
  }
  function selection_clone(deep) {
    return this.select(deep ? selection_cloneDeep : selection_cloneShallow);
  }
  function selection_datum(value2) {
    return arguments.length ? this.property("__data__", value2) : this.node().__data__;
  }
  function contextListener(listener) {
    return function(event) {
      listener.call(this, event, this.__data__);
    };
  }
  function parseTypenames2(typenames) {
    return typenames.trim().split(/^|\s+/).map(function(t) {
      var name = "", i = t.indexOf(".");
      if (i >= 0) name = t.slice(i + 1), t = t.slice(0, i);
      return { type: t, name };
    });
  }
  function onRemove(typename) {
    return function() {
      var on = this.__on;
      if (!on) return;
      for (var j = 0, i = -1, m3 = on.length, o; j < m3; ++j) {
        if (o = on[j], (!typename.type || o.type === typename.type) && o.name === typename.name) {
          this.removeEventListener(o.type, o.listener, o.options);
        } else {
          on[++i] = o;
        }
      }
      if (++i) on.length = i;
      else delete this.__on;
    };
  }
  function onAdd(typename, value2, options) {
    return function() {
      var on = this.__on, o, listener = contextListener(value2);
      if (on) for (var j = 0, m3 = on.length; j < m3; ++j) {
        if ((o = on[j]).type === typename.type && o.name === typename.name) {
          this.removeEventListener(o.type, o.listener, o.options);
          this.addEventListener(o.type, o.listener = listener, o.options = options);
          o.value = value2;
          return;
        }
      }
      this.addEventListener(typename.type, listener, options);
      o = { type: typename.type, name: typename.name, value: value2, listener, options };
      if (!on) this.__on = [o];
      else on.push(o);
    };
  }
  function selection_on(typename, value2, options) {
    var typenames = parseTypenames2(typename + ""), i, n = typenames.length, t;
    if (arguments.length < 2) {
      var on = this.node().__on;
      if (on) for (var j = 0, m3 = on.length, o; j < m3; ++j) {
        for (i = 0, o = on[j]; i < n; ++i) {
          if ((t = typenames[i]).type === o.type && t.name === o.name) {
            return o.value;
          }
        }
      }
      return;
    }
    on = value2 ? onAdd : onRemove;
    for (i = 0; i < n; ++i) this.each(on(typenames[i], value2, options));
    return this;
  }
  function dispatchEvent(node, type2, params) {
    var window2 = defaultView(node), event = window2.CustomEvent;
    if (typeof event === "function") {
      event = new event(type2, params);
    } else {
      event = window2.document.createEvent("Event");
      if (params) event.initEvent(type2, params.bubbles, params.cancelable), event.detail = params.detail;
      else event.initEvent(type2, false, false);
    }
    node.dispatchEvent(event);
  }
  function dispatchConstant(type2, params) {
    return function() {
      return dispatchEvent(this, type2, params);
    };
  }
  function dispatchFunction(type2, params) {
    return function() {
      return dispatchEvent(this, type2, params.apply(this, arguments));
    };
  }
  function selection_dispatch(type2, params) {
    return this.each((typeof params === "function" ? dispatchFunction : dispatchConstant)(type2, params));
  }
  function* selection_iterator() {
    for (var groups2 = this._groups, j = 0, m3 = groups2.length; j < m3; ++j) {
      for (var group2 = groups2[j], i = 0, n = group2.length, node; i < n; ++i) {
        if (node = group2[i]) yield node;
      }
    }
  }
  var root = [null];
  function Selection(groups2, parents) {
    this._groups = groups2;
    this._parents = parents;
  }
  function selection() {
    return new Selection([[document.documentElement]], root);
  }
  function selection_selection() {
    return this;
  }
  Selection.prototype = selection.prototype = {
    constructor: Selection,
    select: selection_select,
    selectAll: selection_selectAll,
    selectChild: selection_selectChild,
    selectChildren: selection_selectChildren,
    filter: selection_filter,
    data: selection_data,
    enter: selection_enter,
    exit: selection_exit,
    join: selection_join,
    merge: selection_merge,
    selection: selection_selection,
    order: selection_order,
    sort: selection_sort,
    call: selection_call,
    nodes: selection_nodes,
    node: selection_node,
    size: selection_size,
    empty: selection_empty,
    each: selection_each,
    attr: selection_attr,
    style: selection_style,
    property: selection_property,
    classed: selection_classed,
    text: selection_text,
    html: selection_html,
    raise: selection_raise,
    lower: selection_lower,
    append: selection_append,
    insert: selection_insert,
    remove: selection_remove,
    clone: selection_clone,
    datum: selection_datum,
    on: selection_on,
    dispatch: selection_dispatch,
    [Symbol.iterator]: selection_iterator
  };
  function select(selector2) {
    return typeof selector2 === "string" ? new Selection([[document.querySelector(selector2)]], [document.documentElement]) : new Selection([[selector2]], root);
  }
  function create(name) {
    return select(creator(name).call(document.documentElement));
  }
  var nextId = 0;
  function local() {
    return new Local();
  }
  function Local() {
    this._ = "@" + (++nextId).toString(36);
  }
  Local.prototype = local.prototype = {
    constructor: Local,
    get: function(node) {
      var id2 = this._;
      while (!(id2 in node)) if (!(node = node.parentNode)) return;
      return node[id2];
    },
    set: function(node, value2) {
      return node[this._] = value2;
    },
    remove: function(node) {
      return this._ in node && delete node[this._];
    },
    toString: function() {
      return this._;
    }
  };
  function sourceEvent(event) {
    let sourceEvent2;
    while (sourceEvent2 = event.sourceEvent) event = sourceEvent2;
    return event;
  }
  function pointer(event, node) {
    event = sourceEvent(event);
    if (node === void 0) node = event.currentTarget;
    if (node) {
      var svg3 = node.ownerSVGElement || node;
      if (svg3.createSVGPoint) {
        var point3 = svg3.createSVGPoint();
        point3.x = event.clientX, point3.y = event.clientY;
        point3 = point3.matrixTransform(node.getScreenCTM().inverse());
        return [point3.x, point3.y];
      }
      if (node.getBoundingClientRect) {
        var rect = node.getBoundingClientRect();
        return [event.clientX - rect.left - node.clientLeft, event.clientY - rect.top - node.clientTop];
      }
    }
    return [event.pageX, event.pageY];
  }
  function pointers(events, node) {
    if (events.target) {
      events = sourceEvent(events);
      if (node === void 0) node = events.currentTarget;
      events = events.touches || [events];
    }
    return Array.from(events, (event) => pointer(event, node));
  }
  function selectAll(selector2) {
    return typeof selector2 === "string" ? new Selection([document.querySelectorAll(selector2)], [document.documentElement]) : new Selection([array2(selector2)], root);
  }

  // node_modules/d3-drag/dist/d3-drag.mjs
  var nonpassive = { passive: false };
  var nonpassivecapture = { capture: true, passive: false };
  function nopropagation(event) {
    event.stopImmediatePropagation();
  }
  function noevent(event) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
  function nodrag(view) {
    var root3 = view.document.documentElement, selection2 = select(view).on("dragstart.drag", noevent, nonpassivecapture);
    if ("onselectstart" in root3) {
      selection2.on("selectstart.drag", noevent, nonpassivecapture);
    } else {
      root3.__noselect = root3.style.MozUserSelect;
      root3.style.MozUserSelect = "none";
    }
  }
  function yesdrag(view, noclick) {
    var root3 = view.document.documentElement, selection2 = select(view).on("dragstart.drag", null);
    if (noclick) {
      selection2.on("click.drag", noevent, nonpassivecapture);
      setTimeout(function() {
        selection2.on("click.drag", null);
      }, 0);
    }
    if ("onselectstart" in root3) {
      selection2.on("selectstart.drag", null);
    } else {
      root3.style.MozUserSelect = root3.__noselect;
      delete root3.__noselect;
    }
  }
  var constant3 = (x3) => () => x3;
  function DragEvent(type2, {
    sourceEvent: sourceEvent2,
    subject,
    target,
    identifier,
    active: active2,
    x: x3,
    y: y3,
    dx,
    dy,
    dispatch: dispatch2
  }) {
    Object.defineProperties(this, {
      type: { value: type2, enumerable: true, configurable: true },
      sourceEvent: { value: sourceEvent2, enumerable: true, configurable: true },
      subject: { value: subject, enumerable: true, configurable: true },
      target: { value: target, enumerable: true, configurable: true },
      identifier: { value: identifier, enumerable: true, configurable: true },
      active: { value: active2, enumerable: true, configurable: true },
      x: { value: x3, enumerable: true, configurable: true },
      y: { value: y3, enumerable: true, configurable: true },
      dx: { value: dx, enumerable: true, configurable: true },
      dy: { value: dy, enumerable: true, configurable: true },
      _: { value: dispatch2 }
    });
  }
  DragEvent.prototype.on = function() {
    var value2 = this._.on.apply(this._, arguments);
    return value2 === this._ ? this : value2;
  };
  function defaultFilter(event) {
    return !event.ctrlKey && !event.button;
  }
  function defaultContainer() {
    return this.parentNode;
  }
  function defaultSubject(event, d) {
    return d == null ? { x: event.x, y: event.y } : d;
  }
  function defaultTouchable() {
    return navigator.maxTouchPoints || "ontouchstart" in this;
  }
  function drag() {
    var filter3 = defaultFilter, container = defaultContainer, subject = defaultSubject, touchable = defaultTouchable, gestures = {}, listeners = dispatch("start", "drag", "end"), active2 = 0, mousedownx, mousedowny, mousemoving, touchending, clickDistance2 = 0;
    function drag2(selection2) {
      selection2.on("mousedown.drag", mousedowned).filter(touchable).on("touchstart.drag", touchstarted).on("touchmove.drag", touchmoved, nonpassive).on("touchend.drag touchcancel.drag", touchended).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
    }
    function mousedowned(event, d) {
      if (touchending || !filter3.call(this, event, d)) return;
      var gesture = beforestart(this, container.call(this, event, d), event, d, "mouse");
      if (!gesture) return;
      select(event.view).on("mousemove.drag", mousemoved, nonpassivecapture).on("mouseup.drag", mouseupped, nonpassivecapture);
      nodrag(event.view);
      nopropagation(event);
      mousemoving = false;
      mousedownx = event.clientX;
      mousedowny = event.clientY;
      gesture("start", event);
    }
    function mousemoved(event) {
      noevent(event);
      if (!mousemoving) {
        var dx = event.clientX - mousedownx, dy = event.clientY - mousedowny;
        mousemoving = dx * dx + dy * dy > clickDistance2;
      }
      gestures.mouse("drag", event);
    }
    function mouseupped(event) {
      select(event.view).on("mousemove.drag mouseup.drag", null);
      yesdrag(event.view, mousemoving);
      noevent(event);
      gestures.mouse("end", event);
    }
    function touchstarted(event, d) {
      if (!filter3.call(this, event, d)) return;
      var touches = event.changedTouches, c5 = container.call(this, event, d), n = touches.length, i, gesture;
      for (i = 0; i < n; ++i) {
        if (gesture = beforestart(this, c5, event, d, touches[i].identifier, touches[i])) {
          nopropagation(event);
          gesture("start", event, touches[i]);
        }
      }
    }
    function touchmoved(event) {
      var touches = event.changedTouches, n = touches.length, i, gesture;
      for (i = 0; i < n; ++i) {
        if (gesture = gestures[touches[i].identifier]) {
          noevent(event);
          gesture("drag", event, touches[i]);
        }
      }
    }
    function touchended(event) {
      var touches = event.changedTouches, n = touches.length, i, gesture;
      if (touchending) clearTimeout(touchending);
      touchending = setTimeout(function() {
        touchending = null;
      }, 500);
      for (i = 0; i < n; ++i) {
        if (gesture = gestures[touches[i].identifier]) {
          nopropagation(event);
          gesture("end", event, touches[i]);
        }
      }
    }
    function beforestart(that, container2, event, d, identifier, touch) {
      var dispatch2 = listeners.copy(), p = pointer(touch || event, container2), dx, dy, s2;
      if ((s2 = subject.call(that, new DragEvent("beforestart", {
        sourceEvent: event,
        target: drag2,
        identifier,
        active: active2,
        x: p[0],
        y: p[1],
        dx: 0,
        dy: 0,
        dispatch: dispatch2
      }), d)) == null) return;
      dx = s2.x - p[0] || 0;
      dy = s2.y - p[1] || 0;
      return function gesture(type2, event2, touch2) {
        var p02 = p, n;
        switch (type2) {
          case "start":
            gestures[identifier] = gesture, n = active2++;
            break;
          case "end":
            delete gestures[identifier], --active2;
          // falls through
          case "drag":
            p = pointer(touch2 || event2, container2), n = active2;
            break;
        }
        dispatch2.call(
          type2,
          that,
          new DragEvent(type2, {
            sourceEvent: event2,
            subject: s2,
            target: drag2,
            identifier,
            active: n,
            x: p[0] + dx,
            y: p[1] + dy,
            dx: p[0] - p02[0],
            dy: p[1] - p02[1],
            dispatch: dispatch2
          }),
          d
        );
      };
    }
    drag2.filter = function(_) {
      return arguments.length ? (filter3 = typeof _ === "function" ? _ : constant3(!!_), drag2) : filter3;
    };
    drag2.container = function(_) {
      return arguments.length ? (container = typeof _ === "function" ? _ : constant3(_), drag2) : container;
    };
    drag2.subject = function(_) {
      return arguments.length ? (subject = typeof _ === "function" ? _ : constant3(_), drag2) : subject;
    };
    drag2.touchable = function(_) {
      return arguments.length ? (touchable = typeof _ === "function" ? _ : constant3(!!_), drag2) : touchable;
    };
    drag2.on = function() {
      var value2 = listeners.on.apply(listeners, arguments);
      return value2 === listeners ? drag2 : value2;
    };
    drag2.clickDistance = function(_) {
      return arguments.length ? (clickDistance2 = (_ = +_) * _, drag2) : Math.sqrt(clickDistance2);
    };
    return drag2;
  }

  // node_modules/d3-color/dist/d3-color.mjs
  function define(constructor, factory, prototype) {
    constructor.prototype = factory.prototype = prototype;
    prototype.constructor = constructor;
  }
  function extend(parent, definition) {
    var prototype = Object.create(parent.prototype);
    for (var key in definition) prototype[key] = definition[key];
    return prototype;
  }
  function Color() {
  }
  var darker = 0.7;
  var brighter = 1 / darker;
  var reI = "\\s*([+-]?\\d+)\\s*";
  var reN = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*";
  var reP = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*";
  var reHex = /^#([0-9a-f]{3,8})$/;
  var reRgbInteger = new RegExp(`^rgb\\(${reI},${reI},${reI}\\)$`);
  var reRgbPercent = new RegExp(`^rgb\\(${reP},${reP},${reP}\\)$`);
  var reRgbaInteger = new RegExp(`^rgba\\(${reI},${reI},${reI},${reN}\\)$`);
  var reRgbaPercent = new RegExp(`^rgba\\(${reP},${reP},${reP},${reN}\\)$`);
  var reHslPercent = new RegExp(`^hsl\\(${reN},${reP},${reP}\\)$`);
  var reHslaPercent = new RegExp(`^hsla\\(${reN},${reP},${reP},${reN}\\)$`);
  var named = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074
  };
  define(Color, color, {
    copy(channels) {
      return Object.assign(new this.constructor(), this, channels);
    },
    displayable() {
      return this.rgb().displayable();
    },
    hex: color_formatHex,
    // Deprecated! Use color.formatHex.
    formatHex: color_formatHex,
    formatHex8: color_formatHex8,
    formatHsl: color_formatHsl,
    formatRgb: color_formatRgb,
    toString: color_formatRgb
  });
  function color_formatHex() {
    return this.rgb().formatHex();
  }
  function color_formatHex8() {
    return this.rgb().formatHex8();
  }
  function color_formatHsl() {
    return hslConvert(this).formatHsl();
  }
  function color_formatRgb() {
    return this.rgb().formatRgb();
  }
  function color(format2) {
    var m3, l;
    format2 = (format2 + "").trim().toLowerCase();
    return (m3 = reHex.exec(format2)) ? (l = m3[1].length, m3 = parseInt(m3[1], 16), l === 6 ? rgbn(m3) : l === 3 ? new Rgb(m3 >> 8 & 15 | m3 >> 4 & 240, m3 >> 4 & 15 | m3 & 240, (m3 & 15) << 4 | m3 & 15, 1) : l === 8 ? rgba(m3 >> 24 & 255, m3 >> 16 & 255, m3 >> 8 & 255, (m3 & 255) / 255) : l === 4 ? rgba(m3 >> 12 & 15 | m3 >> 8 & 240, m3 >> 8 & 15 | m3 >> 4 & 240, m3 >> 4 & 15 | m3 & 240, ((m3 & 15) << 4 | m3 & 15) / 255) : null) : (m3 = reRgbInteger.exec(format2)) ? new Rgb(m3[1], m3[2], m3[3], 1) : (m3 = reRgbPercent.exec(format2)) ? new Rgb(m3[1] * 255 / 100, m3[2] * 255 / 100, m3[3] * 255 / 100, 1) : (m3 = reRgbaInteger.exec(format2)) ? rgba(m3[1], m3[2], m3[3], m3[4]) : (m3 = reRgbaPercent.exec(format2)) ? rgba(m3[1] * 255 / 100, m3[2] * 255 / 100, m3[3] * 255 / 100, m3[4]) : (m3 = reHslPercent.exec(format2)) ? hsla(m3[1], m3[2] / 100, m3[3] / 100, 1) : (m3 = reHslaPercent.exec(format2)) ? hsla(m3[1], m3[2] / 100, m3[3] / 100, m3[4]) : named.hasOwnProperty(format2) ? rgbn(named[format2]) : format2 === "transparent" ? new Rgb(NaN, NaN, NaN, 0) : null;
  }
  function rgbn(n) {
    return new Rgb(n >> 16 & 255, n >> 8 & 255, n & 255, 1);
  }
  function rgba(r, g, b, a4) {
    if (a4 <= 0) r = g = b = NaN;
    return new Rgb(r, g, b, a4);
  }
  function rgbConvert(o) {
    if (!(o instanceof Color)) o = color(o);
    if (!o) return new Rgb();
    o = o.rgb();
    return new Rgb(o.r, o.g, o.b, o.opacity);
  }
  function rgb(r, g, b, opacity) {
    return arguments.length === 1 ? rgbConvert(r) : new Rgb(r, g, b, opacity == null ? 1 : opacity);
  }
  function Rgb(r, g, b, opacity) {
    this.r = +r;
    this.g = +g;
    this.b = +b;
    this.opacity = +opacity;
  }
  define(Rgb, rgb, extend(Color, {
    brighter(k2) {
      k2 = k2 == null ? brighter : Math.pow(brighter, k2);
      return new Rgb(this.r * k2, this.g * k2, this.b * k2, this.opacity);
    },
    darker(k2) {
      k2 = k2 == null ? darker : Math.pow(darker, k2);
      return new Rgb(this.r * k2, this.g * k2, this.b * k2, this.opacity);
    },
    rgb() {
      return this;
    },
    clamp() {
      return new Rgb(clampi(this.r), clampi(this.g), clampi(this.b), clampa(this.opacity));
    },
    displayable() {
      return -0.5 <= this.r && this.r < 255.5 && (-0.5 <= this.g && this.g < 255.5) && (-0.5 <= this.b && this.b < 255.5) && (0 <= this.opacity && this.opacity <= 1);
    },
    hex: rgb_formatHex,
    // Deprecated! Use color.formatHex.
    formatHex: rgb_formatHex,
    formatHex8: rgb_formatHex8,
    formatRgb: rgb_formatRgb,
    toString: rgb_formatRgb
  }));
  function rgb_formatHex() {
    return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}`;
  }
  function rgb_formatHex8() {
    return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}${hex((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
  }
  function rgb_formatRgb() {
    const a4 = clampa(this.opacity);
    return `${a4 === 1 ? "rgb(" : "rgba("}${clampi(this.r)}, ${clampi(this.g)}, ${clampi(this.b)}${a4 === 1 ? ")" : `, ${a4})`}`;
  }
  function clampa(opacity) {
    return isNaN(opacity) ? 1 : Math.max(0, Math.min(1, opacity));
  }
  function clampi(value2) {
    return Math.max(0, Math.min(255, Math.round(value2) || 0));
  }
  function hex(value2) {
    value2 = clampi(value2);
    return (value2 < 16 ? "0" : "") + value2.toString(16);
  }
  function hsla(h, s2, l, a4) {
    if (a4 <= 0) h = s2 = l = NaN;
    else if (l <= 0 || l >= 1) h = s2 = NaN;
    else if (s2 <= 0) h = NaN;
    return new Hsl(h, s2, l, a4);
  }
  function hslConvert(o) {
    if (o instanceof Hsl) return new Hsl(o.h, o.s, o.l, o.opacity);
    if (!(o instanceof Color)) o = color(o);
    if (!o) return new Hsl();
    if (o instanceof Hsl) return o;
    o = o.rgb();
    var r = o.r / 255, g = o.g / 255, b = o.b / 255, min4 = Math.min(r, g, b), max5 = Math.max(r, g, b), h = NaN, s2 = max5 - min4, l = (max5 + min4) / 2;
    if (s2) {
      if (r === max5) h = (g - b) / s2 + (g < b) * 6;
      else if (g === max5) h = (b - r) / s2 + 2;
      else h = (r - g) / s2 + 4;
      s2 /= l < 0.5 ? max5 + min4 : 2 - max5 - min4;
      h *= 60;
    } else {
      s2 = l > 0 && l < 1 ? 0 : h;
    }
    return new Hsl(h, s2, l, o.opacity);
  }
  function hsl(h, s2, l, opacity) {
    return arguments.length === 1 ? hslConvert(h) : new Hsl(h, s2, l, opacity == null ? 1 : opacity);
  }
  function Hsl(h, s2, l, opacity) {
    this.h = +h;
    this.s = +s2;
    this.l = +l;
    this.opacity = +opacity;
  }
  define(Hsl, hsl, extend(Color, {
    brighter(k2) {
      k2 = k2 == null ? brighter : Math.pow(brighter, k2);
      return new Hsl(this.h, this.s, this.l * k2, this.opacity);
    },
    darker(k2) {
      k2 = k2 == null ? darker : Math.pow(darker, k2);
      return new Hsl(this.h, this.s, this.l * k2, this.opacity);
    },
    rgb() {
      var h = this.h % 360 + (this.h < 0) * 360, s2 = isNaN(h) || isNaN(this.s) ? 0 : this.s, l = this.l, m22 = l + (l < 0.5 ? l : 1 - l) * s2, m1 = 2 * l - m22;
      return new Rgb(
        hsl2rgb(h >= 240 ? h - 240 : h + 120, m1, m22),
        hsl2rgb(h, m1, m22),
        hsl2rgb(h < 120 ? h + 240 : h - 120, m1, m22),
        this.opacity
      );
    },
    clamp() {
      return new Hsl(clamph(this.h), clampt(this.s), clampt(this.l), clampa(this.opacity));
    },
    displayable() {
      return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && (0 <= this.l && this.l <= 1) && (0 <= this.opacity && this.opacity <= 1);
    },
    formatHsl() {
      const a4 = clampa(this.opacity);
      return `${a4 === 1 ? "hsl(" : "hsla("}${clamph(this.h)}, ${clampt(this.s) * 100}%, ${clampt(this.l) * 100}%${a4 === 1 ? ")" : `, ${a4})`}`;
    }
  }));
  function clamph(value2) {
    value2 = (value2 || 0) % 360;
    return value2 < 0 ? value2 + 360 : value2;
  }
  function clampt(value2) {
    return Math.max(0, Math.min(1, value2 || 0));
  }
  function hsl2rgb(h, m1, m22) {
    return (h < 60 ? m1 + (m22 - m1) * h / 60 : h < 180 ? m22 : h < 240 ? m1 + (m22 - m1) * (240 - h) / 60 : m1) * 255;
  }
  var radians = Math.PI / 180;
  var degrees = 180 / Math.PI;
  var K = 18;
  var Xn = 0.96422;
  var Yn = 1;
  var Zn = 0.82521;
  var t0 = 4 / 29;
  var t1 = 6 / 29;
  var t2 = 3 * t1 * t1;
  var t3 = t1 * t1 * t1;
  function labConvert(o) {
    if (o instanceof Lab) return new Lab(o.l, o.a, o.b, o.opacity);
    if (o instanceof Hcl) return hcl2lab(o);
    if (!(o instanceof Rgb)) o = rgbConvert(o);
    var r = rgb2lrgb(o.r), g = rgb2lrgb(o.g), b = rgb2lrgb(o.b), y3 = xyz2lab((0.2225045 * r + 0.7168786 * g + 0.0606169 * b) / Yn), x3, z;
    if (r === g && g === b) x3 = z = y3;
    else {
      x3 = xyz2lab((0.4360747 * r + 0.3850649 * g + 0.1430804 * b) / Xn);
      z = xyz2lab((0.0139322 * r + 0.0971045 * g + 0.7141733 * b) / Zn);
    }
    return new Lab(116 * y3 - 16, 500 * (x3 - y3), 200 * (y3 - z), o.opacity);
  }
  function gray(l, opacity) {
    return new Lab(l, 0, 0, opacity == null ? 1 : opacity);
  }
  function lab(l, a4, b, opacity) {
    return arguments.length === 1 ? labConvert(l) : new Lab(l, a4, b, opacity == null ? 1 : opacity);
  }
  function Lab(l, a4, b, opacity) {
    this.l = +l;
    this.a = +a4;
    this.b = +b;
    this.opacity = +opacity;
  }
  define(Lab, lab, extend(Color, {
    brighter(k2) {
      return new Lab(this.l + K * (k2 == null ? 1 : k2), this.a, this.b, this.opacity);
    },
    darker(k2) {
      return new Lab(this.l - K * (k2 == null ? 1 : k2), this.a, this.b, this.opacity);
    },
    rgb() {
      var y3 = (this.l + 16) / 116, x3 = isNaN(this.a) ? y3 : y3 + this.a / 500, z = isNaN(this.b) ? y3 : y3 - this.b / 200;
      x3 = Xn * lab2xyz(x3);
      y3 = Yn * lab2xyz(y3);
      z = Zn * lab2xyz(z);
      return new Rgb(
        lrgb2rgb(3.1338561 * x3 - 1.6168667 * y3 - 0.4906146 * z),
        lrgb2rgb(-0.9787684 * x3 + 1.9161415 * y3 + 0.033454 * z),
        lrgb2rgb(0.0719453 * x3 - 0.2289914 * y3 + 1.4052427 * z),
        this.opacity
      );
    }
  }));
  function xyz2lab(t) {
    return t > t3 ? Math.pow(t, 1 / 3) : t / t2 + t0;
  }
  function lab2xyz(t) {
    return t > t1 ? t * t * t : t2 * (t - t0);
  }
  function lrgb2rgb(x3) {
    return 255 * (x3 <= 31308e-7 ? 12.92 * x3 : 1.055 * Math.pow(x3, 1 / 2.4) - 0.055);
  }
  function rgb2lrgb(x3) {
    return (x3 /= 255) <= 0.04045 ? x3 / 12.92 : Math.pow((x3 + 0.055) / 1.055, 2.4);
  }
  function hclConvert(o) {
    if (o instanceof Hcl) return new Hcl(o.h, o.c, o.l, o.opacity);
    if (!(o instanceof Lab)) o = labConvert(o);
    if (o.a === 0 && o.b === 0) return new Hcl(NaN, 0 < o.l && o.l < 100 ? 0 : NaN, o.l, o.opacity);
    var h = Math.atan2(o.b, o.a) * degrees;
    return new Hcl(h < 0 ? h + 360 : h, Math.sqrt(o.a * o.a + o.b * o.b), o.l, o.opacity);
  }
  function lch(l, c5, h, opacity) {
    return arguments.length === 1 ? hclConvert(l) : new Hcl(h, c5, l, opacity == null ? 1 : opacity);
  }
  function hcl(h, c5, l, opacity) {
    return arguments.length === 1 ? hclConvert(h) : new Hcl(h, c5, l, opacity == null ? 1 : opacity);
  }
  function Hcl(h, c5, l, opacity) {
    this.h = +h;
    this.c = +c5;
    this.l = +l;
    this.opacity = +opacity;
  }
  function hcl2lab(o) {
    if (isNaN(o.h)) return new Lab(o.l, 0, 0, o.opacity);
    var h = o.h * radians;
    return new Lab(o.l, Math.cos(h) * o.c, Math.sin(h) * o.c, o.opacity);
  }
  define(Hcl, hcl, extend(Color, {
    brighter(k2) {
      return new Hcl(this.h, this.c, this.l + K * (k2 == null ? 1 : k2), this.opacity);
    },
    darker(k2) {
      return new Hcl(this.h, this.c, this.l - K * (k2 == null ? 1 : k2), this.opacity);
    },
    rgb() {
      return hcl2lab(this).rgb();
    }
  }));
  var A = -0.14861;
  var B = 1.78277;
  var C = -0.29227;
  var D = -0.90649;
  var E = 1.97294;
  var ED = E * D;
  var EB = E * B;
  var BC_DA = B * C - D * A;
  function cubehelixConvert(o) {
    if (o instanceof Cubehelix) return new Cubehelix(o.h, o.s, o.l, o.opacity);
    if (!(o instanceof Rgb)) o = rgbConvert(o);
    var r = o.r / 255, g = o.g / 255, b = o.b / 255, l = (BC_DA * b + ED * r - EB * g) / (BC_DA + ED - EB), bl = b - l, k2 = (E * (g - l) - C * bl) / D, s2 = Math.sqrt(k2 * k2 + bl * bl) / (E * l * (1 - l)), h = s2 ? Math.atan2(k2, bl) * degrees - 120 : NaN;
    return new Cubehelix(h < 0 ? h + 360 : h, s2, l, o.opacity);
  }
  function cubehelix(h, s2, l, opacity) {
    return arguments.length === 1 ? cubehelixConvert(h) : new Cubehelix(h, s2, l, opacity == null ? 1 : opacity);
  }
  function Cubehelix(h, s2, l, opacity) {
    this.h = +h;
    this.s = +s2;
    this.l = +l;
    this.opacity = +opacity;
  }
  define(Cubehelix, cubehelix, extend(Color, {
    brighter(k2) {
      k2 = k2 == null ? brighter : Math.pow(brighter, k2);
      return new Cubehelix(this.h, this.s, this.l * k2, this.opacity);
    },
    darker(k2) {
      k2 = k2 == null ? darker : Math.pow(darker, k2);
      return new Cubehelix(this.h, this.s, this.l * k2, this.opacity);
    },
    rgb() {
      var h = isNaN(this.h) ? 0 : (this.h + 120) * radians, l = +this.l, a4 = isNaN(this.s) ? 0 : this.s * l * (1 - l), cosh2 = Math.cos(h), sinh2 = Math.sin(h);
      return new Rgb(
        255 * (l + a4 * (A * cosh2 + B * sinh2)),
        255 * (l + a4 * (C * cosh2 + D * sinh2)),
        255 * (l + a4 * (E * cosh2)),
        this.opacity
      );
    }
  }));

  // node_modules/d3-interpolate/dist/d3-interpolate.mjs
  function basis(t13, v0, v1, v2, v3) {
    var t22 = t13 * t13, t32 = t22 * t13;
    return ((1 - 3 * t13 + 3 * t22 - t32) * v0 + (4 - 6 * t22 + 3 * t32) * v1 + (1 + 3 * t13 + 3 * t22 - 3 * t32) * v2 + t32 * v3) / 6;
  }
  function basis$1(values) {
    var n = values.length - 1;
    return function(t) {
      var i = t <= 0 ? t = 0 : t >= 1 ? (t = 1, n - 1) : Math.floor(t * n), v1 = values[i], v2 = values[i + 1], v0 = i > 0 ? values[i - 1] : 2 * v1 - v2, v3 = i < n - 1 ? values[i + 2] : 2 * v2 - v1;
      return basis((t - i / n) * n, v0, v1, v2, v3);
    };
  }
  function basisClosed(values) {
    var n = values.length;
    return function(t) {
      var i = Math.floor(((t %= 1) < 0 ? ++t : t) * n), v0 = values[(i + n - 1) % n], v1 = values[i % n], v2 = values[(i + 1) % n], v3 = values[(i + 2) % n];
      return basis((t - i / n) * n, v0, v1, v2, v3);
    };
  }
  var constant4 = (x3) => () => x3;
  function linear(a4, d) {
    return function(t) {
      return a4 + t * d;
    };
  }
  function exponential(a4, b, y3) {
    return a4 = Math.pow(a4, y3), b = Math.pow(b, y3) - a4, y3 = 1 / y3, function(t) {
      return Math.pow(a4 + t * b, y3);
    };
  }
  function hue$1(a4, b) {
    var d = b - a4;
    return d ? linear(a4, d > 180 || d < -180 ? d - 360 * Math.round(d / 360) : d) : constant4(isNaN(a4) ? b : a4);
  }
  function gamma(y3) {
    return (y3 = +y3) === 1 ? nogamma : function(a4, b) {
      return b - a4 ? exponential(a4, b, y3) : constant4(isNaN(a4) ? b : a4);
    };
  }
  function nogamma(a4, b) {
    var d = b - a4;
    return d ? linear(a4, d) : constant4(isNaN(a4) ? b : a4);
  }
  var rgb2 = (function rgbGamma(y3) {
    var color2 = gamma(y3);
    function rgb3(start2, end) {
      var r = color2((start2 = rgb(start2)).r, (end = rgb(end)).r), g = color2(start2.g, end.g), b = color2(start2.b, end.b), opacity = nogamma(start2.opacity, end.opacity);
      return function(t) {
        start2.r = r(t);
        start2.g = g(t);
        start2.b = b(t);
        start2.opacity = opacity(t);
        return start2 + "";
      };
    }
    rgb3.gamma = rgbGamma;
    return rgb3;
  })(1);
  function rgbSpline(spline) {
    return function(colors2) {
      var n = colors2.length, r = new Array(n), g = new Array(n), b = new Array(n), i, color2;
      for (i = 0; i < n; ++i) {
        color2 = rgb(colors2[i]);
        r[i] = color2.r || 0;
        g[i] = color2.g || 0;
        b[i] = color2.b || 0;
      }
      r = spline(r);
      g = spline(g);
      b = spline(b);
      color2.opacity = 1;
      return function(t) {
        color2.r = r(t);
        color2.g = g(t);
        color2.b = b(t);
        return color2 + "";
      };
    };
  }
  var rgbBasis = rgbSpline(basis$1);
  var rgbBasisClosed = rgbSpline(basisClosed);
  function numberArray(a4, b) {
    if (!b) b = [];
    var n = a4 ? Math.min(b.length, a4.length) : 0, c5 = b.slice(), i;
    return function(t) {
      for (i = 0; i < n; ++i) c5[i] = a4[i] * (1 - t) + b[i] * t;
      return c5;
    };
  }
  function isNumberArray(x3) {
    return ArrayBuffer.isView(x3) && !(x3 instanceof DataView);
  }
  function array3(a4, b) {
    return (isNumberArray(b) ? numberArray : genericArray)(a4, b);
  }
  function genericArray(a4, b) {
    var nb = b ? b.length : 0, na = a4 ? Math.min(nb, a4.length) : 0, x3 = new Array(na), c5 = new Array(nb), i;
    for (i = 0; i < na; ++i) x3[i] = value(a4[i], b[i]);
    for (; i < nb; ++i) c5[i] = b[i];
    return function(t) {
      for (i = 0; i < na; ++i) c5[i] = x3[i](t);
      return c5;
    };
  }
  function date(a4, b) {
    var d = /* @__PURE__ */ new Date();
    return a4 = +a4, b = +b, function(t) {
      return d.setTime(a4 * (1 - t) + b * t), d;
    };
  }
  function number3(a4, b) {
    return a4 = +a4, b = +b, function(t) {
      return a4 * (1 - t) + b * t;
    };
  }
  function object(a4, b) {
    var i = {}, c5 = {}, k2;
    if (a4 === null || typeof a4 !== "object") a4 = {};
    if (b === null || typeof b !== "object") b = {};
    for (k2 in b) {
      if (k2 in a4) {
        i[k2] = value(a4[k2], b[k2]);
      } else {
        c5[k2] = b[k2];
      }
    }
    return function(t) {
      for (k2 in i) c5[k2] = i[k2](t);
      return c5;
    };
  }
  var reA = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g;
  var reB = new RegExp(reA.source, "g");
  function zero2(b) {
    return function() {
      return b;
    };
  }
  function one(b) {
    return function(t) {
      return b(t) + "";
    };
  }
  function string(a4, b) {
    var bi = reA.lastIndex = reB.lastIndex = 0, am, bm, bs, i = -1, s2 = [], q = [];
    a4 = a4 + "", b = b + "";
    while ((am = reA.exec(a4)) && (bm = reB.exec(b))) {
      if ((bs = bm.index) > bi) {
        bs = b.slice(bi, bs);
        if (s2[i]) s2[i] += bs;
        else s2[++i] = bs;
      }
      if ((am = am[0]) === (bm = bm[0])) {
        if (s2[i]) s2[i] += bm;
        else s2[++i] = bm;
      } else {
        s2[++i] = null;
        q.push({ i, x: number3(am, bm) });
      }
      bi = reB.lastIndex;
    }
    if (bi < b.length) {
      bs = b.slice(bi);
      if (s2[i]) s2[i] += bs;
      else s2[++i] = bs;
    }
    return s2.length < 2 ? q[0] ? one(q[0].x) : zero2(b) : (b = q.length, function(t) {
      for (var i2 = 0, o; i2 < b; ++i2) s2[(o = q[i2]).i] = o.x(t);
      return s2.join("");
    });
  }
  function value(a4, b) {
    var t = typeof b, c5;
    return b == null || t === "boolean" ? constant4(b) : (t === "number" ? number3 : t === "string" ? (c5 = color(b)) ? (b = c5, rgb2) : string : b instanceof color ? rgb2 : b instanceof Date ? date : isNumberArray(b) ? numberArray : Array.isArray(b) ? genericArray : typeof b.valueOf !== "function" && typeof b.toString !== "function" || isNaN(b) ? object : number3)(a4, b);
  }
  function discrete(range4) {
    var n = range4.length;
    return function(t) {
      return range4[Math.max(0, Math.min(n - 1, Math.floor(t * n)))];
    };
  }
  function hue(a4, b) {
    var i = hue$1(+a4, +b);
    return function(t) {
      var x3 = i(t);
      return x3 - 360 * Math.floor(x3 / 360);
    };
  }
  function round(a4, b) {
    return a4 = +a4, b = +b, function(t) {
      return Math.round(a4 * (1 - t) + b * t);
    };
  }
  var degrees2 = 180 / Math.PI;
  var identity3 = {
    translateX: 0,
    translateY: 0,
    rotate: 0,
    skewX: 0,
    scaleX: 1,
    scaleY: 1
  };
  function decompose(a4, b, c5, d, e, f) {
    var scaleX, scaleY, skewX;
    if (scaleX = Math.sqrt(a4 * a4 + b * b)) a4 /= scaleX, b /= scaleX;
    if (skewX = a4 * c5 + b * d) c5 -= a4 * skewX, d -= b * skewX;
    if (scaleY = Math.sqrt(c5 * c5 + d * d)) c5 /= scaleY, d /= scaleY, skewX /= scaleY;
    if (a4 * d < b * c5) a4 = -a4, b = -b, skewX = -skewX, scaleX = -scaleX;
    return {
      translateX: e,
      translateY: f,
      rotate: Math.atan2(b, a4) * degrees2,
      skewX: Math.atan(skewX) * degrees2,
      scaleX,
      scaleY
    };
  }
  var svgNode;
  function parseCss(value2) {
    const m3 = new (typeof DOMMatrix === "function" ? DOMMatrix : WebKitCSSMatrix)(value2 + "");
    return m3.isIdentity ? identity3 : decompose(m3.a, m3.b, m3.c, m3.d, m3.e, m3.f);
  }
  function parseSvg(value2) {
    if (value2 == null) return identity3;
    if (!svgNode) svgNode = document.createElementNS("http://www.w3.org/2000/svg", "g");
    svgNode.setAttribute("transform", value2);
    if (!(value2 = svgNode.transform.baseVal.consolidate())) return identity3;
    value2 = value2.matrix;
    return decompose(value2.a, value2.b, value2.c, value2.d, value2.e, value2.f);
  }
  function interpolateTransform(parse, pxComma, pxParen, degParen) {
    function pop(s2) {
      return s2.length ? s2.pop() + " " : "";
    }
    function translate(xa, ya, xb, yb, s2, q) {
      if (xa !== xb || ya !== yb) {
        var i = s2.push("translate(", null, pxComma, null, pxParen);
        q.push({ i: i - 4, x: number3(xa, xb) }, { i: i - 2, x: number3(ya, yb) });
      } else if (xb || yb) {
        s2.push("translate(" + xb + pxComma + yb + pxParen);
      }
    }
    function rotate(a4, b, s2, q) {
      if (a4 !== b) {
        if (a4 - b > 180) b += 360;
        else if (b - a4 > 180) a4 += 360;
        q.push({ i: s2.push(pop(s2) + "rotate(", null, degParen) - 2, x: number3(a4, b) });
      } else if (b) {
        s2.push(pop(s2) + "rotate(" + b + degParen);
      }
    }
    function skewX(a4, b, s2, q) {
      if (a4 !== b) {
        q.push({ i: s2.push(pop(s2) + "skewX(", null, degParen) - 2, x: number3(a4, b) });
      } else if (b) {
        s2.push(pop(s2) + "skewX(" + b + degParen);
      }
    }
    function scale(xa, ya, xb, yb, s2, q) {
      if (xa !== xb || ya !== yb) {
        var i = s2.push(pop(s2) + "scale(", null, ",", null, ")");
        q.push({ i: i - 4, x: number3(xa, xb) }, { i: i - 2, x: number3(ya, yb) });
      } else if (xb !== 1 || yb !== 1) {
        s2.push(pop(s2) + "scale(" + xb + "," + yb + ")");
      }
    }
    return function(a4, b) {
      var s2 = [], q = [];
      a4 = parse(a4), b = parse(b);
      translate(a4.translateX, a4.translateY, b.translateX, b.translateY, s2, q);
      rotate(a4.rotate, b.rotate, s2, q);
      skewX(a4.skewX, b.skewX, s2, q);
      scale(a4.scaleX, a4.scaleY, b.scaleX, b.scaleY, s2, q);
      a4 = b = null;
      return function(t) {
        var i = -1, n = q.length, o;
        while (++i < n) s2[(o = q[i]).i] = o.x(t);
        return s2.join("");
      };
    };
  }
  var interpolateTransformCss = interpolateTransform(parseCss, "px, ", "px)", "deg)");
  var interpolateTransformSvg = interpolateTransform(parseSvg, ", ", ")", ")");
  var epsilon2 = 1e-12;
  function cosh(x3) {
    return ((x3 = Math.exp(x3)) + 1 / x3) / 2;
  }
  function sinh(x3) {
    return ((x3 = Math.exp(x3)) - 1 / x3) / 2;
  }
  function tanh(x3) {
    return ((x3 = Math.exp(2 * x3)) - 1) / (x3 + 1);
  }
  var zoom = (function zoomRho(rho, rho2, rho4) {
    function zoom3(p02, p1) {
      var ux0 = p02[0], uy0 = p02[1], w0 = p02[2], ux1 = p1[0], uy1 = p1[1], w1 = p1[2], dx = ux1 - ux0, dy = uy1 - uy0, d2 = dx * dx + dy * dy, i, S;
      if (d2 < epsilon2) {
        S = Math.log(w1 / w0) / rho;
        i = function(t) {
          return [
            ux0 + t * dx,
            uy0 + t * dy,
            w0 * Math.exp(rho * t * S)
          ];
        };
      } else {
        var d1 = Math.sqrt(d2), b02 = (w1 * w1 - w0 * w0 + rho4 * d2) / (2 * w0 * rho2 * d1), b12 = (w1 * w1 - w0 * w0 - rho4 * d2) / (2 * w1 * rho2 * d1), r0 = Math.log(Math.sqrt(b02 * b02 + 1) - b02), r1 = Math.log(Math.sqrt(b12 * b12 + 1) - b12);
        S = (r1 - r0) / rho;
        i = function(t) {
          var s2 = t * S, coshr0 = cosh(r0), u2 = w0 / (rho2 * d1) * (coshr0 * tanh(rho * s2 + r0) - sinh(r0));
          return [
            ux0 + u2 * dx,
            uy0 + u2 * dy,
            w0 * coshr0 / cosh(rho * s2 + r0)
          ];
        };
      }
      i.duration = Math.abs(S) * 1e3 * rho / Math.SQRT2;
      return i;
    }
    zoom3.rho = function(_) {
      var _1 = Math.max(1e-3, +_), _2 = _1 * _1, _4 = _2 * _2;
      return zoomRho(_1, _2, _4);
    };
    return zoom3;
  })(Math.SQRT2, 2, 4);
  function hsl2(hue2) {
    return function(start2, end) {
      var h = hue2((start2 = hsl(start2)).h, (end = hsl(end)).h), s2 = nogamma(start2.s, end.s), l = nogamma(start2.l, end.l), opacity = nogamma(start2.opacity, end.opacity);
      return function(t) {
        start2.h = h(t);
        start2.s = s2(t);
        start2.l = l(t);
        start2.opacity = opacity(t);
        return start2 + "";
      };
    };
  }
  var hsl_default = hsl2(hue$1);
  var hslLong = hsl2(nogamma);
  function lab2(start2, end) {
    var l = nogamma((start2 = lab(start2)).l, (end = lab(end)).l), a4 = nogamma(start2.a, end.a), b = nogamma(start2.b, end.b), opacity = nogamma(start2.opacity, end.opacity);
    return function(t) {
      start2.l = l(t);
      start2.a = a4(t);
      start2.b = b(t);
      start2.opacity = opacity(t);
      return start2 + "";
    };
  }
  function hcl2(hue2) {
    return function(start2, end) {
      var h = hue2((start2 = hcl(start2)).h, (end = hcl(end)).h), c5 = nogamma(start2.c, end.c), l = nogamma(start2.l, end.l), opacity = nogamma(start2.opacity, end.opacity);
      return function(t) {
        start2.h = h(t);
        start2.c = c5(t);
        start2.l = l(t);
        start2.opacity = opacity(t);
        return start2 + "";
      };
    };
  }
  var hcl_default = hcl2(hue$1);
  var hclLong = hcl2(nogamma);
  function cubehelix2(hue2) {
    return (function cubehelixGamma(y3) {
      y3 = +y3;
      function cubehelix4(start2, end) {
        var h = hue2((start2 = cubehelix(start2)).h, (end = cubehelix(end)).h), s2 = nogamma(start2.s, end.s), l = nogamma(start2.l, end.l), opacity = nogamma(start2.opacity, end.opacity);
        return function(t) {
          start2.h = h(t);
          start2.s = s2(t);
          start2.l = l(Math.pow(t, y3));
          start2.opacity = opacity(t);
          return start2 + "";
        };
      }
      cubehelix4.gamma = cubehelixGamma;
      return cubehelix4;
    })(1);
  }
  var cubehelix_default = cubehelix2(hue$1);
  var cubehelixLong = cubehelix2(nogamma);
  function piecewise(interpolate3, values) {
    if (values === void 0) values = interpolate3, interpolate3 = value;
    var i = 0, n = values.length - 1, v = values[0], I = new Array(n < 0 ? 0 : n);
    while (i < n) I[i] = interpolate3(v, v = values[++i]);
    return function(t) {
      var i2 = Math.max(0, Math.min(n - 1, Math.floor(t *= n)));
      return I[i2](t - i2);
    };
  }
  function quantize(interpolator, n) {
    var samples = new Array(n);
    for (var i = 0; i < n; ++i) samples[i] = interpolator(i / (n - 1));
    return samples;
  }

  // node_modules/d3-timer/dist/d3-timer.mjs
  var frame = 0;
  var timeout$1 = 0;
  var interval$1 = 0;
  var pokeDelay = 1e3;
  var taskHead;
  var taskTail;
  var clockLast = 0;
  var clockNow = 0;
  var clockSkew = 0;
  var clock = typeof performance === "object" && performance.now ? performance : Date;
  var setFrame = typeof window === "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(f) {
    setTimeout(f, 17);
  };
  function now() {
    return clockNow || (setFrame(clearNow), clockNow = clock.now() + clockSkew);
  }
  function clearNow() {
    clockNow = 0;
  }
  function Timer() {
    this._call = this._time = this._next = null;
  }
  Timer.prototype = timer.prototype = {
    constructor: Timer,
    restart: function(callback, delay, time2) {
      if (typeof callback !== "function") throw new TypeError("callback is not a function");
      time2 = (time2 == null ? now() : +time2) + (delay == null ? 0 : +delay);
      if (!this._next && taskTail !== this) {
        if (taskTail) taskTail._next = this;
        else taskHead = this;
        taskTail = this;
      }
      this._call = callback;
      this._time = time2;
      sleep();
    },
    stop: function() {
      if (this._call) {
        this._call = null;
        this._time = Infinity;
        sleep();
      }
    }
  };
  function timer(callback, delay, time2) {
    var t = new Timer();
    t.restart(callback, delay, time2);
    return t;
  }
  function timerFlush() {
    now();
    ++frame;
    var t = taskHead, e;
    while (t) {
      if ((e = clockNow - t._time) >= 0) t._call.call(void 0, e);
      t = t._next;
    }
    --frame;
  }
  function wake() {
    clockNow = (clockLast = clock.now()) + clockSkew;
    frame = timeout$1 = 0;
    try {
      timerFlush();
    } finally {
      frame = 0;
      nap();
      clockNow = 0;
    }
  }
  function poke() {
    var now2 = clock.now(), delay = now2 - clockLast;
    if (delay > pokeDelay) clockSkew -= delay, clockLast = now2;
  }
  function nap() {
    var t03, t13 = taskHead, t22, time2 = Infinity;
    while (t13) {
      if (t13._call) {
        if (time2 > t13._time) time2 = t13._time;
        t03 = t13, t13 = t13._next;
      } else {
        t22 = t13._next, t13._next = null;
        t13 = t03 ? t03._next = t22 : taskHead = t22;
      }
    }
    taskTail = t03;
    sleep(time2);
  }
  function sleep(time2) {
    if (frame) return;
    if (timeout$1) timeout$1 = clearTimeout(timeout$1);
    var delay = time2 - clockNow;
    if (delay > 24) {
      if (time2 < Infinity) timeout$1 = setTimeout(wake, Math.ceil(time2 - clock.now() - clockSkew) + 1);
      if (interval$1) interval$1 = clearInterval(interval$1);
    } else {
      if (!interval$1) clockLast = clock.now(), interval$1 = setInterval(poke, pokeDelay);
      frame = 1, setFrame(wake);
    }
  }
  function timeout(callback, delay, time2) {
    var t = new Timer();
    delay = delay == null ? 0 : +delay;
    t.restart((elapsed) => {
      t.stop();
      callback(elapsed + delay);
    }, delay, time2);
    return t;
  }
  function interval(callback, delay, time2) {
    var t = new Timer(), total = delay;
    if (delay == null) return t.restart(callback, delay, time2), t;
    t._restart = t.restart;
    t.restart = function(callback2, delay2, time3) {
      delay2 = +delay2, time3 = time3 == null ? now() : +time3;
      t._restart(function tick(elapsed) {
        elapsed += total;
        t._restart(tick, total += delay2, time3);
        callback2(elapsed);
      }, delay2, time3);
    };
    t.restart(callback, delay, time2);
    return t;
  }

  // node_modules/d3-ease/dist/d3-ease.mjs
  var linear2 = (t) => +t;
  function quadIn(t) {
    return t * t;
  }
  function quadOut(t) {
    return t * (2 - t);
  }
  function quadInOut(t) {
    return ((t *= 2) <= 1 ? t * t : --t * (2 - t) + 1) / 2;
  }
  function cubicIn(t) {
    return t * t * t;
  }
  function cubicOut(t) {
    return --t * t * t + 1;
  }
  function cubicInOut(t) {
    return ((t *= 2) <= 1 ? t * t * t : (t -= 2) * t * t + 2) / 2;
  }
  var exponent = 3;
  var polyIn = (function custom(e) {
    e = +e;
    function polyIn2(t) {
      return Math.pow(t, e);
    }
    polyIn2.exponent = custom;
    return polyIn2;
  })(exponent);
  var polyOut = (function custom2(e) {
    e = +e;
    function polyOut2(t) {
      return 1 - Math.pow(1 - t, e);
    }
    polyOut2.exponent = custom2;
    return polyOut2;
  })(exponent);
  var polyInOut = (function custom3(e) {
    e = +e;
    function polyInOut2(t) {
      return ((t *= 2) <= 1 ? Math.pow(t, e) : 2 - Math.pow(2 - t, e)) / 2;
    }
    polyInOut2.exponent = custom3;
    return polyInOut2;
  })(exponent);
  var pi = Math.PI;
  var halfPi = pi / 2;
  function sinIn(t) {
    return +t === 1 ? 1 : 1 - Math.cos(t * halfPi);
  }
  function sinOut(t) {
    return Math.sin(t * halfPi);
  }
  function sinInOut(t) {
    return (1 - Math.cos(pi * t)) / 2;
  }
  function tpmt(x3) {
    return (Math.pow(2, -10 * x3) - 9765625e-10) * 1.0009775171065494;
  }
  function expIn(t) {
    return tpmt(1 - +t);
  }
  function expOut(t) {
    return 1 - tpmt(t);
  }
  function expInOut(t) {
    return ((t *= 2) <= 1 ? tpmt(1 - t) : 2 - tpmt(t - 1)) / 2;
  }
  function circleIn(t) {
    return 1 - Math.sqrt(1 - t * t);
  }
  function circleOut(t) {
    return Math.sqrt(1 - --t * t);
  }
  function circleInOut(t) {
    return ((t *= 2) <= 1 ? 1 - Math.sqrt(1 - t * t) : Math.sqrt(1 - (t -= 2) * t) + 1) / 2;
  }
  var b1 = 4 / 11;
  var b2 = 6 / 11;
  var b3 = 8 / 11;
  var b4 = 3 / 4;
  var b5 = 9 / 11;
  var b6 = 10 / 11;
  var b7 = 15 / 16;
  var b8 = 21 / 22;
  var b9 = 63 / 64;
  var b0 = 1 / b1 / b1;
  function bounceIn(t) {
    return 1 - bounceOut(1 - t);
  }
  function bounceOut(t) {
    return (t = +t) < b1 ? b0 * t * t : t < b3 ? b0 * (t -= b2) * t + b4 : t < b6 ? b0 * (t -= b5) * t + b7 : b0 * (t -= b8) * t + b9;
  }
  function bounceInOut(t) {
    return ((t *= 2) <= 1 ? 1 - bounceOut(1 - t) : bounceOut(t - 1) + 1) / 2;
  }
  var overshoot = 1.70158;
  var backIn = (function custom4(s2) {
    s2 = +s2;
    function backIn2(t) {
      return (t = +t) * t * (s2 * (t - 1) + t);
    }
    backIn2.overshoot = custom4;
    return backIn2;
  })(overshoot);
  var backOut = (function custom5(s2) {
    s2 = +s2;
    function backOut2(t) {
      return --t * t * ((t + 1) * s2 + t) + 1;
    }
    backOut2.overshoot = custom5;
    return backOut2;
  })(overshoot);
  var backInOut = (function custom6(s2) {
    s2 = +s2;
    function backInOut2(t) {
      return ((t *= 2) < 1 ? t * t * ((s2 + 1) * t - s2) : (t -= 2) * t * ((s2 + 1) * t + s2) + 2) / 2;
    }
    backInOut2.overshoot = custom6;
    return backInOut2;
  })(overshoot);
  var tau = 2 * Math.PI;
  var amplitude = 1;
  var period = 0.3;
  var elasticIn = (function custom7(a4, p) {
    var s2 = Math.asin(1 / (a4 = Math.max(1, a4))) * (p /= tau);
    function elasticIn2(t) {
      return a4 * tpmt(- --t) * Math.sin((s2 - t) / p);
    }
    elasticIn2.amplitude = function(a5) {
      return custom7(a5, p * tau);
    };
    elasticIn2.period = function(p2) {
      return custom7(a4, p2);
    };
    return elasticIn2;
  })(amplitude, period);
  var elasticOut = (function custom8(a4, p) {
    var s2 = Math.asin(1 / (a4 = Math.max(1, a4))) * (p /= tau);
    function elasticOut2(t) {
      return 1 - a4 * tpmt(t = +t) * Math.sin((t + s2) / p);
    }
    elasticOut2.amplitude = function(a5) {
      return custom8(a5, p * tau);
    };
    elasticOut2.period = function(p2) {
      return custom8(a4, p2);
    };
    return elasticOut2;
  })(amplitude, period);
  var elasticInOut = (function custom9(a4, p) {
    var s2 = Math.asin(1 / (a4 = Math.max(1, a4))) * (p /= tau);
    function elasticInOut2(t) {
      return ((t = t * 2 - 1) < 0 ? a4 * tpmt(-t) * Math.sin((s2 - t) / p) : 2 - a4 * tpmt(t) * Math.sin((s2 + t) / p)) / 2;
    }
    elasticInOut2.amplitude = function(a5) {
      return custom9(a5, p * tau);
    };
    elasticInOut2.period = function(p2) {
      return custom9(a4, p2);
    };
    return elasticInOut2;
  })(amplitude, period);

  // node_modules/d3-transition/dist/d3-transition.mjs
  var emptyOn = dispatch("start", "end", "cancel", "interrupt");
  var emptyTween = [];
  var CREATED = 0;
  var SCHEDULED = 1;
  var STARTING = 2;
  var STARTED = 3;
  var RUNNING = 4;
  var ENDING = 5;
  var ENDED = 6;
  function schedule(node, name, id2, index5, group2, timing) {
    var schedules = node.__transition;
    if (!schedules) node.__transition = {};
    else if (id2 in schedules) return;
    create2(node, id2, {
      name,
      index: index5,
      // For context during callback.
      group: group2,
      // For context during callback.
      on: emptyOn,
      tween: emptyTween,
      time: timing.time,
      delay: timing.delay,
      duration: timing.duration,
      ease: timing.ease,
      timer: null,
      state: CREATED
    });
  }
  function init(node, id2) {
    var schedule2 = get2(node, id2);
    if (schedule2.state > CREATED) throw new Error("too late; already scheduled");
    return schedule2;
  }
  function set3(node, id2) {
    var schedule2 = get2(node, id2);
    if (schedule2.state > STARTED) throw new Error("too late; already running");
    return schedule2;
  }
  function get2(node, id2) {
    var schedule2 = node.__transition;
    if (!schedule2 || !(schedule2 = schedule2[id2])) throw new Error("transition not found");
    return schedule2;
  }
  function create2(node, id2, self) {
    var schedules = node.__transition, tween;
    schedules[id2] = self;
    self.timer = timer(schedule2, 0, self.time);
    function schedule2(elapsed) {
      self.state = SCHEDULED;
      self.timer.restart(start2, self.delay, self.time);
      if (self.delay <= elapsed) start2(elapsed - self.delay);
    }
    function start2(elapsed) {
      var i, j, n, o;
      if (self.state !== SCHEDULED) return stop();
      for (i in schedules) {
        o = schedules[i];
        if (o.name !== self.name) continue;
        if (o.state === STARTED) return timeout(start2);
        if (o.state === RUNNING) {
          o.state = ENDED;
          o.timer.stop();
          o.on.call("interrupt", node, node.__data__, o.index, o.group);
          delete schedules[i];
        } else if (+i < id2) {
          o.state = ENDED;
          o.timer.stop();
          o.on.call("cancel", node, node.__data__, o.index, o.group);
          delete schedules[i];
        }
      }
      timeout(function() {
        if (self.state === STARTED) {
          self.state = RUNNING;
          self.timer.restart(tick, self.delay, self.time);
          tick(elapsed);
        }
      });
      self.state = STARTING;
      self.on.call("start", node, node.__data__, self.index, self.group);
      if (self.state !== STARTING) return;
      self.state = STARTED;
      tween = new Array(n = self.tween.length);
      for (i = 0, j = -1; i < n; ++i) {
        if (o = self.tween[i].value.call(node, node.__data__, self.index, self.group)) {
          tween[++j] = o;
        }
      }
      tween.length = j + 1;
    }
    function tick(elapsed) {
      var t = elapsed < self.duration ? self.ease.call(null, elapsed / self.duration) : (self.timer.restart(stop), self.state = ENDING, 1), i = -1, n = tween.length;
      while (++i < n) {
        tween[i].call(node, t);
      }
      if (self.state === ENDING) {
        self.on.call("end", node, node.__data__, self.index, self.group);
        stop();
      }
    }
    function stop() {
      self.state = ENDED;
      self.timer.stop();
      delete schedules[id2];
      for (var i in schedules) return;
      delete node.__transition;
    }
  }
  function interrupt(node, name) {
    var schedules = node.__transition, schedule2, active2, empty4 = true, i;
    if (!schedules) return;
    name = name == null ? null : name + "";
    for (i in schedules) {
      if ((schedule2 = schedules[i]).name !== name) {
        empty4 = false;
        continue;
      }
      active2 = schedule2.state > STARTING && schedule2.state < ENDING;
      schedule2.state = ENDED;
      schedule2.timer.stop();
      schedule2.on.call(active2 ? "interrupt" : "cancel", node, node.__data__, schedule2.index, schedule2.group);
      delete schedules[i];
    }
    if (empty4) delete node.__transition;
  }
  function selection_interrupt(name) {
    return this.each(function() {
      interrupt(this, name);
    });
  }
  function tweenRemove(id2, name) {
    var tween0, tween1;
    return function() {
      var schedule2 = set3(this, id2), tween = schedule2.tween;
      if (tween !== tween0) {
        tween1 = tween0 = tween;
        for (var i = 0, n = tween1.length; i < n; ++i) {
          if (tween1[i].name === name) {
            tween1 = tween1.slice();
            tween1.splice(i, 1);
            break;
          }
        }
      }
      schedule2.tween = tween1;
    };
  }
  function tweenFunction(id2, name, value2) {
    var tween0, tween1;
    if (typeof value2 !== "function") throw new Error();
    return function() {
      var schedule2 = set3(this, id2), tween = schedule2.tween;
      if (tween !== tween0) {
        tween1 = (tween0 = tween).slice();
        for (var t = { name, value: value2 }, i = 0, n = tween1.length; i < n; ++i) {
          if (tween1[i].name === name) {
            tween1[i] = t;
            break;
          }
        }
        if (i === n) tween1.push(t);
      }
      schedule2.tween = tween1;
    };
  }
  function transition_tween(name, value2) {
    var id2 = this._id;
    name += "";
    if (arguments.length < 2) {
      var tween = get2(this.node(), id2).tween;
      for (var i = 0, n = tween.length, t; i < n; ++i) {
        if ((t = tween[i]).name === name) {
          return t.value;
        }
      }
      return null;
    }
    return this.each((value2 == null ? tweenRemove : tweenFunction)(id2, name, value2));
  }
  function tweenValue(transition2, name, value2) {
    var id2 = transition2._id;
    transition2.each(function() {
      var schedule2 = set3(this, id2);
      (schedule2.value || (schedule2.value = {}))[name] = value2.apply(this, arguments);
    });
    return function(node) {
      return get2(node, id2).value[name];
    };
  }
  function interpolate(a4, b) {
    var c5;
    return (typeof b === "number" ? number3 : b instanceof color ? rgb2 : (c5 = color(b)) ? (b = c5, rgb2) : string)(a4, b);
  }
  function attrRemove2(name) {
    return function() {
      this.removeAttribute(name);
    };
  }
  function attrRemoveNS2(fullname) {
    return function() {
      this.removeAttributeNS(fullname.space, fullname.local);
    };
  }
  function attrConstant2(name, interpolate3, value1) {
    var string00, string1 = value1 + "", interpolate0;
    return function() {
      var string0 = this.getAttribute(name);
      return string0 === string1 ? null : string0 === string00 ? interpolate0 : interpolate0 = interpolate3(string00 = string0, value1);
    };
  }
  function attrConstantNS2(fullname, interpolate3, value1) {
    var string00, string1 = value1 + "", interpolate0;
    return function() {
      var string0 = this.getAttributeNS(fullname.space, fullname.local);
      return string0 === string1 ? null : string0 === string00 ? interpolate0 : interpolate0 = interpolate3(string00 = string0, value1);
    };
  }
  function attrFunction2(name, interpolate3, value2) {
    var string00, string10, interpolate0;
    return function() {
      var string0, value1 = value2(this), string1;
      if (value1 == null) return void this.removeAttribute(name);
      string0 = this.getAttribute(name);
      string1 = value1 + "";
      return string0 === string1 ? null : string0 === string00 && string1 === string10 ? interpolate0 : (string10 = string1, interpolate0 = interpolate3(string00 = string0, value1));
    };
  }
  function attrFunctionNS2(fullname, interpolate3, value2) {
    var string00, string10, interpolate0;
    return function() {
      var string0, value1 = value2(this), string1;
      if (value1 == null) return void this.removeAttributeNS(fullname.space, fullname.local);
      string0 = this.getAttributeNS(fullname.space, fullname.local);
      string1 = value1 + "";
      return string0 === string1 ? null : string0 === string00 && string1 === string10 ? interpolate0 : (string10 = string1, interpolate0 = interpolate3(string00 = string0, value1));
    };
  }
  function transition_attr(name, value2) {
    var fullname = namespace(name), i = fullname === "transform" ? interpolateTransformSvg : interpolate;
    return this.attrTween(name, typeof value2 === "function" ? (fullname.local ? attrFunctionNS2 : attrFunction2)(fullname, i, tweenValue(this, "attr." + name, value2)) : value2 == null ? (fullname.local ? attrRemoveNS2 : attrRemove2)(fullname) : (fullname.local ? attrConstantNS2 : attrConstant2)(fullname, i, value2));
  }
  function attrInterpolate(name, i) {
    return function(t) {
      this.setAttribute(name, i.call(this, t));
    };
  }
  function attrInterpolateNS(fullname, i) {
    return function(t) {
      this.setAttributeNS(fullname.space, fullname.local, i.call(this, t));
    };
  }
  function attrTweenNS(fullname, value2) {
    var t03, i0;
    function tween() {
      var i = value2.apply(this, arguments);
      if (i !== i0) t03 = (i0 = i) && attrInterpolateNS(fullname, i);
      return t03;
    }
    tween._value = value2;
    return tween;
  }
  function attrTween(name, value2) {
    var t03, i0;
    function tween() {
      var i = value2.apply(this, arguments);
      if (i !== i0) t03 = (i0 = i) && attrInterpolate(name, i);
      return t03;
    }
    tween._value = value2;
    return tween;
  }
  function transition_attrTween(name, value2) {
    var key = "attr." + name;
    if (arguments.length < 2) return (key = this.tween(key)) && key._value;
    if (value2 == null) return this.tween(key, null);
    if (typeof value2 !== "function") throw new Error();
    var fullname = namespace(name);
    return this.tween(key, (fullname.local ? attrTweenNS : attrTween)(fullname, value2));
  }
  function delayFunction(id2, value2) {
    return function() {
      init(this, id2).delay = +value2.apply(this, arguments);
    };
  }
  function delayConstant(id2, value2) {
    return value2 = +value2, function() {
      init(this, id2).delay = value2;
    };
  }
  function transition_delay(value2) {
    var id2 = this._id;
    return arguments.length ? this.each((typeof value2 === "function" ? delayFunction : delayConstant)(id2, value2)) : get2(this.node(), id2).delay;
  }
  function durationFunction(id2, value2) {
    return function() {
      set3(this, id2).duration = +value2.apply(this, arguments);
    };
  }
  function durationConstant(id2, value2) {
    return value2 = +value2, function() {
      set3(this, id2).duration = value2;
    };
  }
  function transition_duration(value2) {
    var id2 = this._id;
    return arguments.length ? this.each((typeof value2 === "function" ? durationFunction : durationConstant)(id2, value2)) : get2(this.node(), id2).duration;
  }
  function easeConstant(id2, value2) {
    if (typeof value2 !== "function") throw new Error();
    return function() {
      set3(this, id2).ease = value2;
    };
  }
  function transition_ease(value2) {
    var id2 = this._id;
    return arguments.length ? this.each(easeConstant(id2, value2)) : get2(this.node(), id2).ease;
  }
  function easeVarying(id2, value2) {
    return function() {
      var v = value2.apply(this, arguments);
      if (typeof v !== "function") throw new Error();
      set3(this, id2).ease = v;
    };
  }
  function transition_easeVarying(value2) {
    if (typeof value2 !== "function") throw new Error();
    return this.each(easeVarying(this._id, value2));
  }
  function transition_filter(match) {
    if (typeof match !== "function") match = matcher(match);
    for (var groups2 = this._groups, m3 = groups2.length, subgroups = new Array(m3), j = 0; j < m3; ++j) {
      for (var group2 = groups2[j], n = group2.length, subgroup = subgroups[j] = [], node, i = 0; i < n; ++i) {
        if ((node = group2[i]) && match.call(node, node.__data__, i, group2)) {
          subgroup.push(node);
        }
      }
    }
    return new Transition(subgroups, this._parents, this._name, this._id);
  }
  function transition_merge(transition2) {
    if (transition2._id !== this._id) throw new Error();
    for (var groups0 = this._groups, groups1 = transition2._groups, m0 = groups0.length, m1 = groups1.length, m3 = Math.min(m0, m1), merges = new Array(m0), j = 0; j < m3; ++j) {
      for (var group0 = groups0[j], group1 = groups1[j], n = group0.length, merge2 = merges[j] = new Array(n), node, i = 0; i < n; ++i) {
        if (node = group0[i] || group1[i]) {
          merge2[i] = node;
        }
      }
    }
    for (; j < m0; ++j) {
      merges[j] = groups0[j];
    }
    return new Transition(merges, this._parents, this._name, this._id);
  }
  function start(name) {
    return (name + "").trim().split(/^|\s+/).every(function(t) {
      var i = t.indexOf(".");
      if (i >= 0) t = t.slice(0, i);
      return !t || t === "start";
    });
  }
  function onFunction(id2, name, listener) {
    var on0, on1, sit = start(name) ? init : set3;
    return function() {
      var schedule2 = sit(this, id2), on = schedule2.on;
      if (on !== on0) (on1 = (on0 = on).copy()).on(name, listener);
      schedule2.on = on1;
    };
  }
  function transition_on(name, listener) {
    var id2 = this._id;
    return arguments.length < 2 ? get2(this.node(), id2).on.on(name) : this.each(onFunction(id2, name, listener));
  }
  function removeFunction(id2) {
    return function() {
      var parent = this.parentNode;
      for (var i in this.__transition) if (+i !== id2) return;
      if (parent) parent.removeChild(this);
    };
  }
  function transition_remove() {
    return this.on("end.remove", removeFunction(this._id));
  }
  function transition_select(select2) {
    var name = this._name, id2 = this._id;
    if (typeof select2 !== "function") select2 = selector(select2);
    for (var groups2 = this._groups, m3 = groups2.length, subgroups = new Array(m3), j = 0; j < m3; ++j) {
      for (var group2 = groups2[j], n = group2.length, subgroup = subgroups[j] = new Array(n), node, subnode, i = 0; i < n; ++i) {
        if ((node = group2[i]) && (subnode = select2.call(node, node.__data__, i, group2))) {
          if ("__data__" in node) subnode.__data__ = node.__data__;
          subgroup[i] = subnode;
          schedule(subgroup[i], name, id2, i, subgroup, get2(node, id2));
        }
      }
    }
    return new Transition(subgroups, this._parents, name, id2);
  }
  function transition_selectAll(select2) {
    var name = this._name, id2 = this._id;
    if (typeof select2 !== "function") select2 = selectorAll(select2);
    for (var groups2 = this._groups, m3 = groups2.length, subgroups = [], parents = [], j = 0; j < m3; ++j) {
      for (var group2 = groups2[j], n = group2.length, node, i = 0; i < n; ++i) {
        if (node = group2[i]) {
          for (var children2 = select2.call(node, node.__data__, i, group2), child, inherit2 = get2(node, id2), k2 = 0, l = children2.length; k2 < l; ++k2) {
            if (child = children2[k2]) {
              schedule(child, name, id2, k2, children2, inherit2);
            }
          }
          subgroups.push(children2);
          parents.push(node);
        }
      }
    }
    return new Transition(subgroups, parents, name, id2);
  }
  var Selection2 = selection.prototype.constructor;
  function transition_selection() {
    return new Selection2(this._groups, this._parents);
  }
  function styleNull(name, interpolate3) {
    var string00, string10, interpolate0;
    return function() {
      var string0 = styleValue(this, name), string1 = (this.style.removeProperty(name), styleValue(this, name));
      return string0 === string1 ? null : string0 === string00 && string1 === string10 ? interpolate0 : interpolate0 = interpolate3(string00 = string0, string10 = string1);
    };
  }
  function styleRemove2(name) {
    return function() {
      this.style.removeProperty(name);
    };
  }
  function styleConstant2(name, interpolate3, value1) {
    var string00, string1 = value1 + "", interpolate0;
    return function() {
      var string0 = styleValue(this, name);
      return string0 === string1 ? null : string0 === string00 ? interpolate0 : interpolate0 = interpolate3(string00 = string0, value1);
    };
  }
  function styleFunction2(name, interpolate3, value2) {
    var string00, string10, interpolate0;
    return function() {
      var string0 = styleValue(this, name), value1 = value2(this), string1 = value1 + "";
      if (value1 == null) string1 = value1 = (this.style.removeProperty(name), styleValue(this, name));
      return string0 === string1 ? null : string0 === string00 && string1 === string10 ? interpolate0 : (string10 = string1, interpolate0 = interpolate3(string00 = string0, value1));
    };
  }
  function styleMaybeRemove(id2, name) {
    var on0, on1, listener0, key = "style." + name, event = "end." + key, remove2;
    return function() {
      var schedule2 = set3(this, id2), on = schedule2.on, listener = schedule2.value[key] == null ? remove2 || (remove2 = styleRemove2(name)) : void 0;
      if (on !== on0 || listener0 !== listener) (on1 = (on0 = on).copy()).on(event, listener0 = listener);
      schedule2.on = on1;
    };
  }
  function transition_style(name, value2, priority) {
    var i = (name += "") === "transform" ? interpolateTransformCss : interpolate;
    return value2 == null ? this.styleTween(name, styleNull(name, i)).on("end.style." + name, styleRemove2(name)) : typeof value2 === "function" ? this.styleTween(name, styleFunction2(name, i, tweenValue(this, "style." + name, value2))).each(styleMaybeRemove(this._id, name)) : this.styleTween(name, styleConstant2(name, i, value2), priority).on("end.style." + name, null);
  }
  function styleInterpolate(name, i, priority) {
    return function(t) {
      this.style.setProperty(name, i.call(this, t), priority);
    };
  }
  function styleTween(name, value2, priority) {
    var t, i0;
    function tween() {
      var i = value2.apply(this, arguments);
      if (i !== i0) t = (i0 = i) && styleInterpolate(name, i, priority);
      return t;
    }
    tween._value = value2;
    return tween;
  }
  function transition_styleTween(name, value2, priority) {
    var key = "style." + (name += "");
    if (arguments.length < 2) return (key = this.tween(key)) && key._value;
    if (value2 == null) return this.tween(key, null);
    if (typeof value2 !== "function") throw new Error();
    return this.tween(key, styleTween(name, value2, priority == null ? "" : priority));
  }
  function textConstant2(value2) {
    return function() {
      this.textContent = value2;
    };
  }
  function textFunction2(value2) {
    return function() {
      var value1 = value2(this);
      this.textContent = value1 == null ? "" : value1;
    };
  }
  function transition_text(value2) {
    return this.tween("text", typeof value2 === "function" ? textFunction2(tweenValue(this, "text", value2)) : textConstant2(value2 == null ? "" : value2 + ""));
  }
  function textInterpolate(i) {
    return function(t) {
      this.textContent = i.call(this, t);
    };
  }
  function textTween(value2) {
    var t03, i0;
    function tween() {
      var i = value2.apply(this, arguments);
      if (i !== i0) t03 = (i0 = i) && textInterpolate(i);
      return t03;
    }
    tween._value = value2;
    return tween;
  }
  function transition_textTween(value2) {
    var key = "text";
    if (arguments.length < 1) return (key = this.tween(key)) && key._value;
    if (value2 == null) return this.tween(key, null);
    if (typeof value2 !== "function") throw new Error();
    return this.tween(key, textTween(value2));
  }
  function transition_transition() {
    var name = this._name, id0 = this._id, id1 = newId();
    for (var groups2 = this._groups, m3 = groups2.length, j = 0; j < m3; ++j) {
      for (var group2 = groups2[j], n = group2.length, node, i = 0; i < n; ++i) {
        if (node = group2[i]) {
          var inherit2 = get2(node, id0);
          schedule(node, name, id1, i, group2, {
            time: inherit2.time + inherit2.delay + inherit2.duration,
            delay: 0,
            duration: inherit2.duration,
            ease: inherit2.ease
          });
        }
      }
    }
    return new Transition(groups2, this._parents, name, id1);
  }
  function transition_end() {
    var on0, on1, that = this, id2 = that._id, size = that.size();
    return new Promise(function(resolve, reject) {
      var cancel = { value: reject }, end = { value: function() {
        if (--size === 0) resolve();
      } };
      that.each(function() {
        var schedule2 = set3(this, id2), on = schedule2.on;
        if (on !== on0) {
          on1 = (on0 = on).copy();
          on1._.cancel.push(cancel);
          on1._.interrupt.push(cancel);
          on1._.end.push(end);
        }
        schedule2.on = on1;
      });
      if (size === 0) resolve();
    });
  }
  var id = 0;
  function Transition(groups2, parents, name, id2) {
    this._groups = groups2;
    this._parents = parents;
    this._name = name;
    this._id = id2;
  }
  function transition(name) {
    return selection().transition(name);
  }
  function newId() {
    return ++id;
  }
  var selection_prototype = selection.prototype;
  Transition.prototype = transition.prototype = {
    constructor: Transition,
    select: transition_select,
    selectAll: transition_selectAll,
    selectChild: selection_prototype.selectChild,
    selectChildren: selection_prototype.selectChildren,
    filter: transition_filter,
    merge: transition_merge,
    selection: transition_selection,
    transition: transition_transition,
    call: selection_prototype.call,
    nodes: selection_prototype.nodes,
    node: selection_prototype.node,
    size: selection_prototype.size,
    empty: selection_prototype.empty,
    each: selection_prototype.each,
    on: transition_on,
    attr: transition_attr,
    attrTween: transition_attrTween,
    style: transition_style,
    styleTween: transition_styleTween,
    text: transition_text,
    textTween: transition_textTween,
    remove: transition_remove,
    tween: transition_tween,
    delay: transition_delay,
    duration: transition_duration,
    ease: transition_ease,
    easeVarying: transition_easeVarying,
    end: transition_end,
    [Symbol.iterator]: selection_prototype[Symbol.iterator]
  };
  var defaultTiming = {
    time: null,
    // Set on use.
    delay: 0,
    duration: 250,
    ease: cubicInOut
  };
  function inherit(node, id2) {
    var timing;
    while (!(timing = node.__transition) || !(timing = timing[id2])) {
      if (!(node = node.parentNode)) {
        throw new Error(`transition ${id2} not found`);
      }
    }
    return timing;
  }
  function selection_transition(name) {
    var id2, timing;
    if (name instanceof Transition) {
      id2 = name._id, name = name._name;
    } else {
      id2 = newId(), (timing = defaultTiming).time = now(), name = name == null ? null : name + "";
    }
    for (var groups2 = this._groups, m3 = groups2.length, j = 0; j < m3; ++j) {
      for (var group2 = groups2[j], n = group2.length, node, i = 0; i < n; ++i) {
        if (node = group2[i]) {
          schedule(node, name, id2, i, group2, timing || inherit(node, id2));
        }
      }
    }
    return new Transition(groups2, this._parents, name, id2);
  }
  selection.prototype.interrupt = selection_interrupt;
  selection.prototype.transition = selection_transition;
  var root2 = [null];
  function active(node, name) {
    var schedules = node.__transition, schedule2, i;
    if (schedules) {
      name = name == null ? null : name + "";
      for (i in schedules) {
        if ((schedule2 = schedules[i]).state > SCHEDULED && schedule2.name === name) {
          return new Transition([[node]], root2, name, +i);
        }
      }
    }
    return null;
  }

  // node_modules/d3-brush/dist/d3-brush.mjs
  var constant5 = (x3) => () => x3;
  function BrushEvent(type2, {
    sourceEvent: sourceEvent2,
    target,
    selection: selection2,
    mode: mode2,
    dispatch: dispatch2
  }) {
    Object.defineProperties(this, {
      type: { value: type2, enumerable: true, configurable: true },
      sourceEvent: { value: sourceEvent2, enumerable: true, configurable: true },
      target: { value: target, enumerable: true, configurable: true },
      selection: { value: selection2, enumerable: true, configurable: true },
      mode: { value: mode2, enumerable: true, configurable: true },
      _: { value: dispatch2 }
    });
  }
  function nopropagation2(event) {
    event.stopImmediatePropagation();
  }
  function noevent2(event) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
  var MODE_DRAG = { name: "drag" };
  var MODE_SPACE = { name: "space" };
  var MODE_HANDLE = { name: "handle" };
  var MODE_CENTER = { name: "center" };
  var { abs, max: max2, min: min2 } = Math;
  function number1(e) {
    return [+e[0], +e[1]];
  }
  function number22(e) {
    return [number1(e[0]), number1(e[1])];
  }
  var X = {
    name: "x",
    handles: ["w", "e"].map(type),
    input: function(x3, e) {
      return x3 == null ? null : [[+x3[0], e[0][1]], [+x3[1], e[1][1]]];
    },
    output: function(xy) {
      return xy && [xy[0][0], xy[1][0]];
    }
  };
  var Y = {
    name: "y",
    handles: ["n", "s"].map(type),
    input: function(y3, e) {
      return y3 == null ? null : [[e[0][0], +y3[0]], [e[1][0], +y3[1]]];
    },
    output: function(xy) {
      return xy && [xy[0][1], xy[1][1]];
    }
  };
  var XY = {
    name: "xy",
    handles: ["n", "w", "e", "s", "nw", "ne", "sw", "se"].map(type),
    input: function(xy) {
      return xy == null ? null : number22(xy);
    },
    output: function(xy) {
      return xy;
    }
  };
  var cursors = {
    overlay: "crosshair",
    selection: "move",
    n: "ns-resize",
    e: "ew-resize",
    s: "ns-resize",
    w: "ew-resize",
    nw: "nwse-resize",
    ne: "nesw-resize",
    se: "nwse-resize",
    sw: "nesw-resize"
  };
  var flipX = {
    e: "w",
    w: "e",
    nw: "ne",
    ne: "nw",
    se: "sw",
    sw: "se"
  };
  var flipY = {
    n: "s",
    s: "n",
    nw: "sw",
    ne: "se",
    se: "ne",
    sw: "nw"
  };
  var signsX = {
    overlay: 1,
    selection: 1,
    n: null,
    e: 1,
    s: null,
    w: -1,
    nw: -1,
    ne: 1,
    se: 1,
    sw: -1
  };
  var signsY = {
    overlay: 1,
    selection: 1,
    n: -1,
    e: null,
    s: 1,
    w: null,
    nw: -1,
    ne: -1,
    se: 1,
    sw: 1
  };
  function type(t) {
    return { type: t };
  }
  function defaultFilter2(event) {
    return !event.ctrlKey && !event.button;
  }
  function defaultExtent() {
    var svg3 = this.ownerSVGElement || this;
    if (svg3.hasAttribute("viewBox")) {
      svg3 = svg3.viewBox.baseVal;
      return [[svg3.x, svg3.y], [svg3.x + svg3.width, svg3.y + svg3.height]];
    }
    return [[0, 0], [svg3.width.baseVal.value, svg3.height.baseVal.value]];
  }
  function defaultTouchable2() {
    return navigator.maxTouchPoints || "ontouchstart" in this;
  }
  function local2(node) {
    while (!node.__brush) if (!(node = node.parentNode)) return;
    return node.__brush;
  }
  function empty3(extent3) {
    return extent3[0][0] === extent3[1][0] || extent3[0][1] === extent3[1][1];
  }
  function brushSelection(node) {
    var state = node.__brush;
    return state ? state.dim.output(state.selection) : null;
  }
  function brushX() {
    return brush(X);
  }
  function brushY() {
    return brush(Y);
  }
  function brush_default() {
    return brush(XY);
  }
  function brush(dim) {
    var extent3 = defaultExtent, filter3 = defaultFilter2, touchable = defaultTouchable2, keys = true, listeners = dispatch("start", "brush", "end"), handleSize = 6, touchending;
    function brush2(group2) {
      var overlay = group2.property("__brush", initialize2).selectAll(".overlay").data([type("overlay")]);
      overlay.enter().append("rect").attr("class", "overlay").attr("pointer-events", "all").attr("cursor", cursors.overlay).merge(overlay).each(function() {
        var extent4 = local2(this).extent;
        select(this).attr("x", extent4[0][0]).attr("y", extent4[0][1]).attr("width", extent4[1][0] - extent4[0][0]).attr("height", extent4[1][1] - extent4[0][1]);
      });
      group2.selectAll(".selection").data([type("selection")]).enter().append("rect").attr("class", "selection").attr("cursor", cursors.selection).attr("fill", "#777").attr("fill-opacity", 0.3).attr("stroke", "#fff").attr("shape-rendering", "crispEdges");
      var handle = group2.selectAll(".handle").data(dim.handles, function(d) {
        return d.type;
      });
      handle.exit().remove();
      handle.enter().append("rect").attr("class", function(d) {
        return "handle handle--" + d.type;
      }).attr("cursor", function(d) {
        return cursors[d.type];
      });
      group2.each(redraw).attr("fill", "none").attr("pointer-events", "all").on("mousedown.brush", started).filter(touchable).on("touchstart.brush", started).on("touchmove.brush", touchmoved).on("touchend.brush touchcancel.brush", touchended).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
    }
    brush2.move = function(group2, selection2, event) {
      if (group2.tween) {
        group2.on("start.brush", function(event2) {
          emitter(this, arguments).beforestart().start(event2);
        }).on("interrupt.brush end.brush", function(event2) {
          emitter(this, arguments).end(event2);
        }).tween("brush", function() {
          var that = this, state = that.__brush, emit = emitter(that, arguments), selection0 = state.selection, selection1 = dim.input(typeof selection2 === "function" ? selection2.apply(this, arguments) : selection2, state.extent), i = value(selection0, selection1);
          function tween(t) {
            state.selection = t === 1 && selection1 === null ? null : i(t);
            redraw.call(that);
            emit.brush();
          }
          return selection0 !== null && selection1 !== null ? tween : tween(1);
        });
      } else {
        group2.each(function() {
          var that = this, args = arguments, state = that.__brush, selection1 = dim.input(typeof selection2 === "function" ? selection2.apply(that, args) : selection2, state.extent), emit = emitter(that, args).beforestart();
          interrupt(that);
          state.selection = selection1 === null ? null : selection1;
          redraw.call(that);
          emit.start(event).brush(event).end(event);
        });
      }
    };
    brush2.clear = function(group2, event) {
      brush2.move(group2, null, event);
    };
    function redraw() {
      var group2 = select(this), selection2 = local2(this).selection;
      if (selection2) {
        group2.selectAll(".selection").style("display", null).attr("x", selection2[0][0]).attr("y", selection2[0][1]).attr("width", selection2[1][0] - selection2[0][0]).attr("height", selection2[1][1] - selection2[0][1]);
        group2.selectAll(".handle").style("display", null).attr("x", function(d) {
          return d.type[d.type.length - 1] === "e" ? selection2[1][0] - handleSize / 2 : selection2[0][0] - handleSize / 2;
        }).attr("y", function(d) {
          return d.type[0] === "s" ? selection2[1][1] - handleSize / 2 : selection2[0][1] - handleSize / 2;
        }).attr("width", function(d) {
          return d.type === "n" || d.type === "s" ? selection2[1][0] - selection2[0][0] + handleSize : handleSize;
        }).attr("height", function(d) {
          return d.type === "e" || d.type === "w" ? selection2[1][1] - selection2[0][1] + handleSize : handleSize;
        });
      } else {
        group2.selectAll(".selection,.handle").style("display", "none").attr("x", null).attr("y", null).attr("width", null).attr("height", null);
      }
    }
    function emitter(that, args, clean) {
      var emit = that.__brush.emitter;
      return emit && (!clean || !emit.clean) ? emit : new Emitter(that, args, clean);
    }
    function Emitter(that, args, clean) {
      this.that = that;
      this.args = args;
      this.state = that.__brush;
      this.active = 0;
      this.clean = clean;
    }
    Emitter.prototype = {
      beforestart: function() {
        if (++this.active === 1) this.state.emitter = this, this.starting = true;
        return this;
      },
      start: function(event, mode2) {
        if (this.starting) this.starting = false, this.emit("start", event, mode2);
        else this.emit("brush", event);
        return this;
      },
      brush: function(event, mode2) {
        this.emit("brush", event, mode2);
        return this;
      },
      end: function(event, mode2) {
        if (--this.active === 0) delete this.state.emitter, this.emit("end", event, mode2);
        return this;
      },
      emit: function(type2, event, mode2) {
        var d = select(this.that).datum();
        listeners.call(
          type2,
          this.that,
          new BrushEvent(type2, {
            sourceEvent: event,
            target: brush2,
            selection: dim.output(this.state.selection),
            mode: mode2,
            dispatch: listeners
          }),
          d
        );
      }
    };
    function started(event) {
      if (touchending && !event.touches) return;
      if (!filter3.apply(this, arguments)) return;
      var that = this, type2 = event.target.__data__.type, mode2 = (keys && event.metaKey ? type2 = "overlay" : type2) === "selection" ? MODE_DRAG : keys && event.altKey ? MODE_CENTER : MODE_HANDLE, signX = dim === Y ? null : signsX[type2], signY = dim === X ? null : signsY[type2], state = local2(that), extent4 = state.extent, selection2 = state.selection, W = extent4[0][0], w0, w1, N = extent4[0][1], n0, n1, E2 = extent4[1][0], e0, e1, S = extent4[1][1], s0, s1, dx = 0, dy = 0, moving, shifting = signX && signY && keys && event.shiftKey, lockX, lockY, points = Array.from(event.touches || [event], (t) => {
        const i = t.identifier;
        t = pointer(t, that);
        t.point0 = t.slice();
        t.identifier = i;
        return t;
      });
      interrupt(that);
      var emit = emitter(that, arguments, true).beforestart();
      if (type2 === "overlay") {
        if (selection2) moving = true;
        const pts = [points[0], points[1] || points[0]];
        state.selection = selection2 = [[
          w0 = dim === Y ? W : min2(pts[0][0], pts[1][0]),
          n0 = dim === X ? N : min2(pts[0][1], pts[1][1])
        ], [
          e0 = dim === Y ? E2 : max2(pts[0][0], pts[1][0]),
          s0 = dim === X ? S : max2(pts[0][1], pts[1][1])
        ]];
        if (points.length > 1) move(event);
      } else {
        w0 = selection2[0][0];
        n0 = selection2[0][1];
        e0 = selection2[1][0];
        s0 = selection2[1][1];
      }
      w1 = w0;
      n1 = n0;
      e1 = e0;
      s1 = s0;
      var group2 = select(that).attr("pointer-events", "none");
      var overlay = group2.selectAll(".overlay").attr("cursor", cursors[type2]);
      if (event.touches) {
        emit.moved = moved;
        emit.ended = ended;
      } else {
        var view = select(event.view).on("mousemove.brush", moved, true).on("mouseup.brush", ended, true);
        if (keys) view.on("keydown.brush", keydowned, true).on("keyup.brush", keyupped, true);
        nodrag(event.view);
      }
      redraw.call(that);
      emit.start(event, mode2.name);
      function moved(event2) {
        for (const p of event2.changedTouches || [event2]) {
          for (const d of points)
            if (d.identifier === p.identifier) d.cur = pointer(p, that);
        }
        if (shifting && !lockX && !lockY && points.length === 1) {
          const point3 = points[0];
          if (abs(point3.cur[0] - point3[0]) > abs(point3.cur[1] - point3[1]))
            lockY = true;
          else
            lockX = true;
        }
        for (const point3 of points)
          if (point3.cur) point3[0] = point3.cur[0], point3[1] = point3.cur[1];
        moving = true;
        noevent2(event2);
        move(event2);
      }
      function move(event2) {
        const point3 = points[0], point0 = point3.point0;
        var t;
        dx = point3[0] - point0[0];
        dy = point3[1] - point0[1];
        switch (mode2) {
          case MODE_SPACE:
          case MODE_DRAG: {
            if (signX) dx = max2(W - w0, min2(E2 - e0, dx)), w1 = w0 + dx, e1 = e0 + dx;
            if (signY) dy = max2(N - n0, min2(S - s0, dy)), n1 = n0 + dy, s1 = s0 + dy;
            break;
          }
          case MODE_HANDLE: {
            if (points[1]) {
              if (signX) w1 = max2(W, min2(E2, points[0][0])), e1 = max2(W, min2(E2, points[1][0])), signX = 1;
              if (signY) n1 = max2(N, min2(S, points[0][1])), s1 = max2(N, min2(S, points[1][1])), signY = 1;
            } else {
              if (signX < 0) dx = max2(W - w0, min2(E2 - w0, dx)), w1 = w0 + dx, e1 = e0;
              else if (signX > 0) dx = max2(W - e0, min2(E2 - e0, dx)), w1 = w0, e1 = e0 + dx;
              if (signY < 0) dy = max2(N - n0, min2(S - n0, dy)), n1 = n0 + dy, s1 = s0;
              else if (signY > 0) dy = max2(N - s0, min2(S - s0, dy)), n1 = n0, s1 = s0 + dy;
            }
            break;
          }
          case MODE_CENTER: {
            if (signX) w1 = max2(W, min2(E2, w0 - dx * signX)), e1 = max2(W, min2(E2, e0 + dx * signX));
            if (signY) n1 = max2(N, min2(S, n0 - dy * signY)), s1 = max2(N, min2(S, s0 + dy * signY));
            break;
          }
        }
        if (e1 < w1) {
          signX *= -1;
          t = w0, w0 = e0, e0 = t;
          t = w1, w1 = e1, e1 = t;
          if (type2 in flipX) overlay.attr("cursor", cursors[type2 = flipX[type2]]);
        }
        if (s1 < n1) {
          signY *= -1;
          t = n0, n0 = s0, s0 = t;
          t = n1, n1 = s1, s1 = t;
          if (type2 in flipY) overlay.attr("cursor", cursors[type2 = flipY[type2]]);
        }
        if (state.selection) selection2 = state.selection;
        if (lockX) w1 = selection2[0][0], e1 = selection2[1][0];
        if (lockY) n1 = selection2[0][1], s1 = selection2[1][1];
        if (selection2[0][0] !== w1 || selection2[0][1] !== n1 || selection2[1][0] !== e1 || selection2[1][1] !== s1) {
          state.selection = [[w1, n1], [e1, s1]];
          redraw.call(that);
          emit.brush(event2, mode2.name);
        }
      }
      function ended(event2) {
        nopropagation2(event2);
        if (event2.touches) {
          if (event2.touches.length) return;
          if (touchending) clearTimeout(touchending);
          touchending = setTimeout(function() {
            touchending = null;
          }, 500);
        } else {
          yesdrag(event2.view, moving);
          view.on("keydown.brush keyup.brush mousemove.brush mouseup.brush", null);
        }
        group2.attr("pointer-events", "all");
        overlay.attr("cursor", cursors.overlay);
        if (state.selection) selection2 = state.selection;
        if (empty3(selection2)) state.selection = null, redraw.call(that);
        emit.end(event2, mode2.name);
      }
      function keydowned(event2) {
        switch (event2.keyCode) {
          case 16: {
            shifting = signX && signY;
            break;
          }
          case 18: {
            if (mode2 === MODE_HANDLE) {
              if (signX) e0 = e1 - dx * signX, w0 = w1 + dx * signX;
              if (signY) s0 = s1 - dy * signY, n0 = n1 + dy * signY;
              mode2 = MODE_CENTER;
              move(event2);
            }
            break;
          }
          case 32: {
            if (mode2 === MODE_HANDLE || mode2 === MODE_CENTER) {
              if (signX < 0) e0 = e1 - dx;
              else if (signX > 0) w0 = w1 - dx;
              if (signY < 0) s0 = s1 - dy;
              else if (signY > 0) n0 = n1 - dy;
              mode2 = MODE_SPACE;
              overlay.attr("cursor", cursors.selection);
              move(event2);
            }
            break;
          }
          default:
            return;
        }
        noevent2(event2);
      }
      function keyupped(event2) {
        switch (event2.keyCode) {
          case 16: {
            if (shifting) {
              lockX = lockY = shifting = false;
              move(event2);
            }
            break;
          }
          case 18: {
            if (mode2 === MODE_CENTER) {
              if (signX < 0) e0 = e1;
              else if (signX > 0) w0 = w1;
              if (signY < 0) s0 = s1;
              else if (signY > 0) n0 = n1;
              mode2 = MODE_HANDLE;
              move(event2);
            }
            break;
          }
          case 32: {
            if (mode2 === MODE_SPACE) {
              if (event2.altKey) {
                if (signX) e0 = e1 - dx * signX, w0 = w1 + dx * signX;
                if (signY) s0 = s1 - dy * signY, n0 = n1 + dy * signY;
                mode2 = MODE_CENTER;
              } else {
                if (signX < 0) e0 = e1;
                else if (signX > 0) w0 = w1;
                if (signY < 0) s0 = s1;
                else if (signY > 0) n0 = n1;
                mode2 = MODE_HANDLE;
              }
              overlay.attr("cursor", cursors[type2]);
              move(event2);
            }
            break;
          }
          default:
            return;
        }
        noevent2(event2);
      }
    }
    function touchmoved(event) {
      emitter(this, arguments).moved(event);
    }
    function touchended(event) {
      emitter(this, arguments).ended(event);
    }
    function initialize2() {
      var state = this.__brush || { selection: null };
      state.extent = number22(extent3.apply(this, arguments));
      state.dim = dim;
      return state;
    }
    brush2.extent = function(_) {
      return arguments.length ? (extent3 = typeof _ === "function" ? _ : constant5(number22(_)), brush2) : extent3;
    };
    brush2.filter = function(_) {
      return arguments.length ? (filter3 = typeof _ === "function" ? _ : constant5(!!_), brush2) : filter3;
    };
    brush2.touchable = function(_) {
      return arguments.length ? (touchable = typeof _ === "function" ? _ : constant5(!!_), brush2) : touchable;
    };
    brush2.handleSize = function(_) {
      return arguments.length ? (handleSize = +_, brush2) : handleSize;
    };
    brush2.keyModifiers = function(_) {
      return arguments.length ? (keys = !!_, brush2) : keys;
    };
    brush2.on = function() {
      var value2 = listeners.on.apply(listeners, arguments);
      return value2 === listeners ? brush2 : value2;
    };
    return brush2;
  }

  // node_modules/d3-path/dist/d3-path.mjs
  var pi2 = Math.PI;
  var tau2 = 2 * pi2;
  var epsilon3 = 1e-6;
  var tauEpsilon = tau2 - epsilon3;
  function append(strings) {
    this._ += strings[0];
    for (let i = 1, n = strings.length; i < n; ++i) {
      this._ += arguments[i] + strings[i];
    }
  }
  function appendRound(digits) {
    let d = Math.floor(digits);
    if (!(d >= 0)) throw new Error(`invalid digits: ${digits}`);
    if (d > 15) return append;
    const k2 = __pow(10, d);
    return function(strings) {
      this._ += strings[0];
      for (let i = 1, n = strings.length; i < n; ++i) {
        this._ += Math.round(arguments[i] * k2) / k2 + strings[i];
      }
    };
  }
  function equal(x02, y02, x12, y12) {
    return x02 === x12 && y02 === y12;
  }
  function equalRound(digits) {
    const d = Math.floor(digits);
    if (!(d <= 15)) return equal;
    const k2 = __pow(10, d);
    const r = function(value2) {
      return Math.round(value2 * k2);
    };
    return function(x02, y02, x12, y12) {
      return r(x02) === r(x12) && r(y02) === r(y12);
    };
  }
  var Path = class {
    constructor(digits) {
      this._x0 = this._y0 = // start of current subpath
      this._x1 = this._y1 = null;
      this._ = "";
      this._append = digits == null ? append : appendRound(digits);
      this._equal = digits == null ? equal : equalRound(digits);
    }
    moveTo(x3, y3) {
      this._append`M${this._x0 = this._x1 = +x3},${this._y0 = this._y1 = +y3}`;
    }
    closePath() {
      if (this._x1 !== null) {
        this._x1 = this._x0, this._y1 = this._y0;
        this._append`Z`;
      }
    }
    lineTo(x3, y3) {
      this._append`L${this._x1 = +x3},${this._y1 = +y3}`;
    }
    quadraticCurveTo(x12, y12, x3, y3) {
      this._append`Q${+x12},${+y12},${this._x1 = +x3},${this._y1 = +y3}`;
    }
    bezierCurveTo(x12, y12, x22, y22, x3, y3) {
      this._append`C${+x12},${+y12},${+x22},${+y22},${this._x1 = +x3},${this._y1 = +y3}`;
    }
    arcTo(x12, y12, x22, y22, r) {
      x12 = +x12, y12 = +y12, x22 = +x22, y22 = +y22, r = +r;
      if (r < 0) throw new Error(`negative radius: ${r}`);
      let x02 = this._x1, y02 = this._y1, x21 = x22 - x12, y21 = y22 - y12, x01 = x02 - x12, y01 = y02 - y12, l01_2 = x01 * x01 + y01 * y01;
      if (this._x1 === null) {
        this._append`M${this._x1 = x12},${this._y1 = y12}`;
      } else if (!(l01_2 > epsilon3)) ;
      else if (!(Math.abs(y01 * x21 - y21 * x01) > epsilon3) || !r) {
        this._append`L${this._x1 = x12},${this._y1 = y12}`;
      } else {
        let x20 = x22 - x02, y20 = y22 - y02, l21_2 = x21 * x21 + y21 * y21, l20_2 = x20 * x20 + y20 * y20, l21 = Math.sqrt(l21_2), l01 = Math.sqrt(l01_2), l = r * Math.tan((pi2 - Math.acos((l21_2 + l01_2 - l20_2) / (2 * l21 * l01))) / 2), t01 = l / l01, t21 = l / l21;
        if (Math.abs(t01 - 1) > epsilon3) {
          this._append`L${x12 + t01 * x01},${y12 + t01 * y01}`;
        }
        this._append`A${r},${r},0,0,${+(y01 * x20 > x01 * y20)},${this._x1 = x12 + t21 * x21},${this._y1 = y12 + t21 * y21}`;
      }
    }
    arc(x3, y3, r, a0, a1, ccw) {
      x3 = +x3, y3 = +y3, r = +r, ccw = !!ccw;
      if (r < 0) throw new Error(`negative radius: ${r}`);
      let dx = r * Math.cos(a0), dy = r * Math.sin(a0), x02 = x3 + dx, y02 = y3 + dy, cw = 1 ^ ccw, da = ccw ? a0 - a1 : a1 - a0;
      if (this._x1 === null) {
        this._append`M${x02},${y02}`;
      } else if (Math.abs(this._x1 - x02) > epsilon3 || Math.abs(this._y1 - y02) > epsilon3) {
        this._append`L${x02},${y02}`;
      }
      if (!r) return;
      if (da < 0) da = da % tau2 + tau2;
      if (da > tauEpsilon) {
        this._append`A${r},${r},0,1,${cw},${x3 - dx},${y3 - dy}A${r},${r},0,1,${cw},${this._x1 = x02},${this._y1 = y02}`;
      } else if (da > epsilon3) {
        const x12 = x3 + r * Math.cos(a1);
        const y12 = y3 + r * Math.sin(a1);
        if (da >= pi2 && this._equal(x02, y02, x12, y12)) {
          da /= 2;
          let a00 = a0 + da;
          this._append`A${r},${r},0,${+(da >= pi2)},${cw},${x3 + r * Math.cos(a00)},${y3 + r * Math.sin(a00)}`;
        }
        this._append`A${r},${r},0,${+(da >= pi2)},${cw},${this._x1 = x12},${this._y1 = y12}`;
      }
    }
    rect(x3, y3, w, h) {
      this._append`M${this._x0 = this._x1 = +x3},${this._y0 = this._y1 = +y3}h${w = +w}v${+h}h${-w}Z`;
    }
    toString() {
      return this._;
    }
  };
  function path() {
    return new Path();
  }
  path.prototype = Path.prototype;
  function pathRound(digits = 3) {
    return new Path(+digits);
  }

  // node_modules/d3-chord/dist/d3-chord.mjs
  var abs2 = Math.abs;
  var cos = Math.cos;
  var sin = Math.sin;
  var pi3 = Math.PI;
  var halfPi2 = pi3 / 2;
  var tau3 = pi3 * 2;
  var max3 = Math.max;
  var epsilon4 = 1e-12;
  function range2(i, j) {
    return Array.from({ length: j - i }, (_, k2) => i + k2);
  }
  function compareValue(compare) {
    return function(a4, b) {
      return compare(
        a4.source.value + a4.target.value,
        b.source.value + b.target.value
      );
    };
  }
  function chord_default() {
    return chord(false, false);
  }
  function chordTranspose() {
    return chord(false, true);
  }
  function chordDirected() {
    return chord(true, false);
  }
  function chord(directed, transpose2) {
    var padAngle = 0, sortGroups = null, sortSubgroups = null, sortChords = null;
    function chord2(matrix) {
      var n = matrix.length, groupSums = new Array(n), groupIndex = range2(0, n), chords = new Array(n * n), groups2 = new Array(n), k2 = 0, dx;
      matrix = Float64Array.from({ length: n * n }, transpose2 ? (_, i) => matrix[i % n][i / n | 0] : (_, i) => matrix[i / n | 0][i % n]);
      for (let i = 0; i < n; ++i) {
        let x3 = 0;
        for (let j = 0; j < n; ++j) x3 += matrix[i * n + j] + directed * matrix[j * n + i];
        k2 += groupSums[i] = x3;
      }
      k2 = max3(0, tau3 - padAngle * n) / k2;
      dx = k2 ? padAngle : tau3 / n;
      {
        let x3 = 0;
        if (sortGroups) groupIndex.sort((a4, b) => sortGroups(groupSums[a4], groupSums[b]));
        for (const i of groupIndex) {
          const x02 = x3;
          if (directed) {
            const subgroupIndex = range2(~n + 1, n).filter((j) => j < 0 ? matrix[~j * n + i] : matrix[i * n + j]);
            if (sortSubgroups) subgroupIndex.sort((a4, b) => sortSubgroups(a4 < 0 ? -matrix[~a4 * n + i] : matrix[i * n + a4], b < 0 ? -matrix[~b * n + i] : matrix[i * n + b]));
            for (const j of subgroupIndex) {
              if (j < 0) {
                const chord3 = chords[~j * n + i] || (chords[~j * n + i] = { source: null, target: null });
                chord3.target = { index: i, startAngle: x3, endAngle: x3 += matrix[~j * n + i] * k2, value: matrix[~j * n + i] };
              } else {
                const chord3 = chords[i * n + j] || (chords[i * n + j] = { source: null, target: null });
                chord3.source = { index: i, startAngle: x3, endAngle: x3 += matrix[i * n + j] * k2, value: matrix[i * n + j] };
              }
            }
            groups2[i] = { index: i, startAngle: x02, endAngle: x3, value: groupSums[i] };
          } else {
            const subgroupIndex = range2(0, n).filter((j) => matrix[i * n + j] || matrix[j * n + i]);
            if (sortSubgroups) subgroupIndex.sort((a4, b) => sortSubgroups(matrix[i * n + a4], matrix[i * n + b]));
            for (const j of subgroupIndex) {
              let chord3;
              if (i < j) {
                chord3 = chords[i * n + j] || (chords[i * n + j] = { source: null, target: null });
                chord3.source = { index: i, startAngle: x3, endAngle: x3 += matrix[i * n + j] * k2, value: matrix[i * n + j] };
              } else {
                chord3 = chords[j * n + i] || (chords[j * n + i] = { source: null, target: null });
                chord3.target = { index: i, startAngle: x3, endAngle: x3 += matrix[i * n + j] * k2, value: matrix[i * n + j] };
                if (i === j) chord3.source = chord3.target;
              }
              if (chord3.source && chord3.target && chord3.source.value < chord3.target.value) {
                const source = chord3.source;
                chord3.source = chord3.target;
                chord3.target = source;
              }
            }
            groups2[i] = { index: i, startAngle: x02, endAngle: x3, value: groupSums[i] };
          }
          x3 += dx;
        }
      }
      chords = Object.values(chords);
      chords.groups = groups2;
      return sortChords ? chords.sort(sortChords) : chords;
    }
    chord2.padAngle = function(_) {
      return arguments.length ? (padAngle = max3(0, _), chord2) : padAngle;
    };
    chord2.sortGroups = function(_) {
      return arguments.length ? (sortGroups = _, chord2) : sortGroups;
    };
    chord2.sortSubgroups = function(_) {
      return arguments.length ? (sortSubgroups = _, chord2) : sortSubgroups;
    };
    chord2.sortChords = function(_) {
      return arguments.length ? (_ == null ? sortChords = null : (sortChords = compareValue(_))._ = _, chord2) : sortChords && sortChords._;
    };
    return chord2;
  }
  var slice2 = Array.prototype.slice;
  function constant6(x3) {
    return function() {
      return x3;
    };
  }
  function defaultSource(d) {
    return d.source;
  }
  function defaultTarget(d) {
    return d.target;
  }
  function defaultRadius(d) {
    return d.radius;
  }
  function defaultStartAngle(d) {
    return d.startAngle;
  }
  function defaultEndAngle(d) {
    return d.endAngle;
  }
  function defaultPadAngle() {
    return 0;
  }
  function defaultArrowheadRadius() {
    return 10;
  }
  function ribbon(headRadius) {
    var source = defaultSource, target = defaultTarget, sourceRadius = defaultRadius, targetRadius = defaultRadius, startAngle = defaultStartAngle, endAngle = defaultEndAngle, padAngle = defaultPadAngle, context = null;
    function ribbon2() {
      var buffer2, s2 = source.apply(this, arguments), t = target.apply(this, arguments), ap = padAngle.apply(this, arguments) / 2, argv = slice2.call(arguments), sr = +sourceRadius.apply(this, (argv[0] = s2, argv)), sa0 = startAngle.apply(this, argv) - halfPi2, sa1 = endAngle.apply(this, argv) - halfPi2, tr = +targetRadius.apply(this, (argv[0] = t, argv)), ta0 = startAngle.apply(this, argv) - halfPi2, ta1 = endAngle.apply(this, argv) - halfPi2;
      if (!context) context = buffer2 = path();
      if (ap > epsilon4) {
        if (abs2(sa1 - sa0) > ap * 2 + epsilon4) sa1 > sa0 ? (sa0 += ap, sa1 -= ap) : (sa0 -= ap, sa1 += ap);
        else sa0 = sa1 = (sa0 + sa1) / 2;
        if (abs2(ta1 - ta0) > ap * 2 + epsilon4) ta1 > ta0 ? (ta0 += ap, ta1 -= ap) : (ta0 -= ap, ta1 += ap);
        else ta0 = ta1 = (ta0 + ta1) / 2;
      }
      context.moveTo(sr * cos(sa0), sr * sin(sa0));
      context.arc(0, 0, sr, sa0, sa1);
      if (sa0 !== ta0 || sa1 !== ta1) {
        if (headRadius) {
          var hr = +headRadius.apply(this, arguments), tr2 = tr - hr, ta2 = (ta0 + ta1) / 2;
          context.quadraticCurveTo(0, 0, tr2 * cos(ta0), tr2 * sin(ta0));
          context.lineTo(tr * cos(ta2), tr * sin(ta2));
          context.lineTo(tr2 * cos(ta1), tr2 * sin(ta1));
        } else {
          context.quadraticCurveTo(0, 0, tr * cos(ta0), tr * sin(ta0));
          context.arc(0, 0, tr, ta0, ta1);
        }
      }
      context.quadraticCurveTo(0, 0, sr * cos(sa0), sr * sin(sa0));
      context.closePath();
      if (buffer2) return context = null, buffer2 + "" || null;
    }
    if (headRadius) ribbon2.headRadius = function(_) {
      return arguments.length ? (headRadius = typeof _ === "function" ? _ : constant6(+_), ribbon2) : headRadius;
    };
    ribbon2.radius = function(_) {
      return arguments.length ? (sourceRadius = targetRadius = typeof _ === "function" ? _ : constant6(+_), ribbon2) : sourceRadius;
    };
    ribbon2.sourceRadius = function(_) {
      return arguments.length ? (sourceRadius = typeof _ === "function" ? _ : constant6(+_), ribbon2) : sourceRadius;
    };
    ribbon2.targetRadius = function(_) {
      return arguments.length ? (targetRadius = typeof _ === "function" ? _ : constant6(+_), ribbon2) : targetRadius;
    };
    ribbon2.startAngle = function(_) {
      return arguments.length ? (startAngle = typeof _ === "function" ? _ : constant6(+_), ribbon2) : startAngle;
    };
    ribbon2.endAngle = function(_) {
      return arguments.length ? (endAngle = typeof _ === "function" ? _ : constant6(+_), ribbon2) : endAngle;
    };
    ribbon2.padAngle = function(_) {
      return arguments.length ? (padAngle = typeof _ === "function" ? _ : constant6(+_), ribbon2) : padAngle;
    };
    ribbon2.source = function(_) {
      return arguments.length ? (source = _, ribbon2) : source;
    };
    ribbon2.target = function(_) {
      return arguments.length ? (target = _, ribbon2) : target;
    };
    ribbon2.context = function(_) {
      return arguments.length ? (context = _ == null ? null : _, ribbon2) : context;
    };
    return ribbon2;
  }
  function ribbon_default() {
    return ribbon();
  }
  function ribbonArrow() {
    return ribbon(defaultArrowheadRadius);
  }

  // node_modules/d3-contour/dist/d3-contour.mjs
  var array4 = Array.prototype;
  var slice3 = array4.slice;
  function ascending3(a4, b) {
    return a4 - b;
  }
  function area(ring) {
    var i = 0, n = ring.length, area5 = ring[n - 1][1] * ring[0][0] - ring[n - 1][0] * ring[0][1];
    while (++i < n) area5 += ring[i - 1][1] * ring[i][0] - ring[i - 1][0] * ring[i][1];
    return area5;
  }
  var constant7 = (x3) => () => x3;
  function contains(ring, hole) {
    var i = -1, n = hole.length, c5;
    while (++i < n) if (c5 = ringContains(ring, hole[i])) return c5;
    return 0;
  }
  function ringContains(ring, point3) {
    var x3 = point3[0], y3 = point3[1], contains4 = -1;
    for (var i = 0, n = ring.length, j = n - 1; i < n; j = i++) {
      var pi6 = ring[i], xi = pi6[0], yi = pi6[1], pj = ring[j], xj = pj[0], yj = pj[1];
      if (segmentContains(pi6, pj, point3)) return 0;
      if (yi > y3 !== yj > y3 && x3 < (xj - xi) * (y3 - yi) / (yj - yi) + xi) contains4 = -contains4;
    }
    return contains4;
  }
  function segmentContains(a4, b, c5) {
    var i;
    return collinear(a4, b, c5) && within(a4[i = +(a4[0] === b[0])], c5[i], b[i]);
  }
  function collinear(a4, b, c5) {
    return (b[0] - a4[0]) * (c5[1] - a4[1]) === (c5[0] - a4[0]) * (b[1] - a4[1]);
  }
  function within(p, q, r) {
    return p <= q && q <= r || r <= q && q <= p;
  }
  function noop2() {
  }
  var cases = [
    [],
    [[[1, 1.5], [0.5, 1]]],
    [[[1.5, 1], [1, 1.5]]],
    [[[1.5, 1], [0.5, 1]]],
    [[[1, 0.5], [1.5, 1]]],
    [[[1, 1.5], [0.5, 1]], [[1, 0.5], [1.5, 1]]],
    [[[1, 0.5], [1, 1.5]]],
    [[[1, 0.5], [0.5, 1]]],
    [[[0.5, 1], [1, 0.5]]],
    [[[1, 1.5], [1, 0.5]]],
    [[[0.5, 1], [1, 0.5]], [[1.5, 1], [1, 1.5]]],
    [[[1.5, 1], [1, 0.5]]],
    [[[0.5, 1], [1.5, 1]]],
    [[[1, 1.5], [1.5, 1]]],
    [[[0.5, 1], [1, 1.5]]],
    []
  ];
  function Contours() {
    var dx = 1, dy = 1, threshold2 = thresholdSturges, smooth = smoothLinear;
    function contours(values) {
      var tz = threshold2(values);
      if (!Array.isArray(tz)) {
        const e = extent(values, finite);
        tz = ticks(...nice(e[0], e[1], tz), tz);
        while (tz[tz.length - 1] >= e[1]) tz.pop();
        while (tz[1] < e[0]) tz.shift();
      } else {
        tz = tz.slice().sort(ascending3);
      }
      return tz.map((value2) => contour(values, value2));
    }
    function contour(values, value2) {
      const v = value2 == null ? NaN : +value2;
      if (isNaN(v)) throw new Error(`invalid value: ${value2}`);
      var polygons = [], holes = [];
      isorings(values, v, function(ring) {
        smooth(ring, values, v);
        if (area(ring) > 0) polygons.push([ring]);
        else holes.push(ring);
      });
      holes.forEach(function(hole) {
        for (var i = 0, n = polygons.length, polygon; i < n; ++i) {
          if (contains((polygon = polygons[i])[0], hole) !== -1) {
            polygon.push(hole);
            return;
          }
        }
      });
      return {
        type: "MultiPolygon",
        value: value2,
        coordinates: polygons
      };
    }
    function isorings(values, value2, callback) {
      var fragmentByStart = new Array(), fragmentByEnd = new Array(), x3, y3, t03, t13, t22, t32;
      x3 = y3 = -1;
      t13 = above(values[0], value2);
      cases[t13 << 1].forEach(stitch);
      while (++x3 < dx - 1) {
        t03 = t13, t13 = above(values[x3 + 1], value2);
        cases[t03 | t13 << 1].forEach(stitch);
      }
      cases[t13 << 0].forEach(stitch);
      while (++y3 < dy - 1) {
        x3 = -1;
        t13 = above(values[y3 * dx + dx], value2);
        t22 = above(values[y3 * dx], value2);
        cases[t13 << 1 | t22 << 2].forEach(stitch);
        while (++x3 < dx - 1) {
          t03 = t13, t13 = above(values[y3 * dx + dx + x3 + 1], value2);
          t32 = t22, t22 = above(values[y3 * dx + x3 + 1], value2);
          cases[t03 | t13 << 1 | t22 << 2 | t32 << 3].forEach(stitch);
        }
        cases[t13 | t22 << 3].forEach(stitch);
      }
      x3 = -1;
      t22 = values[y3 * dx] >= value2;
      cases[t22 << 2].forEach(stitch);
      while (++x3 < dx - 1) {
        t32 = t22, t22 = above(values[y3 * dx + x3 + 1], value2);
        cases[t22 << 2 | t32 << 3].forEach(stitch);
      }
      cases[t22 << 3].forEach(stitch);
      function stitch(line2) {
        var start2 = [line2[0][0] + x3, line2[0][1] + y3], end = [line2[1][0] + x3, line2[1][1] + y3], startIndex = index5(start2), endIndex = index5(end), f, g;
        if (f = fragmentByEnd[startIndex]) {
          if (g = fragmentByStart[endIndex]) {
            delete fragmentByEnd[f.end];
            delete fragmentByStart[g.start];
            if (f === g) {
              f.ring.push(end);
              callback(f.ring);
            } else {
              fragmentByStart[f.start] = fragmentByEnd[g.end] = { start: f.start, end: g.end, ring: f.ring.concat(g.ring) };
            }
          } else {
            delete fragmentByEnd[f.end];
            f.ring.push(end);
            fragmentByEnd[f.end = endIndex] = f;
          }
        } else if (f = fragmentByStart[endIndex]) {
          if (g = fragmentByEnd[startIndex]) {
            delete fragmentByStart[f.start];
            delete fragmentByEnd[g.end];
            if (f === g) {
              f.ring.push(end);
              callback(f.ring);
            } else {
              fragmentByStart[g.start] = fragmentByEnd[f.end] = { start: g.start, end: f.end, ring: g.ring.concat(f.ring) };
            }
          } else {
            delete fragmentByStart[f.start];
            f.ring.unshift(start2);
            fragmentByStart[f.start = startIndex] = f;
          }
        } else {
          fragmentByStart[startIndex] = fragmentByEnd[endIndex] = { start: startIndex, end: endIndex, ring: [start2, end] };
        }
      }
    }
    function index5(point3) {
      return point3[0] * 2 + point3[1] * (dx + 1) * 4;
    }
    function smoothLinear(ring, values, value2) {
      ring.forEach(function(point3) {
        var x3 = point3[0], y3 = point3[1], xt = x3 | 0, yt = y3 | 0, v1 = valid(values[yt * dx + xt]);
        if (x3 > 0 && x3 < dx && xt === x3) {
          point3[0] = smooth1(x3, valid(values[yt * dx + xt - 1]), v1, value2);
        }
        if (y3 > 0 && y3 < dy && yt === y3) {
          point3[1] = smooth1(y3, valid(values[(yt - 1) * dx + xt]), v1, value2);
        }
      });
    }
    contours.contour = contour;
    contours.size = function(_) {
      if (!arguments.length) return [dx, dy];
      var _0 = Math.floor(_[0]), _1 = Math.floor(_[1]);
      if (!(_0 >= 0 && _1 >= 0)) throw new Error("invalid size");
      return dx = _0, dy = _1, contours;
    };
    contours.thresholds = function(_) {
      return arguments.length ? (threshold2 = typeof _ === "function" ? _ : Array.isArray(_) ? constant7(slice3.call(_)) : constant7(_), contours) : threshold2;
    };
    contours.smooth = function(_) {
      return arguments.length ? (smooth = _ ? smoothLinear : noop2, contours) : smooth === smoothLinear;
    };
    return contours;
  }
  function finite(x3) {
    return isFinite(x3) ? x3 : NaN;
  }
  function above(x3, value2) {
    return x3 == null ? false : +x3 >= value2;
  }
  function valid(v) {
    return v == null || isNaN(v = +v) ? -Infinity : v;
  }
  function smooth1(x3, v0, v1, value2) {
    const a4 = value2 - v0;
    const b = v1 - v0;
    const d = isFinite(a4) || isFinite(b) ? a4 / b : Math.sign(a4) / Math.sign(b);
    return isNaN(d) ? x3 : x3 + d - 0.5;
  }
  function defaultX(d) {
    return d[0];
  }
  function defaultY(d) {
    return d[1];
  }
  function defaultWeight() {
    return 1;
  }
  function density() {
    var x3 = defaultX, y3 = defaultY, weight = defaultWeight, dx = 960, dy = 500, r = 20, k2 = 2, o = r * 3, n = dx + o * 2 >> k2, m3 = dy + o * 2 >> k2, threshold2 = constant7(20);
    function grid(data) {
      var values = new Float32Array(n * m3), pow2k = Math.pow(2, -k2), i = -1;
      for (const d of data) {
        var xi = (x3(d, ++i, data) + o) * pow2k, yi = (y3(d, i, data) + o) * pow2k, wi = +weight(d, i, data);
        if (wi && xi >= 0 && xi < n && yi >= 0 && yi < m3) {
          var x02 = Math.floor(xi), y02 = Math.floor(yi), xt = xi - x02 - 0.5, yt = yi - y02 - 0.5;
          values[x02 + y02 * n] += (1 - xt) * (1 - yt) * wi;
          values[x02 + 1 + y02 * n] += xt * (1 - yt) * wi;
          values[x02 + 1 + (y02 + 1) * n] += xt * yt * wi;
          values[x02 + (y02 + 1) * n] += (1 - xt) * yt * wi;
        }
      }
      blur2({ data: values, width: n, height: m3 }, r * pow2k);
      return values;
    }
    function density2(data) {
      var values = grid(data), tz = threshold2(values), pow4k = Math.pow(2, 2 * k2);
      if (!Array.isArray(tz)) {
        tz = ticks(Number.MIN_VALUE, max(values) / pow4k, tz);
      }
      return Contours().size([n, m3]).thresholds(tz.map((d) => d * pow4k))(values).map((c5, i) => (c5.value = +tz[i], transform3(c5)));
    }
    density2.contours = function(data) {
      var values = grid(data), contours = Contours().size([n, m3]), pow4k = Math.pow(2, 2 * k2), contour = (value2) => {
        value2 = +value2;
        var c5 = transform3(contours.contour(values, value2 * pow4k));
        c5.value = value2;
        return c5;
      };
      Object.defineProperty(contour, "max", { get: () => max(values) / pow4k });
      return contour;
    };
    function transform3(geometry) {
      geometry.coordinates.forEach(transformPolygon);
      return geometry;
    }
    function transformPolygon(coordinates2) {
      coordinates2.forEach(transformRing);
    }
    function transformRing(coordinates2) {
      coordinates2.forEach(transformPoint);
    }
    function transformPoint(coordinates2) {
      coordinates2[0] = coordinates2[0] * Math.pow(2, k2) - o;
      coordinates2[1] = coordinates2[1] * Math.pow(2, k2) - o;
    }
    function resize() {
      o = r * 3;
      n = dx + o * 2 >> k2;
      m3 = dy + o * 2 >> k2;
      return density2;
    }
    density2.x = function(_) {
      return arguments.length ? (x3 = typeof _ === "function" ? _ : constant7(+_), density2) : x3;
    };
    density2.y = function(_) {
      return arguments.length ? (y3 = typeof _ === "function" ? _ : constant7(+_), density2) : y3;
    };
    density2.weight = function(_) {
      return arguments.length ? (weight = typeof _ === "function" ? _ : constant7(+_), density2) : weight;
    };
    density2.size = function(_) {
      if (!arguments.length) return [dx, dy];
      var _0 = +_[0], _1 = +_[1];
      if (!(_0 >= 0 && _1 >= 0)) throw new Error("invalid size");
      return dx = _0, dy = _1, resize();
    };
    density2.cellSize = function(_) {
      if (!arguments.length) return 1 << k2;
      if (!((_ = +_) >= 1)) throw new Error("invalid cell size");
      return k2 = Math.floor(Math.log(_) / Math.LN2), resize();
    };
    density2.thresholds = function(_) {
      return arguments.length ? (threshold2 = typeof _ === "function" ? _ : Array.isArray(_) ? constant7(slice3.call(_)) : constant7(_), density2) : threshold2;
    };
    density2.bandwidth = function(_) {
      if (!arguments.length) return Math.sqrt(r * (r + 1));
      if (!((_ = +_) >= 0)) throw new Error("invalid bandwidth");
      return r = (Math.sqrt(4 * _ * _ + 1) - 1) / 2, resize();
    };
    return density2;
  }

  // node_modules/d3-delaunay/dist/d3-delaunay.mjs
  var epsilon$1 = 11102230246251565e-32;
  var splitter = 134217729;
  var resulterrbound = (3 + 8 * epsilon$1) * epsilon$1;
  function sum2(elen, e, flen, f, h) {
    let Q, Qnew, hh, bvirt;
    let enow = e[0];
    let fnow = f[0];
    let eindex = 0;
    let findex = 0;
    if (fnow > enow === fnow > -enow) {
      Q = enow;
      enow = e[++eindex];
    } else {
      Q = fnow;
      fnow = f[++findex];
    }
    let hindex = 0;
    if (eindex < elen && findex < flen) {
      if (fnow > enow === fnow > -enow) {
        Qnew = enow + Q;
        hh = Q - (Qnew - enow);
        enow = e[++eindex];
      } else {
        Qnew = fnow + Q;
        hh = Q - (Qnew - fnow);
        fnow = f[++findex];
      }
      Q = Qnew;
      if (hh !== 0) {
        h[hindex++] = hh;
      }
      while (eindex < elen && findex < flen) {
        if (fnow > enow === fnow > -enow) {
          Qnew = Q + enow;
          bvirt = Qnew - Q;
          hh = Q - (Qnew - bvirt) + (enow - bvirt);
          enow = e[++eindex];
        } else {
          Qnew = Q + fnow;
          bvirt = Qnew - Q;
          hh = Q - (Qnew - bvirt) + (fnow - bvirt);
          fnow = f[++findex];
        }
        Q = Qnew;
        if (hh !== 0) {
          h[hindex++] = hh;
        }
      }
    }
    while (eindex < elen) {
      Qnew = Q + enow;
      bvirt = Qnew - Q;
      hh = Q - (Qnew - bvirt) + (enow - bvirt);
      enow = e[++eindex];
      Q = Qnew;
      if (hh !== 0) {
        h[hindex++] = hh;
      }
    }
    while (findex < flen) {
      Qnew = Q + fnow;
      bvirt = Qnew - Q;
      hh = Q - (Qnew - bvirt) + (fnow - bvirt);
      fnow = f[++findex];
      Q = Qnew;
      if (hh !== 0) {
        h[hindex++] = hh;
      }
    }
    if (Q !== 0 || hindex === 0) {
      h[hindex++] = Q;
    }
    return hindex;
  }
  function estimate(elen, e) {
    let Q = e[0];
    for (let i = 1; i < elen; i++) Q += e[i];
    return Q;
  }
  function vec(n) {
    return new Float64Array(n);
  }
  var ccwerrboundA = (3 + 16 * epsilon$1) * epsilon$1;
  var ccwerrboundB = (2 + 12 * epsilon$1) * epsilon$1;
  var ccwerrboundC = (9 + 64 * epsilon$1) * epsilon$1 * epsilon$1;
  var B2 = vec(4);
  var C1 = vec(8);
  var C2 = vec(12);
  var D2 = vec(16);
  var u = vec(4);
  function orient2dadapt(ax, ay, bx, by, cx, cy, detsum) {
    let acxtail, acytail, bcxtail, bcytail;
    let bvirt, c5, ahi, alo, bhi, blo, _i, _j, _0, s1, s0, t13, t03, u3;
    const acx = ax - cx;
    const bcx = bx - cx;
    const acy = ay - cy;
    const bcy = by - cy;
    s1 = acx * bcy;
    c5 = splitter * acx;
    ahi = c5 - (c5 - acx);
    alo = acx - ahi;
    c5 = splitter * bcy;
    bhi = c5 - (c5 - bcy);
    blo = bcy - bhi;
    s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
    t13 = acy * bcx;
    c5 = splitter * acy;
    ahi = c5 - (c5 - acy);
    alo = acy - ahi;
    c5 = splitter * bcx;
    bhi = c5 - (c5 - bcx);
    blo = bcx - bhi;
    t03 = alo * blo - (t13 - ahi * bhi - alo * bhi - ahi * blo);
    _i = s0 - t03;
    bvirt = s0 - _i;
    B2[0] = s0 - (_i + bvirt) + (bvirt - t03);
    _j = s1 + _i;
    bvirt = _j - s1;
    _0 = s1 - (_j - bvirt) + (_i - bvirt);
    _i = _0 - t13;
    bvirt = _0 - _i;
    B2[1] = _0 - (_i + bvirt) + (bvirt - t13);
    u3 = _j + _i;
    bvirt = u3 - _j;
    B2[2] = _j - (u3 - bvirt) + (_i - bvirt);
    B2[3] = u3;
    let det = estimate(4, B2);
    let errbound = ccwerrboundB * detsum;
    if (det >= errbound || -det >= errbound) {
      return det;
    }
    bvirt = ax - acx;
    acxtail = ax - (acx + bvirt) + (bvirt - cx);
    bvirt = bx - bcx;
    bcxtail = bx - (bcx + bvirt) + (bvirt - cx);
    bvirt = ay - acy;
    acytail = ay - (acy + bvirt) + (bvirt - cy);
    bvirt = by - bcy;
    bcytail = by - (bcy + bvirt) + (bvirt - cy);
    if (acxtail === 0 && acytail === 0 && bcxtail === 0 && bcytail === 0) {
      return det;
    }
    errbound = ccwerrboundC * detsum + resulterrbound * Math.abs(det);
    det += acx * bcytail + bcy * acxtail - (acy * bcxtail + bcx * acytail);
    if (det >= errbound || -det >= errbound) return det;
    s1 = acxtail * bcy;
    c5 = splitter * acxtail;
    ahi = c5 - (c5 - acxtail);
    alo = acxtail - ahi;
    c5 = splitter * bcy;
    bhi = c5 - (c5 - bcy);
    blo = bcy - bhi;
    s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
    t13 = acytail * bcx;
    c5 = splitter * acytail;
    ahi = c5 - (c5 - acytail);
    alo = acytail - ahi;
    c5 = splitter * bcx;
    bhi = c5 - (c5 - bcx);
    blo = bcx - bhi;
    t03 = alo * blo - (t13 - ahi * bhi - alo * bhi - ahi * blo);
    _i = s0 - t03;
    bvirt = s0 - _i;
    u[0] = s0 - (_i + bvirt) + (bvirt - t03);
    _j = s1 + _i;
    bvirt = _j - s1;
    _0 = s1 - (_j - bvirt) + (_i - bvirt);
    _i = _0 - t13;
    bvirt = _0 - _i;
    u[1] = _0 - (_i + bvirt) + (bvirt - t13);
    u3 = _j + _i;
    bvirt = u3 - _j;
    u[2] = _j - (u3 - bvirt) + (_i - bvirt);
    u[3] = u3;
    const C1len = sum2(4, B2, 4, u, C1);
    s1 = acx * bcytail;
    c5 = splitter * acx;
    ahi = c5 - (c5 - acx);
    alo = acx - ahi;
    c5 = splitter * bcytail;
    bhi = c5 - (c5 - bcytail);
    blo = bcytail - bhi;
    s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
    t13 = acy * bcxtail;
    c5 = splitter * acy;
    ahi = c5 - (c5 - acy);
    alo = acy - ahi;
    c5 = splitter * bcxtail;
    bhi = c5 - (c5 - bcxtail);
    blo = bcxtail - bhi;
    t03 = alo * blo - (t13 - ahi * bhi - alo * bhi - ahi * blo);
    _i = s0 - t03;
    bvirt = s0 - _i;
    u[0] = s0 - (_i + bvirt) + (bvirt - t03);
    _j = s1 + _i;
    bvirt = _j - s1;
    _0 = s1 - (_j - bvirt) + (_i - bvirt);
    _i = _0 - t13;
    bvirt = _0 - _i;
    u[1] = _0 - (_i + bvirt) + (bvirt - t13);
    u3 = _j + _i;
    bvirt = u3 - _j;
    u[2] = _j - (u3 - bvirt) + (_i - bvirt);
    u[3] = u3;
    const C2len = sum2(C1len, C1, 4, u, C2);
    s1 = acxtail * bcytail;
    c5 = splitter * acxtail;
    ahi = c5 - (c5 - acxtail);
    alo = acxtail - ahi;
    c5 = splitter * bcytail;
    bhi = c5 - (c5 - bcytail);
    blo = bcytail - bhi;
    s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
    t13 = acytail * bcxtail;
    c5 = splitter * acytail;
    ahi = c5 - (c5 - acytail);
    alo = acytail - ahi;
    c5 = splitter * bcxtail;
    bhi = c5 - (c5 - bcxtail);
    blo = bcxtail - bhi;
    t03 = alo * blo - (t13 - ahi * bhi - alo * bhi - ahi * blo);
    _i = s0 - t03;
    bvirt = s0 - _i;
    u[0] = s0 - (_i + bvirt) + (bvirt - t03);
    _j = s1 + _i;
    bvirt = _j - s1;
    _0 = s1 - (_j - bvirt) + (_i - bvirt);
    _i = _0 - t13;
    bvirt = _0 - _i;
    u[1] = _0 - (_i + bvirt) + (bvirt - t13);
    u3 = _j + _i;
    bvirt = u3 - _j;
    u[2] = _j - (u3 - bvirt) + (_i - bvirt);
    u[3] = u3;
    const Dlen = sum2(C2len, C2, 4, u, D2);
    return D2[Dlen - 1];
  }
  function orient2d(ax, ay, bx, by, cx, cy) {
    const detleft = (ay - cy) * (bx - cx);
    const detright = (ax - cx) * (by - cy);
    const det = detleft - detright;
    const detsum = Math.abs(detleft + detright);
    if (Math.abs(det) >= ccwerrboundA * detsum) return det;
    return -orient2dadapt(ax, ay, bx, by, cx, cy, detsum);
  }
  vec(4);
  vec(4);
  vec(4);
  vec(4);
  vec(4);
  vec(4);
  vec(4);
  vec(4);
  vec(4);
  vec(8);
  vec(8);
  vec(8);
  vec(4);
  vec(8);
  vec(8);
  vec(16);
  vec(12);
  vec(192);
  vec(192);
  vec(4);
  vec(4);
  vec(4);
  vec(4);
  vec(4);
  vec(4);
  vec(4);
  vec(4);
  vec(8);
  vec(8);
  vec(8);
  vec(8);
  vec(8);
  vec(8);
  vec(8);
  vec(8);
  vec(8);
  vec(4);
  vec(4);
  vec(4);
  vec(8);
  vec(16);
  vec(16);
  vec(16);
  vec(32);
  vec(32);
  vec(48);
  vec(64);
  vec(1152);
  vec(1152);
  vec(4);
  vec(4);
  vec(4);
  vec(4);
  vec(4);
  vec(4);
  vec(4);
  vec(4);
  vec(4);
  vec(4);
  vec(24);
  vec(24);
  vec(24);
  vec(24);
  vec(24);
  vec(24);
  vec(24);
  vec(24);
  vec(24);
  vec(24);
  vec(1152);
  vec(1152);
  vec(1152);
  vec(1152);
  vec(1152);
  vec(2304);
  vec(2304);
  vec(3456);
  vec(5760);
  vec(8);
  vec(8);
  vec(8);
  vec(16);
  vec(24);
  vec(48);
  vec(48);
  vec(96);
  vec(192);
  vec(384);
  vec(384);
  vec(384);
  vec(768);
  vec(96);
  vec(96);
  vec(96);
  vec(1152);
  var EPSILON = Math.pow(2, -52);
  var EDGE_STACK = new Uint32Array(512);
  var Delaunator = class _Delaunator {
    /**
     * Constructs a delaunay triangulation object given an array of points (`[x, y]` by default).
     * `getX` and `getY` are optional functions of the form `(point) => value` for custom point formats.
     *
     * @template P
     * @param {P[]} points
     * @param {(p: P) => number} [getX]
     * @param {(p: P) => number} [getY]
     */
    // @ts-expect-error TS2322
    static from(points, getX = defaultGetX, getY = defaultGetY) {
      const n = points.length;
      const coords = new Float64Array(n * 2);
      for (let i = 0; i < n; i++) {
        const p = points[i];
        coords[2 * i] = getX(p);
        coords[2 * i + 1] = getY(p);
      }
      return new _Delaunator(coords);
    }
    /**
     * Constructs a delaunay triangulation object given an array of point coordinates of the form:
     * `[x0, y0, x1, y1, ...]` (use a typed array for best performance). Duplicate points are skipped.
     *
     * @param {T} coords
     */
    constructor(coords) {
      const n = coords.length >> 1;
      if (n > 0 && typeof coords[0] !== "number") throw new Error("Expected coords to contain numbers.");
      this.coords = coords;
      const maxTriangles = Math.max(2 * n - 5, 0);
      this._triangles = new Uint32Array(maxTriangles * 3);
      this._halfedges = new Int32Array(maxTriangles * 3);
      this._hashSize = Math.ceil(Math.sqrt(n));
      this._hullPrev = new Uint32Array(n);
      this._hullNext = new Uint32Array(n);
      this._hullTri = new Uint32Array(n);
      this._hullHash = new Int32Array(this._hashSize);
      this._ids = new Uint32Array(n);
      this._dists = new Float64Array(n);
      this.trianglesLen = 0;
      this._cx = 0;
      this._cy = 0;
      this._hullStart = 0;
      this.hull = this._triangles;
      this.triangles = this._triangles;
      this.halfedges = this._halfedges;
      this.update();
    }
    /**
     * Updates the triangulation if you modified `delaunay.coords` values in place, avoiding expensive memory allocations.
     * Useful for iterative relaxation algorithms such as Lloyd's.
     */
    update() {
      const { coords, _hullPrev: hullPrev, _hullNext: hullNext, _hullTri: hullTri, _hullHash: hullHash } = this;
      const n = coords.length >> 1;
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY2 = -Infinity;
      for (let i = 0; i < n; i++) {
        const x3 = coords[2 * i];
        const y3 = coords[2 * i + 1];
        if (x3 < minX) minX = x3;
        if (y3 < minY) minY = y3;
        if (x3 > maxX) maxX = x3;
        if (y3 > maxY2) maxY2 = y3;
        this._ids[i] = i;
      }
      const cx = (minX + maxX) / 2;
      const cy = (minY + maxY2) / 2;
      let i0 = 0, i1 = 0, i2 = 0;
      for (let i = 0, minDist = Infinity; i < n; i++) {
        const d = dist(cx, cy, coords[2 * i], coords[2 * i + 1]);
        if (d < minDist) {
          i0 = i;
          minDist = d;
        }
      }
      const i0x = coords[2 * i0];
      const i0y = coords[2 * i0 + 1];
      for (let i = 0, minDist = Infinity; i < n; i++) {
        if (i === i0) continue;
        const d = dist(i0x, i0y, coords[2 * i], coords[2 * i + 1]);
        if (d < minDist && d > 0) {
          i1 = i;
          minDist = d;
        }
      }
      let i1x = coords[2 * i1];
      let i1y = coords[2 * i1 + 1];
      let minRadius = Infinity;
      for (let i = 0; i < n; i++) {
        if (i === i0 || i === i1) continue;
        const r = circumradius(i0x, i0y, i1x, i1y, coords[2 * i], coords[2 * i + 1]);
        if (r < minRadius) {
          i2 = i;
          minRadius = r;
        }
      }
      let i2x = coords[2 * i2];
      let i2y = coords[2 * i2 + 1];
      if (minRadius === Infinity) {
        for (let i = 0; i < n; i++) {
          this._dists[i] = coords[2 * i] - coords[0] || coords[2 * i + 1] - coords[1];
        }
        quicksort(this._ids, this._dists, 0, n - 1);
        const hull2 = new Uint32Array(n);
        let j = 0;
        for (let i = 0, d0 = -Infinity; i < n; i++) {
          const id2 = this._ids[i];
          const d = this._dists[id2];
          if (d > d0) {
            hull2[j++] = id2;
            d0 = d;
          }
        }
        this.hull = hull2.subarray(0, j);
        this.triangles = new Uint32Array(0);
        this.halfedges = new Int32Array(0);
        return;
      }
      if (orient2d(i0x, i0y, i1x, i1y, i2x, i2y) < 0) {
        const i = i1;
        const x3 = i1x;
        const y3 = i1y;
        i1 = i2;
        i1x = i2x;
        i1y = i2y;
        i2 = i;
        i2x = x3;
        i2y = y3;
      }
      const center3 = circumcenter(i0x, i0y, i1x, i1y, i2x, i2y);
      this._cx = center3.x;
      this._cy = center3.y;
      for (let i = 0; i < n; i++) {
        this._dists[i] = dist(coords[2 * i], coords[2 * i + 1], center3.x, center3.y);
      }
      quicksort(this._ids, this._dists, 0, n - 1);
      this._hullStart = i0;
      let hullSize = 3;
      hullNext[i0] = hullPrev[i2] = i1;
      hullNext[i1] = hullPrev[i0] = i2;
      hullNext[i2] = hullPrev[i1] = i0;
      hullTri[i0] = 0;
      hullTri[i1] = 1;
      hullTri[i2] = 2;
      hullHash.fill(-1);
      hullHash[this._hashKey(i0x, i0y)] = i0;
      hullHash[this._hashKey(i1x, i1y)] = i1;
      hullHash[this._hashKey(i2x, i2y)] = i2;
      this.trianglesLen = 0;
      this._addTriangle(i0, i1, i2, -1, -1, -1);
      for (let k2 = 0, xp = 0, yp = 0; k2 < this._ids.length; k2++) {
        const i = this._ids[k2];
        const x3 = coords[2 * i];
        const y3 = coords[2 * i + 1];
        if (k2 > 0 && Math.abs(x3 - xp) <= EPSILON && Math.abs(y3 - yp) <= EPSILON) continue;
        xp = x3;
        yp = y3;
        if (i === i0 || i === i1 || i === i2) continue;
        let start2 = 0;
        for (let j = 0, key = this._hashKey(x3, y3); j < this._hashSize; j++) {
          start2 = hullHash[(key + j) % this._hashSize];
          if (start2 !== -1 && start2 !== hullNext[start2]) break;
        }
        start2 = hullPrev[start2];
        let e = start2, q;
        while (q = hullNext[e], orient2d(x3, y3, coords[2 * e], coords[2 * e + 1], coords[2 * q], coords[2 * q + 1]) >= 0) {
          e = q;
          if (e === start2) {
            e = -1;
            break;
          }
        }
        if (e === -1) continue;
        let t = this._addTriangle(e, i, hullNext[e], -1, -1, hullTri[e]);
        hullTri[i] = this._legalize(t + 2);
        hullTri[e] = t;
        hullSize++;
        let n2 = hullNext[e];
        while (q = hullNext[n2], orient2d(x3, y3, coords[2 * n2], coords[2 * n2 + 1], coords[2 * q], coords[2 * q + 1]) < 0) {
          t = this._addTriangle(n2, i, q, hullTri[i], -1, hullTri[n2]);
          hullTri[i] = this._legalize(t + 2);
          hullNext[n2] = n2;
          hullSize--;
          n2 = q;
        }
        if (e === start2) {
          while (q = hullPrev[e], orient2d(x3, y3, coords[2 * q], coords[2 * q + 1], coords[2 * e], coords[2 * e + 1]) < 0) {
            t = this._addTriangle(q, i, e, -1, hullTri[e], hullTri[q]);
            this._legalize(t + 2);
            hullTri[q] = t;
            hullNext[e] = e;
            hullSize--;
            e = q;
          }
        }
        this._hullStart = hullPrev[i] = e;
        hullNext[e] = hullPrev[n2] = i;
        hullNext[i] = n2;
        hullHash[this._hashKey(x3, y3)] = i;
        hullHash[this._hashKey(coords[2 * e], coords[2 * e + 1])] = e;
      }
      this.hull = new Uint32Array(hullSize);
      for (let i = 0, e = this._hullStart; i < hullSize; i++) {
        this.hull[i] = e;
        e = hullNext[e];
      }
      this.triangles = this._triangles.subarray(0, this.trianglesLen);
      this.halfedges = this._halfedges.subarray(0, this.trianglesLen);
    }
    /**
     * Calculate an angle-based key for the edge hash used for advancing convex hull.
     *
     * @param {number} x
     * @param {number} y
     * @private
     */
    _hashKey(x3, y3) {
      return Math.floor(pseudoAngle(x3 - this._cx, y3 - this._cy) * this._hashSize) % this._hashSize;
    }
    /**
     * Flip an edge in a pair of triangles if it doesn't satisfy the Delaunay condition.
     *
     * @param {number} a
     * @private
     */
    _legalize(a4) {
      const { _triangles: triangles, _halfedges: halfedges, coords } = this;
      let i = 0;
      let ar = 0;
      while (true) {
        const b = halfedges[a4];
        const a0 = a4 - a4 % 3;
        ar = a0 + (a4 + 2) % 3;
        if (b === -1) {
          if (i === 0) break;
          a4 = EDGE_STACK[--i];
          continue;
        }
        const b02 = b - b % 3;
        const al = a0 + (a4 + 1) % 3;
        const bl = b02 + (b + 2) % 3;
        const p02 = triangles[ar];
        const pr = triangles[a4];
        const pl = triangles[al];
        const p1 = triangles[bl];
        const illegal = inCircle(
          coords[2 * p02],
          coords[2 * p02 + 1],
          coords[2 * pr],
          coords[2 * pr + 1],
          coords[2 * pl],
          coords[2 * pl + 1],
          coords[2 * p1],
          coords[2 * p1 + 1]
        );
        if (illegal) {
          triangles[a4] = p1;
          triangles[b] = p02;
          const hbl = halfedges[bl];
          if (hbl === -1) {
            let e = this._hullStart;
            do {
              if (this._hullTri[e] === bl) {
                this._hullTri[e] = a4;
                break;
              }
              e = this._hullPrev[e];
            } while (e !== this._hullStart);
          }
          this._link(a4, hbl);
          this._link(b, halfedges[ar]);
          this._link(ar, bl);
          const br = b02 + (b + 1) % 3;
          if (i < EDGE_STACK.length) {
            EDGE_STACK[i++] = br;
          }
        } else {
          if (i === 0) break;
          a4 = EDGE_STACK[--i];
        }
      }
      return ar;
    }
    /**
     * Link two half-edges to each other.
     * @param {number} a
     * @param {number} b
     * @private
     */
    _link(a4, b) {
      this._halfedges[a4] = b;
      if (b !== -1) this._halfedges[b] = a4;
    }
    /**
     * Add a new triangle given vertex indices and adjacent half-edge ids.
     *
     * @param {number} i0
     * @param {number} i1
     * @param {number} i2
     * @param {number} a
     * @param {number} b
     * @param {number} c
     * @private
     */
    _addTriangle(i0, i1, i2, a4, b, c5) {
      const t = this.trianglesLen;
      this._triangles[t] = i0;
      this._triangles[t + 1] = i1;
      this._triangles[t + 2] = i2;
      this._link(t, a4);
      this._link(t + 1, b);
      this._link(t + 2, c5);
      this.trianglesLen += 3;
      return t;
    }
  };
  function pseudoAngle(dx, dy) {
    const p = dx / (Math.abs(dx) + Math.abs(dy));
    return (dy > 0 ? 3 - p : 1 + p) / 4;
  }
  function dist(ax, ay, bx, by) {
    const dx = ax - bx;
    const dy = ay - by;
    return dx * dx + dy * dy;
  }
  function inCircle(ax, ay, bx, by, cx, cy, px, py) {
    const dx = ax - px;
    const dy = ay - py;
    const ex = bx - px;
    const ey = by - py;
    const fx = cx - px;
    const fy = cy - py;
    const ap = dx * dx + dy * dy;
    const bp = ex * ex + ey * ey;
    const cp = fx * fx + fy * fy;
    return dx * (ey * cp - bp * fy) - dy * (ex * cp - bp * fx) + ap * (ex * fy - ey * fx) < 0;
  }
  function circumradius(ax, ay, bx, by, cx, cy) {
    const dx = bx - ax;
    const dy = by - ay;
    const ex = cx - ax;
    const ey = cy - ay;
    const bl = dx * dx + dy * dy;
    const cl = ex * ex + ey * ey;
    const d = 0.5 / (dx * ey - dy * ex);
    const x3 = (ey * bl - dy * cl) * d;
    const y3 = (dx * cl - ex * bl) * d;
    return x3 * x3 + y3 * y3;
  }
  function circumcenter(ax, ay, bx, by, cx, cy) {
    const dx = bx - ax;
    const dy = by - ay;
    const ex = cx - ax;
    const ey = cy - ay;
    const bl = dx * dx + dy * dy;
    const cl = ex * ex + ey * ey;
    const d = 0.5 / (dx * ey - dy * ex);
    const x3 = ax + (ey * bl - dy * cl) * d;
    const y3 = ay + (dx * cl - ex * bl) * d;
    return { x: x3, y: y3 };
  }
  function quicksort(ids, dists, left2, right2) {
    if (right2 - left2 <= 20) {
      for (let i = left2 + 1; i <= right2; i++) {
        const temp = ids[i];
        const tempDist = dists[temp];
        let j = i - 1;
        while (j >= left2 && dists[ids[j]] > tempDist) ids[j + 1] = ids[j--];
        ids[j + 1] = temp;
      }
    } else {
      const median2 = left2 + right2 >> 1;
      let i = left2 + 1;
      let j = right2;
      swap2(ids, median2, i);
      if (dists[ids[left2]] > dists[ids[right2]]) swap2(ids, left2, right2);
      if (dists[ids[i]] > dists[ids[right2]]) swap2(ids, i, right2);
      if (dists[ids[left2]] > dists[ids[i]]) swap2(ids, left2, i);
      const temp = ids[i];
      const tempDist = dists[temp];
      while (true) {
        do
          i++;
        while (dists[ids[i]] < tempDist);
        do
          j--;
        while (dists[ids[j]] > tempDist);
        if (j < i) break;
        swap2(ids, i, j);
      }
      ids[left2 + 1] = ids[j];
      ids[j] = temp;
      if (right2 - i + 1 >= j - left2) {
        quicksort(ids, dists, i, right2);
        quicksort(ids, dists, left2, j - 1);
      } else {
        quicksort(ids, dists, left2, j - 1);
        quicksort(ids, dists, i, right2);
      }
    }
  }
  function swap2(arr, i, j) {
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  function defaultGetX(p) {
    return p[0];
  }
  function defaultGetY(p) {
    return p[1];
  }
  var epsilon5 = 1e-6;
  var Path2 = class {
    constructor() {
      this._x0 = this._y0 = // start of current subpath
      this._x1 = this._y1 = null;
      this._ = "";
    }
    moveTo(x3, y3) {
      this._ += `M${this._x0 = this._x1 = +x3},${this._y0 = this._y1 = +y3}`;
    }
    closePath() {
      if (this._x1 !== null) {
        this._x1 = this._x0, this._y1 = this._y0;
        this._ += "Z";
      }
    }
    lineTo(x3, y3) {
      this._ += `L${this._x1 = +x3},${this._y1 = +y3}`;
    }
    arc(x3, y3, r) {
      x3 = +x3, y3 = +y3, r = +r;
      const x02 = x3 + r;
      const y02 = y3;
      if (r < 0) throw new Error("negative radius");
      if (this._x1 === null) this._ += `M${x02},${y02}`;
      else if (Math.abs(this._x1 - x02) > epsilon5 || Math.abs(this._y1 - y02) > epsilon5) this._ += "L" + x02 + "," + y02;
      if (!r) return;
      this._ += `A${r},${r},0,1,1,${x3 - r},${y3}A${r},${r},0,1,1,${this._x1 = x02},${this._y1 = y02}`;
    }
    rect(x3, y3, w, h) {
      this._ += `M${this._x0 = this._x1 = +x3},${this._y0 = this._y1 = +y3}h${+w}v${+h}h${-w}Z`;
    }
    value() {
      return this._ || null;
    }
  };
  var Polygon = class {
    constructor() {
      this._ = [];
    }
    moveTo(x3, y3) {
      this._.push([x3, y3]);
    }
    closePath() {
      this._.push(this._[0].slice());
    }
    lineTo(x3, y3) {
      this._.push([x3, y3]);
    }
    value() {
      return this._.length ? this._ : null;
    }
  };
  var Voronoi = class {
    constructor(delaunay, [xmin, ymin, xmax, ymax] = [0, 0, 960, 500]) {
      if (!((xmax = +xmax) >= (xmin = +xmin)) || !((ymax = +ymax) >= (ymin = +ymin))) throw new Error("invalid bounds");
      this.delaunay = delaunay;
      this._circumcenters = new Float64Array(delaunay.points.length * 2);
      this.vectors = new Float64Array(delaunay.points.length * 2);
      this.xmax = xmax, this.xmin = xmin;
      this.ymax = ymax, this.ymin = ymin;
      this._init();
    }
    update() {
      this.delaunay.update();
      this._init();
      return this;
    }
    _init() {
      const { delaunay: { points, hull: hull2, triangles }, vectors } = this;
      let bx, by;
      const circumcenters = this.circumcenters = this._circumcenters.subarray(0, triangles.length / 3 * 2);
      for (let i = 0, j = 0, n = triangles.length, x3, y3; i < n; i += 3, j += 2) {
        const t13 = triangles[i] * 2;
        const t22 = triangles[i + 1] * 2;
        const t32 = triangles[i + 2] * 2;
        const x13 = points[t13];
        const y13 = points[t13 + 1];
        const x22 = points[t22];
        const y22 = points[t22 + 1];
        const x32 = points[t32];
        const y32 = points[t32 + 1];
        const dx = x22 - x13;
        const dy = y22 - y13;
        const ex = x32 - x13;
        const ey = y32 - y13;
        const ab = (dx * ey - dy * ex) * 2;
        if (Math.abs(ab) < 1e-9) {
          if (bx === void 0) {
            bx = by = 0;
            for (const i2 of hull2) bx += points[i2 * 2], by += points[i2 * 2 + 1];
            bx /= hull2.length, by /= hull2.length;
          }
          const a4 = 1e9 * Math.sign((bx - x13) * ey - (by - y13) * ex);
          x3 = (x13 + x32) / 2 - a4 * ey;
          y3 = (y13 + y32) / 2 + a4 * ex;
        } else {
          const d = 1 / ab;
          const bl = dx * dx + dy * dy;
          const cl = ex * ex + ey * ey;
          x3 = x13 + (ey * bl - dy * cl) * d;
          y3 = y13 + (dx * cl - ex * bl) * d;
        }
        circumcenters[j] = x3;
        circumcenters[j + 1] = y3;
      }
      let h = hull2[hull2.length - 1];
      let p02, p1 = h * 4;
      let x02, x12 = points[2 * h];
      let y02, y12 = points[2 * h + 1];
      vectors.fill(0);
      for (let i = 0; i < hull2.length; ++i) {
        h = hull2[i];
        p02 = p1, x02 = x12, y02 = y12;
        p1 = h * 4, x12 = points[2 * h], y12 = points[2 * h + 1];
        vectors[p02 + 2] = vectors[p1] = y02 - y12;
        vectors[p02 + 3] = vectors[p1 + 1] = x12 - x02;
      }
    }
    render(context) {
      const buffer2 = context == null ? context = new Path2() : void 0;
      const { delaunay: { halfedges, inedges, hull: hull2 }, circumcenters, vectors } = this;
      if (hull2.length <= 1) return null;
      for (let i = 0, n = halfedges.length; i < n; ++i) {
        const j = halfedges[i];
        if (j < i) continue;
        const ti = Math.floor(i / 3) * 2;
        const tj = Math.floor(j / 3) * 2;
        const xi = circumcenters[ti];
        const yi = circumcenters[ti + 1];
        const xj = circumcenters[tj];
        const yj = circumcenters[tj + 1];
        this._renderSegment(xi, yi, xj, yj, context);
      }
      let h0, h1 = hull2[hull2.length - 1];
      for (let i = 0; i < hull2.length; ++i) {
        h0 = h1, h1 = hull2[i];
        const t = Math.floor(inedges[h1] / 3) * 2;
        const x3 = circumcenters[t];
        const y3 = circumcenters[t + 1];
        const v = h0 * 4;
        const p = this._project(x3, y3, vectors[v + 2], vectors[v + 3]);
        if (p) this._renderSegment(x3, y3, p[0], p[1], context);
      }
      return buffer2 && buffer2.value();
    }
    renderBounds(context) {
      const buffer2 = context == null ? context = new Path2() : void 0;
      context.rect(this.xmin, this.ymin, this.xmax - this.xmin, this.ymax - this.ymin);
      return buffer2 && buffer2.value();
    }
    renderCell(i, context) {
      const buffer2 = context == null ? context = new Path2() : void 0;
      const points = this._clip(i);
      if (points === null || !points.length) return;
      context.moveTo(points[0], points[1]);
      let n = points.length;
      while (points[0] === points[n - 2] && points[1] === points[n - 1] && n > 1) n -= 2;
      for (let i2 = 2; i2 < n; i2 += 2) {
        if (points[i2] !== points[i2 - 2] || points[i2 + 1] !== points[i2 - 1])
          context.lineTo(points[i2], points[i2 + 1]);
      }
      context.closePath();
      return buffer2 && buffer2.value();
    }
    *cellPolygons() {
      const { delaunay: { points } } = this;
      for (let i = 0, n = points.length / 2; i < n; ++i) {
        const cell = this.cellPolygon(i);
        if (cell) cell.index = i, yield cell;
      }
    }
    cellPolygon(i) {
      const polygon = new Polygon();
      this.renderCell(i, polygon);
      return polygon.value();
    }
    _renderSegment(x02, y02, x12, y12, context) {
      let S;
      const c0 = this._regioncode(x02, y02);
      const c1 = this._regioncode(x12, y12);
      if (c0 === 0 && c1 === 0) {
        context.moveTo(x02, y02);
        context.lineTo(x12, y12);
      } else if (S = this._clipSegment(x02, y02, x12, y12, c0, c1)) {
        context.moveTo(S[0], S[1]);
        context.lineTo(S[2], S[3]);
      }
    }
    contains(i, x3, y3) {
      if ((x3 = +x3, x3 !== x3) || (y3 = +y3, y3 !== y3)) return false;
      return this.delaunay._step(i, x3, y3) === i;
    }
    *neighbors(i) {
      const ci = this._clip(i);
      if (ci) for (const j of this.delaunay.neighbors(i)) {
        const cj = this._clip(j);
        if (cj) loop: for (let ai = 0, li = ci.length; ai < li; ai += 2) {
          for (let aj = 0, lj = cj.length; aj < lj; aj += 2) {
            if (ci[ai] === cj[aj] && ci[ai + 1] === cj[aj + 1] && ci[(ai + 2) % li] === cj[(aj + lj - 2) % lj] && ci[(ai + 3) % li] === cj[(aj + lj - 1) % lj]) {
              yield j;
              break loop;
            }
          }
        }
      }
    }
    _cell(i) {
      const { circumcenters, delaunay: { inedges, halfedges, triangles } } = this;
      const e0 = inedges[i];
      if (e0 === -1) return null;
      const points = [];
      let e = e0;
      do {
        const t = Math.floor(e / 3);
        points.push(circumcenters[t * 2], circumcenters[t * 2 + 1]);
        e = e % 3 === 2 ? e - 2 : e + 1;
        if (triangles[e] !== i) break;
        e = halfedges[e];
      } while (e !== e0 && e !== -1);
      return points;
    }
    _clip(i) {
      if (i === 0 && this.delaunay.hull.length === 1) {
        return [this.xmax, this.ymin, this.xmax, this.ymax, this.xmin, this.ymax, this.xmin, this.ymin];
      }
      const points = this._cell(i);
      if (points === null) return null;
      const { vectors: V } = this;
      const v = i * 4;
      return this._simplify(V[v] || V[v + 1] ? this._clipInfinite(i, points, V[v], V[v + 1], V[v + 2], V[v + 3]) : this._clipFinite(i, points));
    }
    _clipFinite(i, points) {
      const n = points.length;
      let P = null;
      let x02, y02, x12 = points[n - 2], y12 = points[n - 1];
      let c0, c1 = this._regioncode(x12, y12);
      let e0, e1 = 0;
      for (let j = 0; j < n; j += 2) {
        x02 = x12, y02 = y12, x12 = points[j], y12 = points[j + 1];
        c0 = c1, c1 = this._regioncode(x12, y12);
        if (c0 === 0 && c1 === 0) {
          e0 = e1, e1 = 0;
          if (P) P.push(x12, y12);
          else P = [x12, y12];
        } else {
          let S, sx0, sy0, sx1, sy1;
          if (c0 === 0) {
            if ((S = this._clipSegment(x02, y02, x12, y12, c0, c1)) === null) continue;
            [sx0, sy0, sx1, sy1] = S;
          } else {
            if ((S = this._clipSegment(x12, y12, x02, y02, c1, c0)) === null) continue;
            [sx1, sy1, sx0, sy0] = S;
            e0 = e1, e1 = this._edgecode(sx0, sy0);
            if (e0 && e1) this._edge(i, e0, e1, P, P.length);
            if (P) P.push(sx0, sy0);
            else P = [sx0, sy0];
          }
          e0 = e1, e1 = this._edgecode(sx1, sy1);
          if (e0 && e1) this._edge(i, e0, e1, P, P.length);
          if (P) P.push(sx1, sy1);
          else P = [sx1, sy1];
        }
      }
      if (P) {
        e0 = e1, e1 = this._edgecode(P[0], P[1]);
        if (e0 && e1) this._edge(i, e0, e1, P, P.length);
      } else if (this.contains(i, (this.xmin + this.xmax) / 2, (this.ymin + this.ymax) / 2)) {
        return [this.xmax, this.ymin, this.xmax, this.ymax, this.xmin, this.ymax, this.xmin, this.ymin];
      }
      return P;
    }
    _clipSegment(x02, y02, x12, y12, c0, c1) {
      const flip = c0 < c1;
      if (flip) [x02, y02, x12, y12, c0, c1] = [x12, y12, x02, y02, c1, c0];
      while (true) {
        if (c0 === 0 && c1 === 0) return flip ? [x12, y12, x02, y02] : [x02, y02, x12, y12];
        if (c0 & c1) return null;
        let x3, y3, c5 = c0 || c1;
        if (c5 & 8) x3 = x02 + (x12 - x02) * (this.ymax - y02) / (y12 - y02), y3 = this.ymax;
        else if (c5 & 4) x3 = x02 + (x12 - x02) * (this.ymin - y02) / (y12 - y02), y3 = this.ymin;
        else if (c5 & 2) y3 = y02 + (y12 - y02) * (this.xmax - x02) / (x12 - x02), x3 = this.xmax;
        else y3 = y02 + (y12 - y02) * (this.xmin - x02) / (x12 - x02), x3 = this.xmin;
        if (c0) x02 = x3, y02 = y3, c0 = this._regioncode(x02, y02);
        else x12 = x3, y12 = y3, c1 = this._regioncode(x12, y12);
      }
    }
    _clipInfinite(i, points, vx0, vy0, vxn, vyn) {
      let P = Array.from(points), p;
      if (p = this._project(P[0], P[1], vx0, vy0)) P.unshift(p[0], p[1]);
      if (p = this._project(P[P.length - 2], P[P.length - 1], vxn, vyn)) P.push(p[0], p[1]);
      if (P = this._clipFinite(i, P)) {
        for (let j = 0, n = P.length, c0, c1 = this._edgecode(P[n - 2], P[n - 1]); j < n; j += 2) {
          c0 = c1, c1 = this._edgecode(P[j], P[j + 1]);
          if (c0 && c1) j = this._edge(i, c0, c1, P, j), n = P.length;
        }
      } else if (this.contains(i, (this.xmin + this.xmax) / 2, (this.ymin + this.ymax) / 2)) {
        P = [this.xmin, this.ymin, this.xmax, this.ymin, this.xmax, this.ymax, this.xmin, this.ymax];
      }
      return P;
    }
    _edge(i, e0, e1, P, j) {
      while (e0 !== e1) {
        let x3, y3;
        switch (e0) {
          case 5:
            e0 = 4;
            continue;
          // top-left
          case 4:
            e0 = 6, x3 = this.xmax, y3 = this.ymin;
            break;
          // top
          case 6:
            e0 = 2;
            continue;
          // top-right
          case 2:
            e0 = 10, x3 = this.xmax, y3 = this.ymax;
            break;
          // right
          case 10:
            e0 = 8;
            continue;
          // bottom-right
          case 8:
            e0 = 9, x3 = this.xmin, y3 = this.ymax;
            break;
          // bottom
          case 9:
            e0 = 1;
            continue;
          // bottom-left
          case 1:
            e0 = 5, x3 = this.xmin, y3 = this.ymin;
            break;
        }
        if ((P[j] !== x3 || P[j + 1] !== y3) && this.contains(i, x3, y3)) {
          P.splice(j, 0, x3, y3), j += 2;
        }
      }
      return j;
    }
    _project(x02, y02, vx, vy) {
      let t = Infinity, c5, x3, y3;
      if (vy < 0) {
        if (y02 <= this.ymin) return null;
        if ((c5 = (this.ymin - y02) / vy) < t) y3 = this.ymin, x3 = x02 + (t = c5) * vx;
      } else if (vy > 0) {
        if (y02 >= this.ymax) return null;
        if ((c5 = (this.ymax - y02) / vy) < t) y3 = this.ymax, x3 = x02 + (t = c5) * vx;
      }
      if (vx > 0) {
        if (x02 >= this.xmax) return null;
        if ((c5 = (this.xmax - x02) / vx) < t) x3 = this.xmax, y3 = y02 + (t = c5) * vy;
      } else if (vx < 0) {
        if (x02 <= this.xmin) return null;
        if ((c5 = (this.xmin - x02) / vx) < t) x3 = this.xmin, y3 = y02 + (t = c5) * vy;
      }
      return [x3, y3];
    }
    _edgecode(x3, y3) {
      return (x3 === this.xmin ? 1 : x3 === this.xmax ? 2 : 0) | (y3 === this.ymin ? 4 : y3 === this.ymax ? 8 : 0);
    }
    _regioncode(x3, y3) {
      return (x3 < this.xmin ? 1 : x3 > this.xmax ? 2 : 0) | (y3 < this.ymin ? 4 : y3 > this.ymax ? 8 : 0);
    }
    _simplify(P) {
      if (P && P.length > 4) {
        for (let i = 0; i < P.length; i += 2) {
          const j = (i + 2) % P.length, k2 = (i + 4) % P.length;
          if (P[i] === P[j] && P[j] === P[k2] || P[i + 1] === P[j + 1] && P[j + 1] === P[k2 + 1]) {
            P.splice(j, 2), i -= 2;
          }
        }
        if (!P.length) P = null;
      }
      return P;
    }
  };
  var tau4 = 2 * Math.PI;
  var pow = Math.pow;
  function pointX(p) {
    return p[0];
  }
  function pointY(p) {
    return p[1];
  }
  function collinear2(d) {
    const { triangles, coords } = d;
    for (let i = 0; i < triangles.length; i += 3) {
      const a4 = 2 * triangles[i], b = 2 * triangles[i + 1], c5 = 2 * triangles[i + 2], cross4 = (coords[c5] - coords[a4]) * (coords[b + 1] - coords[a4 + 1]) - (coords[b] - coords[a4]) * (coords[c5 + 1] - coords[a4 + 1]);
      if (cross4 > 1e-10) return false;
    }
    return true;
  }
  function jitter(x3, y3, r) {
    return [x3 + Math.sin(x3 + y3) * r, y3 + Math.cos(x3 - y3) * r];
  }
  var Delaunay = class _Delaunay {
    static from(points, fx = pointX, fy = pointY, that) {
      return new _Delaunay("length" in points ? flatArray(points, fx, fy, that) : Float64Array.from(flatIterable(points, fx, fy, that)));
    }
    constructor(points) {
      this._delaunator = new Delaunator(points);
      this.inedges = new Int32Array(points.length / 2);
      this._hullIndex = new Int32Array(points.length / 2);
      this.points = this._delaunator.coords;
      this._init();
    }
    update() {
      this._delaunator.update();
      this._init();
      return this;
    }
    _init() {
      const d = this._delaunator, points = this.points;
      if (d.hull && d.hull.length > 2 && collinear2(d)) {
        this.collinear = Int32Array.from({ length: points.length / 2 }, (_, i) => i).sort((i, j) => points[2 * i] - points[2 * j] || points[2 * i + 1] - points[2 * j + 1]);
        const e = this.collinear[0], f = this.collinear[this.collinear.length - 1], bounds2 = [points[2 * e], points[2 * e + 1], points[2 * f], points[2 * f + 1]], r = 1e-8 * Math.hypot(bounds2[3] - bounds2[1], bounds2[2] - bounds2[0]);
        for (let i = 0, n = points.length / 2; i < n; ++i) {
          const p = jitter(points[2 * i], points[2 * i + 1], r);
          points[2 * i] = p[0];
          points[2 * i + 1] = p[1];
        }
        this._delaunator = new Delaunator(points);
      } else {
        delete this.collinear;
      }
      const halfedges = this.halfedges = this._delaunator.halfedges;
      const hull2 = this.hull = this._delaunator.hull;
      const triangles = this.triangles = this._delaunator.triangles;
      const inedges = this.inedges.fill(-1);
      const hullIndex = this._hullIndex.fill(-1);
      for (let e = 0, n = halfedges.length; e < n; ++e) {
        const p = triangles[e % 3 === 2 ? e - 2 : e + 1];
        if (halfedges[e] === -1 || inedges[p] === -1) inedges[p] = e;
      }
      for (let i = 0, n = hull2.length; i < n; ++i) {
        hullIndex[hull2[i]] = i;
      }
      if (hull2.length <= 2 && hull2.length > 0) {
        this.triangles = new Int32Array(3).fill(-1);
        this.halfedges = new Int32Array(3).fill(-1);
        this.triangles[0] = hull2[0];
        inedges[hull2[0]] = 1;
        if (hull2.length === 2) {
          inedges[hull2[1]] = 0;
          this.triangles[1] = hull2[1];
          this.triangles[2] = hull2[1];
        }
      }
    }
    voronoi(bounds2) {
      return new Voronoi(this, bounds2);
    }
    *neighbors(i) {
      const { inedges, hull: hull2, _hullIndex, halfedges, triangles, collinear: collinear3 } = this;
      if (collinear3) {
        const l = collinear3.indexOf(i);
        if (l > 0) yield collinear3[l - 1];
        if (l < collinear3.length - 1) yield collinear3[l + 1];
        return;
      }
      const e0 = inedges[i];
      if (e0 === -1) return;
      let e = e0, p02 = -1;
      do {
        yield p02 = triangles[e];
        e = e % 3 === 2 ? e - 2 : e + 1;
        if (triangles[e] !== i) return;
        e = halfedges[e];
        if (e === -1) {
          const p = hull2[(_hullIndex[i] + 1) % hull2.length];
          if (p !== p02) yield p;
          return;
        }
      } while (e !== e0);
    }
    find(x3, y3, i = 0) {
      if ((x3 = +x3, x3 !== x3) || (y3 = +y3, y3 !== y3)) return -1;
      const i0 = i;
      let c5;
      while ((c5 = this._step(i, x3, y3)) >= 0 && c5 !== i && c5 !== i0) i = c5;
      return c5;
    }
    _step(i, x3, y3) {
      const { inedges, hull: hull2, _hullIndex, halfedges, triangles, points } = this;
      if (points.length < 2) return -1;
      if (inedges[i] === -1) return (i + 1) % (points.length >> 1);
      let c5 = i;
      let dc = pow(x3 - points[i * 2], 2) + pow(y3 - points[i * 2 + 1], 2);
      const e0 = inedges[i];
      let e = e0;
      do {
        let t = triangles[e];
        const dt = pow(x3 - points[t * 2], 2) + pow(y3 - points[t * 2 + 1], 2);
        if (dt < dc) dc = dt, c5 = t;
        e = e % 3 === 2 ? e - 2 : e + 1;
        if (triangles[e] !== i) break;
        e = halfedges[e];
        if (e === -1) {
          e = hull2[(_hullIndex[i] + 1) % hull2.length];
          if (e !== t) {
            if (pow(x3 - points[e * 2], 2) + pow(y3 - points[e * 2 + 1], 2) < dc) return e;
          }
          break;
        }
      } while (e !== e0);
      return c5;
    }
    render(context) {
      const buffer2 = context == null ? context = new Path2() : void 0;
      const { points, halfedges, triangles } = this;
      for (let i = 0, n = halfedges.length; i < n; ++i) {
        const j = halfedges[i];
        if (j < i) continue;
        const ti = triangles[i] * 2;
        const tj = triangles[j] * 2;
        context.moveTo(points[ti], points[ti + 1]);
        context.lineTo(points[tj], points[tj + 1]);
      }
      this.renderHull(context);
      return buffer2 && buffer2.value();
    }
    renderPoints(context, r) {
      if (r === void 0 && (!context || typeof context.moveTo !== "function")) r = context, context = null;
      r = r == void 0 ? 2 : +r;
      const buffer2 = context == null ? context = new Path2() : void 0;
      const { points } = this;
      for (let i = 0, n = points.length & -2; i < n; i += 2) {
        const x3 = points[i], y3 = points[i + 1];
        context.moveTo(x3 + r, y3);
        context.arc(x3, y3, r, 0, tau4);
      }
      return buffer2 && buffer2.value();
    }
    renderHull(context) {
      const buffer2 = context == null ? context = new Path2() : void 0;
      const { hull: hull2, points } = this;
      const h = hull2[0] * 2, n = hull2.length;
      context.moveTo(points[h], points[h + 1]);
      for (let i = 1; i < n; ++i) {
        const h2 = 2 * hull2[i];
        context.lineTo(points[h2], points[h2 + 1]);
      }
      context.closePath();
      return buffer2 && buffer2.value();
    }
    hullPolygon() {
      const polygon = new Polygon();
      this.renderHull(polygon);
      return polygon.value();
    }
    renderTriangle(i, context) {
      const buffer2 = context == null ? context = new Path2() : void 0;
      const { points, triangles } = this;
      const t03 = triangles[i *= 3] * 2;
      const t13 = triangles[i + 1] * 2;
      const t22 = triangles[i + 2] * 2;
      context.moveTo(points[t03], points[t03 + 1]);
      context.lineTo(points[t13], points[t13 + 1]);
      context.lineTo(points[t22], points[t22 + 1]);
      context.closePath();
      return buffer2 && buffer2.value();
    }
    *trianglePolygons() {
      const { triangles } = this;
      for (let i = 0, n = triangles.length / 3; i < n; ++i) {
        yield this.trianglePolygon(i);
      }
    }
    trianglePolygon(i) {
      const polygon = new Polygon();
      this.renderTriangle(i, polygon);
      return polygon.value();
    }
  };
  function flatArray(points, fx, fy, that) {
    const n = points.length;
    const array7 = new Float64Array(n * 2);
    for (let i = 0; i < n; ++i) {
      const p = points[i];
      array7[i * 2] = fx.call(that, p, i, points);
      array7[i * 2 + 1] = fy.call(that, p, i, points);
    }
    return array7;
  }
  function* flatIterable(points, fx, fy, that) {
    let i = 0;
    for (const p of points) {
      yield fx.call(that, p, i, points);
      yield fy.call(that, p, i, points);
      ++i;
    }
  }

  // node_modules/d3-dsv/dist/d3-dsv.mjs
  var EOL = {};
  var EOF = {};
  var QUOTE = 34;
  var NEWLINE = 10;
  var RETURN = 13;
  function objectConverter(columns) {
    return new Function("d", "return {" + columns.map(function(name, i) {
      return JSON.stringify(name) + ": d[" + i + '] || ""';
    }).join(",") + "}");
  }
  function customConverter(columns, f) {
    var object3 = objectConverter(columns);
    return function(row, i) {
      return f(object3(row), i, columns);
    };
  }
  function inferColumns(rows) {
    var columnSet = /* @__PURE__ */ Object.create(null), columns = [];
    rows.forEach(function(row) {
      for (var column in row) {
        if (!(column in columnSet)) {
          columns.push(columnSet[column] = column);
        }
      }
    });
    return columns;
  }
  function pad(value2, width2) {
    var s2 = value2 + "", length4 = s2.length;
    return length4 < width2 ? new Array(width2 - length4 + 1).join(0) + s2 : s2;
  }
  function formatYear(year) {
    return year < 0 ? "-" + pad(-year, 6) : year > 9999 ? "+" + pad(year, 6) : pad(year, 4);
  }
  function formatDate(date3) {
    var hours = date3.getUTCHours(), minutes = date3.getUTCMinutes(), seconds2 = date3.getUTCSeconds(), milliseconds2 = date3.getUTCMilliseconds();
    return isNaN(date3) ? "Invalid Date" : formatYear(date3.getUTCFullYear()) + "-" + pad(date3.getUTCMonth() + 1, 2) + "-" + pad(date3.getUTCDate(), 2) + (milliseconds2 ? "T" + pad(hours, 2) + ":" + pad(minutes, 2) + ":" + pad(seconds2, 2) + "." + pad(milliseconds2, 3) + "Z" : seconds2 ? "T" + pad(hours, 2) + ":" + pad(minutes, 2) + ":" + pad(seconds2, 2) + "Z" : minutes || hours ? "T" + pad(hours, 2) + ":" + pad(minutes, 2) + "Z" : "");
  }
  function dsv(delimiter) {
    var reFormat = new RegExp('["' + delimiter + "\n\r]"), DELIMITER = delimiter.charCodeAt(0);
    function parse(text2, f) {
      var convert, columns, rows = parseRows(text2, function(row, i) {
        if (convert) return convert(row, i - 1);
        columns = row, convert = f ? customConverter(row, f) : objectConverter(row);
      });
      rows.columns = columns || [];
      return rows;
    }
    function parseRows(text2, f) {
      var rows = [], N = text2.length, I = 0, n = 0, t, eof = N <= 0, eol = false;
      if (text2.charCodeAt(N - 1) === NEWLINE) --N;
      if (text2.charCodeAt(N - 1) === RETURN) --N;
      function token() {
        if (eof) return EOF;
        if (eol) return eol = false, EOL;
        var i, j = I, c5;
        if (text2.charCodeAt(j) === QUOTE) {
          while (I++ < N && text2.charCodeAt(I) !== QUOTE || text2.charCodeAt(++I) === QUOTE) ;
          if ((i = I) >= N) eof = true;
          else if ((c5 = text2.charCodeAt(I++)) === NEWLINE) eol = true;
          else if (c5 === RETURN) {
            eol = true;
            if (text2.charCodeAt(I) === NEWLINE) ++I;
          }
          return text2.slice(j + 1, i - 1).replace(/""/g, '"');
        }
        while (I < N) {
          if ((c5 = text2.charCodeAt(i = I++)) === NEWLINE) eol = true;
          else if (c5 === RETURN) {
            eol = true;
            if (text2.charCodeAt(I) === NEWLINE) ++I;
          } else if (c5 !== DELIMITER) continue;
          return text2.slice(j, i);
        }
        return eof = true, text2.slice(j, N);
      }
      while ((t = token()) !== EOF) {
        var row = [];
        while (t !== EOL && t !== EOF) row.push(t), t = token();
        if (f && (row = f(row, n++)) == null) continue;
        rows.push(row);
      }
      return rows;
    }
    function preformatBody(rows, columns) {
      return rows.map(function(row) {
        return columns.map(function(column) {
          return formatValue(row[column]);
        }).join(delimiter);
      });
    }
    function format2(rows, columns) {
      if (columns == null) columns = inferColumns(rows);
      return [columns.map(formatValue).join(delimiter)].concat(preformatBody(rows, columns)).join("\n");
    }
    function formatBody(rows, columns) {
      if (columns == null) columns = inferColumns(rows);
      return preformatBody(rows, columns).join("\n");
    }
    function formatRows(rows) {
      return rows.map(formatRow).join("\n");
    }
    function formatRow(row) {
      return row.map(formatValue).join(delimiter);
    }
    function formatValue(value2) {
      return value2 == null ? "" : value2 instanceof Date ? formatDate(value2) : reFormat.test(value2 += "") ? '"' + value2.replace(/"/g, '""') + '"' : value2;
    }
    return {
      parse,
      parseRows,
      format: format2,
      formatBody,
      formatRows,
      formatRow,
      formatValue
    };
  }
  var csv = dsv(",");
  var csvParse = csv.parse;
  var csvParseRows = csv.parseRows;
  var csvFormat = csv.format;
  var csvFormatBody = csv.formatBody;
  var csvFormatRows = csv.formatRows;
  var csvFormatRow = csv.formatRow;
  var csvFormatValue = csv.formatValue;
  var tsv = dsv("	");
  var tsvParse = tsv.parse;
  var tsvParseRows = tsv.parseRows;
  var tsvFormat = tsv.format;
  var tsvFormatBody = tsv.formatBody;
  var tsvFormatRows = tsv.formatRows;
  var tsvFormatRow = tsv.formatRow;
  var tsvFormatValue = tsv.formatValue;
  function autoType(object3) {
    for (var key in object3) {
      var value2 = object3[key].trim(), number5, m3;
      if (!value2) value2 = null;
      else if (value2 === "true") value2 = true;
      else if (value2 === "false") value2 = false;
      else if (value2 === "NaN") value2 = NaN;
      else if (!isNaN(number5 = +value2)) value2 = number5;
      else if (m3 = value2.match(/^([-+]\d{2})?\d{4}(-\d{2}(-\d{2})?)?(T\d{2}:\d{2}(:\d{2}(\.\d{3})?)?(Z|[-+]\d{2}:\d{2})?)?$/)) {
        if (fixtz && !!m3[4] && !m3[7]) value2 = value2.replace(/-/g, "/").replace(/T/, " ");
        value2 = new Date(value2);
      } else continue;
      object3[key] = value2;
    }
    return object3;
  }
  var fixtz = (/* @__PURE__ */ new Date("2019-01-01T00:00")).getHours() || (/* @__PURE__ */ new Date("2019-07-01T00:00")).getHours();

  // node_modules/d3-fetch/dist/d3-fetch.mjs
  function responseBlob(response) {
    if (!response.ok) throw new Error(response.status + " " + response.statusText);
    return response.blob();
  }
  function blob(input, init2) {
    return fetch(input, init2).then(responseBlob);
  }
  function responseArrayBuffer(response) {
    if (!response.ok) throw new Error(response.status + " " + response.statusText);
    return response.arrayBuffer();
  }
  function buffer(input, init2) {
    return fetch(input, init2).then(responseArrayBuffer);
  }
  function responseText(response) {
    if (!response.ok) throw new Error(response.status + " " + response.statusText);
    return response.text();
  }
  function text(input, init2) {
    return fetch(input, init2).then(responseText);
  }
  function dsvParse(parse) {
    return function(input, init2, row) {
      if (arguments.length === 2 && typeof init2 === "function") row = init2, init2 = void 0;
      return text(input, init2).then(function(response) {
        return parse(response, row);
      });
    };
  }
  function dsv2(delimiter, input, init2, row) {
    if (arguments.length === 3 && typeof init2 === "function") row = init2, init2 = void 0;
    var format2 = dsv(delimiter);
    return text(input, init2).then(function(response) {
      return format2.parse(response, row);
    });
  }
  var csv2 = dsvParse(csvParse);
  var tsv2 = dsvParse(tsvParse);
  function image(input, init2) {
    return new Promise(function(resolve, reject) {
      var image2 = new Image();
      for (var key in init2) image2[key] = init2[key];
      image2.onerror = reject;
      image2.onload = function() {
        resolve(image2);
      };
      image2.src = input;
    });
  }
  function responseJson(response) {
    if (!response.ok) throw new Error(response.status + " " + response.statusText);
    if (response.status === 204 || response.status === 205) return;
    return response.json();
  }
  function json(input, init2) {
    return fetch(input, init2).then(responseJson);
  }
  function parser(type2) {
    return (input, init2) => text(input, init2).then((text2) => new DOMParser().parseFromString(text2, type2));
  }
  var xml = parser("application/xml");
  var html = parser("text/html");
  var svg = parser("image/svg+xml");

  // node_modules/d3-quadtree/dist/d3-quadtree.mjs
  function tree_add(d) {
    const x3 = +this._x.call(null, d), y3 = +this._y.call(null, d);
    return add(this.cover(x3, y3), x3, y3, d);
  }
  function add(tree2, x3, y3, d) {
    if (isNaN(x3) || isNaN(y3)) return tree2;
    var parent, node = tree2._root, leaf = { data: d }, x02 = tree2._x0, y02 = tree2._y0, x12 = tree2._x1, y12 = tree2._y1, xm, ym, xp, yp, right2, bottom2, i, j;
    if (!node) return tree2._root = leaf, tree2;
    while (node.length) {
      if (right2 = x3 >= (xm = (x02 + x12) / 2)) x02 = xm;
      else x12 = xm;
      if (bottom2 = y3 >= (ym = (y02 + y12) / 2)) y02 = ym;
      else y12 = ym;
      if (parent = node, !(node = node[i = bottom2 << 1 | right2])) return parent[i] = leaf, tree2;
    }
    xp = +tree2._x.call(null, node.data);
    yp = +tree2._y.call(null, node.data);
    if (x3 === xp && y3 === yp) return leaf.next = node, parent ? parent[i] = leaf : tree2._root = leaf, tree2;
    do {
      parent = parent ? parent[i] = new Array(4) : tree2._root = new Array(4);
      if (right2 = x3 >= (xm = (x02 + x12) / 2)) x02 = xm;
      else x12 = xm;
      if (bottom2 = y3 >= (ym = (y02 + y12) / 2)) y02 = ym;
      else y12 = ym;
    } while ((i = bottom2 << 1 | right2) === (j = (yp >= ym) << 1 | xp >= xm));
    return parent[j] = node, parent[i] = leaf, tree2;
  }
  function addAll(data) {
    if (!Array.isArray(data)) data = Array.from(data);
    const n = data.length;
    const xz = new Float64Array(n);
    const yz = new Float64Array(n);
    let x02 = Infinity, y02 = x02, x12 = -x02, y12 = x12;
    for (let i = 0, d, x3, y3; i < n; ++i) {
      if (isNaN(x3 = +this._x.call(null, d = data[i])) || isNaN(y3 = +this._y.call(null, d))) {
        xz[i] = NaN;
        continue;
      }
      xz[i] = x3;
      yz[i] = y3;
      if (x3 < x02) x02 = x3;
      if (x3 > x12) x12 = x3;
      if (y3 < y02) y02 = y3;
      if (y3 > y12) y12 = y3;
    }
    if (x02 > x12 || y02 > y12) return this;
    this.cover(x02, y02).cover(x12, y12);
    for (let i = 0; i < n; ++i) {
      add(this, xz[i], yz[i], data[i]);
    }
    return this;
  }
  function tree_cover(x3, y3) {
    if (isNaN(x3 = +x3) || isNaN(y3 = +y3)) return this;
    var x02 = this._x0, y02 = this._y0, x12 = this._x1, y12 = this._y1;
    if (isNaN(x02)) {
      x12 = (x02 = Math.floor(x3)) + 1;
      y12 = (y02 = Math.floor(y3)) + 1;
    } else {
      var z = x12 - x02 || 1, node = this._root, parent, i;
      while (x02 > x3 || x3 >= x12 || y02 > y3 || y3 >= y12) {
        i = (y3 < y02) << 1 | x3 < x02;
        parent = new Array(4), parent[i] = node, node = parent, z *= 2;
        switch (i) {
          case 0:
            x12 = x02 + z, y12 = y02 + z;
            break;
          case 1:
            x02 = x12 - z, y12 = y02 + z;
            break;
          case 2:
            x12 = x02 + z, y02 = y12 - z;
            break;
          case 3:
            x02 = x12 - z, y02 = y12 - z;
            break;
        }
      }
      if (this._root && this._root.length) this._root = node;
    }
    this._x0 = x02;
    this._y0 = y02;
    this._x1 = x12;
    this._y1 = y12;
    return this;
  }
  function tree_data() {
    var data = [];
    this.visit(function(node) {
      if (!node.length) do
        data.push(node.data);
      while (node = node.next);
    });
    return data;
  }
  function tree_extent(_) {
    return arguments.length ? this.cover(+_[0][0], +_[0][1]).cover(+_[1][0], +_[1][1]) : isNaN(this._x0) ? void 0 : [[this._x0, this._y0], [this._x1, this._y1]];
  }
  function Quad(node, x02, y02, x12, y12) {
    this.node = node;
    this.x0 = x02;
    this.y0 = y02;
    this.x1 = x12;
    this.y1 = y12;
  }
  function tree_find(x3, y3, radius) {
    var data, x02 = this._x0, y02 = this._y0, x12, y12, x22, y22, x32 = this._x1, y32 = this._y1, quads = [], node = this._root, q, i;
    if (node) quads.push(new Quad(node, x02, y02, x32, y32));
    if (radius == null) radius = Infinity;
    else {
      x02 = x3 - radius, y02 = y3 - radius;
      x32 = x3 + radius, y32 = y3 + radius;
      radius *= radius;
    }
    while (q = quads.pop()) {
      if (!(node = q.node) || (x12 = q.x0) > x32 || (y12 = q.y0) > y32 || (x22 = q.x1) < x02 || (y22 = q.y1) < y02) continue;
      if (node.length) {
        var xm = (x12 + x22) / 2, ym = (y12 + y22) / 2;
        quads.push(
          new Quad(node[3], xm, ym, x22, y22),
          new Quad(node[2], x12, ym, xm, y22),
          new Quad(node[1], xm, y12, x22, ym),
          new Quad(node[0], x12, y12, xm, ym)
        );
        if (i = (y3 >= ym) << 1 | x3 >= xm) {
          q = quads[quads.length - 1];
          quads[quads.length - 1] = quads[quads.length - 1 - i];
          quads[quads.length - 1 - i] = q;
        }
      } else {
        var dx = x3 - +this._x.call(null, node.data), dy = y3 - +this._y.call(null, node.data), d2 = dx * dx + dy * dy;
        if (d2 < radius) {
          var d = Math.sqrt(radius = d2);
          x02 = x3 - d, y02 = y3 - d;
          x32 = x3 + d, y32 = y3 + d;
          data = node.data;
        }
      }
    }
    return data;
  }
  function tree_remove(d) {
    if (isNaN(x3 = +this._x.call(null, d)) || isNaN(y3 = +this._y.call(null, d))) return this;
    var parent, node = this._root, retainer, previous, next, x02 = this._x0, y02 = this._y0, x12 = this._x1, y12 = this._y1, x3, y3, xm, ym, right2, bottom2, i, j;
    if (!node) return this;
    if (node.length) while (true) {
      if (right2 = x3 >= (xm = (x02 + x12) / 2)) x02 = xm;
      else x12 = xm;
      if (bottom2 = y3 >= (ym = (y02 + y12) / 2)) y02 = ym;
      else y12 = ym;
      if (!(parent = node, node = node[i = bottom2 << 1 | right2])) return this;
      if (!node.length) break;
      if (parent[i + 1 & 3] || parent[i + 2 & 3] || parent[i + 3 & 3]) retainer = parent, j = i;
    }
    while (node.data !== d) if (!(previous = node, node = node.next)) return this;
    if (next = node.next) delete node.next;
    if (previous) return next ? previous.next = next : delete previous.next, this;
    if (!parent) return this._root = next, this;
    next ? parent[i] = next : delete parent[i];
    if ((node = parent[0] || parent[1] || parent[2] || parent[3]) && node === (parent[3] || parent[2] || parent[1] || parent[0]) && !node.length) {
      if (retainer) retainer[j] = node;
      else this._root = node;
    }
    return this;
  }
  function removeAll(data) {
    for (var i = 0, n = data.length; i < n; ++i) this.remove(data[i]);
    return this;
  }
  function tree_root() {
    return this._root;
  }
  function tree_size() {
    var size = 0;
    this.visit(function(node) {
      if (!node.length) do
        ++size;
      while (node = node.next);
    });
    return size;
  }
  function tree_visit(callback) {
    var quads = [], q, node = this._root, child, x02, y02, x12, y12;
    if (node) quads.push(new Quad(node, this._x0, this._y0, this._x1, this._y1));
    while (q = quads.pop()) {
      if (!callback(node = q.node, x02 = q.x0, y02 = q.y0, x12 = q.x1, y12 = q.y1) && node.length) {
        var xm = (x02 + x12) / 2, ym = (y02 + y12) / 2;
        if (child = node[3]) quads.push(new Quad(child, xm, ym, x12, y12));
        if (child = node[2]) quads.push(new Quad(child, x02, ym, xm, y12));
        if (child = node[1]) quads.push(new Quad(child, xm, y02, x12, ym));
        if (child = node[0]) quads.push(new Quad(child, x02, y02, xm, ym));
      }
    }
    return this;
  }
  function tree_visitAfter(callback) {
    var quads = [], next = [], q;
    if (this._root) quads.push(new Quad(this._root, this._x0, this._y0, this._x1, this._y1));
    while (q = quads.pop()) {
      var node = q.node;
      if (node.length) {
        var child, x02 = q.x0, y02 = q.y0, x12 = q.x1, y12 = q.y1, xm = (x02 + x12) / 2, ym = (y02 + y12) / 2;
        if (child = node[0]) quads.push(new Quad(child, x02, y02, xm, ym));
        if (child = node[1]) quads.push(new Quad(child, xm, y02, x12, ym));
        if (child = node[2]) quads.push(new Quad(child, x02, ym, xm, y12));
        if (child = node[3]) quads.push(new Quad(child, xm, ym, x12, y12));
      }
      next.push(q);
    }
    while (q = next.pop()) {
      callback(q.node, q.x0, q.y0, q.x1, q.y1);
    }
    return this;
  }
  function defaultX2(d) {
    return d[0];
  }
  function tree_x(_) {
    return arguments.length ? (this._x = _, this) : this._x;
  }
  function defaultY2(d) {
    return d[1];
  }
  function tree_y(_) {
    return arguments.length ? (this._y = _, this) : this._y;
  }
  function quadtree(nodes, x3, y3) {
    var tree2 = new Quadtree(x3 == null ? defaultX2 : x3, y3 == null ? defaultY2 : y3, NaN, NaN, NaN, NaN);
    return nodes == null ? tree2 : tree2.addAll(nodes);
  }
  function Quadtree(x3, y3, x02, y02, x12, y12) {
    this._x = x3;
    this._y = y3;
    this._x0 = x02;
    this._y0 = y02;
    this._x1 = x12;
    this._y1 = y12;
    this._root = void 0;
  }
  function leaf_copy(leaf) {
    var copy2 = { data: leaf.data }, next = copy2;
    while (leaf = leaf.next) next = next.next = { data: leaf.data };
    return copy2;
  }
  var treeProto = quadtree.prototype = Quadtree.prototype;
  treeProto.copy = function() {
    var copy2 = new Quadtree(this._x, this._y, this._x0, this._y0, this._x1, this._y1), node = this._root, nodes, child;
    if (!node) return copy2;
    if (!node.length) return copy2._root = leaf_copy(node), copy2;
    nodes = [{ source: node, target: copy2._root = new Array(4) }];
    while (node = nodes.pop()) {
      for (var i = 0; i < 4; ++i) {
        if (child = node.source[i]) {
          if (child.length) nodes.push({ source: child, target: node.target[i] = new Array(4) });
          else node.target[i] = leaf_copy(child);
        }
      }
    }
    return copy2;
  };
  treeProto.add = tree_add;
  treeProto.addAll = addAll;
  treeProto.cover = tree_cover;
  treeProto.data = tree_data;
  treeProto.extent = tree_extent;
  treeProto.find = tree_find;
  treeProto.remove = tree_remove;
  treeProto.removeAll = removeAll;
  treeProto.root = tree_root;
  treeProto.size = tree_size;
  treeProto.visit = tree_visit;
  treeProto.visitAfter = tree_visitAfter;
  treeProto.x = tree_x;
  treeProto.y = tree_y;

  // node_modules/d3-force/dist/d3-force.mjs
  function center2(x3, y3) {
    var nodes, strength = 1;
    if (x3 == null) x3 = 0;
    if (y3 == null) y3 = 0;
    function force() {
      var i, n = nodes.length, node, sx = 0, sy = 0;
      for (i = 0; i < n; ++i) {
        node = nodes[i], sx += node.x, sy += node.y;
      }
      for (sx = (sx / n - x3) * strength, sy = (sy / n - y3) * strength, i = 0; i < n; ++i) {
        node = nodes[i], node.x -= sx, node.y -= sy;
      }
    }
    force.initialize = function(_) {
      nodes = _;
    };
    force.x = function(_) {
      return arguments.length ? (x3 = +_, force) : x3;
    };
    force.y = function(_) {
      return arguments.length ? (y3 = +_, force) : y3;
    };
    force.strength = function(_) {
      return arguments.length ? (strength = +_, force) : strength;
    };
    return force;
  }
  function constant8(x3) {
    return function() {
      return x3;
    };
  }
  function jiggle(random) {
    return (random() - 0.5) * 1e-6;
  }
  function x$2(d) {
    return d.x + d.vx;
  }
  function y$2(d) {
    return d.y + d.vy;
  }
  function collide(radius) {
    var nodes, radii, random, strength = 1, iterations2 = 1;
    if (typeof radius !== "function") radius = constant8(radius == null ? 1 : +radius);
    function force() {
      var i, n = nodes.length, tree2, node, xi, yi, ri, ri2;
      for (var k2 = 0; k2 < iterations2; ++k2) {
        tree2 = quadtree(nodes, x$2, y$2).visitAfter(prepare);
        for (i = 0; i < n; ++i) {
          node = nodes[i];
          ri = radii[node.index], ri2 = ri * ri;
          xi = node.x + node.vx;
          yi = node.y + node.vy;
          tree2.visit(apply);
        }
      }
      function apply(quad, x02, y02, x12, y12) {
        var data = quad.data, rj = quad.r, r = ri + rj;
        if (data) {
          if (data.index > node.index) {
            var x3 = xi - data.x - data.vx, y3 = yi - data.y - data.vy, l = x3 * x3 + y3 * y3;
            if (l < r * r) {
              if (x3 === 0) x3 = jiggle(random), l += x3 * x3;
              if (y3 === 0) y3 = jiggle(random), l += y3 * y3;
              l = (r - (l = Math.sqrt(l))) / l * strength;
              node.vx += (x3 *= l) * (r = (rj *= rj) / (ri2 + rj));
              node.vy += (y3 *= l) * r;
              data.vx -= x3 * (r = 1 - r);
              data.vy -= y3 * r;
            }
          }
          return;
        }
        return x02 > xi + r || x12 < xi - r || y02 > yi + r || y12 < yi - r;
      }
    }
    function prepare(quad) {
      if (quad.data) return quad.r = radii[quad.data.index];
      for (var i = quad.r = 0; i < 4; ++i) {
        if (quad[i] && quad[i].r > quad.r) {
          quad.r = quad[i].r;
        }
      }
    }
    function initialize2() {
      if (!nodes) return;
      var i, n = nodes.length, node;
      radii = new Array(n);
      for (i = 0; i < n; ++i) node = nodes[i], radii[node.index] = +radius(node, i, nodes);
    }
    force.initialize = function(_nodes, _random) {
      nodes = _nodes;
      random = _random;
      initialize2();
    };
    force.iterations = function(_) {
      return arguments.length ? (iterations2 = +_, force) : iterations2;
    };
    force.strength = function(_) {
      return arguments.length ? (strength = +_, force) : strength;
    };
    force.radius = function(_) {
      return arguments.length ? (radius = typeof _ === "function" ? _ : constant8(+_), initialize2(), force) : radius;
    };
    return force;
  }
  function index2(d) {
    return d.index;
  }
  function find2(nodeById, nodeId) {
    var node = nodeById.get(nodeId);
    if (!node) throw new Error("node not found: " + nodeId);
    return node;
  }
  function link(links) {
    var id2 = index2, strength = defaultStrength, strengths, distance2 = constant8(30), distances, nodes, count3, bias, random, iterations2 = 1;
    if (links == null) links = [];
    function defaultStrength(link4) {
      return 1 / Math.min(count3[link4.source.index], count3[link4.target.index]);
    }
    function force(alpha) {
      for (var k2 = 0, n = links.length; k2 < iterations2; ++k2) {
        for (var i = 0, link4, source, target, x3, y3, l, b; i < n; ++i) {
          link4 = links[i], source = link4.source, target = link4.target;
          x3 = target.x + target.vx - source.x - source.vx || jiggle(random);
          y3 = target.y + target.vy - source.y - source.vy || jiggle(random);
          l = Math.sqrt(x3 * x3 + y3 * y3);
          l = (l - distances[i]) / l * alpha * strengths[i];
          x3 *= l, y3 *= l;
          target.vx -= x3 * (b = bias[i]);
          target.vy -= y3 * b;
          source.vx += x3 * (b = 1 - b);
          source.vy += y3 * b;
        }
      }
    }
    function initialize2() {
      if (!nodes) return;
      var i, n = nodes.length, m3 = links.length, nodeById = new Map(nodes.map((d, i2) => [id2(d, i2, nodes), d])), link4;
      for (i = 0, count3 = new Array(n); i < m3; ++i) {
        link4 = links[i], link4.index = i;
        if (typeof link4.source !== "object") link4.source = find2(nodeById, link4.source);
        if (typeof link4.target !== "object") link4.target = find2(nodeById, link4.target);
        count3[link4.source.index] = (count3[link4.source.index] || 0) + 1;
        count3[link4.target.index] = (count3[link4.target.index] || 0) + 1;
      }
      for (i = 0, bias = new Array(m3); i < m3; ++i) {
        link4 = links[i], bias[i] = count3[link4.source.index] / (count3[link4.source.index] + count3[link4.target.index]);
      }
      strengths = new Array(m3), initializeStrength();
      distances = new Array(m3), initializeDistance();
    }
    function initializeStrength() {
      if (!nodes) return;
      for (var i = 0, n = links.length; i < n; ++i) {
        strengths[i] = +strength(links[i], i, links);
      }
    }
    function initializeDistance() {
      if (!nodes) return;
      for (var i = 0, n = links.length; i < n; ++i) {
        distances[i] = +distance2(links[i], i, links);
      }
    }
    force.initialize = function(_nodes, _random) {
      nodes = _nodes;
      random = _random;
      initialize2();
    };
    force.links = function(_) {
      return arguments.length ? (links = _, initialize2(), force) : links;
    };
    force.id = function(_) {
      return arguments.length ? (id2 = _, force) : id2;
    };
    force.iterations = function(_) {
      return arguments.length ? (iterations2 = +_, force) : iterations2;
    };
    force.strength = function(_) {
      return arguments.length ? (strength = typeof _ === "function" ? _ : constant8(+_), initializeStrength(), force) : strength;
    };
    force.distance = function(_) {
      return arguments.length ? (distance2 = typeof _ === "function" ? _ : constant8(+_), initializeDistance(), force) : distance2;
    };
    return force;
  }
  var a = 1664525;
  var c = 1013904223;
  var m = 4294967296;
  function lcg() {
    let s2 = 1;
    return () => (s2 = (a * s2 + c) % m) / m;
  }
  function x$1(d) {
    return d.x;
  }
  function y$1(d) {
    return d.y;
  }
  var initialRadius = 10;
  var initialAngle = Math.PI * (3 - Math.sqrt(5));
  function simulation(nodes) {
    var simulation2, alpha = 1, alphaMin = 1e-3, alphaDecay = 1 - Math.pow(alphaMin, 1 / 300), alphaTarget = 0, velocityDecay = 0.6, forces = /* @__PURE__ */ new Map(), stepper = timer(step2), event = dispatch("tick", "end"), random = lcg();
    if (nodes == null) nodes = [];
    function step2() {
      tick();
      event.call("tick", simulation2);
      if (alpha < alphaMin) {
        stepper.stop();
        event.call("end", simulation2);
      }
    }
    function tick(iterations2) {
      var i, n = nodes.length, node;
      if (iterations2 === void 0) iterations2 = 1;
      for (var k2 = 0; k2 < iterations2; ++k2) {
        alpha += (alphaTarget - alpha) * alphaDecay;
        forces.forEach(function(force) {
          force(alpha);
        });
        for (i = 0; i < n; ++i) {
          node = nodes[i];
          if (node.fx == null) node.x += node.vx *= velocityDecay;
          else node.x = node.fx, node.vx = 0;
          if (node.fy == null) node.y += node.vy *= velocityDecay;
          else node.y = node.fy, node.vy = 0;
        }
      }
      return simulation2;
    }
    function initializeNodes() {
      for (var i = 0, n = nodes.length, node; i < n; ++i) {
        node = nodes[i], node.index = i;
        if (node.fx != null) node.x = node.fx;
        if (node.fy != null) node.y = node.fy;
        if (isNaN(node.x) || isNaN(node.y)) {
          var radius = initialRadius * Math.sqrt(0.5 + i), angle2 = i * initialAngle;
          node.x = radius * Math.cos(angle2);
          node.y = radius * Math.sin(angle2);
        }
        if (isNaN(node.vx) || isNaN(node.vy)) {
          node.vx = node.vy = 0;
        }
      }
    }
    function initializeForce(force) {
      if (force.initialize) force.initialize(nodes, random);
      return force;
    }
    initializeNodes();
    return simulation2 = {
      tick,
      restart: function() {
        return stepper.restart(step2), simulation2;
      },
      stop: function() {
        return stepper.stop(), simulation2;
      },
      nodes: function(_) {
        return arguments.length ? (nodes = _, initializeNodes(), forces.forEach(initializeForce), simulation2) : nodes;
      },
      alpha: function(_) {
        return arguments.length ? (alpha = +_, simulation2) : alpha;
      },
      alphaMin: function(_) {
        return arguments.length ? (alphaMin = +_, simulation2) : alphaMin;
      },
      alphaDecay: function(_) {
        return arguments.length ? (alphaDecay = +_, simulation2) : +alphaDecay;
      },
      alphaTarget: function(_) {
        return arguments.length ? (alphaTarget = +_, simulation2) : alphaTarget;
      },
      velocityDecay: function(_) {
        return arguments.length ? (velocityDecay = 1 - _, simulation2) : 1 - velocityDecay;
      },
      randomSource: function(_) {
        return arguments.length ? (random = _, forces.forEach(initializeForce), simulation2) : random;
      },
      force: function(name, _) {
        return arguments.length > 1 ? (_ == null ? forces.delete(name) : forces.set(name, initializeForce(_)), simulation2) : forces.get(name);
      },
      find: function(x3, y3, radius) {
        var i = 0, n = nodes.length, dx, dy, d2, node, closest;
        if (radius == null) radius = Infinity;
        else radius *= radius;
        for (i = 0; i < n; ++i) {
          node = nodes[i];
          dx = x3 - node.x;
          dy = y3 - node.y;
          d2 = dx * dx + dy * dy;
          if (d2 < radius) closest = node, radius = d2;
        }
        return closest;
      },
      on: function(name, _) {
        return arguments.length > 1 ? (event.on(name, _), simulation2) : event.on(name);
      }
    };
  }
  function manyBody() {
    var nodes, node, random, alpha, strength = constant8(-30), strengths, distanceMin2 = 1, distanceMax2 = Infinity, theta2 = 0.81;
    function force(_) {
      var i, n = nodes.length, tree2 = quadtree(nodes, x$1, y$1).visitAfter(accumulate);
      for (alpha = _, i = 0; i < n; ++i) node = nodes[i], tree2.visit(apply);
    }
    function initialize2() {
      if (!nodes) return;
      var i, n = nodes.length, node2;
      strengths = new Array(n);
      for (i = 0; i < n; ++i) node2 = nodes[i], strengths[node2.index] = +strength(node2, i, nodes);
    }
    function accumulate(quad) {
      var strength2 = 0, q, c5, weight = 0, x3, y3, i;
      if (quad.length) {
        for (x3 = y3 = i = 0; i < 4; ++i) {
          if ((q = quad[i]) && (c5 = Math.abs(q.value))) {
            strength2 += q.value, weight += c5, x3 += c5 * q.x, y3 += c5 * q.y;
          }
        }
        quad.x = x3 / weight;
        quad.y = y3 / weight;
      } else {
        q = quad;
        q.x = q.data.x;
        q.y = q.data.y;
        do
          strength2 += strengths[q.data.index];
        while (q = q.next);
      }
      quad.value = strength2;
    }
    function apply(quad, x12, _, x22) {
      if (!quad.value) return true;
      var x3 = quad.x - node.x, y3 = quad.y - node.y, w = x22 - x12, l = x3 * x3 + y3 * y3;
      if (w * w / theta2 < l) {
        if (l < distanceMax2) {
          if (x3 === 0) x3 = jiggle(random), l += x3 * x3;
          if (y3 === 0) y3 = jiggle(random), l += y3 * y3;
          if (l < distanceMin2) l = Math.sqrt(distanceMin2 * l);
          node.vx += x3 * quad.value * alpha / l;
          node.vy += y3 * quad.value * alpha / l;
        }
        return true;
      } else if (quad.length || l >= distanceMax2) return;
      if (quad.data !== node || quad.next) {
        if (x3 === 0) x3 = jiggle(random), l += x3 * x3;
        if (y3 === 0) y3 = jiggle(random), l += y3 * y3;
        if (l < distanceMin2) l = Math.sqrt(distanceMin2 * l);
      }
      do
        if (quad.data !== node) {
          w = strengths[quad.data.index] * alpha / l;
          node.vx += x3 * w;
          node.vy += y3 * w;
        }
      while (quad = quad.next);
    }
    force.initialize = function(_nodes, _random) {
      nodes = _nodes;
      random = _random;
      initialize2();
    };
    force.strength = function(_) {
      return arguments.length ? (strength = typeof _ === "function" ? _ : constant8(+_), initialize2(), force) : strength;
    };
    force.distanceMin = function(_) {
      return arguments.length ? (distanceMin2 = _ * _, force) : Math.sqrt(distanceMin2);
    };
    force.distanceMax = function(_) {
      return arguments.length ? (distanceMax2 = _ * _, force) : Math.sqrt(distanceMax2);
    };
    force.theta = function(_) {
      return arguments.length ? (theta2 = _ * _, force) : Math.sqrt(theta2);
    };
    return force;
  }
  function radial(radius, x3, y3) {
    var nodes, strength = constant8(0.1), strengths, radiuses;
    if (typeof radius !== "function") radius = constant8(+radius);
    if (x3 == null) x3 = 0;
    if (y3 == null) y3 = 0;
    function force(alpha) {
      for (var i = 0, n = nodes.length; i < n; ++i) {
        var node = nodes[i], dx = node.x - x3 || 1e-6, dy = node.y - y3 || 1e-6, r = Math.sqrt(dx * dx + dy * dy), k2 = (radiuses[i] - r) * strengths[i] * alpha / r;
        node.vx += dx * k2;
        node.vy += dy * k2;
      }
    }
    function initialize2() {
      if (!nodes) return;
      var i, n = nodes.length;
      strengths = new Array(n);
      radiuses = new Array(n);
      for (i = 0; i < n; ++i) {
        radiuses[i] = +radius(nodes[i], i, nodes);
        strengths[i] = isNaN(radiuses[i]) ? 0 : +strength(nodes[i], i, nodes);
      }
    }
    force.initialize = function(_) {
      nodes = _, initialize2();
    };
    force.strength = function(_) {
      return arguments.length ? (strength = typeof _ === "function" ? _ : constant8(+_), initialize2(), force) : strength;
    };
    force.radius = function(_) {
      return arguments.length ? (radius = typeof _ === "function" ? _ : constant8(+_), initialize2(), force) : radius;
    };
    force.x = function(_) {
      return arguments.length ? (x3 = +_, force) : x3;
    };
    force.y = function(_) {
      return arguments.length ? (y3 = +_, force) : y3;
    };
    return force;
  }
  function x(x3) {
    var strength = constant8(0.1), nodes, strengths, xz;
    if (typeof x3 !== "function") x3 = constant8(x3 == null ? 0 : +x3);
    function force(alpha) {
      for (var i = 0, n = nodes.length, node; i < n; ++i) {
        node = nodes[i], node.vx += (xz[i] - node.x) * strengths[i] * alpha;
      }
    }
    function initialize2() {
      if (!nodes) return;
      var i, n = nodes.length;
      strengths = new Array(n);
      xz = new Array(n);
      for (i = 0; i < n; ++i) {
        strengths[i] = isNaN(xz[i] = +x3(nodes[i], i, nodes)) ? 0 : +strength(nodes[i], i, nodes);
      }
    }
    force.initialize = function(_) {
      nodes = _;
      initialize2();
    };
    force.strength = function(_) {
      return arguments.length ? (strength = typeof _ === "function" ? _ : constant8(+_), initialize2(), force) : strength;
    };
    force.x = function(_) {
      return arguments.length ? (x3 = typeof _ === "function" ? _ : constant8(+_), initialize2(), force) : x3;
    };
    return force;
  }
  function y(y3) {
    var strength = constant8(0.1), nodes, strengths, yz;
    if (typeof y3 !== "function") y3 = constant8(y3 == null ? 0 : +y3);
    function force(alpha) {
      for (var i = 0, n = nodes.length, node; i < n; ++i) {
        node = nodes[i], node.vy += (yz[i] - node.y) * strengths[i] * alpha;
      }
    }
    function initialize2() {
      if (!nodes) return;
      var i, n = nodes.length;
      strengths = new Array(n);
      yz = new Array(n);
      for (i = 0; i < n; ++i) {
        strengths[i] = isNaN(yz[i] = +y3(nodes[i], i, nodes)) ? 0 : +strength(nodes[i], i, nodes);
      }
    }
    force.initialize = function(_) {
      nodes = _;
      initialize2();
    };
    force.strength = function(_) {
      return arguments.length ? (strength = typeof _ === "function" ? _ : constant8(+_), initialize2(), force) : strength;
    };
    force.y = function(_) {
      return arguments.length ? (y3 = typeof _ === "function" ? _ : constant8(+_), initialize2(), force) : y3;
    };
    return force;
  }

  // node_modules/d3-format/dist/d3-format.mjs
  function formatDecimal(x3) {
    return Math.abs(x3 = Math.round(x3)) >= 1e21 ? x3.toLocaleString("en").replace(/,/g, "") : x3.toString(10);
  }
  function formatDecimalParts(x3, p) {
    if (!isFinite(x3) || x3 === 0) return null;
    var i = (x3 = p ? x3.toExponential(p - 1) : x3.toExponential()).indexOf("e"), coefficient = x3.slice(0, i);
    return [
      coefficient.length > 1 ? coefficient[0] + coefficient.slice(2) : coefficient,
      +x3.slice(i + 1)
    ];
  }
  function exponent2(x3) {
    return x3 = formatDecimalParts(Math.abs(x3)), x3 ? x3[1] : NaN;
  }
  function formatGroup(grouping, thousands) {
    return function(value2, width2) {
      var i = value2.length, t = [], j = 0, g = grouping[0], length4 = 0;
      while (i > 0 && g > 0) {
        if (length4 + g + 1 > width2) g = Math.max(1, width2 - length4);
        t.push(value2.substring(i -= g, i + g));
        if ((length4 += g + 1) > width2) break;
        g = grouping[j = (j + 1) % grouping.length];
      }
      return t.reverse().join(thousands);
    };
  }
  function formatNumerals(numerals) {
    return function(value2) {
      return value2.replace(/[0-9]/g, function(i) {
        return numerals[+i];
      });
    };
  }
  var re = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
  function formatSpecifier(specifier) {
    if (!(match = re.exec(specifier))) throw new Error("invalid format: " + specifier);
    var match;
    return new FormatSpecifier({
      fill: match[1],
      align: match[2],
      sign: match[3],
      symbol: match[4],
      zero: match[5],
      width: match[6],
      comma: match[7],
      precision: match[8] && match[8].slice(1),
      trim: match[9],
      type: match[10]
    });
  }
  formatSpecifier.prototype = FormatSpecifier.prototype;
  function FormatSpecifier(specifier) {
    this.fill = specifier.fill === void 0 ? " " : specifier.fill + "";
    this.align = specifier.align === void 0 ? ">" : specifier.align + "";
    this.sign = specifier.sign === void 0 ? "-" : specifier.sign + "";
    this.symbol = specifier.symbol === void 0 ? "" : specifier.symbol + "";
    this.zero = !!specifier.zero;
    this.width = specifier.width === void 0 ? void 0 : +specifier.width;
    this.comma = !!specifier.comma;
    this.precision = specifier.precision === void 0 ? void 0 : +specifier.precision;
    this.trim = !!specifier.trim;
    this.type = specifier.type === void 0 ? "" : specifier.type + "";
  }
  FormatSpecifier.prototype.toString = function() {
    return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
  };
  function formatTrim(s2) {
    out: for (var n = s2.length, i = 1, i0 = -1, i1; i < n; ++i) {
      switch (s2[i]) {
        case ".":
          i0 = i1 = i;
          break;
        case "0":
          if (i0 === 0) i0 = i;
          i1 = i;
          break;
        default:
          if (!+s2[i]) break out;
          if (i0 > 0) i0 = 0;
          break;
      }
    }
    return i0 > 0 ? s2.slice(0, i0) + s2.slice(i1 + 1) : s2;
  }
  var prefixExponent;
  function formatPrefixAuto(x3, p) {
    var d = formatDecimalParts(x3, p);
    if (!d) return prefixExponent = void 0, x3.toPrecision(p);
    var coefficient = d[0], exponent3 = d[1], i = exponent3 - (prefixExponent = Math.max(-8, Math.min(8, Math.floor(exponent3 / 3))) * 3) + 1, n = coefficient.length;
    return i === n ? coefficient : i > n ? coefficient + new Array(i - n + 1).join("0") : i > 0 ? coefficient.slice(0, i) + "." + coefficient.slice(i) : "0." + new Array(1 - i).join("0") + formatDecimalParts(x3, Math.max(0, p + i - 1))[0];
  }
  function formatRounded(x3, p) {
    var d = formatDecimalParts(x3, p);
    if (!d) return x3 + "";
    var coefficient = d[0], exponent3 = d[1];
    return exponent3 < 0 ? "0." + new Array(-exponent3).join("0") + coefficient : coefficient.length > exponent3 + 1 ? coefficient.slice(0, exponent3 + 1) + "." + coefficient.slice(exponent3 + 1) : coefficient + new Array(exponent3 - coefficient.length + 2).join("0");
  }
  var formatTypes = {
    "%": (x3, p) => (x3 * 100).toFixed(p),
    "b": (x3) => Math.round(x3).toString(2),
    "c": (x3) => x3 + "",
    "d": formatDecimal,
    "e": (x3, p) => x3.toExponential(p),
    "f": (x3, p) => x3.toFixed(p),
    "g": (x3, p) => x3.toPrecision(p),
    "o": (x3) => Math.round(x3).toString(8),
    "p": (x3, p) => formatRounded(x3 * 100, p),
    "r": formatRounded,
    "s": formatPrefixAuto,
    "X": (x3) => Math.round(x3).toString(16).toUpperCase(),
    "x": (x3) => Math.round(x3).toString(16)
  };
  function identity4(x3) {
    return x3;
  }
  var map2 = Array.prototype.map;
  var prefixes = ["y", "z", "a", "f", "p", "n", "\xB5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
  function formatLocale(locale3) {
    var group2 = locale3.grouping === void 0 || locale3.thousands === void 0 ? identity4 : formatGroup(map2.call(locale3.grouping, Number), locale3.thousands + ""), currencyPrefix = locale3.currency === void 0 ? "" : locale3.currency[0] + "", currencySuffix = locale3.currency === void 0 ? "" : locale3.currency[1] + "", decimal = locale3.decimal === void 0 ? "." : locale3.decimal + "", numerals = locale3.numerals === void 0 ? identity4 : formatNumerals(map2.call(locale3.numerals, String)), percent = locale3.percent === void 0 ? "%" : locale3.percent + "", minus = locale3.minus === void 0 ? "\u2212" : locale3.minus + "", nan = locale3.nan === void 0 ? "NaN" : locale3.nan + "";
    function newFormat(specifier, options) {
      specifier = formatSpecifier(specifier);
      var fill = specifier.fill, align = specifier.align, sign3 = specifier.sign, symbol = specifier.symbol, zero3 = specifier.zero, width2 = specifier.width, comma = specifier.comma, precision = specifier.precision, trim = specifier.trim, type2 = specifier.type;
      if (type2 === "n") comma = true, type2 = "g";
      else if (!formatTypes[type2]) precision === void 0 && (precision = 12), trim = true, type2 = "g";
      if (zero3 || fill === "0" && align === "=") zero3 = true, fill = "0", align = "=";
      var prefix = (options && options.prefix !== void 0 ? options.prefix : "") + (symbol === "$" ? currencyPrefix : symbol === "#" && /[boxX]/.test(type2) ? "0" + type2.toLowerCase() : ""), suffix = (symbol === "$" ? currencySuffix : /[%p]/.test(type2) ? percent : "") + (options && options.suffix !== void 0 ? options.suffix : "");
      var formatType = formatTypes[type2], maybeSuffix = /[defgprs%]/.test(type2);
      precision = precision === void 0 ? 6 : /[gprs]/.test(type2) ? Math.max(1, Math.min(21, precision)) : Math.max(0, Math.min(20, precision));
      function format2(value2) {
        var valuePrefix = prefix, valueSuffix = suffix, i, n, c5;
        if (type2 === "c") {
          valueSuffix = formatType(value2) + valueSuffix;
          value2 = "";
        } else {
          value2 = +value2;
          var valueNegative = value2 < 0 || 1 / value2 < 0;
          value2 = isNaN(value2) ? nan : formatType(Math.abs(value2), precision);
          if (trim) value2 = formatTrim(value2);
          if (valueNegative && +value2 === 0 && sign3 !== "+") valueNegative = false;
          valuePrefix = (valueNegative ? sign3 === "(" ? sign3 : minus : sign3 === "-" || sign3 === "(" ? "" : sign3) + valuePrefix;
          valueSuffix = (type2 === "s" && !isNaN(value2) && prefixExponent !== void 0 ? prefixes[8 + prefixExponent / 3] : "") + valueSuffix + (valueNegative && sign3 === "(" ? ")" : "");
          if (maybeSuffix) {
            i = -1, n = value2.length;
            while (++i < n) {
              if (c5 = value2.charCodeAt(i), 48 > c5 || c5 > 57) {
                valueSuffix = (c5 === 46 ? decimal + value2.slice(i + 1) : value2.slice(i)) + valueSuffix;
                value2 = value2.slice(0, i);
                break;
              }
            }
          }
        }
        if (comma && !zero3) value2 = group2(value2, Infinity);
        var length4 = valuePrefix.length + value2.length + valueSuffix.length, padding = length4 < width2 ? new Array(width2 - length4 + 1).join(fill) : "";
        if (comma && zero3) value2 = group2(padding + value2, padding.length ? width2 - valueSuffix.length : Infinity), padding = "";
        switch (align) {
          case "<":
            value2 = valuePrefix + value2 + valueSuffix + padding;
            break;
          case "=":
            value2 = valuePrefix + padding + value2 + valueSuffix;
            break;
          case "^":
            value2 = padding.slice(0, length4 = padding.length >> 1) + valuePrefix + value2 + valueSuffix + padding.slice(length4);
            break;
          default:
            value2 = padding + valuePrefix + value2 + valueSuffix;
            break;
        }
        return numerals(value2);
      }
      format2.toString = function() {
        return specifier + "";
      };
      return format2;
    }
    function formatPrefix2(specifier, value2) {
      var e = Math.max(-8, Math.min(8, Math.floor(exponent2(value2) / 3))) * 3, k2 = Math.pow(10, -e), f = newFormat((specifier = formatSpecifier(specifier), specifier.type = "f", specifier), { suffix: prefixes[8 + e / 3] });
      return function(value3) {
        return f(k2 * value3);
      };
    }
    return {
      format: newFormat,
      formatPrefix: formatPrefix2
    };
  }
  var locale;
  var format;
  var formatPrefix;
  defaultLocale({
    thousands: ",",
    grouping: [3],
    currency: ["$", ""]
  });
  function defaultLocale(definition) {
    locale = formatLocale(definition);
    format = locale.format;
    formatPrefix = locale.formatPrefix;
    return locale;
  }
  function precisionFixed(step2) {
    return Math.max(0, -exponent2(Math.abs(step2)));
  }
  function precisionPrefix(step2, value2) {
    return Math.max(0, Math.max(-8, Math.min(8, Math.floor(exponent2(value2) / 3))) * 3 - exponent2(Math.abs(step2)));
  }
  function precisionRound(step2, max5) {
    step2 = Math.abs(step2), max5 = Math.abs(max5) - step2;
    return Math.max(0, exponent2(max5) - exponent2(step2)) + 1;
  }

  // node_modules/d3-geo/dist/d3-geo.mjs
  var epsilon6 = 1e-6;
  var epsilon22 = 1e-12;
  var pi4 = Math.PI;
  var halfPi3 = pi4 / 2;
  var quarterPi = pi4 / 4;
  var tau5 = pi4 * 2;
  var degrees3 = 180 / pi4;
  var radians2 = pi4 / 180;
  var abs3 = Math.abs;
  var atan = Math.atan;
  var atan2 = Math.atan2;
  var cos2 = Math.cos;
  var ceil = Math.ceil;
  var exp = Math.exp;
  var hypot = Math.hypot;
  var log = Math.log;
  var pow2 = Math.pow;
  var sin2 = Math.sin;
  var sign = Math.sign || function(x3) {
    return x3 > 0 ? 1 : x3 < 0 ? -1 : 0;
  };
  var sqrt = Math.sqrt;
  var tan = Math.tan;
  function acos(x3) {
    return x3 > 1 ? 0 : x3 < -1 ? pi4 : Math.acos(x3);
  }
  function asin(x3) {
    return x3 > 1 ? halfPi3 : x3 < -1 ? -halfPi3 : Math.asin(x3);
  }
  function haversin(x3) {
    return (x3 = sin2(x3 / 2)) * x3;
  }
  function noop3() {
  }
  function streamGeometry(geometry, stream) {
    if (geometry && streamGeometryType.hasOwnProperty(geometry.type)) {
      streamGeometryType[geometry.type](geometry, stream);
    }
  }
  var streamObjectType = {
    Feature: function(object3, stream) {
      streamGeometry(object3.geometry, stream);
    },
    FeatureCollection: function(object3, stream) {
      var features = object3.features, i = -1, n = features.length;
      while (++i < n) streamGeometry(features[i].geometry, stream);
    }
  };
  var streamGeometryType = {
    Sphere: function(object3, stream) {
      stream.sphere();
    },
    Point: function(object3, stream) {
      object3 = object3.coordinates;
      stream.point(object3[0], object3[1], object3[2]);
    },
    MultiPoint: function(object3, stream) {
      var coordinates2 = object3.coordinates, i = -1, n = coordinates2.length;
      while (++i < n) object3 = coordinates2[i], stream.point(object3[0], object3[1], object3[2]);
    },
    LineString: function(object3, stream) {
      streamLine(object3.coordinates, stream, 0);
    },
    MultiLineString: function(object3, stream) {
      var coordinates2 = object3.coordinates, i = -1, n = coordinates2.length;
      while (++i < n) streamLine(coordinates2[i], stream, 0);
    },
    Polygon: function(object3, stream) {
      streamPolygon(object3.coordinates, stream);
    },
    MultiPolygon: function(object3, stream) {
      var coordinates2 = object3.coordinates, i = -1, n = coordinates2.length;
      while (++i < n) streamPolygon(coordinates2[i], stream);
    },
    GeometryCollection: function(object3, stream) {
      var geometries = object3.geometries, i = -1, n = geometries.length;
      while (++i < n) streamGeometry(geometries[i], stream);
    }
  };
  function streamLine(coordinates2, stream, closed) {
    var i = -1, n = coordinates2.length - closed, coordinate;
    stream.lineStart();
    while (++i < n) coordinate = coordinates2[i], stream.point(coordinate[0], coordinate[1], coordinate[2]);
    stream.lineEnd();
  }
  function streamPolygon(coordinates2, stream) {
    var i = -1, n = coordinates2.length;
    stream.polygonStart();
    while (++i < n) streamLine(coordinates2[i], stream, 1);
    stream.polygonEnd();
  }
  function geoStream(object3, stream) {
    if (object3 && streamObjectType.hasOwnProperty(object3.type)) {
      streamObjectType[object3.type](object3, stream);
    } else {
      streamGeometry(object3, stream);
    }
  }
  var areaRingSum$1 = new Adder();
  var areaSum$1 = new Adder();
  var lambda00$2;
  var phi00$2;
  var lambda0$2;
  var cosPhi0$1;
  var sinPhi0$1;
  var areaStream$1 = {
    point: noop3,
    lineStart: noop3,
    lineEnd: noop3,
    polygonStart: function() {
      areaRingSum$1 = new Adder();
      areaStream$1.lineStart = areaRingStart$1;
      areaStream$1.lineEnd = areaRingEnd$1;
    },
    polygonEnd: function() {
      var areaRing = +areaRingSum$1;
      areaSum$1.add(areaRing < 0 ? tau5 + areaRing : areaRing);
      this.lineStart = this.lineEnd = this.point = noop3;
    },
    sphere: function() {
      areaSum$1.add(tau5);
    }
  };
  function areaRingStart$1() {
    areaStream$1.point = areaPointFirst$1;
  }
  function areaRingEnd$1() {
    areaPoint$1(lambda00$2, phi00$2);
  }
  function areaPointFirst$1(lambda, phi2) {
    areaStream$1.point = areaPoint$1;
    lambda00$2 = lambda, phi00$2 = phi2;
    lambda *= radians2, phi2 *= radians2;
    lambda0$2 = lambda, cosPhi0$1 = cos2(phi2 = phi2 / 2 + quarterPi), sinPhi0$1 = sin2(phi2);
  }
  function areaPoint$1(lambda, phi2) {
    lambda *= radians2, phi2 *= radians2;
    phi2 = phi2 / 2 + quarterPi;
    var dLambda = lambda - lambda0$2, sdLambda = dLambda >= 0 ? 1 : -1, adLambda = sdLambda * dLambda, cosPhi = cos2(phi2), sinPhi = sin2(phi2), k2 = sinPhi0$1 * sinPhi, u2 = cosPhi0$1 * cosPhi + k2 * cos2(adLambda), v = k2 * sdLambda * sin2(adLambda);
    areaRingSum$1.add(atan2(v, u2));
    lambda0$2 = lambda, cosPhi0$1 = cosPhi, sinPhi0$1 = sinPhi;
  }
  function area2(object3) {
    areaSum$1 = new Adder();
    geoStream(object3, areaStream$1);
    return areaSum$1 * 2;
  }
  function spherical(cartesian2) {
    return [atan2(cartesian2[1], cartesian2[0]), asin(cartesian2[2])];
  }
  function cartesian(spherical2) {
    var lambda = spherical2[0], phi2 = spherical2[1], cosPhi = cos2(phi2);
    return [cosPhi * cos2(lambda), cosPhi * sin2(lambda), sin2(phi2)];
  }
  function cartesianDot(a4, b) {
    return a4[0] * b[0] + a4[1] * b[1] + a4[2] * b[2];
  }
  function cartesianCross(a4, b) {
    return [a4[1] * b[2] - a4[2] * b[1], a4[2] * b[0] - a4[0] * b[2], a4[0] * b[1] - a4[1] * b[0]];
  }
  function cartesianAddInPlace(a4, b) {
    a4[0] += b[0], a4[1] += b[1], a4[2] += b[2];
  }
  function cartesianScale(vector, k2) {
    return [vector[0] * k2, vector[1] * k2, vector[2] * k2];
  }
  function cartesianNormalizeInPlace(d) {
    var l = sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]);
    d[0] /= l, d[1] /= l, d[2] /= l;
  }
  var lambda0$1;
  var phi0;
  var lambda1;
  var phi1;
  var lambda2;
  var lambda00$1;
  var phi00$1;
  var p0;
  var deltaSum;
  var ranges;
  var range3;
  var boundsStream$1 = {
    point: boundsPoint$1,
    lineStart: boundsLineStart,
    lineEnd: boundsLineEnd,
    polygonStart: function() {
      boundsStream$1.point = boundsRingPoint;
      boundsStream$1.lineStart = boundsRingStart;
      boundsStream$1.lineEnd = boundsRingEnd;
      deltaSum = new Adder();
      areaStream$1.polygonStart();
    },
    polygonEnd: function() {
      areaStream$1.polygonEnd();
      boundsStream$1.point = boundsPoint$1;
      boundsStream$1.lineStart = boundsLineStart;
      boundsStream$1.lineEnd = boundsLineEnd;
      if (areaRingSum$1 < 0) lambda0$1 = -(lambda1 = 180), phi0 = -(phi1 = 90);
      else if (deltaSum > epsilon6) phi1 = 90;
      else if (deltaSum < -epsilon6) phi0 = -90;
      range3[0] = lambda0$1, range3[1] = lambda1;
    },
    sphere: function() {
      lambda0$1 = -(lambda1 = 180), phi0 = -(phi1 = 90);
    }
  };
  function boundsPoint$1(lambda, phi2) {
    ranges.push(range3 = [lambda0$1 = lambda, lambda1 = lambda]);
    if (phi2 < phi0) phi0 = phi2;
    if (phi2 > phi1) phi1 = phi2;
  }
  function linePoint(lambda, phi2) {
    var p = cartesian([lambda * radians2, phi2 * radians2]);
    if (p0) {
      var normal2 = cartesianCross(p0, p), equatorial = [normal2[1], -normal2[0], 0], inflection = cartesianCross(equatorial, normal2);
      cartesianNormalizeInPlace(inflection);
      inflection = spherical(inflection);
      var delta = lambda - lambda2, sign3 = delta > 0 ? 1 : -1, lambdai = inflection[0] * degrees3 * sign3, phii, antimeridian = abs3(delta) > 180;
      if (antimeridian ^ (sign3 * lambda2 < lambdai && lambdai < sign3 * lambda)) {
        phii = inflection[1] * degrees3;
        if (phii > phi1) phi1 = phii;
      } else if (lambdai = (lambdai + 360) % 360 - 180, antimeridian ^ (sign3 * lambda2 < lambdai && lambdai < sign3 * lambda)) {
        phii = -inflection[1] * degrees3;
        if (phii < phi0) phi0 = phii;
      } else {
        if (phi2 < phi0) phi0 = phi2;
        if (phi2 > phi1) phi1 = phi2;
      }
      if (antimeridian) {
        if (lambda < lambda2) {
          if (angle(lambda0$1, lambda) > angle(lambda0$1, lambda1)) lambda1 = lambda;
        } else {
          if (angle(lambda, lambda1) > angle(lambda0$1, lambda1)) lambda0$1 = lambda;
        }
      } else {
        if (lambda1 >= lambda0$1) {
          if (lambda < lambda0$1) lambda0$1 = lambda;
          if (lambda > lambda1) lambda1 = lambda;
        } else {
          if (lambda > lambda2) {
            if (angle(lambda0$1, lambda) > angle(lambda0$1, lambda1)) lambda1 = lambda;
          } else {
            if (angle(lambda, lambda1) > angle(lambda0$1, lambda1)) lambda0$1 = lambda;
          }
        }
      }
    } else {
      ranges.push(range3 = [lambda0$1 = lambda, lambda1 = lambda]);
    }
    if (phi2 < phi0) phi0 = phi2;
    if (phi2 > phi1) phi1 = phi2;
    p0 = p, lambda2 = lambda;
  }
  function boundsLineStart() {
    boundsStream$1.point = linePoint;
  }
  function boundsLineEnd() {
    range3[0] = lambda0$1, range3[1] = lambda1;
    boundsStream$1.point = boundsPoint$1;
    p0 = null;
  }
  function boundsRingPoint(lambda, phi2) {
    if (p0) {
      var delta = lambda - lambda2;
      deltaSum.add(abs3(delta) > 180 ? delta + (delta > 0 ? 360 : -360) : delta);
    } else {
      lambda00$1 = lambda, phi00$1 = phi2;
    }
    areaStream$1.point(lambda, phi2);
    linePoint(lambda, phi2);
  }
  function boundsRingStart() {
    areaStream$1.lineStart();
  }
  function boundsRingEnd() {
    boundsRingPoint(lambda00$1, phi00$1);
    areaStream$1.lineEnd();
    if (abs3(deltaSum) > epsilon6) lambda0$1 = -(lambda1 = 180);
    range3[0] = lambda0$1, range3[1] = lambda1;
    p0 = null;
  }
  function angle(lambda02, lambda12) {
    return (lambda12 -= lambda02) < 0 ? lambda12 + 360 : lambda12;
  }
  function rangeCompare(a4, b) {
    return a4[0] - b[0];
  }
  function rangeContains(range4, x3) {
    return range4[0] <= range4[1] ? range4[0] <= x3 && x3 <= range4[1] : x3 < range4[0] || range4[1] < x3;
  }
  function bounds(feature) {
    var i, n, a4, b, merged, deltaMax, delta;
    phi1 = lambda1 = -(lambda0$1 = phi0 = Infinity);
    ranges = [];
    geoStream(feature, boundsStream$1);
    if (n = ranges.length) {
      ranges.sort(rangeCompare);
      for (i = 1, a4 = ranges[0], merged = [a4]; i < n; ++i) {
        b = ranges[i];
        if (rangeContains(a4, b[0]) || rangeContains(a4, b[1])) {
          if (angle(a4[0], b[1]) > angle(a4[0], a4[1])) a4[1] = b[1];
          if (angle(b[0], a4[1]) > angle(a4[0], a4[1])) a4[0] = b[0];
        } else {
          merged.push(a4 = b);
        }
      }
      for (deltaMax = -Infinity, n = merged.length - 1, i = 0, a4 = merged[n]; i <= n; a4 = b, ++i) {
        b = merged[i];
        if ((delta = angle(a4[1], b[0])) > deltaMax) deltaMax = delta, lambda0$1 = b[0], lambda1 = a4[1];
      }
    }
    ranges = range3 = null;
    return lambda0$1 === Infinity || phi0 === Infinity ? [[NaN, NaN], [NaN, NaN]] : [[lambda0$1, phi0], [lambda1, phi1]];
  }
  var W0;
  var W1;
  var X0$1;
  var Y0$1;
  var Z0$1;
  var X1$1;
  var Y1$1;
  var Z1$1;
  var X2$1;
  var Y2$1;
  var Z2$1;
  var lambda00;
  var phi00;
  var x0$4;
  var y0$4;
  var z0;
  var centroidStream$1 = {
    sphere: noop3,
    point: centroidPoint$1,
    lineStart: centroidLineStart$1,
    lineEnd: centroidLineEnd$1,
    polygonStart: function() {
      centroidStream$1.lineStart = centroidRingStart$1;
      centroidStream$1.lineEnd = centroidRingEnd$1;
    },
    polygonEnd: function() {
      centroidStream$1.lineStart = centroidLineStart$1;
      centroidStream$1.lineEnd = centroidLineEnd$1;
    }
  };
  function centroidPoint$1(lambda, phi2) {
    lambda *= radians2, phi2 *= radians2;
    var cosPhi = cos2(phi2);
    centroidPointCartesian(cosPhi * cos2(lambda), cosPhi * sin2(lambda), sin2(phi2));
  }
  function centroidPointCartesian(x3, y3, z) {
    ++W0;
    X0$1 += (x3 - X0$1) / W0;
    Y0$1 += (y3 - Y0$1) / W0;
    Z0$1 += (z - Z0$1) / W0;
  }
  function centroidLineStart$1() {
    centroidStream$1.point = centroidLinePointFirst;
  }
  function centroidLinePointFirst(lambda, phi2) {
    lambda *= radians2, phi2 *= radians2;
    var cosPhi = cos2(phi2);
    x0$4 = cosPhi * cos2(lambda);
    y0$4 = cosPhi * sin2(lambda);
    z0 = sin2(phi2);
    centroidStream$1.point = centroidLinePoint;
    centroidPointCartesian(x0$4, y0$4, z0);
  }
  function centroidLinePoint(lambda, phi2) {
    lambda *= radians2, phi2 *= radians2;
    var cosPhi = cos2(phi2), x3 = cosPhi * cos2(lambda), y3 = cosPhi * sin2(lambda), z = sin2(phi2), w = atan2(sqrt((w = y0$4 * z - z0 * y3) * w + (w = z0 * x3 - x0$4 * z) * w + (w = x0$4 * y3 - y0$4 * x3) * w), x0$4 * x3 + y0$4 * y3 + z0 * z);
    W1 += w;
    X1$1 += w * (x0$4 + (x0$4 = x3));
    Y1$1 += w * (y0$4 + (y0$4 = y3));
    Z1$1 += w * (z0 + (z0 = z));
    centroidPointCartesian(x0$4, y0$4, z0);
  }
  function centroidLineEnd$1() {
    centroidStream$1.point = centroidPoint$1;
  }
  function centroidRingStart$1() {
    centroidStream$1.point = centroidRingPointFirst;
  }
  function centroidRingEnd$1() {
    centroidRingPoint(lambda00, phi00);
    centroidStream$1.point = centroidPoint$1;
  }
  function centroidRingPointFirst(lambda, phi2) {
    lambda00 = lambda, phi00 = phi2;
    lambda *= radians2, phi2 *= radians2;
    centroidStream$1.point = centroidRingPoint;
    var cosPhi = cos2(phi2);
    x0$4 = cosPhi * cos2(lambda);
    y0$4 = cosPhi * sin2(lambda);
    z0 = sin2(phi2);
    centroidPointCartesian(x0$4, y0$4, z0);
  }
  function centroidRingPoint(lambda, phi2) {
    lambda *= radians2, phi2 *= radians2;
    var cosPhi = cos2(phi2), x3 = cosPhi * cos2(lambda), y3 = cosPhi * sin2(lambda), z = sin2(phi2), cx = y0$4 * z - z0 * y3, cy = z0 * x3 - x0$4 * z, cz = x0$4 * y3 - y0$4 * x3, m3 = hypot(cx, cy, cz), w = asin(m3), v = m3 && -w / m3;
    X2$1.add(v * cx);
    Y2$1.add(v * cy);
    Z2$1.add(v * cz);
    W1 += w;
    X1$1 += w * (x0$4 + (x0$4 = x3));
    Y1$1 += w * (y0$4 + (y0$4 = y3));
    Z1$1 += w * (z0 + (z0 = z));
    centroidPointCartesian(x0$4, y0$4, z0);
  }
  function centroid(object3) {
    W0 = W1 = X0$1 = Y0$1 = Z0$1 = X1$1 = Y1$1 = Z1$1 = 0;
    X2$1 = new Adder();
    Y2$1 = new Adder();
    Z2$1 = new Adder();
    geoStream(object3, centroidStream$1);
    var x3 = +X2$1, y3 = +Y2$1, z = +Z2$1, m3 = hypot(x3, y3, z);
    if (m3 < epsilon22) {
      x3 = X1$1, y3 = Y1$1, z = Z1$1;
      if (W1 < epsilon6) x3 = X0$1, y3 = Y0$1, z = Z0$1;
      m3 = hypot(x3, y3, z);
      if (m3 < epsilon22) return [NaN, NaN];
    }
    return [atan2(y3, x3) * degrees3, asin(z / m3) * degrees3];
  }
  function constant9(x3) {
    return function() {
      return x3;
    };
  }
  function compose(a4, b) {
    function compose2(x3, y3) {
      return x3 = a4(x3, y3), b(x3[0], x3[1]);
    }
    if (a4.invert && b.invert) compose2.invert = function(x3, y3) {
      return x3 = b.invert(x3, y3), x3 && a4.invert(x3[0], x3[1]);
    };
    return compose2;
  }
  function rotationIdentity(lambda, phi2) {
    if (abs3(lambda) > pi4) lambda -= Math.round(lambda / tau5) * tau5;
    return [lambda, phi2];
  }
  rotationIdentity.invert = rotationIdentity;
  function rotateRadians(deltaLambda, deltaPhi, deltaGamma) {
    return (deltaLambda %= tau5) ? deltaPhi || deltaGamma ? compose(rotationLambda(deltaLambda), rotationPhiGamma(deltaPhi, deltaGamma)) : rotationLambda(deltaLambda) : deltaPhi || deltaGamma ? rotationPhiGamma(deltaPhi, deltaGamma) : rotationIdentity;
  }
  function forwardRotationLambda(deltaLambda) {
    return function(lambda, phi2) {
      lambda += deltaLambda;
      if (abs3(lambda) > pi4) lambda -= Math.round(lambda / tau5) * tau5;
      return [lambda, phi2];
    };
  }
  function rotationLambda(deltaLambda) {
    var rotation2 = forwardRotationLambda(deltaLambda);
    rotation2.invert = forwardRotationLambda(-deltaLambda);
    return rotation2;
  }
  function rotationPhiGamma(deltaPhi, deltaGamma) {
    var cosDeltaPhi = cos2(deltaPhi), sinDeltaPhi = sin2(deltaPhi), cosDeltaGamma = cos2(deltaGamma), sinDeltaGamma = sin2(deltaGamma);
    function rotation2(lambda, phi2) {
      var cosPhi = cos2(phi2), x3 = cos2(lambda) * cosPhi, y3 = sin2(lambda) * cosPhi, z = sin2(phi2), k2 = z * cosDeltaPhi + x3 * sinDeltaPhi;
      return [
        atan2(y3 * cosDeltaGamma - k2 * sinDeltaGamma, x3 * cosDeltaPhi - z * sinDeltaPhi),
        asin(k2 * cosDeltaGamma + y3 * sinDeltaGamma)
      ];
    }
    rotation2.invert = function(lambda, phi2) {
      var cosPhi = cos2(phi2), x3 = cos2(lambda) * cosPhi, y3 = sin2(lambda) * cosPhi, z = sin2(phi2), k2 = z * cosDeltaGamma - y3 * sinDeltaGamma;
      return [
        atan2(y3 * cosDeltaGamma + z * sinDeltaGamma, x3 * cosDeltaPhi + k2 * sinDeltaPhi),
        asin(k2 * cosDeltaPhi - x3 * sinDeltaPhi)
      ];
    };
    return rotation2;
  }
  function rotation(rotate) {
    rotate = rotateRadians(rotate[0] * radians2, rotate[1] * radians2, rotate.length > 2 ? rotate[2] * radians2 : 0);
    function forward(coordinates2) {
      coordinates2 = rotate(coordinates2[0] * radians2, coordinates2[1] * radians2);
      return coordinates2[0] *= degrees3, coordinates2[1] *= degrees3, coordinates2;
    }
    forward.invert = function(coordinates2) {
      coordinates2 = rotate.invert(coordinates2[0] * radians2, coordinates2[1] * radians2);
      return coordinates2[0] *= degrees3, coordinates2[1] *= degrees3, coordinates2;
    };
    return forward;
  }
  function circleStream(stream, radius, delta, direction, t03, t13) {
    if (!delta) return;
    var cosRadius = cos2(radius), sinRadius = sin2(radius), step2 = direction * delta;
    if (t03 == null) {
      t03 = radius + direction * tau5;
      t13 = radius - step2 / 2;
    } else {
      t03 = circleRadius(cosRadius, t03);
      t13 = circleRadius(cosRadius, t13);
      if (direction > 0 ? t03 < t13 : t03 > t13) t03 += direction * tau5;
    }
    for (var point3, t = t03; direction > 0 ? t > t13 : t < t13; t -= step2) {
      point3 = spherical([cosRadius, -sinRadius * cos2(t), -sinRadius * sin2(t)]);
      stream.point(point3[0], point3[1]);
    }
  }
  function circleRadius(cosRadius, point3) {
    point3 = cartesian(point3), point3[0] -= cosRadius;
    cartesianNormalizeInPlace(point3);
    var radius = acos(-point3[1]);
    return ((-point3[2] < 0 ? -radius : radius) + tau5 - epsilon6) % tau5;
  }
  function circle() {
    var center3 = constant9([0, 0]), radius = constant9(90), precision = constant9(2), ring, rotate, stream = { point: point3 };
    function point3(x3, y3) {
      ring.push(x3 = rotate(x3, y3));
      x3[0] *= degrees3, x3[1] *= degrees3;
    }
    function circle3() {
      var c5 = center3.apply(this, arguments), r = radius.apply(this, arguments) * radians2, p = precision.apply(this, arguments) * radians2;
      ring = [];
      rotate = rotateRadians(-c5[0] * radians2, -c5[1] * radians2, 0).invert;
      circleStream(stream, r, p, 1);
      c5 = { type: "Polygon", coordinates: [ring] };
      ring = rotate = null;
      return c5;
    }
    circle3.center = function(_) {
      return arguments.length ? (center3 = typeof _ === "function" ? _ : constant9([+_[0], +_[1]]), circle3) : center3;
    };
    circle3.radius = function(_) {
      return arguments.length ? (radius = typeof _ === "function" ? _ : constant9(+_), circle3) : radius;
    };
    circle3.precision = function(_) {
      return arguments.length ? (precision = typeof _ === "function" ? _ : constant9(+_), circle3) : precision;
    };
    return circle3;
  }
  function clipBuffer() {
    var lines = [], line2;
    return {
      point: function(x3, y3, m3) {
        line2.push([x3, y3, m3]);
      },
      lineStart: function() {
        lines.push(line2 = []);
      },
      lineEnd: noop3,
      rejoin: function() {
        if (lines.length > 1) lines.push(lines.pop().concat(lines.shift()));
      },
      result: function() {
        var result = lines;
        lines = [];
        line2 = null;
        return result;
      }
    };
  }
  function pointEqual(a4, b) {
    return abs3(a4[0] - b[0]) < epsilon6 && abs3(a4[1] - b[1]) < epsilon6;
  }
  function Intersection(point3, points, other, entry) {
    this.x = point3;
    this.z = points;
    this.o = other;
    this.e = entry;
    this.v = false;
    this.n = this.p = null;
  }
  function clipRejoin(segments, compareIntersection2, startInside, interpolate3, stream) {
    var subject = [], clip2 = [], i, n;
    segments.forEach(function(segment) {
      if ((n2 = segment.length - 1) <= 0) return;
      var n2, p02 = segment[0], p1 = segment[n2], x3;
      if (pointEqual(p02, p1)) {
        if (!p02[2] && !p1[2]) {
          stream.lineStart();
          for (i = 0; i < n2; ++i) stream.point((p02 = segment[i])[0], p02[1]);
          stream.lineEnd();
          return;
        }
        p1[0] += 2 * epsilon6;
      }
      subject.push(x3 = new Intersection(p02, segment, null, true));
      clip2.push(x3.o = new Intersection(p02, null, x3, false));
      subject.push(x3 = new Intersection(p1, segment, null, false));
      clip2.push(x3.o = new Intersection(p1, null, x3, true));
    });
    if (!subject.length) return;
    clip2.sort(compareIntersection2);
    link2(subject);
    link2(clip2);
    for (i = 0, n = clip2.length; i < n; ++i) {
      clip2[i].e = startInside = !startInside;
    }
    var start2 = subject[0], points, point3;
    while (1) {
      var current = start2, isSubject = true;
      while (current.v) if ((current = current.n) === start2) return;
      points = current.z;
      stream.lineStart();
      do {
        current.v = current.o.v = true;
        if (current.e) {
          if (isSubject) {
            for (i = 0, n = points.length; i < n; ++i) stream.point((point3 = points[i])[0], point3[1]);
          } else {
            interpolate3(current.x, current.n.x, 1, stream);
          }
          current = current.n;
        } else {
          if (isSubject) {
            points = current.p.z;
            for (i = points.length - 1; i >= 0; --i) stream.point((point3 = points[i])[0], point3[1]);
          } else {
            interpolate3(current.x, current.p.x, -1, stream);
          }
          current = current.p;
        }
        current = current.o;
        points = current.z;
        isSubject = !isSubject;
      } while (!current.v);
      stream.lineEnd();
    }
  }
  function link2(array7) {
    if (!(n = array7.length)) return;
    var n, i = 0, a4 = array7[0], b;
    while (++i < n) {
      a4.n = b = array7[i];
      b.p = a4;
      a4 = b;
    }
    a4.n = b = array7[0];
    b.p = a4;
  }
  function longitude(point3) {
    return abs3(point3[0]) <= pi4 ? point3[0] : sign(point3[0]) * ((abs3(point3[0]) + pi4) % tau5 - pi4);
  }
  function polygonContains(polygon, point3) {
    var lambda = longitude(point3), phi2 = point3[1], sinPhi = sin2(phi2), normal2 = [sin2(lambda), -cos2(lambda), 0], angle2 = 0, winding = 0;
    var sum4 = new Adder();
    if (sinPhi === 1) phi2 = halfPi3 + epsilon6;
    else if (sinPhi === -1) phi2 = -halfPi3 - epsilon6;
    for (var i = 0, n = polygon.length; i < n; ++i) {
      if (!(m3 = (ring = polygon[i]).length)) continue;
      var ring, m3, point0 = ring[m3 - 1], lambda02 = longitude(point0), phi02 = point0[1] / 2 + quarterPi, sinPhi02 = sin2(phi02), cosPhi02 = cos2(phi02);
      for (var j = 0; j < m3; ++j, lambda02 = lambda12, sinPhi02 = sinPhi1, cosPhi02 = cosPhi1, point0 = point1) {
        var point1 = ring[j], lambda12 = longitude(point1), phi12 = point1[1] / 2 + quarterPi, sinPhi1 = sin2(phi12), cosPhi1 = cos2(phi12), delta = lambda12 - lambda02, sign3 = delta >= 0 ? 1 : -1, absDelta = sign3 * delta, antimeridian = absDelta > pi4, k2 = sinPhi02 * sinPhi1;
        sum4.add(atan2(k2 * sign3 * sin2(absDelta), cosPhi02 * cosPhi1 + k2 * cos2(absDelta)));
        angle2 += antimeridian ? delta + sign3 * tau5 : delta;
        if (antimeridian ^ lambda02 >= lambda ^ lambda12 >= lambda) {
          var arc2 = cartesianCross(cartesian(point0), cartesian(point1));
          cartesianNormalizeInPlace(arc2);
          var intersection2 = cartesianCross(normal2, arc2);
          cartesianNormalizeInPlace(intersection2);
          var phiArc = (antimeridian ^ delta >= 0 ? -1 : 1) * asin(intersection2[2]);
          if (phi2 > phiArc || phi2 === phiArc && (arc2[0] || arc2[1])) {
            winding += antimeridian ^ delta >= 0 ? 1 : -1;
          }
        }
      }
    }
    return (angle2 < -epsilon6 || angle2 < epsilon6 && sum4 < -epsilon22) ^ winding & 1;
  }
  function clip(pointVisible, clipLine2, interpolate3, start2) {
    return function(sink) {
      var line2 = clipLine2(sink), ringBuffer = clipBuffer(), ringSink = clipLine2(ringBuffer), polygonStarted = false, polygon, segments, ring;
      var clip2 = {
        point: point3,
        lineStart,
        lineEnd,
        polygonStart: function() {
          clip2.point = pointRing;
          clip2.lineStart = ringStart;
          clip2.lineEnd = ringEnd;
          segments = [];
          polygon = [];
        },
        polygonEnd: function() {
          clip2.point = point3;
          clip2.lineStart = lineStart;
          clip2.lineEnd = lineEnd;
          segments = merge(segments);
          var startInside = polygonContains(polygon, start2);
          if (segments.length) {
            if (!polygonStarted) sink.polygonStart(), polygonStarted = true;
            clipRejoin(segments, compareIntersection, startInside, interpolate3, sink);
          } else if (startInside) {
            if (!polygonStarted) sink.polygonStart(), polygonStarted = true;
            sink.lineStart();
            interpolate3(null, null, 1, sink);
            sink.lineEnd();
          }
          if (polygonStarted) sink.polygonEnd(), polygonStarted = false;
          segments = polygon = null;
        },
        sphere: function() {
          sink.polygonStart();
          sink.lineStart();
          interpolate3(null, null, 1, sink);
          sink.lineEnd();
          sink.polygonEnd();
        }
      };
      function point3(lambda, phi2) {
        if (pointVisible(lambda, phi2)) sink.point(lambda, phi2);
      }
      function pointLine(lambda, phi2) {
        line2.point(lambda, phi2);
      }
      function lineStart() {
        clip2.point = pointLine;
        line2.lineStart();
      }
      function lineEnd() {
        clip2.point = point3;
        line2.lineEnd();
      }
      function pointRing(lambda, phi2) {
        ring.push([lambda, phi2]);
        ringSink.point(lambda, phi2);
      }
      function ringStart() {
        ringSink.lineStart();
        ring = [];
      }
      function ringEnd() {
        pointRing(ring[0][0], ring[0][1]);
        ringSink.lineEnd();
        var clean = ringSink.clean(), ringSegments = ringBuffer.result(), i, n = ringSegments.length, m3, segment, point4;
        ring.pop();
        polygon.push(ring);
        ring = null;
        if (!n) return;
        if (clean & 1) {
          segment = ringSegments[0];
          if ((m3 = segment.length - 1) > 0) {
            if (!polygonStarted) sink.polygonStart(), polygonStarted = true;
            sink.lineStart();
            for (i = 0; i < m3; ++i) sink.point((point4 = segment[i])[0], point4[1]);
            sink.lineEnd();
          }
          return;
        }
        if (n > 1 && clean & 2) ringSegments.push(ringSegments.pop().concat(ringSegments.shift()));
        segments.push(ringSegments.filter(validSegment));
      }
      return clip2;
    };
  }
  function validSegment(segment) {
    return segment.length > 1;
  }
  function compareIntersection(a4, b) {
    return ((a4 = a4.x)[0] < 0 ? a4[1] - halfPi3 - epsilon6 : halfPi3 - a4[1]) - ((b = b.x)[0] < 0 ? b[1] - halfPi3 - epsilon6 : halfPi3 - b[1]);
  }
  var clipAntimeridian = clip(
    function() {
      return true;
    },
    clipAntimeridianLine,
    clipAntimeridianInterpolate,
    [-pi4, -halfPi3]
  );
  function clipAntimeridianLine(stream) {
    var lambda02 = NaN, phi02 = NaN, sign0 = NaN, clean;
    return {
      lineStart: function() {
        stream.lineStart();
        clean = 1;
      },
      point: function(lambda12, phi12) {
        var sign1 = lambda12 > 0 ? pi4 : -pi4, delta = abs3(lambda12 - lambda02);
        if (abs3(delta - pi4) < epsilon6) {
          stream.point(lambda02, phi02 = (phi02 + phi12) / 2 > 0 ? halfPi3 : -halfPi3);
          stream.point(sign0, phi02);
          stream.lineEnd();
          stream.lineStart();
          stream.point(sign1, phi02);
          stream.point(lambda12, phi02);
          clean = 0;
        } else if (sign0 !== sign1 && delta >= pi4) {
          if (abs3(lambda02 - sign0) < epsilon6) lambda02 -= sign0 * epsilon6;
          if (abs3(lambda12 - sign1) < epsilon6) lambda12 -= sign1 * epsilon6;
          phi02 = clipAntimeridianIntersect(lambda02, phi02, lambda12, phi12);
          stream.point(sign0, phi02);
          stream.lineEnd();
          stream.lineStart();
          stream.point(sign1, phi02);
          clean = 0;
        }
        stream.point(lambda02 = lambda12, phi02 = phi12);
        sign0 = sign1;
      },
      lineEnd: function() {
        stream.lineEnd();
        lambda02 = phi02 = NaN;
      },
      clean: function() {
        return 2 - clean;
      }
    };
  }
  function clipAntimeridianIntersect(lambda02, phi02, lambda12, phi12) {
    var cosPhi02, cosPhi1, sinLambda0Lambda1 = sin2(lambda02 - lambda12);
    return abs3(sinLambda0Lambda1) > epsilon6 ? atan((sin2(phi02) * (cosPhi1 = cos2(phi12)) * sin2(lambda12) - sin2(phi12) * (cosPhi02 = cos2(phi02)) * sin2(lambda02)) / (cosPhi02 * cosPhi1 * sinLambda0Lambda1)) : (phi02 + phi12) / 2;
  }
  function clipAntimeridianInterpolate(from, to, direction, stream) {
    var phi2;
    if (from == null) {
      phi2 = direction * halfPi3;
      stream.point(-pi4, phi2);
      stream.point(0, phi2);
      stream.point(pi4, phi2);
      stream.point(pi4, 0);
      stream.point(pi4, -phi2);
      stream.point(0, -phi2);
      stream.point(-pi4, -phi2);
      stream.point(-pi4, 0);
      stream.point(-pi4, phi2);
    } else if (abs3(from[0] - to[0]) > epsilon6) {
      var lambda = from[0] < to[0] ? pi4 : -pi4;
      phi2 = direction * lambda / 2;
      stream.point(-lambda, phi2);
      stream.point(0, phi2);
      stream.point(lambda, phi2);
    } else {
      stream.point(to[0], to[1]);
    }
  }
  function clipCircle(radius) {
    var cr = cos2(radius), delta = 2 * radians2, smallRadius = cr > 0, notHemisphere = abs3(cr) > epsilon6;
    function interpolate3(from, to, direction, stream) {
      circleStream(stream, radius, delta, direction, from, to);
    }
    function visible(lambda, phi2) {
      return cos2(lambda) * cos2(phi2) > cr;
    }
    function clipLine2(stream) {
      var point0, c0, v0, v00, clean;
      return {
        lineStart: function() {
          v00 = v0 = false;
          clean = 1;
        },
        point: function(lambda, phi2) {
          var point1 = [lambda, phi2], point22, v = visible(lambda, phi2), c5 = smallRadius ? v ? 0 : code(lambda, phi2) : v ? code(lambda + (lambda < 0 ? pi4 : -pi4), phi2) : 0;
          if (!point0 && (v00 = v0 = v)) stream.lineStart();
          if (v !== v0) {
            point22 = intersect2(point0, point1);
            if (!point22 || pointEqual(point0, point22) || pointEqual(point1, point22))
              point1[2] = 1;
          }
          if (v !== v0) {
            clean = 0;
            if (v) {
              stream.lineStart();
              point22 = intersect2(point1, point0);
              stream.point(point22[0], point22[1]);
            } else {
              point22 = intersect2(point0, point1);
              stream.point(point22[0], point22[1], 2);
              stream.lineEnd();
            }
            point0 = point22;
          } else if (notHemisphere && point0 && smallRadius ^ v) {
            var t;
            if (!(c5 & c0) && (t = intersect2(point1, point0, true))) {
              clean = 0;
              if (smallRadius) {
                stream.lineStart();
                stream.point(t[0][0], t[0][1]);
                stream.point(t[1][0], t[1][1]);
                stream.lineEnd();
              } else {
                stream.point(t[1][0], t[1][1]);
                stream.lineEnd();
                stream.lineStart();
                stream.point(t[0][0], t[0][1], 3);
              }
            }
          }
          if (v && (!point0 || !pointEqual(point0, point1))) {
            stream.point(point1[0], point1[1]);
          }
          point0 = point1, v0 = v, c0 = c5;
        },
        lineEnd: function() {
          if (v0) stream.lineEnd();
          point0 = null;
        },
        // Rejoin first and last segments if there were intersections and the first
        // and last points were visible.
        clean: function() {
          return clean | (v00 && v0) << 1;
        }
      };
    }
    function intersect2(a4, b, two) {
      var pa = cartesian(a4), pb = cartesian(b);
      var n1 = [1, 0, 0], n2 = cartesianCross(pa, pb), n2n2 = cartesianDot(n2, n2), n1n2 = n2[0], determinant = n2n2 - n1n2 * n1n2;
      if (!determinant) return !two && a4;
      var c1 = cr * n2n2 / determinant, c22 = -cr * n1n2 / determinant, n1xn2 = cartesianCross(n1, n2), A5 = cartesianScale(n1, c1), B3 = cartesianScale(n2, c22);
      cartesianAddInPlace(A5, B3);
      var u2 = n1xn2, w = cartesianDot(A5, u2), uu = cartesianDot(u2, u2), t22 = w * w - uu * (cartesianDot(A5, A5) - 1);
      if (t22 < 0) return;
      var t = sqrt(t22), q = cartesianScale(u2, (-w - t) / uu);
      cartesianAddInPlace(q, A5);
      q = spherical(q);
      if (!two) return q;
      var lambda02 = a4[0], lambda12 = b[0], phi02 = a4[1], phi12 = b[1], z;
      if (lambda12 < lambda02) z = lambda02, lambda02 = lambda12, lambda12 = z;
      var delta2 = lambda12 - lambda02, polar = abs3(delta2 - pi4) < epsilon6, meridian = polar || delta2 < epsilon6;
      if (!polar && phi12 < phi02) z = phi02, phi02 = phi12, phi12 = z;
      if (meridian ? polar ? phi02 + phi12 > 0 ^ q[1] < (abs3(q[0] - lambda02) < epsilon6 ? phi02 : phi12) : phi02 <= q[1] && q[1] <= phi12 : delta2 > pi4 ^ (lambda02 <= q[0] && q[0] <= lambda12)) {
        var q1 = cartesianScale(u2, (-w + t) / uu);
        cartesianAddInPlace(q1, A5);
        return [q, spherical(q1)];
      }
    }
    function code(lambda, phi2) {
      var r = smallRadius ? radius : pi4 - radius, code2 = 0;
      if (lambda < -r) code2 |= 1;
      else if (lambda > r) code2 |= 2;
      if (phi2 < -r) code2 |= 4;
      else if (phi2 > r) code2 |= 8;
      return code2;
    }
    return clip(visible, clipLine2, interpolate3, smallRadius ? [0, -radius] : [-pi4, radius - pi4]);
  }
  function clipLine(a4, b, x02, y02, x12, y12) {
    var ax = a4[0], ay = a4[1], bx = b[0], by = b[1], t03 = 0, t13 = 1, dx = bx - ax, dy = by - ay, r;
    r = x02 - ax;
    if (!dx && r > 0) return;
    r /= dx;
    if (dx < 0) {
      if (r < t03) return;
      if (r < t13) t13 = r;
    } else if (dx > 0) {
      if (r > t13) return;
      if (r > t03) t03 = r;
    }
    r = x12 - ax;
    if (!dx && r < 0) return;
    r /= dx;
    if (dx < 0) {
      if (r > t13) return;
      if (r > t03) t03 = r;
    } else if (dx > 0) {
      if (r < t03) return;
      if (r < t13) t13 = r;
    }
    r = y02 - ay;
    if (!dy && r > 0) return;
    r /= dy;
    if (dy < 0) {
      if (r < t03) return;
      if (r < t13) t13 = r;
    } else if (dy > 0) {
      if (r > t13) return;
      if (r > t03) t03 = r;
    }
    r = y12 - ay;
    if (!dy && r < 0) return;
    r /= dy;
    if (dy < 0) {
      if (r > t13) return;
      if (r > t03) t03 = r;
    } else if (dy > 0) {
      if (r < t03) return;
      if (r < t13) t13 = r;
    }
    if (t03 > 0) a4[0] = ax + t03 * dx, a4[1] = ay + t03 * dy;
    if (t13 < 1) b[0] = ax + t13 * dx, b[1] = ay + t13 * dy;
    return true;
  }
  var clipMax = 1e9;
  var clipMin = -clipMax;
  function clipRectangle(x02, y02, x12, y12) {
    function visible(x3, y3) {
      return x02 <= x3 && x3 <= x12 && y02 <= y3 && y3 <= y12;
    }
    function interpolate3(from, to, direction, stream) {
      var a4 = 0, a1 = 0;
      if (from == null || (a4 = corner(from, direction)) !== (a1 = corner(to, direction)) || comparePoint(from, to) < 0 ^ direction > 0) {
        do
          stream.point(a4 === 0 || a4 === 3 ? x02 : x12, a4 > 1 ? y12 : y02);
        while ((a4 = (a4 + direction + 4) % 4) !== a1);
      } else {
        stream.point(to[0], to[1]);
      }
    }
    function corner(p, direction) {
      return abs3(p[0] - x02) < epsilon6 ? direction > 0 ? 0 : 3 : abs3(p[0] - x12) < epsilon6 ? direction > 0 ? 2 : 1 : abs3(p[1] - y02) < epsilon6 ? direction > 0 ? 1 : 0 : direction > 0 ? 3 : 2;
    }
    function compareIntersection2(a4, b) {
      return comparePoint(a4.x, b.x);
    }
    function comparePoint(a4, b) {
      var ca = corner(a4, 1), cb = corner(b, 1);
      return ca !== cb ? ca - cb : ca === 0 ? b[1] - a4[1] : ca === 1 ? a4[0] - b[0] : ca === 2 ? a4[1] - b[1] : b[0] - a4[0];
    }
    return function(stream) {
      var activeStream = stream, bufferStream = clipBuffer(), segments, polygon, ring, x__, y__, v__, x_, y_, v_, first, clean;
      var clipStream = {
        point: point3,
        lineStart,
        lineEnd,
        polygonStart,
        polygonEnd
      };
      function point3(x3, y3) {
        if (visible(x3, y3)) activeStream.point(x3, y3);
      }
      function polygonInside() {
        var winding = 0;
        for (var i = 0, n = polygon.length; i < n; ++i) {
          for (var ring2 = polygon[i], j = 1, m3 = ring2.length, point4 = ring2[0], a0, a1, b02 = point4[0], b12 = point4[1]; j < m3; ++j) {
            a0 = b02, a1 = b12, point4 = ring2[j], b02 = point4[0], b12 = point4[1];
            if (a1 <= y12) {
              if (b12 > y12 && (b02 - a0) * (y12 - a1) > (b12 - a1) * (x02 - a0)) ++winding;
            } else {
              if (b12 <= y12 && (b02 - a0) * (y12 - a1) < (b12 - a1) * (x02 - a0)) --winding;
            }
          }
        }
        return winding;
      }
      function polygonStart() {
        activeStream = bufferStream, segments = [], polygon = [], clean = true;
      }
      function polygonEnd() {
        var startInside = polygonInside(), cleanInside = clean && startInside, visible2 = (segments = merge(segments)).length;
        if (cleanInside || visible2) {
          stream.polygonStart();
          if (cleanInside) {
            stream.lineStart();
            interpolate3(null, null, 1, stream);
            stream.lineEnd();
          }
          if (visible2) {
            clipRejoin(segments, compareIntersection2, startInside, interpolate3, stream);
          }
          stream.polygonEnd();
        }
        activeStream = stream, segments = polygon = ring = null;
      }
      function lineStart() {
        clipStream.point = linePoint2;
        if (polygon) polygon.push(ring = []);
        first = true;
        v_ = false;
        x_ = y_ = NaN;
      }
      function lineEnd() {
        if (segments) {
          linePoint2(x__, y__);
          if (v__ && v_) bufferStream.rejoin();
          segments.push(bufferStream.result());
        }
        clipStream.point = point3;
        if (v_) activeStream.lineEnd();
      }
      function linePoint2(x3, y3) {
        var v = visible(x3, y3);
        if (polygon) ring.push([x3, y3]);
        if (first) {
          x__ = x3, y__ = y3, v__ = v;
          first = false;
          if (v) {
            activeStream.lineStart();
            activeStream.point(x3, y3);
          }
        } else {
          if (v && v_) activeStream.point(x3, y3);
          else {
            var a4 = [x_ = Math.max(clipMin, Math.min(clipMax, x_)), y_ = Math.max(clipMin, Math.min(clipMax, y_))], b = [x3 = Math.max(clipMin, Math.min(clipMax, x3)), y3 = Math.max(clipMin, Math.min(clipMax, y3))];
            if (clipLine(a4, b, x02, y02, x12, y12)) {
              if (!v_) {
                activeStream.lineStart();
                activeStream.point(a4[0], a4[1]);
              }
              activeStream.point(b[0], b[1]);
              if (!v) activeStream.lineEnd();
              clean = false;
            } else if (v) {
              activeStream.lineStart();
              activeStream.point(x3, y3);
              clean = false;
            }
          }
        }
        x_ = x3, y_ = y3, v_ = v;
      }
      return clipStream;
    };
  }
  function extent2() {
    var x02 = 0, y02 = 0, x12 = 960, y12 = 500, cache, cacheStream, clip2;
    return clip2 = {
      stream: function(stream) {
        return cache && cacheStream === stream ? cache : cache = clipRectangle(x02, y02, x12, y12)(cacheStream = stream);
      },
      extent: function(_) {
        return arguments.length ? (x02 = +_[0][0], y02 = +_[0][1], x12 = +_[1][0], y12 = +_[1][1], cache = cacheStream = null, clip2) : [[x02, y02], [x12, y12]];
      }
    };
  }
  var lengthSum$1;
  var lambda0;
  var sinPhi0;
  var cosPhi0;
  var lengthStream$1 = {
    sphere: noop3,
    point: noop3,
    lineStart: lengthLineStart,
    lineEnd: noop3,
    polygonStart: noop3,
    polygonEnd: noop3
  };
  function lengthLineStart() {
    lengthStream$1.point = lengthPointFirst$1;
    lengthStream$1.lineEnd = lengthLineEnd;
  }
  function lengthLineEnd() {
    lengthStream$1.point = lengthStream$1.lineEnd = noop3;
  }
  function lengthPointFirst$1(lambda, phi2) {
    lambda *= radians2, phi2 *= radians2;
    lambda0 = lambda, sinPhi0 = sin2(phi2), cosPhi0 = cos2(phi2);
    lengthStream$1.point = lengthPoint$1;
  }
  function lengthPoint$1(lambda, phi2) {
    lambda *= radians2, phi2 *= radians2;
    var sinPhi = sin2(phi2), cosPhi = cos2(phi2), delta = abs3(lambda - lambda0), cosDelta = cos2(delta), sinDelta = sin2(delta), x3 = cosPhi * sinDelta, y3 = cosPhi0 * sinPhi - sinPhi0 * cosPhi * cosDelta, z = sinPhi0 * sinPhi + cosPhi0 * cosPhi * cosDelta;
    lengthSum$1.add(atan2(sqrt(x3 * x3 + y3 * y3), z));
    lambda0 = lambda, sinPhi0 = sinPhi, cosPhi0 = cosPhi;
  }
  function length2(object3) {
    lengthSum$1 = new Adder();
    geoStream(object3, lengthStream$1);
    return +lengthSum$1;
  }
  var coordinates = [null, null];
  var object2 = { type: "LineString", coordinates };
  function distance(a4, b) {
    coordinates[0] = a4;
    coordinates[1] = b;
    return length2(object2);
  }
  var containsObjectType = {
    Feature: function(object3, point3) {
      return containsGeometry(object3.geometry, point3);
    },
    FeatureCollection: function(object3, point3) {
      var features = object3.features, i = -1, n = features.length;
      while (++i < n) if (containsGeometry(features[i].geometry, point3)) return true;
      return false;
    }
  };
  var containsGeometryType = {
    Sphere: function() {
      return true;
    },
    Point: function(object3, point3) {
      return containsPoint(object3.coordinates, point3);
    },
    MultiPoint: function(object3, point3) {
      var coordinates2 = object3.coordinates, i = -1, n = coordinates2.length;
      while (++i < n) if (containsPoint(coordinates2[i], point3)) return true;
      return false;
    },
    LineString: function(object3, point3) {
      return containsLine(object3.coordinates, point3);
    },
    MultiLineString: function(object3, point3) {
      var coordinates2 = object3.coordinates, i = -1, n = coordinates2.length;
      while (++i < n) if (containsLine(coordinates2[i], point3)) return true;
      return false;
    },
    Polygon: function(object3, point3) {
      return containsPolygon(object3.coordinates, point3);
    },
    MultiPolygon: function(object3, point3) {
      var coordinates2 = object3.coordinates, i = -1, n = coordinates2.length;
      while (++i < n) if (containsPolygon(coordinates2[i], point3)) return true;
      return false;
    },
    GeometryCollection: function(object3, point3) {
      var geometries = object3.geometries, i = -1, n = geometries.length;
      while (++i < n) if (containsGeometry(geometries[i], point3)) return true;
      return false;
    }
  };
  function containsGeometry(geometry, point3) {
    return geometry && containsGeometryType.hasOwnProperty(geometry.type) ? containsGeometryType[geometry.type](geometry, point3) : false;
  }
  function containsPoint(coordinates2, point3) {
    return distance(coordinates2, point3) === 0;
  }
  function containsLine(coordinates2, point3) {
    var ao, bo, ab;
    for (var i = 0, n = coordinates2.length; i < n; i++) {
      bo = distance(coordinates2[i], point3);
      if (bo === 0) return true;
      if (i > 0) {
        ab = distance(coordinates2[i], coordinates2[i - 1]);
        if (ab > 0 && ao <= ab && bo <= ab && (ao + bo - ab) * (1 - Math.pow((ao - bo) / ab, 2)) < epsilon22 * ab)
          return true;
      }
      ao = bo;
    }
    return false;
  }
  function containsPolygon(coordinates2, point3) {
    return !!polygonContains(coordinates2.map(ringRadians), pointRadians(point3));
  }
  function ringRadians(ring) {
    return ring = ring.map(pointRadians), ring.pop(), ring;
  }
  function pointRadians(point3) {
    return [point3[0] * radians2, point3[1] * radians2];
  }
  function contains2(object3, point3) {
    return (object3 && containsObjectType.hasOwnProperty(object3.type) ? containsObjectType[object3.type] : containsGeometry)(object3, point3);
  }
  function graticuleX(y02, y12, dy) {
    var y3 = range(y02, y12 - epsilon6, dy).concat(y12);
    return function(x3) {
      return y3.map(function(y4) {
        return [x3, y4];
      });
    };
  }
  function graticuleY(x02, x12, dx) {
    var x3 = range(x02, x12 - epsilon6, dx).concat(x12);
    return function(y3) {
      return x3.map(function(x4) {
        return [x4, y3];
      });
    };
  }
  function graticule() {
    var x12, x02, X12, X02, y12, y02, Y12, Y02, dx = 10, dy = dx, DX = 90, DY = 360, x3, y3, X3, Y3, precision = 2.5;
    function graticule2() {
      return { type: "MultiLineString", coordinates: lines() };
    }
    function lines() {
      return range(ceil(X02 / DX) * DX, X12, DX).map(X3).concat(range(ceil(Y02 / DY) * DY, Y12, DY).map(Y3)).concat(range(ceil(x02 / dx) * dx, x12, dx).filter(function(x4) {
        return abs3(x4 % DX) > epsilon6;
      }).map(x3)).concat(range(ceil(y02 / dy) * dy, y12, dy).filter(function(y4) {
        return abs3(y4 % DY) > epsilon6;
      }).map(y3));
    }
    graticule2.lines = function() {
      return lines().map(function(coordinates2) {
        return { type: "LineString", coordinates: coordinates2 };
      });
    };
    graticule2.outline = function() {
      return {
        type: "Polygon",
        coordinates: [
          X3(X02).concat(
            Y3(Y12).slice(1),
            X3(X12).reverse().slice(1),
            Y3(Y02).reverse().slice(1)
          )
        ]
      };
    };
    graticule2.extent = function(_) {
      if (!arguments.length) return graticule2.extentMinor();
      return graticule2.extentMajor(_).extentMinor(_);
    };
    graticule2.extentMajor = function(_) {
      if (!arguments.length) return [[X02, Y02], [X12, Y12]];
      X02 = +_[0][0], X12 = +_[1][0];
      Y02 = +_[0][1], Y12 = +_[1][1];
      if (X02 > X12) _ = X02, X02 = X12, X12 = _;
      if (Y02 > Y12) _ = Y02, Y02 = Y12, Y12 = _;
      return graticule2.precision(precision);
    };
    graticule2.extentMinor = function(_) {
      if (!arguments.length) return [[x02, y02], [x12, y12]];
      x02 = +_[0][0], x12 = +_[1][0];
      y02 = +_[0][1], y12 = +_[1][1];
      if (x02 > x12) _ = x02, x02 = x12, x12 = _;
      if (y02 > y12) _ = y02, y02 = y12, y12 = _;
      return graticule2.precision(precision);
    };
    graticule2.step = function(_) {
      if (!arguments.length) return graticule2.stepMinor();
      return graticule2.stepMajor(_).stepMinor(_);
    };
    graticule2.stepMajor = function(_) {
      if (!arguments.length) return [DX, DY];
      DX = +_[0], DY = +_[1];
      return graticule2;
    };
    graticule2.stepMinor = function(_) {
      if (!arguments.length) return [dx, dy];
      dx = +_[0], dy = +_[1];
      return graticule2;
    };
    graticule2.precision = function(_) {
      if (!arguments.length) return precision;
      precision = +_;
      x3 = graticuleX(y02, y12, 90);
      y3 = graticuleY(x02, x12, precision);
      X3 = graticuleX(Y02, Y12, 90);
      Y3 = graticuleY(X02, X12, precision);
      return graticule2;
    };
    return graticule2.extentMajor([[-180, -90 + epsilon6], [180, 90 - epsilon6]]).extentMinor([[-180, -80 - epsilon6], [180, 80 + epsilon6]]);
  }
  function graticule10() {
    return graticule()();
  }
  function interpolate2(a4, b) {
    var x02 = a4[0] * radians2, y02 = a4[1] * radians2, x12 = b[0] * radians2, y12 = b[1] * radians2, cy0 = cos2(y02), sy0 = sin2(y02), cy1 = cos2(y12), sy1 = sin2(y12), kx0 = cy0 * cos2(x02), ky0 = cy0 * sin2(x02), kx1 = cy1 * cos2(x12), ky1 = cy1 * sin2(x12), d = 2 * asin(sqrt(haversin(y12 - y02) + cy0 * cy1 * haversin(x12 - x02))), k2 = sin2(d);
    var interpolate3 = d ? function(t) {
      var B3 = sin2(t *= d) / k2, A5 = sin2(d - t) / k2, x3 = A5 * kx0 + B3 * kx1, y3 = A5 * ky0 + B3 * ky1, z = A5 * sy0 + B3 * sy1;
      return [
        atan2(y3, x3) * degrees3,
        atan2(z, sqrt(x3 * x3 + y3 * y3)) * degrees3
      ];
    } : function() {
      return [x02 * degrees3, y02 * degrees3];
    };
    interpolate3.distance = d;
    return interpolate3;
  }
  var identity$1 = (x3) => x3;
  var areaSum = new Adder();
  var areaRingSum = new Adder();
  var x00$2;
  var y00$2;
  var x0$3;
  var y0$3;
  var areaStream = {
    point: noop3,
    lineStart: noop3,
    lineEnd: noop3,
    polygonStart: function() {
      areaStream.lineStart = areaRingStart;
      areaStream.lineEnd = areaRingEnd;
    },
    polygonEnd: function() {
      areaStream.lineStart = areaStream.lineEnd = areaStream.point = noop3;
      areaSum.add(abs3(areaRingSum));
      areaRingSum = new Adder();
    },
    result: function() {
      var area5 = areaSum / 2;
      areaSum = new Adder();
      return area5;
    }
  };
  function areaRingStart() {
    areaStream.point = areaPointFirst;
  }
  function areaPointFirst(x3, y3) {
    areaStream.point = areaPoint;
    x00$2 = x0$3 = x3, y00$2 = y0$3 = y3;
  }
  function areaPoint(x3, y3) {
    areaRingSum.add(y0$3 * x3 - x0$3 * y3);
    x0$3 = x3, y0$3 = y3;
  }
  function areaRingEnd() {
    areaPoint(x00$2, y00$2);
  }
  var x0$2 = Infinity;
  var y0$2 = x0$2;
  var x1 = -x0$2;
  var y1 = x1;
  var boundsStream = {
    point: boundsPoint,
    lineStart: noop3,
    lineEnd: noop3,
    polygonStart: noop3,
    polygonEnd: noop3,
    result: function() {
      var bounds2 = [[x0$2, y0$2], [x1, y1]];
      x1 = y1 = -(y0$2 = x0$2 = Infinity);
      return bounds2;
    }
  };
  function boundsPoint(x3, y3) {
    if (x3 < x0$2) x0$2 = x3;
    if (x3 > x1) x1 = x3;
    if (y3 < y0$2) y0$2 = y3;
    if (y3 > y1) y1 = y3;
  }
  var X0 = 0;
  var Y0 = 0;
  var Z0 = 0;
  var X1 = 0;
  var Y1 = 0;
  var Z1 = 0;
  var X2 = 0;
  var Y2 = 0;
  var Z2 = 0;
  var x00$1;
  var y00$1;
  var x0$1;
  var y0$1;
  var centroidStream = {
    point: centroidPoint,
    lineStart: centroidLineStart,
    lineEnd: centroidLineEnd,
    polygonStart: function() {
      centroidStream.lineStart = centroidRingStart;
      centroidStream.lineEnd = centroidRingEnd;
    },
    polygonEnd: function() {
      centroidStream.point = centroidPoint;
      centroidStream.lineStart = centroidLineStart;
      centroidStream.lineEnd = centroidLineEnd;
    },
    result: function() {
      var centroid3 = Z2 ? [X2 / Z2, Y2 / Z2] : Z1 ? [X1 / Z1, Y1 / Z1] : Z0 ? [X0 / Z0, Y0 / Z0] : [NaN, NaN];
      X0 = Y0 = Z0 = X1 = Y1 = Z1 = X2 = Y2 = Z2 = 0;
      return centroid3;
    }
  };
  function centroidPoint(x3, y3) {
    X0 += x3;
    Y0 += y3;
    ++Z0;
  }
  function centroidLineStart() {
    centroidStream.point = centroidPointFirstLine;
  }
  function centroidPointFirstLine(x3, y3) {
    centroidStream.point = centroidPointLine;
    centroidPoint(x0$1 = x3, y0$1 = y3);
  }
  function centroidPointLine(x3, y3) {
    var dx = x3 - x0$1, dy = y3 - y0$1, z = sqrt(dx * dx + dy * dy);
    X1 += z * (x0$1 + x3) / 2;
    Y1 += z * (y0$1 + y3) / 2;
    Z1 += z;
    centroidPoint(x0$1 = x3, y0$1 = y3);
  }
  function centroidLineEnd() {
    centroidStream.point = centroidPoint;
  }
  function centroidRingStart() {
    centroidStream.point = centroidPointFirstRing;
  }
  function centroidRingEnd() {
    centroidPointRing(x00$1, y00$1);
  }
  function centroidPointFirstRing(x3, y3) {
    centroidStream.point = centroidPointRing;
    centroidPoint(x00$1 = x0$1 = x3, y00$1 = y0$1 = y3);
  }
  function centroidPointRing(x3, y3) {
    var dx = x3 - x0$1, dy = y3 - y0$1, z = sqrt(dx * dx + dy * dy);
    X1 += z * (x0$1 + x3) / 2;
    Y1 += z * (y0$1 + y3) / 2;
    Z1 += z;
    z = y0$1 * x3 - x0$1 * y3;
    X2 += z * (x0$1 + x3);
    Y2 += z * (y0$1 + y3);
    Z2 += z * 3;
    centroidPoint(x0$1 = x3, y0$1 = y3);
  }
  function PathContext(context) {
    this._context = context;
  }
  PathContext.prototype = {
    _radius: 4.5,
    pointRadius: function(_) {
      return this._radius = _, this;
    },
    polygonStart: function() {
      this._line = 0;
    },
    polygonEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._point = 0;
    },
    lineEnd: function() {
      if (this._line === 0) this._context.closePath();
      this._point = NaN;
    },
    point: function(x3, y3) {
      switch (this._point) {
        case 0: {
          this._context.moveTo(x3, y3);
          this._point = 1;
          break;
        }
        case 1: {
          this._context.lineTo(x3, y3);
          break;
        }
        default: {
          this._context.moveTo(x3 + this._radius, y3);
          this._context.arc(x3, y3, this._radius, 0, tau5);
          break;
        }
      }
    },
    result: noop3
  };
  var lengthSum = new Adder();
  var lengthRing;
  var x00;
  var y00;
  var x0;
  var y0;
  var lengthStream = {
    point: noop3,
    lineStart: function() {
      lengthStream.point = lengthPointFirst;
    },
    lineEnd: function() {
      if (lengthRing) lengthPoint(x00, y00);
      lengthStream.point = noop3;
    },
    polygonStart: function() {
      lengthRing = true;
    },
    polygonEnd: function() {
      lengthRing = null;
    },
    result: function() {
      var length4 = +lengthSum;
      lengthSum = new Adder();
      return length4;
    }
  };
  function lengthPointFirst(x3, y3) {
    lengthStream.point = lengthPoint;
    x00 = x0 = x3, y00 = y0 = y3;
  }
  function lengthPoint(x3, y3) {
    x0 -= x3, y0 -= y3;
    lengthSum.add(sqrt(x0 * x0 + y0 * y0));
    x0 = x3, y0 = y3;
  }
  var cacheDigits;
  var cacheAppend;
  var cacheRadius;
  var cacheCircle;
  var PathString = class {
    constructor(digits) {
      this._append = digits == null ? append2 : appendRound2(digits);
      this._radius = 4.5;
      this._ = "";
    }
    pointRadius(_) {
      this._radius = +_;
      return this;
    }
    polygonStart() {
      this._line = 0;
    }
    polygonEnd() {
      this._line = NaN;
    }
    lineStart() {
      this._point = 0;
    }
    lineEnd() {
      if (this._line === 0) this._ += "Z";
      this._point = NaN;
    }
    point(x3, y3) {
      switch (this._point) {
        case 0: {
          this._append`M${x3},${y3}`;
          this._point = 1;
          break;
        }
        case 1: {
          this._append`L${x3},${y3}`;
          break;
        }
        default: {
          this._append`M${x3},${y3}`;
          if (this._radius !== cacheRadius || this._append !== cacheAppend) {
            const r = this._radius;
            const s2 = this._;
            this._ = "";
            this._append`m0,${r}a${r},${r} 0 1,1 0,${-2 * r}a${r},${r} 0 1,1 0,${2 * r}z`;
            cacheRadius = r;
            cacheAppend = this._append;
            cacheCircle = this._;
            this._ = s2;
          }
          this._ += cacheCircle;
          break;
        }
      }
    }
    result() {
      const result = this._;
      this._ = "";
      return result.length ? result : null;
    }
  };
  function append2(strings) {
    let i = 1;
    this._ += strings[0];
    for (const j = strings.length; i < j; ++i) {
      this._ += arguments[i] + strings[i];
    }
  }
  function appendRound2(digits) {
    const d = Math.floor(digits);
    if (!(d >= 0)) throw new RangeError(`invalid digits: ${digits}`);
    if (d > 15) return append2;
    if (d !== cacheDigits) {
      const k2 = __pow(10, d);
      cacheDigits = d;
      cacheAppend = function append3(strings) {
        let i = 1;
        this._ += strings[0];
        for (const j = strings.length; i < j; ++i) {
          this._ += Math.round(arguments[i] * k2) / k2 + strings[i];
        }
      };
    }
    return cacheAppend;
  }
  function index3(projection2, context) {
    let digits = 3, pointRadius = 4.5, projectionStream, contextStream;
    function path2(object3) {
      if (object3) {
        if (typeof pointRadius === "function") contextStream.pointRadius(+pointRadius.apply(this, arguments));
        geoStream(object3, projectionStream(contextStream));
      }
      return contextStream.result();
    }
    path2.area = function(object3) {
      geoStream(object3, projectionStream(areaStream));
      return areaStream.result();
    };
    path2.measure = function(object3) {
      geoStream(object3, projectionStream(lengthStream));
      return lengthStream.result();
    };
    path2.bounds = function(object3) {
      geoStream(object3, projectionStream(boundsStream));
      return boundsStream.result();
    };
    path2.centroid = function(object3) {
      geoStream(object3, projectionStream(centroidStream));
      return centroidStream.result();
    };
    path2.projection = function(_) {
      if (!arguments.length) return projection2;
      projectionStream = _ == null ? (projection2 = null, identity$1) : (projection2 = _).stream;
      return path2;
    };
    path2.context = function(_) {
      if (!arguments.length) return context;
      contextStream = _ == null ? (context = null, new PathString(digits)) : new PathContext(context = _);
      if (typeof pointRadius !== "function") contextStream.pointRadius(pointRadius);
      return path2;
    };
    path2.pointRadius = function(_) {
      if (!arguments.length) return pointRadius;
      pointRadius = typeof _ === "function" ? _ : (contextStream.pointRadius(+_), +_);
      return path2;
    };
    path2.digits = function(_) {
      if (!arguments.length) return digits;
      if (_ == null) digits = null;
      else {
        const d = Math.floor(_);
        if (!(d >= 0)) throw new RangeError(`invalid digits: ${_}`);
        digits = d;
      }
      if (context === null) contextStream = new PathString(digits);
      return path2;
    };
    return path2.projection(projection2).digits(digits).context(context);
  }
  function transform(methods) {
    return {
      stream: transformer(methods)
    };
  }
  function transformer(methods) {
    return function(stream) {
      var s2 = new TransformStream();
      for (var key in methods) s2[key] = methods[key];
      s2.stream = stream;
      return s2;
    };
  }
  function TransformStream() {
  }
  TransformStream.prototype = {
    constructor: TransformStream,
    point: function(x3, y3) {
      this.stream.point(x3, y3);
    },
    sphere: function() {
      this.stream.sphere();
    },
    lineStart: function() {
      this.stream.lineStart();
    },
    lineEnd: function() {
      this.stream.lineEnd();
    },
    polygonStart: function() {
      this.stream.polygonStart();
    },
    polygonEnd: function() {
      this.stream.polygonEnd();
    }
  };
  function fit(projection2, fitBounds, object3) {
    var clip2 = projection2.clipExtent && projection2.clipExtent();
    projection2.scale(150).translate([0, 0]);
    if (clip2 != null) projection2.clipExtent(null);
    geoStream(object3, projection2.stream(boundsStream));
    fitBounds(boundsStream.result());
    if (clip2 != null) projection2.clipExtent(clip2);
    return projection2;
  }
  function fitExtent(projection2, extent3, object3) {
    return fit(projection2, function(b) {
      var w = extent3[1][0] - extent3[0][0], h = extent3[1][1] - extent3[0][1], k2 = Math.min(w / (b[1][0] - b[0][0]), h / (b[1][1] - b[0][1])), x3 = +extent3[0][0] + (w - k2 * (b[1][0] + b[0][0])) / 2, y3 = +extent3[0][1] + (h - k2 * (b[1][1] + b[0][1])) / 2;
      projection2.scale(150 * k2).translate([x3, y3]);
    }, object3);
  }
  function fitSize(projection2, size, object3) {
    return fitExtent(projection2, [[0, 0], size], object3);
  }
  function fitWidth(projection2, width2, object3) {
    return fit(projection2, function(b) {
      var w = +width2, k2 = w / (b[1][0] - b[0][0]), x3 = (w - k2 * (b[1][0] + b[0][0])) / 2, y3 = -k2 * b[0][1];
      projection2.scale(150 * k2).translate([x3, y3]);
    }, object3);
  }
  function fitHeight(projection2, height2, object3) {
    return fit(projection2, function(b) {
      var h = +height2, k2 = h / (b[1][1] - b[0][1]), x3 = -k2 * b[0][0], y3 = (h - k2 * (b[1][1] + b[0][1])) / 2;
      projection2.scale(150 * k2).translate([x3, y3]);
    }, object3);
  }
  var maxDepth = 16;
  var cosMinDistance = cos2(30 * radians2);
  function resample(project, delta2) {
    return +delta2 ? resample$1(project, delta2) : resampleNone(project);
  }
  function resampleNone(project) {
    return transformer({
      point: function(x3, y3) {
        x3 = project(x3, y3);
        this.stream.point(x3[0], x3[1]);
      }
    });
  }
  function resample$1(project, delta2) {
    function resampleLineTo(x02, y02, lambda02, a0, b02, c0, x12, y12, lambda12, a1, b12, c1, depth, stream) {
      var dx = x12 - x02, dy = y12 - y02, d2 = dx * dx + dy * dy;
      if (d2 > 4 * delta2 && depth--) {
        var a4 = a0 + a1, b = b02 + b12, c5 = c0 + c1, m3 = sqrt(a4 * a4 + b * b + c5 * c5), phi2 = asin(c5 /= m3), lambda22 = abs3(abs3(c5) - 1) < epsilon6 || abs3(lambda02 - lambda12) < epsilon6 ? (lambda02 + lambda12) / 2 : atan2(b, a4), p = project(lambda22, phi2), x22 = p[0], y22 = p[1], dx2 = x22 - x02, dy2 = y22 - y02, dz = dy * dx2 - dx * dy2;
        if (dz * dz / d2 > delta2 || abs3((dx * dx2 + dy * dy2) / d2 - 0.5) > 0.3 || a0 * a1 + b02 * b12 + c0 * c1 < cosMinDistance) {
          resampleLineTo(x02, y02, lambda02, a0, b02, c0, x22, y22, lambda22, a4 /= m3, b /= m3, c5, depth, stream);
          stream.point(x22, y22);
          resampleLineTo(x22, y22, lambda22, a4, b, c5, x12, y12, lambda12, a1, b12, c1, depth, stream);
        }
      }
    }
    return function(stream) {
      var lambda002, x002, y002, a00, b00, c00, lambda02, x02, y02, a0, b02, c0;
      var resampleStream = {
        point: point3,
        lineStart,
        lineEnd,
        polygonStart: function() {
          stream.polygonStart();
          resampleStream.lineStart = ringStart;
        },
        polygonEnd: function() {
          stream.polygonEnd();
          resampleStream.lineStart = lineStart;
        }
      };
      function point3(x3, y3) {
        x3 = project(x3, y3);
        stream.point(x3[0], x3[1]);
      }
      function lineStart() {
        x02 = NaN;
        resampleStream.point = linePoint2;
        stream.lineStart();
      }
      function linePoint2(lambda, phi2) {
        var c5 = cartesian([lambda, phi2]), p = project(lambda, phi2);
        resampleLineTo(x02, y02, lambda02, a0, b02, c0, x02 = p[0], y02 = p[1], lambda02 = lambda, a0 = c5[0], b02 = c5[1], c0 = c5[2], maxDepth, stream);
        stream.point(x02, y02);
      }
      function lineEnd() {
        resampleStream.point = point3;
        stream.lineEnd();
      }
      function ringStart() {
        lineStart();
        resampleStream.point = ringPoint;
        resampleStream.lineEnd = ringEnd;
      }
      function ringPoint(lambda, phi2) {
        linePoint2(lambda002 = lambda, phi2), x002 = x02, y002 = y02, a00 = a0, b00 = b02, c00 = c0;
        resampleStream.point = linePoint2;
      }
      function ringEnd() {
        resampleLineTo(x02, y02, lambda02, a0, b02, c0, x002, y002, lambda002, a00, b00, c00, maxDepth, stream);
        resampleStream.lineEnd = lineEnd;
        lineEnd();
      }
      return resampleStream;
    };
  }
  var transformRadians = transformer({
    point: function(x3, y3) {
      this.stream.point(x3 * radians2, y3 * radians2);
    }
  });
  function transformRotate(rotate) {
    return transformer({
      point: function(x3, y3) {
        var r = rotate(x3, y3);
        return this.stream.point(r[0], r[1]);
      }
    });
  }
  function scaleTranslate(k2, dx, dy, sx, sy) {
    function transform3(x3, y3) {
      x3 *= sx;
      y3 *= sy;
      return [dx + k2 * x3, dy - k2 * y3];
    }
    transform3.invert = function(x3, y3) {
      return [(x3 - dx) / k2 * sx, (dy - y3) / k2 * sy];
    };
    return transform3;
  }
  function scaleTranslateRotate(k2, dx, dy, sx, sy, alpha) {
    if (!alpha) return scaleTranslate(k2, dx, dy, sx, sy);
    var cosAlpha = cos2(alpha), sinAlpha = sin2(alpha), a4 = cosAlpha * k2, b = sinAlpha * k2, ai = cosAlpha / k2, bi = sinAlpha / k2, ci = (sinAlpha * dy - cosAlpha * dx) / k2, fi = (sinAlpha * dx + cosAlpha * dy) / k2;
    function transform3(x3, y3) {
      x3 *= sx;
      y3 *= sy;
      return [a4 * x3 - b * y3 + dx, dy - b * x3 - a4 * y3];
    }
    transform3.invert = function(x3, y3) {
      return [sx * (ai * x3 - bi * y3 + ci), sy * (fi - bi * x3 - ai * y3)];
    };
    return transform3;
  }
  function projection(project) {
    return projectionMutator(function() {
      return project;
    })();
  }
  function projectionMutator(projectAt) {
    var project, k2 = 150, x3 = 480, y3 = 250, lambda = 0, phi2 = 0, deltaLambda = 0, deltaPhi = 0, deltaGamma = 0, rotate, alpha = 0, sx = 1, sy = 1, theta = null, preclip = clipAntimeridian, x02 = null, y02, x12, y12, postclip = identity$1, delta2 = 0.5, projectResample, projectTransform, projectRotateTransform, cache, cacheStream;
    function projection2(point3) {
      return projectRotateTransform(point3[0] * radians2, point3[1] * radians2);
    }
    function invert(point3) {
      point3 = projectRotateTransform.invert(point3[0], point3[1]);
      return point3 && [point3[0] * degrees3, point3[1] * degrees3];
    }
    projection2.stream = function(stream) {
      return cache && cacheStream === stream ? cache : cache = transformRadians(transformRotate(rotate)(preclip(projectResample(postclip(cacheStream = stream)))));
    };
    projection2.preclip = function(_) {
      return arguments.length ? (preclip = _, theta = void 0, reset()) : preclip;
    };
    projection2.postclip = function(_) {
      return arguments.length ? (postclip = _, x02 = y02 = x12 = y12 = null, reset()) : postclip;
    };
    projection2.clipAngle = function(_) {
      return arguments.length ? (preclip = +_ ? clipCircle(theta = _ * radians2) : (theta = null, clipAntimeridian), reset()) : theta * degrees3;
    };
    projection2.clipExtent = function(_) {
      return arguments.length ? (postclip = _ == null ? (x02 = y02 = x12 = y12 = null, identity$1) : clipRectangle(x02 = +_[0][0], y02 = +_[0][1], x12 = +_[1][0], y12 = +_[1][1]), reset()) : x02 == null ? null : [[x02, y02], [x12, y12]];
    };
    projection2.scale = function(_) {
      return arguments.length ? (k2 = +_, recenter()) : k2;
    };
    projection2.translate = function(_) {
      return arguments.length ? (x3 = +_[0], y3 = +_[1], recenter()) : [x3, y3];
    };
    projection2.center = function(_) {
      return arguments.length ? (lambda = _[0] % 360 * radians2, phi2 = _[1] % 360 * radians2, recenter()) : [lambda * degrees3, phi2 * degrees3];
    };
    projection2.rotate = function(_) {
      return arguments.length ? (deltaLambda = _[0] % 360 * radians2, deltaPhi = _[1] % 360 * radians2, deltaGamma = _.length > 2 ? _[2] % 360 * radians2 : 0, recenter()) : [deltaLambda * degrees3, deltaPhi * degrees3, deltaGamma * degrees3];
    };
    projection2.angle = function(_) {
      return arguments.length ? (alpha = _ % 360 * radians2, recenter()) : alpha * degrees3;
    };
    projection2.reflectX = function(_) {
      return arguments.length ? (sx = _ ? -1 : 1, recenter()) : sx < 0;
    };
    projection2.reflectY = function(_) {
      return arguments.length ? (sy = _ ? -1 : 1, recenter()) : sy < 0;
    };
    projection2.precision = function(_) {
      return arguments.length ? (projectResample = resample(projectTransform, delta2 = _ * _), reset()) : sqrt(delta2);
    };
    projection2.fitExtent = function(extent3, object3) {
      return fitExtent(projection2, extent3, object3);
    };
    projection2.fitSize = function(size, object3) {
      return fitSize(projection2, size, object3);
    };
    projection2.fitWidth = function(width2, object3) {
      return fitWidth(projection2, width2, object3);
    };
    projection2.fitHeight = function(height2, object3) {
      return fitHeight(projection2, height2, object3);
    };
    function recenter() {
      var center3 = scaleTranslateRotate(k2, 0, 0, sx, sy, alpha).apply(null, project(lambda, phi2)), transform3 = scaleTranslateRotate(k2, x3 - center3[0], y3 - center3[1], sx, sy, alpha);
      rotate = rotateRadians(deltaLambda, deltaPhi, deltaGamma);
      projectTransform = compose(project, transform3);
      projectRotateTransform = compose(rotate, projectTransform);
      projectResample = resample(projectTransform, delta2);
      return reset();
    }
    function reset() {
      cache = cacheStream = null;
      return projection2;
    }
    return function() {
      project = projectAt.apply(this, arguments);
      projection2.invert = project.invert && invert;
      return recenter();
    };
  }
  function conicProjection(projectAt) {
    var phi02 = 0, phi12 = pi4 / 3, m3 = projectionMutator(projectAt), p = m3(phi02, phi12);
    p.parallels = function(_) {
      return arguments.length ? m3(phi02 = _[0] * radians2, phi12 = _[1] * radians2) : [phi02 * degrees3, phi12 * degrees3];
    };
    return p;
  }
  function cylindricalEqualAreaRaw(phi02) {
    var cosPhi02 = cos2(phi02);
    function forward(lambda, phi2) {
      return [lambda * cosPhi02, sin2(phi2) / cosPhi02];
    }
    forward.invert = function(x3, y3) {
      return [x3 / cosPhi02, asin(y3 * cosPhi02)];
    };
    return forward;
  }
  function conicEqualAreaRaw(y02, y12) {
    var sy0 = sin2(y02), n = (sy0 + sin2(y12)) / 2;
    if (abs3(n) < epsilon6) return cylindricalEqualAreaRaw(y02);
    var c5 = 1 + sy0 * (2 * n - sy0), r0 = sqrt(c5) / n;
    function project(x3, y3) {
      var r = sqrt(c5 - 2 * n * sin2(y3)) / n;
      return [r * sin2(x3 *= n), r0 - r * cos2(x3)];
    }
    project.invert = function(x3, y3) {
      var r0y = r0 - y3, l = atan2(x3, abs3(r0y)) * sign(r0y);
      if (r0y * n < 0)
        l -= pi4 * sign(x3) * sign(r0y);
      return [l / n, asin((c5 - (x3 * x3 + r0y * r0y) * n * n) / (2 * n))];
    };
    return project;
  }
  function conicEqualArea() {
    return conicProjection(conicEqualAreaRaw).scale(155.424).center([0, 33.6442]);
  }
  function albers() {
    return conicEqualArea().parallels([29.5, 45.5]).scale(1070).translate([480, 250]).rotate([96, 0]).center([-0.6, 38.7]);
  }
  function multiplex(streams) {
    var n = streams.length;
    return {
      point: function(x3, y3) {
        var i = -1;
        while (++i < n) streams[i].point(x3, y3);
      },
      sphere: function() {
        var i = -1;
        while (++i < n) streams[i].sphere();
      },
      lineStart: function() {
        var i = -1;
        while (++i < n) streams[i].lineStart();
      },
      lineEnd: function() {
        var i = -1;
        while (++i < n) streams[i].lineEnd();
      },
      polygonStart: function() {
        var i = -1;
        while (++i < n) streams[i].polygonStart();
      },
      polygonEnd: function() {
        var i = -1;
        while (++i < n) streams[i].polygonEnd();
      }
    };
  }
  function albersUsa() {
    var cache, cacheStream, lower48 = albers(), lower48Point, alaska = conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), alaskaPoint, hawaii = conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), hawaiiPoint, point3, pointStream = { point: function(x3, y3) {
      point3 = [x3, y3];
    } };
    function albersUsa2(coordinates2) {
      var x3 = coordinates2[0], y3 = coordinates2[1];
      return point3 = null, (lower48Point.point(x3, y3), point3) || (alaskaPoint.point(x3, y3), point3) || (hawaiiPoint.point(x3, y3), point3);
    }
    albersUsa2.invert = function(coordinates2) {
      var k2 = lower48.scale(), t = lower48.translate(), x3 = (coordinates2[0] - t[0]) / k2, y3 = (coordinates2[1] - t[1]) / k2;
      return (y3 >= 0.12 && y3 < 0.234 && x3 >= -0.425 && x3 < -0.214 ? alaska : y3 >= 0.166 && y3 < 0.234 && x3 >= -0.214 && x3 < -0.115 ? hawaii : lower48).invert(coordinates2);
    };
    albersUsa2.stream = function(stream) {
      return cache && cacheStream === stream ? cache : cache = multiplex([lower48.stream(cacheStream = stream), alaska.stream(stream), hawaii.stream(stream)]);
    };
    albersUsa2.precision = function(_) {
      if (!arguments.length) return lower48.precision();
      lower48.precision(_), alaska.precision(_), hawaii.precision(_);
      return reset();
    };
    albersUsa2.scale = function(_) {
      if (!arguments.length) return lower48.scale();
      lower48.scale(_), alaska.scale(_ * 0.35), hawaii.scale(_);
      return albersUsa2.translate(lower48.translate());
    };
    albersUsa2.translate = function(_) {
      if (!arguments.length) return lower48.translate();
      var k2 = lower48.scale(), x3 = +_[0], y3 = +_[1];
      lower48Point = lower48.translate(_).clipExtent([[x3 - 0.455 * k2, y3 - 0.238 * k2], [x3 + 0.455 * k2, y3 + 0.238 * k2]]).stream(pointStream);
      alaskaPoint = alaska.translate([x3 - 0.307 * k2, y3 + 0.201 * k2]).clipExtent([[x3 - 0.425 * k2 + epsilon6, y3 + 0.12 * k2 + epsilon6], [x3 - 0.214 * k2 - epsilon6, y3 + 0.234 * k2 - epsilon6]]).stream(pointStream);
      hawaiiPoint = hawaii.translate([x3 - 0.205 * k2, y3 + 0.212 * k2]).clipExtent([[x3 - 0.214 * k2 + epsilon6, y3 + 0.166 * k2 + epsilon6], [x3 - 0.115 * k2 - epsilon6, y3 + 0.234 * k2 - epsilon6]]).stream(pointStream);
      return reset();
    };
    albersUsa2.fitExtent = function(extent3, object3) {
      return fitExtent(albersUsa2, extent3, object3);
    };
    albersUsa2.fitSize = function(size, object3) {
      return fitSize(albersUsa2, size, object3);
    };
    albersUsa2.fitWidth = function(width2, object3) {
      return fitWidth(albersUsa2, width2, object3);
    };
    albersUsa2.fitHeight = function(height2, object3) {
      return fitHeight(albersUsa2, height2, object3);
    };
    function reset() {
      cache = cacheStream = null;
      return albersUsa2;
    }
    return albersUsa2.scale(1070);
  }
  function azimuthalRaw(scale) {
    return function(x3, y3) {
      var cx = cos2(x3), cy = cos2(y3), k2 = scale(cx * cy);
      if (k2 === Infinity) return [2, 0];
      return [
        k2 * cy * sin2(x3),
        k2 * sin2(y3)
      ];
    };
  }
  function azimuthalInvert(angle2) {
    return function(x3, y3) {
      var z = sqrt(x3 * x3 + y3 * y3), c5 = angle2(z), sc = sin2(c5), cc = cos2(c5);
      return [
        atan2(x3 * sc, z * cc),
        asin(z && y3 * sc / z)
      ];
    };
  }
  var azimuthalEqualAreaRaw = azimuthalRaw(function(cxcy) {
    return sqrt(2 / (1 + cxcy));
  });
  azimuthalEqualAreaRaw.invert = azimuthalInvert(function(z) {
    return 2 * asin(z / 2);
  });
  function azimuthalEqualArea() {
    return projection(azimuthalEqualAreaRaw).scale(124.75).clipAngle(180 - 1e-3);
  }
  var azimuthalEquidistantRaw = azimuthalRaw(function(c5) {
    return (c5 = acos(c5)) && c5 / sin2(c5);
  });
  azimuthalEquidistantRaw.invert = azimuthalInvert(function(z) {
    return z;
  });
  function azimuthalEquidistant() {
    return projection(azimuthalEquidistantRaw).scale(79.4188).clipAngle(180 - 1e-3);
  }
  function mercatorRaw(lambda, phi2) {
    return [lambda, log(tan((halfPi3 + phi2) / 2))];
  }
  mercatorRaw.invert = function(x3, y3) {
    return [x3, 2 * atan(exp(y3)) - halfPi3];
  };
  function mercator() {
    return mercatorProjection(mercatorRaw).scale(961 / tau5);
  }
  function mercatorProjection(project) {
    var m3 = projection(project), center3 = m3.center, scale = m3.scale, translate = m3.translate, clipExtent = m3.clipExtent, x02 = null, y02, x12, y12;
    m3.scale = function(_) {
      return arguments.length ? (scale(_), reclip()) : scale();
    };
    m3.translate = function(_) {
      return arguments.length ? (translate(_), reclip()) : translate();
    };
    m3.center = function(_) {
      return arguments.length ? (center3(_), reclip()) : center3();
    };
    m3.clipExtent = function(_) {
      return arguments.length ? (_ == null ? x02 = y02 = x12 = y12 = null : (x02 = +_[0][0], y02 = +_[0][1], x12 = +_[1][0], y12 = +_[1][1]), reclip()) : x02 == null ? null : [[x02, y02], [x12, y12]];
    };
    function reclip() {
      var k2 = pi4 * scale(), t = m3(rotation(m3.rotate()).invert([0, 0]));
      return clipExtent(x02 == null ? [[t[0] - k2, t[1] - k2], [t[0] + k2, t[1] + k2]] : project === mercatorRaw ? [[Math.max(t[0] - k2, x02), y02], [Math.min(t[0] + k2, x12), y12]] : [[x02, Math.max(t[1] - k2, y02)], [x12, Math.min(t[1] + k2, y12)]]);
    }
    return reclip();
  }
  function tany(y3) {
    return tan((halfPi3 + y3) / 2);
  }
  function conicConformalRaw(y02, y12) {
    var cy0 = cos2(y02), n = y02 === y12 ? sin2(y02) : log(cy0 / cos2(y12)) / log(tany(y12) / tany(y02)), f = cy0 * pow2(tany(y02), n) / n;
    if (!n) return mercatorRaw;
    function project(x3, y3) {
      if (f > 0) {
        if (y3 < -halfPi3 + epsilon6) y3 = -halfPi3 + epsilon6;
      } else {
        if (y3 > halfPi3 - epsilon6) y3 = halfPi3 - epsilon6;
      }
      var r = f / pow2(tany(y3), n);
      return [r * sin2(n * x3), f - r * cos2(n * x3)];
    }
    project.invert = function(x3, y3) {
      var fy = f - y3, r = sign(n) * sqrt(x3 * x3 + fy * fy), l = atan2(x3, abs3(fy)) * sign(fy);
      if (fy * n < 0)
        l -= pi4 * sign(x3) * sign(fy);
      return [l / n, 2 * atan(pow2(f / r, 1 / n)) - halfPi3];
    };
    return project;
  }
  function conicConformal() {
    return conicProjection(conicConformalRaw).scale(109.5).parallels([30, 30]);
  }
  function equirectangularRaw(lambda, phi2) {
    return [lambda, phi2];
  }
  equirectangularRaw.invert = equirectangularRaw;
  function equirectangular() {
    return projection(equirectangularRaw).scale(152.63);
  }
  function conicEquidistantRaw(y02, y12) {
    var cy0 = cos2(y02), n = y02 === y12 ? sin2(y02) : (cy0 - cos2(y12)) / (y12 - y02), g = cy0 / n + y02;
    if (abs3(n) < epsilon6) return equirectangularRaw;
    function project(x3, y3) {
      var gy = g - y3, nx = n * x3;
      return [gy * sin2(nx), g - gy * cos2(nx)];
    }
    project.invert = function(x3, y3) {
      var gy = g - y3, l = atan2(x3, abs3(gy)) * sign(gy);
      if (gy * n < 0)
        l -= pi4 * sign(x3) * sign(gy);
      return [l / n, g - sign(n) * sqrt(x3 * x3 + gy * gy)];
    };
    return project;
  }
  function conicEquidistant() {
    return conicProjection(conicEquidistantRaw).scale(131.154).center([0, 13.9389]);
  }
  var A1 = 1.340264;
  var A2 = -0.081106;
  var A3 = 893e-6;
  var A4 = 3796e-6;
  var M = sqrt(3) / 2;
  var iterations = 12;
  function equalEarthRaw(lambda, phi2) {
    var l = asin(M * sin2(phi2)), l2 = l * l, l6 = l2 * l2 * l2;
    return [
      lambda * cos2(l) / (M * (A1 + 3 * A2 * l2 + l6 * (7 * A3 + 9 * A4 * l2))),
      l * (A1 + A2 * l2 + l6 * (A3 + A4 * l2))
    ];
  }
  equalEarthRaw.invert = function(x3, y3) {
    var l = y3, l2 = l * l, l6 = l2 * l2 * l2;
    for (var i = 0, delta, fy, fpy; i < iterations; ++i) {
      fy = l * (A1 + A2 * l2 + l6 * (A3 + A4 * l2)) - y3;
      fpy = A1 + 3 * A2 * l2 + l6 * (7 * A3 + 9 * A4 * l2);
      l -= delta = fy / fpy, l2 = l * l, l6 = l2 * l2 * l2;
      if (abs3(delta) < epsilon22) break;
    }
    return [
      M * x3 * (A1 + 3 * A2 * l2 + l6 * (7 * A3 + 9 * A4 * l2)) / cos2(l),
      asin(sin2(l) / M)
    ];
  };
  function equalEarth() {
    return projection(equalEarthRaw).scale(177.158);
  }
  function gnomonicRaw(x3, y3) {
    var cy = cos2(y3), k2 = cos2(x3) * cy;
    return [cy * sin2(x3) / k2, sin2(y3) / k2];
  }
  gnomonicRaw.invert = azimuthalInvert(atan);
  function gnomonic() {
    return projection(gnomonicRaw).scale(144.049).clipAngle(60);
  }
  function identity5() {
    var k2 = 1, tx = 0, ty = 0, sx = 1, sy = 1, alpha = 0, ca, sa, x02 = null, y02, x12, y12, kx2 = 1, ky2 = 1, transform3 = transformer({
      point: function(x3, y3) {
        var p = projection2([x3, y3]);
        this.stream.point(p[0], p[1]);
      }
    }), postclip = identity$1, cache, cacheStream;
    function reset() {
      kx2 = k2 * sx;
      ky2 = k2 * sy;
      cache = cacheStream = null;
      return projection2;
    }
    function projection2(p) {
      var x3 = p[0] * kx2, y3 = p[1] * ky2;
      if (alpha) {
        var t = y3 * ca - x3 * sa;
        x3 = x3 * ca + y3 * sa;
        y3 = t;
      }
      return [x3 + tx, y3 + ty];
    }
    projection2.invert = function(p) {
      var x3 = p[0] - tx, y3 = p[1] - ty;
      if (alpha) {
        var t = y3 * ca + x3 * sa;
        x3 = x3 * ca - y3 * sa;
        y3 = t;
      }
      return [x3 / kx2, y3 / ky2];
    };
    projection2.stream = function(stream) {
      return cache && cacheStream === stream ? cache : cache = transform3(postclip(cacheStream = stream));
    };
    projection2.postclip = function(_) {
      return arguments.length ? (postclip = _, x02 = y02 = x12 = y12 = null, reset()) : postclip;
    };
    projection2.clipExtent = function(_) {
      return arguments.length ? (postclip = _ == null ? (x02 = y02 = x12 = y12 = null, identity$1) : clipRectangle(x02 = +_[0][0], y02 = +_[0][1], x12 = +_[1][0], y12 = +_[1][1]), reset()) : x02 == null ? null : [[x02, y02], [x12, y12]];
    };
    projection2.scale = function(_) {
      return arguments.length ? (k2 = +_, reset()) : k2;
    };
    projection2.translate = function(_) {
      return arguments.length ? (tx = +_[0], ty = +_[1], reset()) : [tx, ty];
    };
    projection2.angle = function(_) {
      return arguments.length ? (alpha = _ % 360 * radians2, sa = sin2(alpha), ca = cos2(alpha), reset()) : alpha * degrees3;
    };
    projection2.reflectX = function(_) {
      return arguments.length ? (sx = _ ? -1 : 1, reset()) : sx < 0;
    };
    projection2.reflectY = function(_) {
      return arguments.length ? (sy = _ ? -1 : 1, reset()) : sy < 0;
    };
    projection2.fitExtent = function(extent3, object3) {
      return fitExtent(projection2, extent3, object3);
    };
    projection2.fitSize = function(size, object3) {
      return fitSize(projection2, size, object3);
    };
    projection2.fitWidth = function(width2, object3) {
      return fitWidth(projection2, width2, object3);
    };
    projection2.fitHeight = function(height2, object3) {
      return fitHeight(projection2, height2, object3);
    };
    return projection2;
  }
  function naturalEarth1Raw(lambda, phi2) {
    var phi22 = phi2 * phi2, phi4 = phi22 * phi22;
    return [
      lambda * (0.8707 - 0.131979 * phi22 + phi4 * (-0.013791 + phi4 * (3971e-6 * phi22 - 1529e-6 * phi4))),
      phi2 * (1.007226 + phi22 * (0.015085 + phi4 * (-0.044475 + 0.028874 * phi22 - 5916e-6 * phi4)))
    ];
  }
  naturalEarth1Raw.invert = function(x3, y3) {
    var phi2 = y3, i = 25, delta;
    do {
      var phi22 = phi2 * phi2, phi4 = phi22 * phi22;
      phi2 -= delta = (phi2 * (1.007226 + phi22 * (0.015085 + phi4 * (-0.044475 + 0.028874 * phi22 - 5916e-6 * phi4))) - y3) / (1.007226 + phi22 * (0.015085 * 3 + phi4 * (-0.044475 * 7 + 0.028874 * 9 * phi22 - 5916e-6 * 11 * phi4)));
    } while (abs3(delta) > epsilon6 && --i > 0);
    return [
      x3 / (0.8707 + (phi22 = phi2 * phi2) * (-0.131979 + phi22 * (-0.013791 + phi22 * phi22 * phi22 * (3971e-6 - 1529e-6 * phi22)))),
      phi2
    ];
  };
  function naturalEarth1() {
    return projection(naturalEarth1Raw).scale(175.295);
  }
  function orthographicRaw(x3, y3) {
    return [cos2(y3) * sin2(x3), sin2(y3)];
  }
  orthographicRaw.invert = azimuthalInvert(asin);
  function orthographic() {
    return projection(orthographicRaw).scale(249.5).clipAngle(90 + epsilon6);
  }
  function stereographicRaw(x3, y3) {
    var cy = cos2(y3), k2 = 1 + cos2(x3) * cy;
    return [cy * sin2(x3) / k2, sin2(y3) / k2];
  }
  stereographicRaw.invert = azimuthalInvert(function(z) {
    return 2 * atan(z);
  });
  function stereographic() {
    return projection(stereographicRaw).scale(250).clipAngle(142);
  }
  function transverseMercatorRaw(lambda, phi2) {
    return [log(tan((halfPi3 + phi2) / 2)), -lambda];
  }
  transverseMercatorRaw.invert = function(x3, y3) {
    return [-y3, 2 * atan(exp(x3)) - halfPi3];
  };
  function transverseMercator() {
    var m3 = mercatorProjection(transverseMercatorRaw), center3 = m3.center, rotate = m3.rotate;
    m3.center = function(_) {
      return arguments.length ? center3([-_[1], _[0]]) : (_ = center3(), [_[1], -_[0]]);
    };
    m3.rotate = function(_) {
      return arguments.length ? rotate([_[0], _[1], _.length > 2 ? _[2] + 90 : 90]) : (_ = rotate(), [_[0], _[1], _[2] - 90]);
    };
    return rotate([0, 0, 90]).scale(159.155);
  }

  // node_modules/d3-hierarchy/dist/d3-hierarchy.mjs
  function defaultSeparation$1(a4, b) {
    return a4.parent === b.parent ? 1 : 2;
  }
  function meanX(children2) {
    return children2.reduce(meanXReduce, 0) / children2.length;
  }
  function meanXReduce(x3, c5) {
    return x3 + c5.x;
  }
  function maxY(children2) {
    return 1 + children2.reduce(maxYReduce, 0);
  }
  function maxYReduce(y3, c5) {
    return Math.max(y3, c5.y);
  }
  function leafLeft(node) {
    var children2;
    while (children2 = node.children) node = children2[0];
    return node;
  }
  function leafRight(node) {
    var children2;
    while (children2 = node.children) node = children2[children2.length - 1];
    return node;
  }
  function cluster() {
    var separation = defaultSeparation$1, dx = 1, dy = 1, nodeSize = false;
    function cluster2(root3) {
      var previousNode, x3 = 0;
      root3.eachAfter(function(node) {
        var children2 = node.children;
        if (children2) {
          node.x = meanX(children2);
          node.y = maxY(children2);
        } else {
          node.x = previousNode ? x3 += separation(node, previousNode) : 0;
          node.y = 0;
          previousNode = node;
        }
      });
      var left2 = leafLeft(root3), right2 = leafRight(root3), x02 = left2.x - separation(left2, right2) / 2, x12 = right2.x + separation(right2, left2) / 2;
      return root3.eachAfter(nodeSize ? function(node) {
        node.x = (node.x - root3.x) * dx;
        node.y = (root3.y - node.y) * dy;
      } : function(node) {
        node.x = (node.x - x02) / (x12 - x02) * dx;
        node.y = (1 - (root3.y ? node.y / root3.y : 1)) * dy;
      });
    }
    cluster2.separation = function(x3) {
      return arguments.length ? (separation = x3, cluster2) : separation;
    };
    cluster2.size = function(x3) {
      return arguments.length ? (nodeSize = false, dx = +x3[0], dy = +x3[1], cluster2) : nodeSize ? null : [dx, dy];
    };
    cluster2.nodeSize = function(x3) {
      return arguments.length ? (nodeSize = true, dx = +x3[0], dy = +x3[1], cluster2) : nodeSize ? [dx, dy] : null;
    };
    return cluster2;
  }
  function count2(node) {
    var sum4 = 0, children2 = node.children, i = children2 && children2.length;
    if (!i) sum4 = 1;
    else while (--i >= 0) sum4 += children2[i].value;
    node.value = sum4;
  }
  function node_count() {
    return this.eachAfter(count2);
  }
  function node_each(callback, that) {
    let index5 = -1;
    for (const node of this) {
      callback.call(that, node, ++index5, this);
    }
    return this;
  }
  function node_eachBefore(callback, that) {
    var node = this, nodes = [node], children2, i, index5 = -1;
    while (node = nodes.pop()) {
      callback.call(that, node, ++index5, this);
      if (children2 = node.children) {
        for (i = children2.length - 1; i >= 0; --i) {
          nodes.push(children2[i]);
        }
      }
    }
    return this;
  }
  function node_eachAfter(callback, that) {
    var node = this, nodes = [node], next = [], children2, i, n, index5 = -1;
    while (node = nodes.pop()) {
      next.push(node);
      if (children2 = node.children) {
        for (i = 0, n = children2.length; i < n; ++i) {
          nodes.push(children2[i]);
        }
      }
    }
    while (node = next.pop()) {
      callback.call(that, node, ++index5, this);
    }
    return this;
  }
  function node_find(callback, that) {
    let index5 = -1;
    for (const node of this) {
      if (callback.call(that, node, ++index5, this)) {
        return node;
      }
    }
  }
  function node_sum(value2) {
    return this.eachAfter(function(node) {
      var sum4 = +value2(node.data) || 0, children2 = node.children, i = children2 && children2.length;
      while (--i >= 0) sum4 += children2[i].value;
      node.value = sum4;
    });
  }
  function node_sort(compare) {
    return this.eachBefore(function(node) {
      if (node.children) {
        node.children.sort(compare);
      }
    });
  }
  function node_path(end) {
    var start2 = this, ancestor = leastCommonAncestor(start2, end), nodes = [start2];
    while (start2 !== ancestor) {
      start2 = start2.parent;
      nodes.push(start2);
    }
    var k2 = nodes.length;
    while (end !== ancestor) {
      nodes.splice(k2, 0, end);
      end = end.parent;
    }
    return nodes;
  }
  function leastCommonAncestor(a4, b) {
    if (a4 === b) return a4;
    var aNodes = a4.ancestors(), bNodes = b.ancestors(), c5 = null;
    a4 = aNodes.pop();
    b = bNodes.pop();
    while (a4 === b) {
      c5 = a4;
      a4 = aNodes.pop();
      b = bNodes.pop();
    }
    return c5;
  }
  function node_ancestors() {
    var node = this, nodes = [node];
    while (node = node.parent) {
      nodes.push(node);
    }
    return nodes;
  }
  function node_descendants() {
    return Array.from(this);
  }
  function node_leaves() {
    var leaves = [];
    this.eachBefore(function(node) {
      if (!node.children) {
        leaves.push(node);
      }
    });
    return leaves;
  }
  function node_links() {
    var root3 = this, links = [];
    root3.each(function(node) {
      if (node !== root3) {
        links.push({ source: node.parent, target: node });
      }
    });
    return links;
  }
  function* node_iterator() {
    var node = this, current, next = [node], children2, i, n;
    do {
      current = next.reverse(), next = [];
      while (node = current.pop()) {
        yield node;
        if (children2 = node.children) {
          for (i = 0, n = children2.length; i < n; ++i) {
            next.push(children2[i]);
          }
        }
      }
    } while (next.length);
  }
  function hierarchy(data, children2) {
    if (data instanceof Map) {
      data = [void 0, data];
      if (children2 === void 0) children2 = mapChildren;
    } else if (children2 === void 0) {
      children2 = objectChildren;
    }
    var root3 = new Node$1(data), node, nodes = [root3], child, childs, i, n;
    while (node = nodes.pop()) {
      if ((childs = children2(node.data)) && (n = (childs = Array.from(childs)).length)) {
        node.children = childs;
        for (i = n - 1; i >= 0; --i) {
          nodes.push(child = childs[i] = new Node$1(childs[i]));
          child.parent = node;
          child.depth = node.depth + 1;
        }
      }
    }
    return root3.eachBefore(computeHeight);
  }
  function node_copy() {
    return hierarchy(this).eachBefore(copyData);
  }
  function objectChildren(d) {
    return d.children;
  }
  function mapChildren(d) {
    return Array.isArray(d) ? d[1] : null;
  }
  function copyData(node) {
    if (node.data.value !== void 0) node.value = node.data.value;
    node.data = node.data.data;
  }
  function computeHeight(node) {
    var height2 = 0;
    do
      node.height = height2;
    while ((node = node.parent) && node.height < ++height2);
  }
  function Node$1(data) {
    this.data = data;
    this.depth = this.height = 0;
    this.parent = null;
  }
  Node$1.prototype = hierarchy.prototype = {
    constructor: Node$1,
    count: node_count,
    each: node_each,
    eachAfter: node_eachAfter,
    eachBefore: node_eachBefore,
    find: node_find,
    sum: node_sum,
    sort: node_sort,
    path: node_path,
    ancestors: node_ancestors,
    descendants: node_descendants,
    leaves: node_leaves,
    links: node_links,
    copy: node_copy,
    [Symbol.iterator]: node_iterator
  };
  function optional(f) {
    return f == null ? null : required(f);
  }
  function required(f) {
    if (typeof f !== "function") throw new Error();
    return f;
  }
  function constantZero() {
    return 0;
  }
  function constant10(x3) {
    return function() {
      return x3;
    };
  }
  var a2 = 1664525;
  var c2 = 1013904223;
  var m2 = 4294967296;
  function lcg2() {
    let s2 = 1;
    return () => (s2 = (a2 * s2 + c2) % m2) / m2;
  }
  function array5(x3) {
    return typeof x3 === "object" && "length" in x3 ? x3 : Array.from(x3);
  }
  function shuffle2(array7, random) {
    let m3 = array7.length, t, i;
    while (m3) {
      i = random() * m3-- | 0;
      t = array7[m3];
      array7[m3] = array7[i];
      array7[i] = t;
    }
    return array7;
  }
  function enclose(circles) {
    return packEncloseRandom(circles, lcg2());
  }
  function packEncloseRandom(circles, random) {
    var i = 0, n = (circles = shuffle2(Array.from(circles), random)).length, B3 = [], p, e;
    while (i < n) {
      p = circles[i];
      if (e && enclosesWeak(e, p)) ++i;
      else e = encloseBasis(B3 = extendBasis(B3, p)), i = 0;
    }
    return e;
  }
  function extendBasis(B3, p) {
    var i, j;
    if (enclosesWeakAll(p, B3)) return [p];
    for (i = 0; i < B3.length; ++i) {
      if (enclosesNot(p, B3[i]) && enclosesWeakAll(encloseBasis2(B3[i], p), B3)) {
        return [B3[i], p];
      }
    }
    for (i = 0; i < B3.length - 1; ++i) {
      for (j = i + 1; j < B3.length; ++j) {
        if (enclosesNot(encloseBasis2(B3[i], B3[j]), p) && enclosesNot(encloseBasis2(B3[i], p), B3[j]) && enclosesNot(encloseBasis2(B3[j], p), B3[i]) && enclosesWeakAll(encloseBasis3(B3[i], B3[j], p), B3)) {
          return [B3[i], B3[j], p];
        }
      }
    }
    throw new Error();
  }
  function enclosesNot(a4, b) {
    var dr = a4.r - b.r, dx = b.x - a4.x, dy = b.y - a4.y;
    return dr < 0 || dr * dr < dx * dx + dy * dy;
  }
  function enclosesWeak(a4, b) {
    var dr = a4.r - b.r + Math.max(a4.r, b.r, 1) * 1e-9, dx = b.x - a4.x, dy = b.y - a4.y;
    return dr > 0 && dr * dr > dx * dx + dy * dy;
  }
  function enclosesWeakAll(a4, B3) {
    for (var i = 0; i < B3.length; ++i) {
      if (!enclosesWeak(a4, B3[i])) {
        return false;
      }
    }
    return true;
  }
  function encloseBasis(B3) {
    switch (B3.length) {
      case 1:
        return encloseBasis1(B3[0]);
      case 2:
        return encloseBasis2(B3[0], B3[1]);
      case 3:
        return encloseBasis3(B3[0], B3[1], B3[2]);
    }
  }
  function encloseBasis1(a4) {
    return {
      x: a4.x,
      y: a4.y,
      r: a4.r
    };
  }
  function encloseBasis2(a4, b) {
    var x12 = a4.x, y12 = a4.y, r1 = a4.r, x22 = b.x, y22 = b.y, r2 = b.r, x21 = x22 - x12, y21 = y22 - y12, r21 = r2 - r1, l = Math.sqrt(x21 * x21 + y21 * y21);
    return {
      x: (x12 + x22 + x21 / l * r21) / 2,
      y: (y12 + y22 + y21 / l * r21) / 2,
      r: (l + r1 + r2) / 2
    };
  }
  function encloseBasis3(a4, b, c5) {
    var x12 = a4.x, y12 = a4.y, r1 = a4.r, x22 = b.x, y22 = b.y, r2 = b.r, x3 = c5.x, y3 = c5.y, r3 = c5.r, a22 = x12 - x22, a32 = x12 - x3, b22 = y12 - y22, b32 = y12 - y3, c22 = r2 - r1, c32 = r3 - r1, d1 = x12 * x12 + y12 * y12 - r1 * r1, d2 = d1 - x22 * x22 - y22 * y22 + r2 * r2, d3 = d1 - x3 * x3 - y3 * y3 + r3 * r3, ab = a32 * b22 - a22 * b32, xa = (b22 * d3 - b32 * d2) / (ab * 2) - x12, xb = (b32 * c22 - b22 * c32) / ab, ya = (a32 * d2 - a22 * d3) / (ab * 2) - y12, yb = (a22 * c32 - a32 * c22) / ab, A5 = xb * xb + yb * yb - 1, B3 = 2 * (r1 + xa * xb + ya * yb), C3 = xa * xa + ya * ya - r1 * r1, r = -(Math.abs(A5) > 1e-6 ? (B3 + Math.sqrt(B3 * B3 - 4 * A5 * C3)) / (2 * A5) : C3 / B3);
    return {
      x: x12 + xa + xb * r,
      y: y12 + ya + yb * r,
      r
    };
  }
  function place(b, a4, c5) {
    var dx = b.x - a4.x, x3, a22, dy = b.y - a4.y, y3, b22, d2 = dx * dx + dy * dy;
    if (d2) {
      a22 = a4.r + c5.r, a22 *= a22;
      b22 = b.r + c5.r, b22 *= b22;
      if (a22 > b22) {
        x3 = (d2 + b22 - a22) / (2 * d2);
        y3 = Math.sqrt(Math.max(0, b22 / d2 - x3 * x3));
        c5.x = b.x - x3 * dx - y3 * dy;
        c5.y = b.y - x3 * dy + y3 * dx;
      } else {
        x3 = (d2 + a22 - b22) / (2 * d2);
        y3 = Math.sqrt(Math.max(0, a22 / d2 - x3 * x3));
        c5.x = a4.x + x3 * dx - y3 * dy;
        c5.y = a4.y + x3 * dy + y3 * dx;
      }
    } else {
      c5.x = a4.x + c5.r;
      c5.y = a4.y;
    }
  }
  function intersects(a4, b) {
    var dr = a4.r + b.r - 1e-6, dx = b.x - a4.x, dy = b.y - a4.y;
    return dr > 0 && dr * dr > dx * dx + dy * dy;
  }
  function score(node) {
    var a4 = node._, b = node.next._, ab = a4.r + b.r, dx = (a4.x * b.r + b.x * a4.r) / ab, dy = (a4.y * b.r + b.y * a4.r) / ab;
    return dx * dx + dy * dy;
  }
  function Node(circle3) {
    this._ = circle3;
    this.next = null;
    this.previous = null;
  }
  function packSiblingsRandom(circles, random) {
    if (!(n = (circles = array5(circles)).length)) return 0;
    var a4, b, c5, n, aa, ca, i, j, k2, sj, sk;
    a4 = circles[0], a4.x = 0, a4.y = 0;
    if (!(n > 1)) return a4.r;
    b = circles[1], a4.x = -b.r, b.x = a4.r, b.y = 0;
    if (!(n > 2)) return a4.r + b.r;
    place(b, a4, c5 = circles[2]);
    a4 = new Node(a4), b = new Node(b), c5 = new Node(c5);
    a4.next = c5.previous = b;
    b.next = a4.previous = c5;
    c5.next = b.previous = a4;
    pack: for (i = 3; i < n; ++i) {
      place(a4._, b._, c5 = circles[i]), c5 = new Node(c5);
      j = b.next, k2 = a4.previous, sj = b._.r, sk = a4._.r;
      do {
        if (sj <= sk) {
          if (intersects(j._, c5._)) {
            b = j, a4.next = b, b.previous = a4, --i;
            continue pack;
          }
          sj += j._.r, j = j.next;
        } else {
          if (intersects(k2._, c5._)) {
            a4 = k2, a4.next = b, b.previous = a4, --i;
            continue pack;
          }
          sk += k2._.r, k2 = k2.previous;
        }
      } while (j !== k2.next);
      c5.previous = a4, c5.next = b, a4.next = b.previous = b = c5;
      aa = score(a4);
      while ((c5 = c5.next) !== b) {
        if ((ca = score(c5)) < aa) {
          a4 = c5, aa = ca;
        }
      }
      b = a4.next;
    }
    a4 = [b._], c5 = b;
    while ((c5 = c5.next) !== b) a4.push(c5._);
    c5 = packEncloseRandom(a4, random);
    for (i = 0; i < n; ++i) a4 = circles[i], a4.x -= c5.x, a4.y -= c5.y;
    return c5.r;
  }
  function siblings(circles) {
    packSiblingsRandom(circles, lcg2());
    return circles;
  }
  function defaultRadius2(d) {
    return Math.sqrt(d.value);
  }
  function index$1() {
    var radius = null, dx = 1, dy = 1, padding = constantZero;
    function pack(root3) {
      const random = lcg2();
      root3.x = dx / 2, root3.y = dy / 2;
      if (radius) {
        root3.eachBefore(radiusLeaf(radius)).eachAfter(packChildrenRandom(padding, 0.5, random)).eachBefore(translateChild(1));
      } else {
        root3.eachBefore(radiusLeaf(defaultRadius2)).eachAfter(packChildrenRandom(constantZero, 1, random)).eachAfter(packChildrenRandom(padding, root3.r / Math.min(dx, dy), random)).eachBefore(translateChild(Math.min(dx, dy) / (2 * root3.r)));
      }
      return root3;
    }
    pack.radius = function(x3) {
      return arguments.length ? (radius = optional(x3), pack) : radius;
    };
    pack.size = function(x3) {
      return arguments.length ? (dx = +x3[0], dy = +x3[1], pack) : [dx, dy];
    };
    pack.padding = function(x3) {
      return arguments.length ? (padding = typeof x3 === "function" ? x3 : constant10(+x3), pack) : padding;
    };
    return pack;
  }
  function radiusLeaf(radius) {
    return function(node) {
      if (!node.children) {
        node.r = Math.max(0, +radius(node) || 0);
      }
    };
  }
  function packChildrenRandom(padding, k2, random) {
    return function(node) {
      if (children2 = node.children) {
        var children2, i, n = children2.length, r = padding(node) * k2 || 0, e;
        if (r) for (i = 0; i < n; ++i) children2[i].r += r;
        e = packSiblingsRandom(children2, random);
        if (r) for (i = 0; i < n; ++i) children2[i].r -= r;
        node.r = e + r;
      }
    };
  }
  function translateChild(k2) {
    return function(node) {
      var parent = node.parent;
      node.r *= k2;
      if (parent) {
        node.x = parent.x + k2 * node.x;
        node.y = parent.y + k2 * node.y;
      }
    };
  }
  function roundNode(node) {
    node.x0 = Math.round(node.x0);
    node.y0 = Math.round(node.y0);
    node.x1 = Math.round(node.x1);
    node.y1 = Math.round(node.y1);
  }
  function treemapDice(parent, x02, y02, x12, y12) {
    var nodes = parent.children, node, i = -1, n = nodes.length, k2 = parent.value && (x12 - x02) / parent.value;
    while (++i < n) {
      node = nodes[i], node.y0 = y02, node.y1 = y12;
      node.x0 = x02, node.x1 = x02 += node.value * k2;
    }
  }
  function partition() {
    var dx = 1, dy = 1, padding = 0, round2 = false;
    function partition2(root3) {
      var n = root3.height + 1;
      root3.x0 = root3.y0 = padding;
      root3.x1 = dx;
      root3.y1 = dy / n;
      root3.eachBefore(positionNode(dy, n));
      if (round2) root3.eachBefore(roundNode);
      return root3;
    }
    function positionNode(dy2, n) {
      return function(node) {
        if (node.children) {
          treemapDice(node, node.x0, dy2 * (node.depth + 1) / n, node.x1, dy2 * (node.depth + 2) / n);
        }
        var x02 = node.x0, y02 = node.y0, x12 = node.x1 - padding, y12 = node.y1 - padding;
        if (x12 < x02) x02 = x12 = (x02 + x12) / 2;
        if (y12 < y02) y02 = y12 = (y02 + y12) / 2;
        node.x0 = x02;
        node.y0 = y02;
        node.x1 = x12;
        node.y1 = y12;
      };
    }
    partition2.round = function(x3) {
      return arguments.length ? (round2 = !!x3, partition2) : round2;
    };
    partition2.size = function(x3) {
      return arguments.length ? (dx = +x3[0], dy = +x3[1], partition2) : [dx, dy];
    };
    partition2.padding = function(x3) {
      return arguments.length ? (padding = +x3, partition2) : padding;
    };
    return partition2;
  }
  var preroot = { depth: -1 };
  var ambiguous = {};
  var imputed = {};
  function defaultId(d) {
    return d.id;
  }
  function defaultParentId(d) {
    return d.parentId;
  }
  function stratify() {
    var id2 = defaultId, parentId = defaultParentId, path2;
    function stratify2(data) {
      var nodes = Array.from(data), currentId = id2, currentParentId = parentId, n, d, i, root3, parent, node, nodeId, nodeKey, nodeByKey = /* @__PURE__ */ new Map();
      if (path2 != null) {
        const I = nodes.map((d2, i2) => normalize(path2(d2, i2, data)));
        const P = I.map(parentof);
        const S = new Set(I).add("");
        for (const i2 of P) {
          if (!S.has(i2)) {
            S.add(i2);
            I.push(i2);
            P.push(parentof(i2));
            nodes.push(imputed);
          }
        }
        currentId = (_, i2) => I[i2];
        currentParentId = (_, i2) => P[i2];
      }
      for (i = 0, n = nodes.length; i < n; ++i) {
        d = nodes[i], node = nodes[i] = new Node$1(d);
        if ((nodeId = currentId(d, i, data)) != null && (nodeId += "")) {
          nodeKey = node.id = nodeId;
          nodeByKey.set(nodeKey, nodeByKey.has(nodeKey) ? ambiguous : node);
        }
        if ((nodeId = currentParentId(d, i, data)) != null && (nodeId += "")) {
          node.parent = nodeId;
        }
      }
      for (i = 0; i < n; ++i) {
        node = nodes[i];
        if (nodeId = node.parent) {
          parent = nodeByKey.get(nodeId);
          if (!parent) throw new Error("missing: " + nodeId);
          if (parent === ambiguous) throw new Error("ambiguous: " + nodeId);
          if (parent.children) parent.children.push(node);
          else parent.children = [node];
          node.parent = parent;
        } else {
          if (root3) throw new Error("multiple roots");
          root3 = node;
        }
      }
      if (!root3) throw new Error("no root");
      if (path2 != null) {
        while (root3.data === imputed && root3.children.length === 1) {
          root3 = root3.children[0], --n;
        }
        for (let i2 = nodes.length - 1; i2 >= 0; --i2) {
          node = nodes[i2];
          if (node.data !== imputed) break;
          node.data = null;
        }
      }
      root3.parent = preroot;
      root3.eachBefore(function(node2) {
        node2.depth = node2.parent.depth + 1;
        --n;
      }).eachBefore(computeHeight);
      root3.parent = null;
      if (n > 0) throw new Error("cycle");
      return root3;
    }
    stratify2.id = function(x3) {
      return arguments.length ? (id2 = optional(x3), stratify2) : id2;
    };
    stratify2.parentId = function(x3) {
      return arguments.length ? (parentId = optional(x3), stratify2) : parentId;
    };
    stratify2.path = function(x3) {
      return arguments.length ? (path2 = optional(x3), stratify2) : path2;
    };
    return stratify2;
  }
  function normalize(path2) {
    path2 = `${path2}`;
    let i = path2.length;
    if (slash(path2, i - 1) && !slash(path2, i - 2)) path2 = path2.slice(0, -1);
    return path2[0] === "/" ? path2 : `/${path2}`;
  }
  function parentof(path2) {
    let i = path2.length;
    if (i < 2) return "";
    while (--i > 1) if (slash(path2, i)) break;
    return path2.slice(0, i);
  }
  function slash(path2, i) {
    if (path2[i] === "/") {
      let k2 = 0;
      while (i > 0 && path2[--i] === "\\") ++k2;
      if ((k2 & 1) === 0) return true;
    }
    return false;
  }
  function defaultSeparation(a4, b) {
    return a4.parent === b.parent ? 1 : 2;
  }
  function nextLeft(v) {
    var children2 = v.children;
    return children2 ? children2[0] : v.t;
  }
  function nextRight(v) {
    var children2 = v.children;
    return children2 ? children2[children2.length - 1] : v.t;
  }
  function moveSubtree(wm, wp, shift) {
    var change = shift / (wp.i - wm.i);
    wp.c -= change;
    wp.s += shift;
    wm.c += change;
    wp.z += shift;
    wp.m += shift;
  }
  function executeShifts(v) {
    var shift = 0, change = 0, children2 = v.children, i = children2.length, w;
    while (--i >= 0) {
      w = children2[i];
      w.z += shift;
      w.m += shift;
      shift += w.s + (change += w.c);
    }
  }
  function nextAncestor(vim, v, ancestor) {
    return vim.a.parent === v.parent ? vim.a : ancestor;
  }
  function TreeNode(node, i) {
    this._ = node;
    this.parent = null;
    this.children = null;
    this.A = null;
    this.a = this;
    this.z = 0;
    this.m = 0;
    this.c = 0;
    this.s = 0;
    this.t = null;
    this.i = i;
  }
  TreeNode.prototype = Object.create(Node$1.prototype);
  function treeRoot(root3) {
    var tree2 = new TreeNode(root3, 0), node, nodes = [tree2], child, children2, i, n;
    while (node = nodes.pop()) {
      if (children2 = node._.children) {
        node.children = new Array(n = children2.length);
        for (i = n - 1; i >= 0; --i) {
          nodes.push(child = node.children[i] = new TreeNode(children2[i], i));
          child.parent = node;
        }
      }
    }
    (tree2.parent = new TreeNode(null, 0)).children = [tree2];
    return tree2;
  }
  function tree() {
    var separation = defaultSeparation, dx = 1, dy = 1, nodeSize = null;
    function tree2(root3) {
      var t = treeRoot(root3);
      t.eachAfter(firstWalk), t.parent.m = -t.z;
      t.eachBefore(secondWalk);
      if (nodeSize) root3.eachBefore(sizeNode);
      else {
        var left2 = root3, right2 = root3, bottom2 = root3;
        root3.eachBefore(function(node) {
          if (node.x < left2.x) left2 = node;
          if (node.x > right2.x) right2 = node;
          if (node.depth > bottom2.depth) bottom2 = node;
        });
        var s2 = left2 === right2 ? 1 : separation(left2, right2) / 2, tx = s2 - left2.x, kx2 = dx / (right2.x + s2 + tx), ky2 = dy / (bottom2.depth || 1);
        root3.eachBefore(function(node) {
          node.x = (node.x + tx) * kx2;
          node.y = node.depth * ky2;
        });
      }
      return root3;
    }
    function firstWalk(v) {
      var children2 = v.children, siblings2 = v.parent.children, w = v.i ? siblings2[v.i - 1] : null;
      if (children2) {
        executeShifts(v);
        var midpoint = (children2[0].z + children2[children2.length - 1].z) / 2;
        if (w) {
          v.z = w.z + separation(v._, w._);
          v.m = v.z - midpoint;
        } else {
          v.z = midpoint;
        }
      } else if (w) {
        v.z = w.z + separation(v._, w._);
      }
      v.parent.A = apportion(v, w, v.parent.A || siblings2[0]);
    }
    function secondWalk(v) {
      v._.x = v.z + v.parent.m;
      v.m += v.parent.m;
    }
    function apportion(v, w, ancestor) {
      if (w) {
        var vip = v, vop = v, vim = w, vom = vip.parent.children[0], sip = vip.m, sop = vop.m, sim = vim.m, som = vom.m, shift;
        while (vim = nextRight(vim), vip = nextLeft(vip), vim && vip) {
          vom = nextLeft(vom);
          vop = nextRight(vop);
          vop.a = v;
          shift = vim.z + sim - vip.z - sip + separation(vim._, vip._);
          if (shift > 0) {
            moveSubtree(nextAncestor(vim, v, ancestor), v, shift);
            sip += shift;
            sop += shift;
          }
          sim += vim.m;
          sip += vip.m;
          som += vom.m;
          sop += vop.m;
        }
        if (vim && !nextRight(vop)) {
          vop.t = vim;
          vop.m += sim - sop;
        }
        if (vip && !nextLeft(vom)) {
          vom.t = vip;
          vom.m += sip - som;
          ancestor = v;
        }
      }
      return ancestor;
    }
    function sizeNode(node) {
      node.x *= dx;
      node.y = node.depth * dy;
    }
    tree2.separation = function(x3) {
      return arguments.length ? (separation = x3, tree2) : separation;
    };
    tree2.size = function(x3) {
      return arguments.length ? (nodeSize = false, dx = +x3[0], dy = +x3[1], tree2) : nodeSize ? null : [dx, dy];
    };
    tree2.nodeSize = function(x3) {
      return arguments.length ? (nodeSize = true, dx = +x3[0], dy = +x3[1], tree2) : nodeSize ? [dx, dy] : null;
    };
    return tree2;
  }
  function treemapSlice(parent, x02, y02, x12, y12) {
    var nodes = parent.children, node, i = -1, n = nodes.length, k2 = parent.value && (y12 - y02) / parent.value;
    while (++i < n) {
      node = nodes[i], node.x0 = x02, node.x1 = x12;
      node.y0 = y02, node.y1 = y02 += node.value * k2;
    }
  }
  var phi = (1 + Math.sqrt(5)) / 2;
  function squarifyRatio(ratio, parent, x02, y02, x12, y12) {
    var rows = [], nodes = parent.children, row, nodeValue, i0 = 0, i1 = 0, n = nodes.length, dx, dy, value2 = parent.value, sumValue, minValue, maxValue, newRatio, minRatio, alpha, beta2;
    while (i0 < n) {
      dx = x12 - x02, dy = y12 - y02;
      do
        sumValue = nodes[i1++].value;
      while (!sumValue && i1 < n);
      minValue = maxValue = sumValue;
      alpha = Math.max(dy / dx, dx / dy) / (value2 * ratio);
      beta2 = sumValue * sumValue * alpha;
      minRatio = Math.max(maxValue / beta2, beta2 / minValue);
      for (; i1 < n; ++i1) {
        sumValue += nodeValue = nodes[i1].value;
        if (nodeValue < minValue) minValue = nodeValue;
        if (nodeValue > maxValue) maxValue = nodeValue;
        beta2 = sumValue * sumValue * alpha;
        newRatio = Math.max(maxValue / beta2, beta2 / minValue);
        if (newRatio > minRatio) {
          sumValue -= nodeValue;
          break;
        }
        minRatio = newRatio;
      }
      rows.push(row = { value: sumValue, dice: dx < dy, children: nodes.slice(i0, i1) });
      if (row.dice) treemapDice(row, x02, y02, x12, value2 ? y02 += dy * sumValue / value2 : y12);
      else treemapSlice(row, x02, y02, value2 ? x02 += dx * sumValue / value2 : x12, y12);
      value2 -= sumValue, i0 = i1;
    }
    return rows;
  }
  var squarify = (function custom10(ratio) {
    function squarify2(parent, x02, y02, x12, y12) {
      squarifyRatio(ratio, parent, x02, y02, x12, y12);
    }
    squarify2.ratio = function(x3) {
      return custom10((x3 = +x3) > 1 ? x3 : 1);
    };
    return squarify2;
  })(phi);
  function index4() {
    var tile = squarify, round2 = false, dx = 1, dy = 1, paddingStack = [0], paddingInner = constantZero, paddingTop = constantZero, paddingRight = constantZero, paddingBottom = constantZero, paddingLeft = constantZero;
    function treemap(root3) {
      root3.x0 = root3.y0 = 0;
      root3.x1 = dx;
      root3.y1 = dy;
      root3.eachBefore(positionNode);
      paddingStack = [0];
      if (round2) root3.eachBefore(roundNode);
      return root3;
    }
    function positionNode(node) {
      var p = paddingStack[node.depth], x02 = node.x0 + p, y02 = node.y0 + p, x12 = node.x1 - p, y12 = node.y1 - p;
      if (x12 < x02) x02 = x12 = (x02 + x12) / 2;
      if (y12 < y02) y02 = y12 = (y02 + y12) / 2;
      node.x0 = x02;
      node.y0 = y02;
      node.x1 = x12;
      node.y1 = y12;
      if (node.children) {
        p = paddingStack[node.depth + 1] = paddingInner(node) / 2;
        x02 += paddingLeft(node) - p;
        y02 += paddingTop(node) - p;
        x12 -= paddingRight(node) - p;
        y12 -= paddingBottom(node) - p;
        if (x12 < x02) x02 = x12 = (x02 + x12) / 2;
        if (y12 < y02) y02 = y12 = (y02 + y12) / 2;
        tile(node, x02, y02, x12, y12);
      }
    }
    treemap.round = function(x3) {
      return arguments.length ? (round2 = !!x3, treemap) : round2;
    };
    treemap.size = function(x3) {
      return arguments.length ? (dx = +x3[0], dy = +x3[1], treemap) : [dx, dy];
    };
    treemap.tile = function(x3) {
      return arguments.length ? (tile = required(x3), treemap) : tile;
    };
    treemap.padding = function(x3) {
      return arguments.length ? treemap.paddingInner(x3).paddingOuter(x3) : treemap.paddingInner();
    };
    treemap.paddingInner = function(x3) {
      return arguments.length ? (paddingInner = typeof x3 === "function" ? x3 : constant10(+x3), treemap) : paddingInner;
    };
    treemap.paddingOuter = function(x3) {
      return arguments.length ? treemap.paddingTop(x3).paddingRight(x3).paddingBottom(x3).paddingLeft(x3) : treemap.paddingTop();
    };
    treemap.paddingTop = function(x3) {
      return arguments.length ? (paddingTop = typeof x3 === "function" ? x3 : constant10(+x3), treemap) : paddingTop;
    };
    treemap.paddingRight = function(x3) {
      return arguments.length ? (paddingRight = typeof x3 === "function" ? x3 : constant10(+x3), treemap) : paddingRight;
    };
    treemap.paddingBottom = function(x3) {
      return arguments.length ? (paddingBottom = typeof x3 === "function" ? x3 : constant10(+x3), treemap) : paddingBottom;
    };
    treemap.paddingLeft = function(x3) {
      return arguments.length ? (paddingLeft = typeof x3 === "function" ? x3 : constant10(+x3), treemap) : paddingLeft;
    };
    return treemap;
  }
  function binary(parent, x02, y02, x12, y12) {
    var nodes = parent.children, i, n = nodes.length, sum4, sums = new Array(n + 1);
    for (sums[0] = sum4 = i = 0; i < n; ++i) {
      sums[i + 1] = sum4 += nodes[i].value;
    }
    partition2(0, n, parent.value, x02, y02, x12, y12);
    function partition2(i2, j, value2, x03, y03, x13, y13) {
      if (i2 >= j - 1) {
        var node = nodes[i2];
        node.x0 = x03, node.y0 = y03;
        node.x1 = x13, node.y1 = y13;
        return;
      }
      var valueOffset = sums[i2], valueTarget = value2 / 2 + valueOffset, k2 = i2 + 1, hi = j - 1;
      while (k2 < hi) {
        var mid = k2 + hi >>> 1;
        if (sums[mid] < valueTarget) k2 = mid + 1;
        else hi = mid;
      }
      if (valueTarget - sums[k2 - 1] < sums[k2] - valueTarget && i2 + 1 < k2) --k2;
      var valueLeft = sums[k2] - valueOffset, valueRight = value2 - valueLeft;
      if (x13 - x03 > y13 - y03) {
        var xk = value2 ? (x03 * valueRight + x13 * valueLeft) / value2 : x13;
        partition2(i2, k2, valueLeft, x03, y03, xk, y13);
        partition2(k2, j, valueRight, xk, y03, x13, y13);
      } else {
        var yk = value2 ? (y03 * valueRight + y13 * valueLeft) / value2 : y13;
        partition2(i2, k2, valueLeft, x03, y03, x13, yk);
        partition2(k2, j, valueRight, x03, yk, x13, y13);
      }
    }
  }
  function sliceDice(parent, x02, y02, x12, y12) {
    (parent.depth & 1 ? treemapSlice : treemapDice)(parent, x02, y02, x12, y12);
  }
  var resquarify = (function custom11(ratio) {
    function resquarify2(parent, x02, y02, x12, y12) {
      if ((rows = parent._squarify) && rows.ratio === ratio) {
        var rows, row, nodes, i, j = -1, n, m3 = rows.length, value2 = parent.value;
        while (++j < m3) {
          row = rows[j], nodes = row.children;
          for (i = row.value = 0, n = nodes.length; i < n; ++i) row.value += nodes[i].value;
          if (row.dice) treemapDice(row, x02, y02, x12, value2 ? y02 += (y12 - y02) * row.value / value2 : y12);
          else treemapSlice(row, x02, y02, value2 ? x02 += (x12 - x02) * row.value / value2 : x12, y12);
          value2 -= row.value;
        }
      } else {
        parent._squarify = rows = squarifyRatio(ratio, parent, x02, y02, x12, y12);
        rows.ratio = ratio;
      }
    }
    resquarify2.ratio = function(x3) {
      return custom11((x3 = +x3) > 1 ? x3 : 1);
    };
    return resquarify2;
  })(phi);

  // node_modules/d3-polygon/dist/d3-polygon.mjs
  function area3(polygon) {
    var i = -1, n = polygon.length, a4, b = polygon[n - 1], area5 = 0;
    while (++i < n) {
      a4 = b;
      b = polygon[i];
      area5 += a4[1] * b[0] - a4[0] * b[1];
    }
    return area5 / 2;
  }
  function centroid2(polygon) {
    var i = -1, n = polygon.length, x3 = 0, y3 = 0, a4, b = polygon[n - 1], c5, k2 = 0;
    while (++i < n) {
      a4 = b;
      b = polygon[i];
      k2 += c5 = a4[0] * b[1] - b[0] * a4[1];
      x3 += (a4[0] + b[0]) * c5;
      y3 += (a4[1] + b[1]) * c5;
    }
    return k2 *= 3, [x3 / k2, y3 / k2];
  }
  function cross2(a4, b, c5) {
    return (b[0] - a4[0]) * (c5[1] - a4[1]) - (b[1] - a4[1]) * (c5[0] - a4[0]);
  }
  function lexicographicOrder(a4, b) {
    return a4[0] - b[0] || a4[1] - b[1];
  }
  function computeUpperHullIndexes(points) {
    const n = points.length, indexes2 = [0, 1];
    let size = 2, i;
    for (i = 2; i < n; ++i) {
      while (size > 1 && cross2(points[indexes2[size - 2]], points[indexes2[size - 1]], points[i]) <= 0) --size;
      indexes2[size++] = i;
    }
    return indexes2.slice(0, size);
  }
  function hull(points) {
    if ((n = points.length) < 3) return null;
    var i, n, sortedPoints = new Array(n), flippedPoints = new Array(n);
    for (i = 0; i < n; ++i) sortedPoints[i] = [+points[i][0], +points[i][1], i];
    sortedPoints.sort(lexicographicOrder);
    for (i = 0; i < n; ++i) flippedPoints[i] = [sortedPoints[i][0], -sortedPoints[i][1]];
    var upperIndexes = computeUpperHullIndexes(sortedPoints), lowerIndexes = computeUpperHullIndexes(flippedPoints);
    var skipLeft = lowerIndexes[0] === upperIndexes[0], skipRight = lowerIndexes[lowerIndexes.length - 1] === upperIndexes[upperIndexes.length - 1], hull2 = [];
    for (i = upperIndexes.length - 1; i >= 0; --i) hull2.push(points[sortedPoints[upperIndexes[i]][2]]);
    for (i = +skipLeft; i < lowerIndexes.length - skipRight; ++i) hull2.push(points[sortedPoints[lowerIndexes[i]][2]]);
    return hull2;
  }
  function contains3(polygon, point3) {
    var n = polygon.length, p = polygon[n - 1], x3 = point3[0], y3 = point3[1], x02 = p[0], y02 = p[1], x12, y12, inside = false;
    for (var i = 0; i < n; ++i) {
      p = polygon[i], x12 = p[0], y12 = p[1];
      if (y12 > y3 !== y02 > y3 && x3 < (x02 - x12) * (y3 - y12) / (y02 - y12) + x12) inside = !inside;
      x02 = x12, y02 = y12;
    }
    return inside;
  }
  function length3(polygon) {
    var i = -1, n = polygon.length, b = polygon[n - 1], xa, ya, xb = b[0], yb = b[1], perimeter = 0;
    while (++i < n) {
      xa = xb;
      ya = yb;
      b = polygon[i];
      xb = b[0];
      yb = b[1];
      xa -= xb;
      ya -= yb;
      perimeter += Math.hypot(xa, ya);
    }
    return perimeter;
  }

  // node_modules/d3-random/dist/d3-random.mjs
  var defaultSource2 = Math.random;
  var uniform = (function sourceRandomUniform(source) {
    function randomUniform(min4, max5) {
      min4 = min4 == null ? 0 : +min4;
      max5 = max5 == null ? 1 : +max5;
      if (arguments.length === 1) max5 = min4, min4 = 0;
      else max5 -= min4;
      return function() {
        return source() * max5 + min4;
      };
    }
    randomUniform.source = sourceRandomUniform;
    return randomUniform;
  })(defaultSource2);
  var int = (function sourceRandomInt(source) {
    function randomInt(min4, max5) {
      if (arguments.length < 2) max5 = min4, min4 = 0;
      min4 = Math.floor(min4);
      max5 = Math.floor(max5) - min4;
      return function() {
        return Math.floor(source() * max5 + min4);
      };
    }
    randomInt.source = sourceRandomInt;
    return randomInt;
  })(defaultSource2);
  var normal = (function sourceRandomNormal(source) {
    function randomNormal(mu, sigma) {
      var x3, r;
      mu = mu == null ? 0 : +mu;
      sigma = sigma == null ? 1 : +sigma;
      return function() {
        var y3;
        if (x3 != null) y3 = x3, x3 = null;
        else do {
          x3 = source() * 2 - 1;
          y3 = source() * 2 - 1;
          r = x3 * x3 + y3 * y3;
        } while (!r || r > 1);
        return mu + sigma * y3 * Math.sqrt(-2 * Math.log(r) / r);
      };
    }
    randomNormal.source = sourceRandomNormal;
    return randomNormal;
  })(defaultSource2);
  var logNormal = (function sourceRandomLogNormal(source) {
    var N = normal.source(source);
    function randomLogNormal() {
      var randomNormal = N.apply(this, arguments);
      return function() {
        return Math.exp(randomNormal());
      };
    }
    randomLogNormal.source = sourceRandomLogNormal;
    return randomLogNormal;
  })(defaultSource2);
  var irwinHall = (function sourceRandomIrwinHall(source) {
    function randomIrwinHall(n) {
      if ((n = +n) <= 0) return () => 0;
      return function() {
        for (var sum4 = 0, i = n; i > 1; --i) sum4 += source();
        return sum4 + i * source();
      };
    }
    randomIrwinHall.source = sourceRandomIrwinHall;
    return randomIrwinHall;
  })(defaultSource2);
  var bates = (function sourceRandomBates(source) {
    var I = irwinHall.source(source);
    function randomBates(n) {
      if ((n = +n) === 0) return source;
      var randomIrwinHall = I(n);
      return function() {
        return randomIrwinHall() / n;
      };
    }
    randomBates.source = sourceRandomBates;
    return randomBates;
  })(defaultSource2);
  var exponential2 = (function sourceRandomExponential(source) {
    function randomExponential(lambda) {
      return function() {
        return -Math.log1p(-source()) / lambda;
      };
    }
    randomExponential.source = sourceRandomExponential;
    return randomExponential;
  })(defaultSource2);
  var pareto = (function sourceRandomPareto(source) {
    function randomPareto(alpha) {
      if ((alpha = +alpha) < 0) throw new RangeError("invalid alpha");
      alpha = 1 / -alpha;
      return function() {
        return Math.pow(1 - source(), alpha);
      };
    }
    randomPareto.source = sourceRandomPareto;
    return randomPareto;
  })(defaultSource2);
  var bernoulli = (function sourceRandomBernoulli(source) {
    function randomBernoulli(p) {
      if ((p = +p) < 0 || p > 1) throw new RangeError("invalid p");
      return function() {
        return Math.floor(source() + p);
      };
    }
    randomBernoulli.source = sourceRandomBernoulli;
    return randomBernoulli;
  })(defaultSource2);
  var geometric = (function sourceRandomGeometric(source) {
    function randomGeometric(p) {
      if ((p = +p) < 0 || p > 1) throw new RangeError("invalid p");
      if (p === 0) return () => Infinity;
      if (p === 1) return () => 1;
      p = Math.log1p(-p);
      return function() {
        return 1 + Math.floor(Math.log1p(-source()) / p);
      };
    }
    randomGeometric.source = sourceRandomGeometric;
    return randomGeometric;
  })(defaultSource2);
  var gamma2 = (function sourceRandomGamma(source) {
    var randomNormal = normal.source(source)();
    function randomGamma(k2, theta) {
      if ((k2 = +k2) < 0) throw new RangeError("invalid k");
      if (k2 === 0) return () => 0;
      theta = theta == null ? 1 : +theta;
      if (k2 === 1) return () => -Math.log1p(-source()) * theta;
      var d = (k2 < 1 ? k2 + 1 : k2) - 1 / 3, c5 = 1 / (3 * Math.sqrt(d)), multiplier = k2 < 1 ? () => Math.pow(source(), 1 / k2) : () => 1;
      return function() {
        do {
          do {
            var x3 = randomNormal(), v = 1 + c5 * x3;
          } while (v <= 0);
          v *= v * v;
          var u2 = 1 - source();
        } while (u2 >= 1 - 0.0331 * x3 * x3 * x3 * x3 && Math.log(u2) >= 0.5 * x3 * x3 + d * (1 - v + Math.log(v)));
        return d * v * multiplier() * theta;
      };
    }
    randomGamma.source = sourceRandomGamma;
    return randomGamma;
  })(defaultSource2);
  var beta = (function sourceRandomBeta(source) {
    var G = gamma2.source(source);
    function randomBeta(alpha, beta2) {
      var X3 = G(alpha), Y3 = G(beta2);
      return function() {
        var x3 = X3();
        return x3 === 0 ? 0 : x3 / (x3 + Y3());
      };
    }
    randomBeta.source = sourceRandomBeta;
    return randomBeta;
  })(defaultSource2);
  var binomial = (function sourceRandomBinomial(source) {
    var G = geometric.source(source), B3 = beta.source(source);
    function randomBinomial(n, p) {
      n = +n;
      if ((p = +p) >= 1) return () => n;
      if (p <= 0) return () => 0;
      return function() {
        var acc = 0, nn = n, pp = p;
        while (nn * pp > 16 && nn * (1 - pp) > 16) {
          var i = Math.floor((nn + 1) * pp), y3 = B3(i, nn - i + 1)();
          if (y3 <= pp) {
            acc += i;
            nn -= i;
            pp = (pp - y3) / (1 - y3);
          } else {
            nn = i - 1;
            pp /= y3;
          }
        }
        var sign3 = pp < 0.5, pFinal = sign3 ? pp : 1 - pp, g = G(pFinal);
        for (var s2 = g(), k2 = 0; s2 <= nn; ++k2) s2 += g();
        return acc + (sign3 ? k2 : nn - k2);
      };
    }
    randomBinomial.source = sourceRandomBinomial;
    return randomBinomial;
  })(defaultSource2);
  var weibull = (function sourceRandomWeibull(source) {
    function randomWeibull(k2, a4, b) {
      var outerFunc;
      if ((k2 = +k2) === 0) {
        outerFunc = (x3) => -Math.log(x3);
      } else {
        k2 = 1 / k2;
        outerFunc = (x3) => Math.pow(x3, k2);
      }
      a4 = a4 == null ? 0 : +a4;
      b = b == null ? 1 : +b;
      return function() {
        return a4 + b * outerFunc(-Math.log1p(-source()));
      };
    }
    randomWeibull.source = sourceRandomWeibull;
    return randomWeibull;
  })(defaultSource2);
  var cauchy = (function sourceRandomCauchy(source) {
    function randomCauchy(a4, b) {
      a4 = a4 == null ? 0 : +a4;
      b = b == null ? 1 : +b;
      return function() {
        return a4 + b * Math.tan(Math.PI * source());
      };
    }
    randomCauchy.source = sourceRandomCauchy;
    return randomCauchy;
  })(defaultSource2);
  var logistic = (function sourceRandomLogistic(source) {
    function randomLogistic(a4, b) {
      a4 = a4 == null ? 0 : +a4;
      b = b == null ? 1 : +b;
      return function() {
        var u2 = source();
        return a4 + b * Math.log(u2 / (1 - u2));
      };
    }
    randomLogistic.source = sourceRandomLogistic;
    return randomLogistic;
  })(defaultSource2);
  var poisson = (function sourceRandomPoisson(source) {
    var G = gamma2.source(source), B3 = binomial.source(source);
    function randomPoisson(lambda) {
      return function() {
        var acc = 0, l = lambda;
        while (l > 16) {
          var n = Math.floor(0.875 * l), t = G(n)();
          if (t > l) return acc + B3(n - 1, l / t)();
          acc += n;
          l -= t;
        }
        for (var s2 = -Math.log1p(-source()), k2 = 0; s2 <= l; ++k2) s2 -= Math.log1p(-source());
        return acc + k2;
      };
    }
    randomPoisson.source = sourceRandomPoisson;
    return randomPoisson;
  })(defaultSource2);
  var mul = 1664525;
  var inc = 1013904223;
  var eps = 1 / 4294967296;
  function lcg3(seed = Math.random()) {
    let state = (0 <= seed && seed < 1 ? seed / eps : Math.abs(seed)) | 0;
    return () => (state = mul * state + inc | 0, eps * (state >>> 0));
  }

  // node_modules/d3-time/dist/d3-time.mjs
  var t02 = /* @__PURE__ */ new Date();
  var t12 = /* @__PURE__ */ new Date();
  function timeInterval(floori, offseti, count3, field) {
    function interval2(date3) {
      return floori(date3 = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+date3)), date3;
    }
    interval2.floor = (date3) => {
      return floori(date3 = /* @__PURE__ */ new Date(+date3)), date3;
    };
    interval2.ceil = (date3) => {
      return floori(date3 = new Date(date3 - 1)), offseti(date3, 1), floori(date3), date3;
    };
    interval2.round = (date3) => {
      const d0 = interval2(date3), d1 = interval2.ceil(date3);
      return date3 - d0 < d1 - date3 ? d0 : d1;
    };
    interval2.offset = (date3, step2) => {
      return offseti(date3 = /* @__PURE__ */ new Date(+date3), step2 == null ? 1 : Math.floor(step2)), date3;
    };
    interval2.range = (start2, stop, step2) => {
      const range4 = [];
      start2 = interval2.ceil(start2);
      step2 = step2 == null ? 1 : Math.floor(step2);
      if (!(start2 < stop) || !(step2 > 0)) return range4;
      let previous;
      do
        range4.push(previous = /* @__PURE__ */ new Date(+start2)), offseti(start2, step2), floori(start2);
      while (previous < start2 && start2 < stop);
      return range4;
    };
    interval2.filter = (test) => {
      return timeInterval((date3) => {
        if (date3 >= date3) while (floori(date3), !test(date3)) date3.setTime(date3 - 1);
      }, (date3, step2) => {
        if (date3 >= date3) {
          if (step2 < 0) while (++step2 <= 0) {
            while (offseti(date3, -1), !test(date3)) {
            }
          }
          else while (--step2 >= 0) {
            while (offseti(date3, 1), !test(date3)) {
            }
          }
        }
      });
    };
    if (count3) {
      interval2.count = (start2, end) => {
        t02.setTime(+start2), t12.setTime(+end);
        floori(t02), floori(t12);
        return Math.floor(count3(t02, t12));
      };
      interval2.every = (step2) => {
        step2 = Math.floor(step2);
        return !isFinite(step2) || !(step2 > 0) ? null : !(step2 > 1) ? interval2 : interval2.filter(field ? (d) => field(d) % step2 === 0 : (d) => interval2.count(0, d) % step2 === 0);
      };
    }
    return interval2;
  }
  var millisecond = timeInterval(() => {
  }, (date3, step2) => {
    date3.setTime(+date3 + step2);
  }, (start2, end) => {
    return end - start2;
  });
  millisecond.every = (k2) => {
    k2 = Math.floor(k2);
    if (!isFinite(k2) || !(k2 > 0)) return null;
    if (!(k2 > 1)) return millisecond;
    return timeInterval((date3) => {
      date3.setTime(Math.floor(date3 / k2) * k2);
    }, (date3, step2) => {
      date3.setTime(+date3 + step2 * k2);
    }, (start2, end) => {
      return (end - start2) / k2;
    });
  };
  var milliseconds = millisecond.range;
  var durationSecond = 1e3;
  var durationMinute = durationSecond * 60;
  var durationHour = durationMinute * 60;
  var durationDay = durationHour * 24;
  var durationWeek = durationDay * 7;
  var durationMonth = durationDay * 30;
  var durationYear = durationDay * 365;
  var second = timeInterval((date3) => {
    date3.setTime(date3 - date3.getMilliseconds());
  }, (date3, step2) => {
    date3.setTime(+date3 + step2 * durationSecond);
  }, (start2, end) => {
    return (end - start2) / durationSecond;
  }, (date3) => {
    return date3.getUTCSeconds();
  });
  var seconds = second.range;
  var timeMinute = timeInterval((date3) => {
    date3.setTime(date3 - date3.getMilliseconds() - date3.getSeconds() * durationSecond);
  }, (date3, step2) => {
    date3.setTime(+date3 + step2 * durationMinute);
  }, (start2, end) => {
    return (end - start2) / durationMinute;
  }, (date3) => {
    return date3.getMinutes();
  });
  var timeMinutes = timeMinute.range;
  var utcMinute = timeInterval((date3) => {
    date3.setUTCSeconds(0, 0);
  }, (date3, step2) => {
    date3.setTime(+date3 + step2 * durationMinute);
  }, (start2, end) => {
    return (end - start2) / durationMinute;
  }, (date3) => {
    return date3.getUTCMinutes();
  });
  var utcMinutes = utcMinute.range;
  var timeHour = timeInterval((date3) => {
    date3.setTime(date3 - date3.getMilliseconds() - date3.getSeconds() * durationSecond - date3.getMinutes() * durationMinute);
  }, (date3, step2) => {
    date3.setTime(+date3 + step2 * durationHour);
  }, (start2, end) => {
    return (end - start2) / durationHour;
  }, (date3) => {
    return date3.getHours();
  });
  var timeHours = timeHour.range;
  var utcHour = timeInterval((date3) => {
    date3.setUTCMinutes(0, 0, 0);
  }, (date3, step2) => {
    date3.setTime(+date3 + step2 * durationHour);
  }, (start2, end) => {
    return (end - start2) / durationHour;
  }, (date3) => {
    return date3.getUTCHours();
  });
  var utcHours = utcHour.range;
  var timeDay = timeInterval(
    (date3) => date3.setHours(0, 0, 0, 0),
    (date3, step2) => date3.setDate(date3.getDate() + step2),
    (start2, end) => (end - start2 - (end.getTimezoneOffset() - start2.getTimezoneOffset()) * durationMinute) / durationDay,
    (date3) => date3.getDate() - 1
  );
  var timeDays = timeDay.range;
  var utcDay = timeInterval((date3) => {
    date3.setUTCHours(0, 0, 0, 0);
  }, (date3, step2) => {
    date3.setUTCDate(date3.getUTCDate() + step2);
  }, (start2, end) => {
    return (end - start2) / durationDay;
  }, (date3) => {
    return date3.getUTCDate() - 1;
  });
  var utcDays = utcDay.range;
  var unixDay = timeInterval((date3) => {
    date3.setUTCHours(0, 0, 0, 0);
  }, (date3, step2) => {
    date3.setUTCDate(date3.getUTCDate() + step2);
  }, (start2, end) => {
    return (end - start2) / durationDay;
  }, (date3) => {
    return Math.floor(date3 / durationDay);
  });
  var unixDays = unixDay.range;
  function timeWeekday(i) {
    return timeInterval((date3) => {
      date3.setDate(date3.getDate() - (date3.getDay() + 7 - i) % 7);
      date3.setHours(0, 0, 0, 0);
    }, (date3, step2) => {
      date3.setDate(date3.getDate() + step2 * 7);
    }, (start2, end) => {
      return (end - start2 - (end.getTimezoneOffset() - start2.getTimezoneOffset()) * durationMinute) / durationWeek;
    });
  }
  var timeSunday = timeWeekday(0);
  var timeMonday = timeWeekday(1);
  var timeTuesday = timeWeekday(2);
  var timeWednesday = timeWeekday(3);
  var timeThursday = timeWeekday(4);
  var timeFriday = timeWeekday(5);
  var timeSaturday = timeWeekday(6);
  var timeSundays = timeSunday.range;
  var timeMondays = timeMonday.range;
  var timeTuesdays = timeTuesday.range;
  var timeWednesdays = timeWednesday.range;
  var timeThursdays = timeThursday.range;
  var timeFridays = timeFriday.range;
  var timeSaturdays = timeSaturday.range;
  function utcWeekday(i) {
    return timeInterval((date3) => {
      date3.setUTCDate(date3.getUTCDate() - (date3.getUTCDay() + 7 - i) % 7);
      date3.setUTCHours(0, 0, 0, 0);
    }, (date3, step2) => {
      date3.setUTCDate(date3.getUTCDate() + step2 * 7);
    }, (start2, end) => {
      return (end - start2) / durationWeek;
    });
  }
  var utcSunday = utcWeekday(0);
  var utcMonday = utcWeekday(1);
  var utcTuesday = utcWeekday(2);
  var utcWednesday = utcWeekday(3);
  var utcThursday = utcWeekday(4);
  var utcFriday = utcWeekday(5);
  var utcSaturday = utcWeekday(6);
  var utcSundays = utcSunday.range;
  var utcMondays = utcMonday.range;
  var utcTuesdays = utcTuesday.range;
  var utcWednesdays = utcWednesday.range;
  var utcThursdays = utcThursday.range;
  var utcFridays = utcFriday.range;
  var utcSaturdays = utcSaturday.range;
  var timeMonth = timeInterval((date3) => {
    date3.setDate(1);
    date3.setHours(0, 0, 0, 0);
  }, (date3, step2) => {
    date3.setMonth(date3.getMonth() + step2);
  }, (start2, end) => {
    return end.getMonth() - start2.getMonth() + (end.getFullYear() - start2.getFullYear()) * 12;
  }, (date3) => {
    return date3.getMonth();
  });
  var timeMonths = timeMonth.range;
  var utcMonth = timeInterval((date3) => {
    date3.setUTCDate(1);
    date3.setUTCHours(0, 0, 0, 0);
  }, (date3, step2) => {
    date3.setUTCMonth(date3.getUTCMonth() + step2);
  }, (start2, end) => {
    return end.getUTCMonth() - start2.getUTCMonth() + (end.getUTCFullYear() - start2.getUTCFullYear()) * 12;
  }, (date3) => {
    return date3.getUTCMonth();
  });
  var utcMonths = utcMonth.range;
  var timeYear = timeInterval((date3) => {
    date3.setMonth(0, 1);
    date3.setHours(0, 0, 0, 0);
  }, (date3, step2) => {
    date3.setFullYear(date3.getFullYear() + step2);
  }, (start2, end) => {
    return end.getFullYear() - start2.getFullYear();
  }, (date3) => {
    return date3.getFullYear();
  });
  timeYear.every = (k2) => {
    return !isFinite(k2 = Math.floor(k2)) || !(k2 > 0) ? null : timeInterval((date3) => {
      date3.setFullYear(Math.floor(date3.getFullYear() / k2) * k2);
      date3.setMonth(0, 1);
      date3.setHours(0, 0, 0, 0);
    }, (date3, step2) => {
      date3.setFullYear(date3.getFullYear() + step2 * k2);
    });
  };
  var timeYears = timeYear.range;
  var utcYear = timeInterval((date3) => {
    date3.setUTCMonth(0, 1);
    date3.setUTCHours(0, 0, 0, 0);
  }, (date3, step2) => {
    date3.setUTCFullYear(date3.getUTCFullYear() + step2);
  }, (start2, end) => {
    return end.getUTCFullYear() - start2.getUTCFullYear();
  }, (date3) => {
    return date3.getUTCFullYear();
  });
  utcYear.every = (k2) => {
    return !isFinite(k2 = Math.floor(k2)) || !(k2 > 0) ? null : timeInterval((date3) => {
      date3.setUTCFullYear(Math.floor(date3.getUTCFullYear() / k2) * k2);
      date3.setUTCMonth(0, 1);
      date3.setUTCHours(0, 0, 0, 0);
    }, (date3, step2) => {
      date3.setUTCFullYear(date3.getUTCFullYear() + step2 * k2);
    });
  };
  var utcYears = utcYear.range;
  function ticker(year, month, week, day, hour, minute) {
    const tickIntervals = [
      [second, 1, durationSecond],
      [second, 5, 5 * durationSecond],
      [second, 15, 15 * durationSecond],
      [second, 30, 30 * durationSecond],
      [minute, 1, durationMinute],
      [minute, 5, 5 * durationMinute],
      [minute, 15, 15 * durationMinute],
      [minute, 30, 30 * durationMinute],
      [hour, 1, durationHour],
      [hour, 3, 3 * durationHour],
      [hour, 6, 6 * durationHour],
      [hour, 12, 12 * durationHour],
      [day, 1, durationDay],
      [day, 2, 2 * durationDay],
      [week, 1, durationWeek],
      [month, 1, durationMonth],
      [month, 3, 3 * durationMonth],
      [year, 1, durationYear]
    ];
    function ticks2(start2, stop, count3) {
      const reverse3 = stop < start2;
      if (reverse3) [start2, stop] = [stop, start2];
      const interval2 = count3 && typeof count3.range === "function" ? count3 : tickInterval(start2, stop, count3);
      const ticks3 = interval2 ? interval2.range(start2, +stop + 1) : [];
      return reverse3 ? ticks3.reverse() : ticks3;
    }
    function tickInterval(start2, stop, count3) {
      const target = Math.abs(stop - start2) / count3;
      const i = bisector(([, , step3]) => step3).right(tickIntervals, target);
      if (i === tickIntervals.length) return year.every(tickStep(start2 / durationYear, stop / durationYear, count3));
      if (i === 0) return millisecond.every(Math.max(tickStep(start2, stop, count3), 1));
      const [t, step2] = tickIntervals[target / tickIntervals[i - 1][2] < tickIntervals[i][2] / target ? i - 1 : i];
      return t.every(step2);
    }
    return [ticks2, tickInterval];
  }
  var [utcTicks, utcTickInterval] = ticker(utcYear, utcMonth, utcSunday, unixDay, utcHour, utcMinute);
  var [timeTicks, timeTickInterval] = ticker(timeYear, timeMonth, timeSunday, timeDay, timeHour, timeMinute);

  // node_modules/d3-time-format/dist/d3-time-format.mjs
  function localDate(d) {
    if (0 <= d.y && d.y < 100) {
      var date3 = new Date(-1, d.m, d.d, d.H, d.M, d.S, d.L);
      date3.setFullYear(d.y);
      return date3;
    }
    return new Date(d.y, d.m, d.d, d.H, d.M, d.S, d.L);
  }
  function utcDate(d) {
    if (0 <= d.y && d.y < 100) {
      var date3 = new Date(Date.UTC(-1, d.m, d.d, d.H, d.M, d.S, d.L));
      date3.setUTCFullYear(d.y);
      return date3;
    }
    return new Date(Date.UTC(d.y, d.m, d.d, d.H, d.M, d.S, d.L));
  }
  function newDate(y3, m3, d) {
    return { y: y3, m: m3, d, H: 0, M: 0, S: 0, L: 0 };
  }
  function formatLocale2(locale3) {
    var locale_dateTime = locale3.dateTime, locale_date = locale3.date, locale_time = locale3.time, locale_periods = locale3.periods, locale_weekdays = locale3.days, locale_shortWeekdays = locale3.shortDays, locale_months = locale3.months, locale_shortMonths = locale3.shortMonths;
    var periodRe = formatRe(locale_periods), periodLookup = formatLookup(locale_periods), weekdayRe = formatRe(locale_weekdays), weekdayLookup = formatLookup(locale_weekdays), shortWeekdayRe = formatRe(locale_shortWeekdays), shortWeekdayLookup = formatLookup(locale_shortWeekdays), monthRe = formatRe(locale_months), monthLookup = formatLookup(locale_months), shortMonthRe = formatRe(locale_shortMonths), shortMonthLookup = formatLookup(locale_shortMonths);
    var formats = {
      "a": formatShortWeekday,
      "A": formatWeekday,
      "b": formatShortMonth,
      "B": formatMonth,
      "c": null,
      "d": formatDayOfMonth,
      "e": formatDayOfMonth,
      "f": formatMicroseconds,
      "g": formatYearISO,
      "G": formatFullYearISO,
      "H": formatHour24,
      "I": formatHour12,
      "j": formatDayOfYear,
      "L": formatMilliseconds,
      "m": formatMonthNumber,
      "M": formatMinutes,
      "p": formatPeriod,
      "q": formatQuarter,
      "Q": formatUnixTimestamp,
      "s": formatUnixTimestampSeconds,
      "S": formatSeconds,
      "u": formatWeekdayNumberMonday,
      "U": formatWeekNumberSunday,
      "V": formatWeekNumberISO,
      "w": formatWeekdayNumberSunday,
      "W": formatWeekNumberMonday,
      "x": null,
      "X": null,
      "y": formatYear2,
      "Y": formatFullYear,
      "Z": formatZone,
      "%": formatLiteralPercent
    };
    var utcFormats = {
      "a": formatUTCShortWeekday,
      "A": formatUTCWeekday,
      "b": formatUTCShortMonth,
      "B": formatUTCMonth,
      "c": null,
      "d": formatUTCDayOfMonth,
      "e": formatUTCDayOfMonth,
      "f": formatUTCMicroseconds,
      "g": formatUTCYearISO,
      "G": formatUTCFullYearISO,
      "H": formatUTCHour24,
      "I": formatUTCHour12,
      "j": formatUTCDayOfYear,
      "L": formatUTCMilliseconds,
      "m": formatUTCMonthNumber,
      "M": formatUTCMinutes,
      "p": formatUTCPeriod,
      "q": formatUTCQuarter,
      "Q": formatUnixTimestamp,
      "s": formatUnixTimestampSeconds,
      "S": formatUTCSeconds,
      "u": formatUTCWeekdayNumberMonday,
      "U": formatUTCWeekNumberSunday,
      "V": formatUTCWeekNumberISO,
      "w": formatUTCWeekdayNumberSunday,
      "W": formatUTCWeekNumberMonday,
      "x": null,
      "X": null,
      "y": formatUTCYear,
      "Y": formatUTCFullYear,
      "Z": formatUTCZone,
      "%": formatLiteralPercent
    };
    var parses = {
      "a": parseShortWeekday,
      "A": parseWeekday,
      "b": parseShortMonth,
      "B": parseMonth,
      "c": parseLocaleDateTime,
      "d": parseDayOfMonth,
      "e": parseDayOfMonth,
      "f": parseMicroseconds,
      "g": parseYear,
      "G": parseFullYear,
      "H": parseHour24,
      "I": parseHour24,
      "j": parseDayOfYear,
      "L": parseMilliseconds,
      "m": parseMonthNumber,
      "M": parseMinutes,
      "p": parsePeriod,
      "q": parseQuarter,
      "Q": parseUnixTimestamp,
      "s": parseUnixTimestampSeconds,
      "S": parseSeconds,
      "u": parseWeekdayNumberMonday,
      "U": parseWeekNumberSunday,
      "V": parseWeekNumberISO,
      "w": parseWeekdayNumberSunday,
      "W": parseWeekNumberMonday,
      "x": parseLocaleDate,
      "X": parseLocaleTime,
      "y": parseYear,
      "Y": parseFullYear,
      "Z": parseZone,
      "%": parseLiteralPercent
    };
    formats.x = newFormat(locale_date, formats);
    formats.X = newFormat(locale_time, formats);
    formats.c = newFormat(locale_dateTime, formats);
    utcFormats.x = newFormat(locale_date, utcFormats);
    utcFormats.X = newFormat(locale_time, utcFormats);
    utcFormats.c = newFormat(locale_dateTime, utcFormats);
    function newFormat(specifier, formats2) {
      return function(date3) {
        var string2 = [], i = -1, j = 0, n = specifier.length, c5, pad3, format2;
        if (!(date3 instanceof Date)) date3 = /* @__PURE__ */ new Date(+date3);
        while (++i < n) {
          if (specifier.charCodeAt(i) === 37) {
            string2.push(specifier.slice(j, i));
            if ((pad3 = pads[c5 = specifier.charAt(++i)]) != null) c5 = specifier.charAt(++i);
            else pad3 = c5 === "e" ? " " : "0";
            if (format2 = formats2[c5]) c5 = format2(date3, pad3);
            string2.push(c5);
            j = i + 1;
          }
        }
        string2.push(specifier.slice(j, i));
        return string2.join("");
      };
    }
    function newParse(specifier, Z) {
      return function(string2) {
        var d = newDate(1900, void 0, 1), i = parseSpecifier(d, specifier, string2 += "", 0), week, day;
        if (i != string2.length) return null;
        if ("Q" in d) return new Date(d.Q);
        if ("s" in d) return new Date(d.s * 1e3 + ("L" in d ? d.L : 0));
        if (Z && !("Z" in d)) d.Z = 0;
        if ("p" in d) d.H = d.H % 12 + d.p * 12;
        if (d.m === void 0) d.m = "q" in d ? d.q : 0;
        if ("V" in d) {
          if (d.V < 1 || d.V > 53) return null;
          if (!("w" in d)) d.w = 1;
          if ("Z" in d) {
            week = utcDate(newDate(d.y, 0, 1)), day = week.getUTCDay();
            week = day > 4 || day === 0 ? utcMonday.ceil(week) : utcMonday(week);
            week = utcDay.offset(week, (d.V - 1) * 7);
            d.y = week.getUTCFullYear();
            d.m = week.getUTCMonth();
            d.d = week.getUTCDate() + (d.w + 6) % 7;
          } else {
            week = localDate(newDate(d.y, 0, 1)), day = week.getDay();
            week = day > 4 || day === 0 ? timeMonday.ceil(week) : timeMonday(week);
            week = timeDay.offset(week, (d.V - 1) * 7);
            d.y = week.getFullYear();
            d.m = week.getMonth();
            d.d = week.getDate() + (d.w + 6) % 7;
          }
        } else if ("W" in d || "U" in d) {
          if (!("w" in d)) d.w = "u" in d ? d.u % 7 : "W" in d ? 1 : 0;
          day = "Z" in d ? utcDate(newDate(d.y, 0, 1)).getUTCDay() : localDate(newDate(d.y, 0, 1)).getDay();
          d.m = 0;
          d.d = "W" in d ? (d.w + 6) % 7 + d.W * 7 - (day + 5) % 7 : d.w + d.U * 7 - (day + 6) % 7;
        }
        if ("Z" in d) {
          d.H += d.Z / 100 | 0;
          d.M += d.Z % 100;
          return utcDate(d);
        }
        return localDate(d);
      };
    }
    function parseSpecifier(d, specifier, string2, j) {
      var i = 0, n = specifier.length, m3 = string2.length, c5, parse;
      while (i < n) {
        if (j >= m3) return -1;
        c5 = specifier.charCodeAt(i++);
        if (c5 === 37) {
          c5 = specifier.charAt(i++);
          parse = parses[c5 in pads ? specifier.charAt(i++) : c5];
          if (!parse || (j = parse(d, string2, j)) < 0) return -1;
        } else if (c5 != string2.charCodeAt(j++)) {
          return -1;
        }
      }
      return j;
    }
    function parsePeriod(d, string2, i) {
      var n = periodRe.exec(string2.slice(i));
      return n ? (d.p = periodLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
    }
    function parseShortWeekday(d, string2, i) {
      var n = shortWeekdayRe.exec(string2.slice(i));
      return n ? (d.w = shortWeekdayLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
    }
    function parseWeekday(d, string2, i) {
      var n = weekdayRe.exec(string2.slice(i));
      return n ? (d.w = weekdayLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
    }
    function parseShortMonth(d, string2, i) {
      var n = shortMonthRe.exec(string2.slice(i));
      return n ? (d.m = shortMonthLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
    }
    function parseMonth(d, string2, i) {
      var n = monthRe.exec(string2.slice(i));
      return n ? (d.m = monthLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
    }
    function parseLocaleDateTime(d, string2, i) {
      return parseSpecifier(d, locale_dateTime, string2, i);
    }
    function parseLocaleDate(d, string2, i) {
      return parseSpecifier(d, locale_date, string2, i);
    }
    function parseLocaleTime(d, string2, i) {
      return parseSpecifier(d, locale_time, string2, i);
    }
    function formatShortWeekday(d) {
      return locale_shortWeekdays[d.getDay()];
    }
    function formatWeekday(d) {
      return locale_weekdays[d.getDay()];
    }
    function formatShortMonth(d) {
      return locale_shortMonths[d.getMonth()];
    }
    function formatMonth(d) {
      return locale_months[d.getMonth()];
    }
    function formatPeriod(d) {
      return locale_periods[+(d.getHours() >= 12)];
    }
    function formatQuarter(d) {
      return 1 + ~~(d.getMonth() / 3);
    }
    function formatUTCShortWeekday(d) {
      return locale_shortWeekdays[d.getUTCDay()];
    }
    function formatUTCWeekday(d) {
      return locale_weekdays[d.getUTCDay()];
    }
    function formatUTCShortMonth(d) {
      return locale_shortMonths[d.getUTCMonth()];
    }
    function formatUTCMonth(d) {
      return locale_months[d.getUTCMonth()];
    }
    function formatUTCPeriod(d) {
      return locale_periods[+(d.getUTCHours() >= 12)];
    }
    function formatUTCQuarter(d) {
      return 1 + ~~(d.getUTCMonth() / 3);
    }
    return {
      format: function(specifier) {
        var f = newFormat(specifier += "", formats);
        f.toString = function() {
          return specifier;
        };
        return f;
      },
      parse: function(specifier) {
        var p = newParse(specifier += "", false);
        p.toString = function() {
          return specifier;
        };
        return p;
      },
      utcFormat: function(specifier) {
        var f = newFormat(specifier += "", utcFormats);
        f.toString = function() {
          return specifier;
        };
        return f;
      },
      utcParse: function(specifier) {
        var p = newParse(specifier += "", true);
        p.toString = function() {
          return specifier;
        };
        return p;
      }
    };
  }
  var pads = { "-": "", "_": " ", "0": "0" };
  var numberRe = /^\s*\d+/;
  var percentRe = /^%/;
  var requoteRe = /[\\^$*+?|[\]().{}]/g;
  function pad2(value2, fill, width2) {
    var sign3 = value2 < 0 ? "-" : "", string2 = (sign3 ? -value2 : value2) + "", length4 = string2.length;
    return sign3 + (length4 < width2 ? new Array(width2 - length4 + 1).join(fill) + string2 : string2);
  }
  function requote(s2) {
    return s2.replace(requoteRe, "\\$&");
  }
  function formatRe(names) {
    return new RegExp("^(?:" + names.map(requote).join("|") + ")", "i");
  }
  function formatLookup(names) {
    return new Map(names.map((name, i) => [name.toLowerCase(), i]));
  }
  function parseWeekdayNumberSunday(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 1));
    return n ? (d.w = +n[0], i + n[0].length) : -1;
  }
  function parseWeekdayNumberMonday(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 1));
    return n ? (d.u = +n[0], i + n[0].length) : -1;
  }
  function parseWeekNumberSunday(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 2));
    return n ? (d.U = +n[0], i + n[0].length) : -1;
  }
  function parseWeekNumberISO(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 2));
    return n ? (d.V = +n[0], i + n[0].length) : -1;
  }
  function parseWeekNumberMonday(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 2));
    return n ? (d.W = +n[0], i + n[0].length) : -1;
  }
  function parseFullYear(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 4));
    return n ? (d.y = +n[0], i + n[0].length) : -1;
  }
  function parseYear(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 2));
    return n ? (d.y = +n[0] + (+n[0] > 68 ? 1900 : 2e3), i + n[0].length) : -1;
  }
  function parseZone(d, string2, i) {
    var n = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(string2.slice(i, i + 6));
    return n ? (d.Z = n[1] ? 0 : -(n[2] + (n[3] || "00")), i + n[0].length) : -1;
  }
  function parseQuarter(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 1));
    return n ? (d.q = n[0] * 3 - 3, i + n[0].length) : -1;
  }
  function parseMonthNumber(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 2));
    return n ? (d.m = n[0] - 1, i + n[0].length) : -1;
  }
  function parseDayOfMonth(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 2));
    return n ? (d.d = +n[0], i + n[0].length) : -1;
  }
  function parseDayOfYear(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 3));
    return n ? (d.m = 0, d.d = +n[0], i + n[0].length) : -1;
  }
  function parseHour24(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 2));
    return n ? (d.H = +n[0], i + n[0].length) : -1;
  }
  function parseMinutes(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 2));
    return n ? (d.M = +n[0], i + n[0].length) : -1;
  }
  function parseSeconds(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 2));
    return n ? (d.S = +n[0], i + n[0].length) : -1;
  }
  function parseMilliseconds(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 3));
    return n ? (d.L = +n[0], i + n[0].length) : -1;
  }
  function parseMicroseconds(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 6));
    return n ? (d.L = Math.floor(n[0] / 1e3), i + n[0].length) : -1;
  }
  function parseLiteralPercent(d, string2, i) {
    var n = percentRe.exec(string2.slice(i, i + 1));
    return n ? i + n[0].length : -1;
  }
  function parseUnixTimestamp(d, string2, i) {
    var n = numberRe.exec(string2.slice(i));
    return n ? (d.Q = +n[0], i + n[0].length) : -1;
  }
  function parseUnixTimestampSeconds(d, string2, i) {
    var n = numberRe.exec(string2.slice(i));
    return n ? (d.s = +n[0], i + n[0].length) : -1;
  }
  function formatDayOfMonth(d, p) {
    return pad2(d.getDate(), p, 2);
  }
  function formatHour24(d, p) {
    return pad2(d.getHours(), p, 2);
  }
  function formatHour12(d, p) {
    return pad2(d.getHours() % 12 || 12, p, 2);
  }
  function formatDayOfYear(d, p) {
    return pad2(1 + timeDay.count(timeYear(d), d), p, 3);
  }
  function formatMilliseconds(d, p) {
    return pad2(d.getMilliseconds(), p, 3);
  }
  function formatMicroseconds(d, p) {
    return formatMilliseconds(d, p) + "000";
  }
  function formatMonthNumber(d, p) {
    return pad2(d.getMonth() + 1, p, 2);
  }
  function formatMinutes(d, p) {
    return pad2(d.getMinutes(), p, 2);
  }
  function formatSeconds(d, p) {
    return pad2(d.getSeconds(), p, 2);
  }
  function formatWeekdayNumberMonday(d) {
    var day = d.getDay();
    return day === 0 ? 7 : day;
  }
  function formatWeekNumberSunday(d, p) {
    return pad2(timeSunday.count(timeYear(d) - 1, d), p, 2);
  }
  function dISO(d) {
    var day = d.getDay();
    return day >= 4 || day === 0 ? timeThursday(d) : timeThursday.ceil(d);
  }
  function formatWeekNumberISO(d, p) {
    d = dISO(d);
    return pad2(timeThursday.count(timeYear(d), d) + (timeYear(d).getDay() === 4), p, 2);
  }
  function formatWeekdayNumberSunday(d) {
    return d.getDay();
  }
  function formatWeekNumberMonday(d, p) {
    return pad2(timeMonday.count(timeYear(d) - 1, d), p, 2);
  }
  function formatYear2(d, p) {
    return pad2(d.getFullYear() % 100, p, 2);
  }
  function formatYearISO(d, p) {
    d = dISO(d);
    return pad2(d.getFullYear() % 100, p, 2);
  }
  function formatFullYear(d, p) {
    return pad2(d.getFullYear() % 1e4, p, 4);
  }
  function formatFullYearISO(d, p) {
    var day = d.getDay();
    d = day >= 4 || day === 0 ? timeThursday(d) : timeThursday.ceil(d);
    return pad2(d.getFullYear() % 1e4, p, 4);
  }
  function formatZone(d) {
    var z = d.getTimezoneOffset();
    return (z > 0 ? "-" : (z *= -1, "+")) + pad2(z / 60 | 0, "0", 2) + pad2(z % 60, "0", 2);
  }
  function formatUTCDayOfMonth(d, p) {
    return pad2(d.getUTCDate(), p, 2);
  }
  function formatUTCHour24(d, p) {
    return pad2(d.getUTCHours(), p, 2);
  }
  function formatUTCHour12(d, p) {
    return pad2(d.getUTCHours() % 12 || 12, p, 2);
  }
  function formatUTCDayOfYear(d, p) {
    return pad2(1 + utcDay.count(utcYear(d), d), p, 3);
  }
  function formatUTCMilliseconds(d, p) {
    return pad2(d.getUTCMilliseconds(), p, 3);
  }
  function formatUTCMicroseconds(d, p) {
    return formatUTCMilliseconds(d, p) + "000";
  }
  function formatUTCMonthNumber(d, p) {
    return pad2(d.getUTCMonth() + 1, p, 2);
  }
  function formatUTCMinutes(d, p) {
    return pad2(d.getUTCMinutes(), p, 2);
  }
  function formatUTCSeconds(d, p) {
    return pad2(d.getUTCSeconds(), p, 2);
  }
  function formatUTCWeekdayNumberMonday(d) {
    var dow = d.getUTCDay();
    return dow === 0 ? 7 : dow;
  }
  function formatUTCWeekNumberSunday(d, p) {
    return pad2(utcSunday.count(utcYear(d) - 1, d), p, 2);
  }
  function UTCdISO(d) {
    var day = d.getUTCDay();
    return day >= 4 || day === 0 ? utcThursday(d) : utcThursday.ceil(d);
  }
  function formatUTCWeekNumberISO(d, p) {
    d = UTCdISO(d);
    return pad2(utcThursday.count(utcYear(d), d) + (utcYear(d).getUTCDay() === 4), p, 2);
  }
  function formatUTCWeekdayNumberSunday(d) {
    return d.getUTCDay();
  }
  function formatUTCWeekNumberMonday(d, p) {
    return pad2(utcMonday.count(utcYear(d) - 1, d), p, 2);
  }
  function formatUTCYear(d, p) {
    return pad2(d.getUTCFullYear() % 100, p, 2);
  }
  function formatUTCYearISO(d, p) {
    d = UTCdISO(d);
    return pad2(d.getUTCFullYear() % 100, p, 2);
  }
  function formatUTCFullYear(d, p) {
    return pad2(d.getUTCFullYear() % 1e4, p, 4);
  }
  function formatUTCFullYearISO(d, p) {
    var day = d.getUTCDay();
    d = day >= 4 || day === 0 ? utcThursday(d) : utcThursday.ceil(d);
    return pad2(d.getUTCFullYear() % 1e4, p, 4);
  }
  function formatUTCZone() {
    return "+0000";
  }
  function formatLiteralPercent() {
    return "%";
  }
  function formatUnixTimestamp(d) {
    return +d;
  }
  function formatUnixTimestampSeconds(d) {
    return Math.floor(+d / 1e3);
  }
  var locale2;
  var timeFormat;
  var timeParse;
  var utcFormat;
  var utcParse;
  defaultLocale2({
    dateTime: "%x, %X",
    date: "%-m/%-d/%Y",
    time: "%-I:%M:%S %p",
    periods: ["AM", "PM"],
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  });
  function defaultLocale2(definition) {
    locale2 = formatLocale2(definition);
    timeFormat = locale2.format;
    timeParse = locale2.parse;
    utcFormat = locale2.utcFormat;
    utcParse = locale2.utcParse;
    return locale2;
  }
  var isoSpecifier = "%Y-%m-%dT%H:%M:%S.%LZ";
  function formatIsoNative(date3) {
    return date3.toISOString();
  }
  var formatIso = Date.prototype.toISOString ? formatIsoNative : utcFormat(isoSpecifier);
  function parseIsoNative(string2) {
    var date3 = new Date(string2);
    return isNaN(date3) ? null : date3;
  }
  var parseIso = +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? parseIsoNative : utcParse(isoSpecifier);

  // node_modules/d3-scale/dist/d3-scale.mjs
  function initRange(domain, range4) {
    switch (arguments.length) {
      case 0:
        break;
      case 1:
        this.range(domain);
        break;
      default:
        this.range(range4).domain(domain);
        break;
    }
    return this;
  }
  function initInterpolator(domain, interpolator) {
    switch (arguments.length) {
      case 0:
        break;
      case 1: {
        if (typeof domain === "function") this.interpolator(domain);
        else this.range(domain);
        break;
      }
      default: {
        this.domain(domain);
        if (typeof interpolator === "function") this.interpolator(interpolator);
        else this.range(interpolator);
        break;
      }
    }
    return this;
  }
  var implicit = /* @__PURE__ */ Symbol("implicit");
  function ordinal() {
    var index5 = new InternMap(), domain = [], range4 = [], unknown = implicit;
    function scale(d) {
      let i = index5.get(d);
      if (i === void 0) {
        if (unknown !== implicit) return unknown;
        index5.set(d, i = domain.push(d) - 1);
      }
      return range4[i % range4.length];
    }
    scale.domain = function(_) {
      if (!arguments.length) return domain.slice();
      domain = [], index5 = new InternMap();
      for (const value2 of _) {
        if (index5.has(value2)) continue;
        index5.set(value2, domain.push(value2) - 1);
      }
      return scale;
    };
    scale.range = function(_) {
      return arguments.length ? (range4 = Array.from(_), scale) : range4.slice();
    };
    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : unknown;
    };
    scale.copy = function() {
      return ordinal(domain, range4).unknown(unknown);
    };
    initRange.apply(scale, arguments);
    return scale;
  }
  function band() {
    var scale = ordinal().unknown(void 0), domain = scale.domain, ordinalRange = scale.range, r0 = 0, r1 = 1, step2, bandwidth, round2 = false, paddingInner = 0, paddingOuter = 0, align = 0.5;
    delete scale.unknown;
    function rescale() {
      var n = domain().length, reverse3 = r1 < r0, start2 = reverse3 ? r1 : r0, stop = reverse3 ? r0 : r1;
      step2 = (stop - start2) / Math.max(1, n - paddingInner + paddingOuter * 2);
      if (round2) step2 = Math.floor(step2);
      start2 += (stop - start2 - step2 * (n - paddingInner)) * align;
      bandwidth = step2 * (1 - paddingInner);
      if (round2) start2 = Math.round(start2), bandwidth = Math.round(bandwidth);
      var values = range(n).map(function(i) {
        return start2 + step2 * i;
      });
      return ordinalRange(reverse3 ? values.reverse() : values);
    }
    scale.domain = function(_) {
      return arguments.length ? (domain(_), rescale()) : domain();
    };
    scale.range = function(_) {
      return arguments.length ? ([r0, r1] = _, r0 = +r0, r1 = +r1, rescale()) : [r0, r1];
    };
    scale.rangeRound = function(_) {
      return [r0, r1] = _, r0 = +r0, r1 = +r1, round2 = true, rescale();
    };
    scale.bandwidth = function() {
      return bandwidth;
    };
    scale.step = function() {
      return step2;
    };
    scale.round = function(_) {
      return arguments.length ? (round2 = !!_, rescale()) : round2;
    };
    scale.padding = function(_) {
      return arguments.length ? (paddingInner = Math.min(1, paddingOuter = +_), rescale()) : paddingInner;
    };
    scale.paddingInner = function(_) {
      return arguments.length ? (paddingInner = Math.min(1, _), rescale()) : paddingInner;
    };
    scale.paddingOuter = function(_) {
      return arguments.length ? (paddingOuter = +_, rescale()) : paddingOuter;
    };
    scale.align = function(_) {
      return arguments.length ? (align = Math.max(0, Math.min(1, _)), rescale()) : align;
    };
    scale.copy = function() {
      return band(domain(), [r0, r1]).round(round2).paddingInner(paddingInner).paddingOuter(paddingOuter).align(align);
    };
    return initRange.apply(rescale(), arguments);
  }
  function pointish(scale) {
    var copy2 = scale.copy;
    scale.padding = scale.paddingOuter;
    delete scale.paddingInner;
    delete scale.paddingOuter;
    scale.copy = function() {
      return pointish(copy2());
    };
    return scale;
  }
  function point() {
    return pointish(band.apply(null, arguments).paddingInner(1));
  }
  function constants(x3) {
    return function() {
      return x3;
    };
  }
  function number$1(x3) {
    return +x3;
  }
  var unit = [0, 1];
  function identity$12(x3) {
    return x3;
  }
  function normalize2(a4, b) {
    return (b -= a4 = +a4) ? function(x3) {
      return (x3 - a4) / b;
    } : constants(isNaN(b) ? NaN : 0.5);
  }
  function clamper(a4, b) {
    var t;
    if (a4 > b) t = a4, a4 = b, b = t;
    return function(x3) {
      return Math.max(a4, Math.min(b, x3));
    };
  }
  function bimap(domain, range4, interpolate3) {
    var d0 = domain[0], d1 = domain[1], r0 = range4[0], r1 = range4[1];
    if (d1 < d0) d0 = normalize2(d1, d0), r0 = interpolate3(r1, r0);
    else d0 = normalize2(d0, d1), r0 = interpolate3(r0, r1);
    return function(x3) {
      return r0(d0(x3));
    };
  }
  function polymap(domain, range4, interpolate3) {
    var j = Math.min(domain.length, range4.length) - 1, d = new Array(j), r = new Array(j), i = -1;
    if (domain[j] < domain[0]) {
      domain = domain.slice().reverse();
      range4 = range4.slice().reverse();
    }
    while (++i < j) {
      d[i] = normalize2(domain[i], domain[i + 1]);
      r[i] = interpolate3(range4[i], range4[i + 1]);
    }
    return function(x3) {
      var i2 = bisectRight(domain, x3, 1, j) - 1;
      return r[i2](d[i2](x3));
    };
  }
  function copy$1(source, target) {
    return target.domain(source.domain()).range(source.range()).interpolate(source.interpolate()).clamp(source.clamp()).unknown(source.unknown());
  }
  function transformer$2() {
    var domain = unit, range4 = unit, interpolate$1 = value, transform3, untransform, unknown, clamp = identity$12, piecewise2, output, input;
    function rescale() {
      var n = Math.min(domain.length, range4.length);
      if (clamp !== identity$12) clamp = clamper(domain[0], domain[n - 1]);
      piecewise2 = n > 2 ? polymap : bimap;
      output = input = null;
      return scale;
    }
    function scale(x3) {
      return x3 == null || isNaN(x3 = +x3) ? unknown : (output || (output = piecewise2(domain.map(transform3), range4, interpolate$1)))(transform3(clamp(x3)));
    }
    scale.invert = function(y3) {
      return clamp(untransform((input || (input = piecewise2(range4, domain.map(transform3), number3)))(y3)));
    };
    scale.domain = function(_) {
      return arguments.length ? (domain = Array.from(_, number$1), rescale()) : domain.slice();
    };
    scale.range = function(_) {
      return arguments.length ? (range4 = Array.from(_), rescale()) : range4.slice();
    };
    scale.rangeRound = function(_) {
      return range4 = Array.from(_), interpolate$1 = round, rescale();
    };
    scale.clamp = function(_) {
      return arguments.length ? (clamp = _ ? true : identity$12, rescale()) : clamp !== identity$12;
    };
    scale.interpolate = function(_) {
      return arguments.length ? (interpolate$1 = _, rescale()) : interpolate$1;
    };
    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : unknown;
    };
    return function(t, u2) {
      transform3 = t, untransform = u2;
      return rescale();
    };
  }
  function continuous() {
    return transformer$2()(identity$12, identity$12);
  }
  function tickFormat(start2, stop, count3, specifier) {
    var step2 = tickStep(start2, stop, count3), precision;
    specifier = formatSpecifier(specifier == null ? ",f" : specifier);
    switch (specifier.type) {
      case "s": {
        var value2 = Math.max(Math.abs(start2), Math.abs(stop));
        if (specifier.precision == null && !isNaN(precision = precisionPrefix(step2, value2))) specifier.precision = precision;
        return formatPrefix(specifier, value2);
      }
      case "":
      case "e":
      case "g":
      case "p":
      case "r": {
        if (specifier.precision == null && !isNaN(precision = precisionRound(step2, Math.max(Math.abs(start2), Math.abs(stop))))) specifier.precision = precision - (specifier.type === "e");
        break;
      }
      case "f":
      case "%": {
        if (specifier.precision == null && !isNaN(precision = precisionFixed(step2))) specifier.precision = precision - (specifier.type === "%") * 2;
        break;
      }
    }
    return format(specifier);
  }
  function linearish(scale) {
    var domain = scale.domain;
    scale.ticks = function(count3) {
      var d = domain();
      return ticks(d[0], d[d.length - 1], count3 == null ? 10 : count3);
    };
    scale.tickFormat = function(count3, specifier) {
      var d = domain();
      return tickFormat(d[0], d[d.length - 1], count3 == null ? 10 : count3, specifier);
    };
    scale.nice = function(count3) {
      if (count3 == null) count3 = 10;
      var d = domain();
      var i0 = 0;
      var i1 = d.length - 1;
      var start2 = d[i0];
      var stop = d[i1];
      var prestep;
      var step2;
      var maxIter = 10;
      if (stop < start2) {
        step2 = start2, start2 = stop, stop = step2;
        step2 = i0, i0 = i1, i1 = step2;
      }
      while (maxIter-- > 0) {
        step2 = tickIncrement(start2, stop, count3);
        if (step2 === prestep) {
          d[i0] = start2;
          d[i1] = stop;
          return domain(d);
        } else if (step2 > 0) {
          start2 = Math.floor(start2 / step2) * step2;
          stop = Math.ceil(stop / step2) * step2;
        } else if (step2 < 0) {
          start2 = Math.ceil(start2 * step2) / step2;
          stop = Math.floor(stop * step2) / step2;
        } else {
          break;
        }
        prestep = step2;
      }
      return scale;
    };
    return scale;
  }
  function linear3() {
    var scale = continuous();
    scale.copy = function() {
      return copy$1(scale, linear3());
    };
    initRange.apply(scale, arguments);
    return linearish(scale);
  }
  function identity6(domain) {
    var unknown;
    function scale(x3) {
      return x3 == null || isNaN(x3 = +x3) ? unknown : x3;
    }
    scale.invert = scale;
    scale.domain = scale.range = function(_) {
      return arguments.length ? (domain = Array.from(_, number$1), scale) : domain.slice();
    };
    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : unknown;
    };
    scale.copy = function() {
      return identity6(domain).unknown(unknown);
    };
    domain = arguments.length ? Array.from(domain, number$1) : [0, 1];
    return linearish(scale);
  }
  function nice2(domain, interval2) {
    domain = domain.slice();
    var i0 = 0, i1 = domain.length - 1, x02 = domain[i0], x12 = domain[i1], t;
    if (x12 < x02) {
      t = i0, i0 = i1, i1 = t;
      t = x02, x02 = x12, x12 = t;
    }
    domain[i0] = interval2.floor(x02);
    domain[i1] = interval2.ceil(x12);
    return domain;
  }
  function transformLog(x3) {
    return Math.log(x3);
  }
  function transformExp(x3) {
    return Math.exp(x3);
  }
  function transformLogn(x3) {
    return -Math.log(-x3);
  }
  function transformExpn(x3) {
    return -Math.exp(-x3);
  }
  function pow10(x3) {
    return isFinite(x3) ? +("1e" + x3) : x3 < 0 ? 0 : x3;
  }
  function powp(base) {
    return base === 10 ? pow10 : base === Math.E ? Math.exp : (x3) => Math.pow(base, x3);
  }
  function logp(base) {
    return base === Math.E ? Math.log : base === 10 && Math.log10 || base === 2 && Math.log2 || (base = Math.log(base), (x3) => Math.log(x3) / base);
  }
  function reflect(f) {
    return (x3, k2) => -f(-x3, k2);
  }
  function loggish(transform3) {
    const scale = transform3(transformLog, transformExp);
    const domain = scale.domain;
    let base = 10;
    let logs;
    let pows;
    function rescale() {
      logs = logp(base), pows = powp(base);
      if (domain()[0] < 0) {
        logs = reflect(logs), pows = reflect(pows);
        transform3(transformLogn, transformExpn);
      } else {
        transform3(transformLog, transformExp);
      }
      return scale;
    }
    scale.base = function(_) {
      return arguments.length ? (base = +_, rescale()) : base;
    };
    scale.domain = function(_) {
      return arguments.length ? (domain(_), rescale()) : domain();
    };
    scale.ticks = (count3) => {
      const d = domain();
      let u2 = d[0];
      let v = d[d.length - 1];
      const r = v < u2;
      if (r) [u2, v] = [v, u2];
      let i = logs(u2);
      let j = logs(v);
      let k2;
      let t;
      const n = count3 == null ? 10 : +count3;
      let z = [];
      if (!(base % 1) && j - i < n) {
        i = Math.floor(i), j = Math.ceil(j);
        if (u2 > 0) for (; i <= j; ++i) {
          for (k2 = 1; k2 < base; ++k2) {
            t = i < 0 ? k2 / pows(-i) : k2 * pows(i);
            if (t < u2) continue;
            if (t > v) break;
            z.push(t);
          }
        }
        else for (; i <= j; ++i) {
          for (k2 = base - 1; k2 >= 1; --k2) {
            t = i > 0 ? k2 / pows(-i) : k2 * pows(i);
            if (t < u2) continue;
            if (t > v) break;
            z.push(t);
          }
        }
        if (z.length * 2 < n) z = ticks(u2, v, n);
      } else {
        z = ticks(i, j, Math.min(j - i, n)).map(pows);
      }
      return r ? z.reverse() : z;
    };
    scale.tickFormat = (count3, specifier) => {
      if (count3 == null) count3 = 10;
      if (specifier == null) specifier = base === 10 ? "s" : ",";
      if (typeof specifier !== "function") {
        if (!(base % 1) && (specifier = formatSpecifier(specifier)).precision == null) specifier.trim = true;
        specifier = format(specifier);
      }
      if (count3 === Infinity) return specifier;
      const k2 = Math.max(1, base * count3 / scale.ticks().length);
      return (d) => {
        let i = d / pows(Math.round(logs(d)));
        if (i * base < base - 0.5) i *= base;
        return i <= k2 ? specifier(d) : "";
      };
    };
    scale.nice = () => {
      return domain(nice2(domain(), {
        floor: (x3) => pows(Math.floor(logs(x3))),
        ceil: (x3) => pows(Math.ceil(logs(x3)))
      }));
    };
    return scale;
  }
  function log2() {
    const scale = loggish(transformer$2()).domain([1, 10]);
    scale.copy = () => copy$1(scale, log2()).base(scale.base());
    initRange.apply(scale, arguments);
    return scale;
  }
  function transformSymlog(c5) {
    return function(x3) {
      return Math.sign(x3) * Math.log1p(Math.abs(x3 / c5));
    };
  }
  function transformSymexp(c5) {
    return function(x3) {
      return Math.sign(x3) * Math.expm1(Math.abs(x3)) * c5;
    };
  }
  function symlogish(transform3) {
    var c5 = 1, scale = transform3(transformSymlog(c5), transformSymexp(c5));
    scale.constant = function(_) {
      return arguments.length ? transform3(transformSymlog(c5 = +_), transformSymexp(c5)) : c5;
    };
    return linearish(scale);
  }
  function symlog() {
    var scale = symlogish(transformer$2());
    scale.copy = function() {
      return copy$1(scale, symlog()).constant(scale.constant());
    };
    return initRange.apply(scale, arguments);
  }
  function transformPow(exponent3) {
    return function(x3) {
      return x3 < 0 ? -Math.pow(-x3, exponent3) : Math.pow(x3, exponent3);
    };
  }
  function transformSqrt(x3) {
    return x3 < 0 ? -Math.sqrt(-x3) : Math.sqrt(x3);
  }
  function transformSquare(x3) {
    return x3 < 0 ? -x3 * x3 : x3 * x3;
  }
  function powish(transform3) {
    var scale = transform3(identity$12, identity$12), exponent3 = 1;
    function rescale() {
      return exponent3 === 1 ? transform3(identity$12, identity$12) : exponent3 === 0.5 ? transform3(transformSqrt, transformSquare) : transform3(transformPow(exponent3), transformPow(1 / exponent3));
    }
    scale.exponent = function(_) {
      return arguments.length ? (exponent3 = +_, rescale()) : exponent3;
    };
    return linearish(scale);
  }
  function pow3() {
    var scale = powish(transformer$2());
    scale.copy = function() {
      return copy$1(scale, pow3()).exponent(scale.exponent());
    };
    initRange.apply(scale, arguments);
    return scale;
  }
  function sqrt2() {
    return pow3.apply(null, arguments).exponent(0.5);
  }
  function square(x3) {
    return Math.sign(x3) * x3 * x3;
  }
  function unsquare(x3) {
    return Math.sign(x3) * Math.sqrt(Math.abs(x3));
  }
  function radial2() {
    var squared = continuous(), range4 = [0, 1], round2 = false, unknown;
    function scale(x3) {
      var y3 = unsquare(squared(x3));
      return isNaN(y3) ? unknown : round2 ? Math.round(y3) : y3;
    }
    scale.invert = function(y3) {
      return squared.invert(square(y3));
    };
    scale.domain = function(_) {
      return arguments.length ? (squared.domain(_), scale) : squared.domain();
    };
    scale.range = function(_) {
      return arguments.length ? (squared.range((range4 = Array.from(_, number$1)).map(square)), scale) : range4.slice();
    };
    scale.rangeRound = function(_) {
      return scale.range(_).round(true);
    };
    scale.round = function(_) {
      return arguments.length ? (round2 = !!_, scale) : round2;
    };
    scale.clamp = function(_) {
      return arguments.length ? (squared.clamp(_), scale) : squared.clamp();
    };
    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : unknown;
    };
    scale.copy = function() {
      return radial2(squared.domain(), range4).round(round2).clamp(squared.clamp()).unknown(unknown);
    };
    initRange.apply(scale, arguments);
    return linearish(scale);
  }
  function quantile2() {
    var domain = [], range4 = [], thresholds = [], unknown;
    function rescale() {
      var i = 0, n = Math.max(1, range4.length);
      thresholds = new Array(n - 1);
      while (++i < n) thresholds[i - 1] = quantileSorted(domain, i / n);
      return scale;
    }
    function scale(x3) {
      return x3 == null || isNaN(x3 = +x3) ? unknown : range4[bisectRight(thresholds, x3)];
    }
    scale.invertExtent = function(y3) {
      var i = range4.indexOf(y3);
      return i < 0 ? [NaN, NaN] : [
        i > 0 ? thresholds[i - 1] : domain[0],
        i < thresholds.length ? thresholds[i] : domain[domain.length - 1]
      ];
    };
    scale.domain = function(_) {
      if (!arguments.length) return domain.slice();
      domain = [];
      for (let d of _) if (d != null && !isNaN(d = +d)) domain.push(d);
      domain.sort(ascending);
      return rescale();
    };
    scale.range = function(_) {
      return arguments.length ? (range4 = Array.from(_), rescale()) : range4.slice();
    };
    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : unknown;
    };
    scale.quantiles = function() {
      return thresholds.slice();
    };
    scale.copy = function() {
      return quantile2().domain(domain).range(range4).unknown(unknown);
    };
    return initRange.apply(scale, arguments);
  }
  function quantize2() {
    var x02 = 0, x12 = 1, n = 1, domain = [0.5], range4 = [0, 1], unknown;
    function scale(x3) {
      return x3 != null && x3 <= x3 ? range4[bisectRight(domain, x3, 0, n)] : unknown;
    }
    function rescale() {
      var i = -1;
      domain = new Array(n);
      while (++i < n) domain[i] = ((i + 1) * x12 - (i - n) * x02) / (n + 1);
      return scale;
    }
    scale.domain = function(_) {
      return arguments.length ? ([x02, x12] = _, x02 = +x02, x12 = +x12, rescale()) : [x02, x12];
    };
    scale.range = function(_) {
      return arguments.length ? (n = (range4 = Array.from(_)).length - 1, rescale()) : range4.slice();
    };
    scale.invertExtent = function(y3) {
      var i = range4.indexOf(y3);
      return i < 0 ? [NaN, NaN] : i < 1 ? [x02, domain[0]] : i >= n ? [domain[n - 1], x12] : [domain[i - 1], domain[i]];
    };
    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : scale;
    };
    scale.thresholds = function() {
      return domain.slice();
    };
    scale.copy = function() {
      return quantize2().domain([x02, x12]).range(range4).unknown(unknown);
    };
    return initRange.apply(linearish(scale), arguments);
  }
  function threshold() {
    var domain = [0.5], range4 = [0, 1], unknown, n = 1;
    function scale(x3) {
      return x3 != null && x3 <= x3 ? range4[bisectRight(domain, x3, 0, n)] : unknown;
    }
    scale.domain = function(_) {
      return arguments.length ? (domain = Array.from(_), n = Math.min(domain.length, range4.length - 1), scale) : domain.slice();
    };
    scale.range = function(_) {
      return arguments.length ? (range4 = Array.from(_), n = Math.min(domain.length, range4.length - 1), scale) : range4.slice();
    };
    scale.invertExtent = function(y3) {
      var i = range4.indexOf(y3);
      return [domain[i - 1], domain[i]];
    };
    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : unknown;
    };
    scale.copy = function() {
      return threshold().domain(domain).range(range4).unknown(unknown);
    };
    return initRange.apply(scale, arguments);
  }
  function date2(t) {
    return new Date(t);
  }
  function number4(t) {
    return t instanceof Date ? +t : Math.round(t);
  }
  function calendar(ticks2, tickInterval, year, month, week, day, hour, minute, second2, format2) {
    var scale = continuous(), invert = scale.invert, domain = scale.domain;
    var formatMillisecond = format2(".%L"), formatSecond = format2(":%S"), formatMinute = format2("%I:%M"), formatHour = format2("%I %p"), formatDay = format2("%a %d"), formatWeek = format2("%b %d"), formatMonth = format2("%B"), formatYear3 = format2("%Y");
    function tickFormat2(date3) {
      return (second2(date3) < date3 ? formatMillisecond : minute(date3) < date3 ? formatSecond : hour(date3) < date3 ? formatMinute : day(date3) < date3 ? formatHour : month(date3) < date3 ? week(date3) < date3 ? formatDay : formatWeek : year(date3) < date3 ? formatMonth : formatYear3)(date3);
    }
    scale.invert = function(y3) {
      return new Date(Math.round(invert(y3)));
    };
    scale.domain = function(_) {
      return arguments.length ? domain(Array.from(_, number4)) : domain().map(date2);
    };
    scale.ticks = function(interval2) {
      var d = domain();
      return ticks2(d[0], d[d.length - 1], interval2 == null ? 10 : interval2);
    };
    scale.tickFormat = function(count3, specifier) {
      return specifier == null ? tickFormat2 : format2(specifier);
    };
    scale.nice = function(interval2) {
      var d = domain();
      if (!interval2 || typeof interval2.range !== "function") interval2 = tickInterval(d[0], d[d.length - 1], interval2 == null ? 10 : interval2);
      return interval2 ? domain(nice2(d, interval2)) : scale;
    };
    scale.copy = function() {
      return copy$1(scale, calendar(ticks2, tickInterval, year, month, week, day, hour, minute, second2, format2));
    };
    return scale;
  }
  function time() {
    return initRange.apply(calendar(timeTicks, timeTickInterval, timeYear, timeMonth, timeSunday, timeDay, timeHour, timeMinute, second, timeFormat).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments);
  }
  function utcTime() {
    return initRange.apply(calendar(utcTicks, utcTickInterval, utcYear, utcMonth, utcSunday, utcDay, utcHour, utcMinute, second, utcFormat).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments);
  }
  function transformer$1() {
    var x02 = 0, x12 = 1, t03, t13, k10, transform3, interpolator = identity$12, clamp = false, unknown;
    function scale(x3) {
      return x3 == null || isNaN(x3 = +x3) ? unknown : interpolator(k10 === 0 ? 0.5 : (x3 = (transform3(x3) - t03) * k10, clamp ? Math.max(0, Math.min(1, x3)) : x3));
    }
    scale.domain = function(_) {
      return arguments.length ? ([x02, x12] = _, t03 = transform3(x02 = +x02), t13 = transform3(x12 = +x12), k10 = t03 === t13 ? 0 : 1 / (t13 - t03), scale) : [x02, x12];
    };
    scale.clamp = function(_) {
      return arguments.length ? (clamp = !!_, scale) : clamp;
    };
    scale.interpolator = function(_) {
      return arguments.length ? (interpolator = _, scale) : interpolator;
    };
    function range4(interpolate3) {
      return function(_) {
        var r0, r1;
        return arguments.length ? ([r0, r1] = _, interpolator = interpolate3(r0, r1), scale) : [interpolator(0), interpolator(1)];
      };
    }
    scale.range = range4(value);
    scale.rangeRound = range4(round);
    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : unknown;
    };
    return function(t) {
      transform3 = t, t03 = t(x02), t13 = t(x12), k10 = t03 === t13 ? 0 : 1 / (t13 - t03);
      return scale;
    };
  }
  function copy(source, target) {
    return target.domain(source.domain()).interpolator(source.interpolator()).clamp(source.clamp()).unknown(source.unknown());
  }
  function sequential() {
    var scale = linearish(transformer$1()(identity$12));
    scale.copy = function() {
      return copy(scale, sequential());
    };
    return initInterpolator.apply(scale, arguments);
  }
  function sequentialLog() {
    var scale = loggish(transformer$1()).domain([1, 10]);
    scale.copy = function() {
      return copy(scale, sequentialLog()).base(scale.base());
    };
    return initInterpolator.apply(scale, arguments);
  }
  function sequentialSymlog() {
    var scale = symlogish(transformer$1());
    scale.copy = function() {
      return copy(scale, sequentialSymlog()).constant(scale.constant());
    };
    return initInterpolator.apply(scale, arguments);
  }
  function sequentialPow() {
    var scale = powish(transformer$1());
    scale.copy = function() {
      return copy(scale, sequentialPow()).exponent(scale.exponent());
    };
    return initInterpolator.apply(scale, arguments);
  }
  function sequentialSqrt() {
    return sequentialPow.apply(null, arguments).exponent(0.5);
  }
  function sequentialQuantile() {
    var domain = [], interpolator = identity$12;
    function scale(x3) {
      if (x3 != null && !isNaN(x3 = +x3)) return interpolator((bisectRight(domain, x3, 1) - 1) / (domain.length - 1));
    }
    scale.domain = function(_) {
      if (!arguments.length) return domain.slice();
      domain = [];
      for (let d of _) if (d != null && !isNaN(d = +d)) domain.push(d);
      domain.sort(ascending);
      return scale;
    };
    scale.interpolator = function(_) {
      return arguments.length ? (interpolator = _, scale) : interpolator;
    };
    scale.range = function() {
      return domain.map((d, i) => interpolator(i / (domain.length - 1)));
    };
    scale.quantiles = function(n) {
      return Array.from({ length: n + 1 }, (_, i) => quantile(domain, i / n));
    };
    scale.copy = function() {
      return sequentialQuantile(interpolator).domain(domain);
    };
    return initInterpolator.apply(scale, arguments);
  }
  function transformer2() {
    var x02 = 0, x12 = 0.5, x22 = 1, s2 = 1, t03, t13, t22, k10, k21, interpolator = identity$12, transform3, clamp = false, unknown;
    function scale(x3) {
      return x3 == null || isNaN(x3 = +x3) ? unknown : (x3 = 0.5 + ((x3 = +transform3(x3)) - t13) * (s2 * x3 < s2 * t13 ? k10 : k21), interpolator(clamp ? Math.max(0, Math.min(1, x3)) : x3));
    }
    scale.domain = function(_) {
      return arguments.length ? ([x02, x12, x22] = _, t03 = transform3(x02 = +x02), t13 = transform3(x12 = +x12), t22 = transform3(x22 = +x22), k10 = t03 === t13 ? 0 : 0.5 / (t13 - t03), k21 = t13 === t22 ? 0 : 0.5 / (t22 - t13), s2 = t13 < t03 ? -1 : 1, scale) : [x02, x12, x22];
    };
    scale.clamp = function(_) {
      return arguments.length ? (clamp = !!_, scale) : clamp;
    };
    scale.interpolator = function(_) {
      return arguments.length ? (interpolator = _, scale) : interpolator;
    };
    function range4(interpolate3) {
      return function(_) {
        var r0, r1, r2;
        return arguments.length ? ([r0, r1, r2] = _, interpolator = piecewise(interpolate3, [r0, r1, r2]), scale) : [interpolator(0), interpolator(0.5), interpolator(1)];
      };
    }
    scale.range = range4(value);
    scale.rangeRound = range4(round);
    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : unknown;
    };
    return function(t) {
      transform3 = t, t03 = t(x02), t13 = t(x12), t22 = t(x22), k10 = t03 === t13 ? 0 : 0.5 / (t13 - t03), k21 = t13 === t22 ? 0 : 0.5 / (t22 - t13), s2 = t13 < t03 ? -1 : 1;
      return scale;
    };
  }
  function diverging() {
    var scale = linearish(transformer2()(identity$12));
    scale.copy = function() {
      return copy(scale, diverging());
    };
    return initInterpolator.apply(scale, arguments);
  }
  function divergingLog() {
    var scale = loggish(transformer2()).domain([0.1, 1, 10]);
    scale.copy = function() {
      return copy(scale, divergingLog()).base(scale.base());
    };
    return initInterpolator.apply(scale, arguments);
  }
  function divergingSymlog() {
    var scale = symlogish(transformer2());
    scale.copy = function() {
      return copy(scale, divergingSymlog()).constant(scale.constant());
    };
    return initInterpolator.apply(scale, arguments);
  }
  function divergingPow() {
    var scale = powish(transformer2());
    scale.copy = function() {
      return copy(scale, divergingPow()).exponent(scale.exponent());
    };
    return initInterpolator.apply(scale, arguments);
  }
  function divergingSqrt() {
    return divergingPow.apply(null, arguments).exponent(0.5);
  }

  // node_modules/d3-scale-chromatic/dist/d3-scale-chromatic.mjs
  function colors(specifier) {
    var n = specifier.length / 6 | 0, colors2 = new Array(n), i = 0;
    while (i < n) colors2[i] = "#" + specifier.slice(i * 6, ++i * 6);
    return colors2;
  }
  var category10 = colors("1f77b4ff7f0e2ca02cd627289467bd8c564be377c27f7f7fbcbd2217becf");
  var Accent = colors("7fc97fbeaed4fdc086ffff99386cb0f0027fbf5b17666666");
  var Dark2 = colors("1b9e77d95f027570b3e7298a66a61ee6ab02a6761d666666");
  var observable10 = colors("4269d0efb118ff725c6cc5b03ca951ff8ab7a463f297bbf59c6b4e9498a0");
  var Paired = colors("a6cee31f78b4b2df8a33a02cfb9a99e31a1cfdbf6fff7f00cab2d66a3d9affff99b15928");
  var Pastel1 = colors("fbb4aeb3cde3ccebc5decbe4fed9a6ffffcce5d8bdfddaecf2f2f2");
  var Pastel2 = colors("b3e2cdfdcdaccbd5e8f4cae4e6f5c9fff2aef1e2cccccccc");
  var Set1 = colors("e41a1c377eb84daf4a984ea3ff7f00ffff33a65628f781bf999999");
  var Set2 = colors("66c2a5fc8d628da0cbe78ac3a6d854ffd92fe5c494b3b3b3");
  var Set3 = colors("8dd3c7ffffb3bebadafb807280b1d3fdb462b3de69fccde5d9d9d9bc80bdccebc5ffed6f");
  var Tableau10 = colors("4e79a7f28e2ce1575976b7b259a14fedc949af7aa1ff9da79c755fbab0ab");
  var ramp$1 = (scheme2) => rgbBasis(scheme2[scheme2.length - 1]);
  var scheme$q = new Array(3).concat(
    "d8b365f5f5f55ab4ac",
    "a6611adfc27d80cdc1018571",
    "a6611adfc27df5f5f580cdc1018571",
    "8c510ad8b365f6e8c3c7eae55ab4ac01665e",
    "8c510ad8b365f6e8c3f5f5f5c7eae55ab4ac01665e",
    "8c510abf812ddfc27df6e8c3c7eae580cdc135978f01665e",
    "8c510abf812ddfc27df6e8c3f5f5f5c7eae580cdc135978f01665e",
    "5430058c510abf812ddfc27df6e8c3c7eae580cdc135978f01665e003c30",
    "5430058c510abf812ddfc27df6e8c3f5f5f5c7eae580cdc135978f01665e003c30"
  ).map(colors);
  var BrBG = ramp$1(scheme$q);
  var scheme$p = new Array(3).concat(
    "af8dc3f7f7f77fbf7b",
    "7b3294c2a5cfa6dba0008837",
    "7b3294c2a5cff7f7f7a6dba0008837",
    "762a83af8dc3e7d4e8d9f0d37fbf7b1b7837",
    "762a83af8dc3e7d4e8f7f7f7d9f0d37fbf7b1b7837",
    "762a839970abc2a5cfe7d4e8d9f0d3a6dba05aae611b7837",
    "762a839970abc2a5cfe7d4e8f7f7f7d9f0d3a6dba05aae611b7837",
    "40004b762a839970abc2a5cfe7d4e8d9f0d3a6dba05aae611b783700441b",
    "40004b762a839970abc2a5cfe7d4e8f7f7f7d9f0d3a6dba05aae611b783700441b"
  ).map(colors);
  var PRGn = ramp$1(scheme$p);
  var scheme$o = new Array(3).concat(
    "e9a3c9f7f7f7a1d76a",
    "d01c8bf1b6dab8e1864dac26",
    "d01c8bf1b6daf7f7f7b8e1864dac26",
    "c51b7de9a3c9fde0efe6f5d0a1d76a4d9221",
    "c51b7de9a3c9fde0eff7f7f7e6f5d0a1d76a4d9221",
    "c51b7dde77aef1b6dafde0efe6f5d0b8e1867fbc414d9221",
    "c51b7dde77aef1b6dafde0eff7f7f7e6f5d0b8e1867fbc414d9221",
    "8e0152c51b7dde77aef1b6dafde0efe6f5d0b8e1867fbc414d9221276419",
    "8e0152c51b7dde77aef1b6dafde0eff7f7f7e6f5d0b8e1867fbc414d9221276419"
  ).map(colors);
  var PiYG = ramp$1(scheme$o);
  var scheme$n = new Array(3).concat(
    "998ec3f7f7f7f1a340",
    "5e3c99b2abd2fdb863e66101",
    "5e3c99b2abd2f7f7f7fdb863e66101",
    "542788998ec3d8daebfee0b6f1a340b35806",
    "542788998ec3d8daebf7f7f7fee0b6f1a340b35806",
    "5427888073acb2abd2d8daebfee0b6fdb863e08214b35806",
    "5427888073acb2abd2d8daebf7f7f7fee0b6fdb863e08214b35806",
    "2d004b5427888073acb2abd2d8daebfee0b6fdb863e08214b358067f3b08",
    "2d004b5427888073acb2abd2d8daebf7f7f7fee0b6fdb863e08214b358067f3b08"
  ).map(colors);
  var PuOr = ramp$1(scheme$n);
  var scheme$m = new Array(3).concat(
    "ef8a62f7f7f767a9cf",
    "ca0020f4a58292c5de0571b0",
    "ca0020f4a582f7f7f792c5de0571b0",
    "b2182bef8a62fddbc7d1e5f067a9cf2166ac",
    "b2182bef8a62fddbc7f7f7f7d1e5f067a9cf2166ac",
    "b2182bd6604df4a582fddbc7d1e5f092c5de4393c32166ac",
    "b2182bd6604df4a582fddbc7f7f7f7d1e5f092c5de4393c32166ac",
    "67001fb2182bd6604df4a582fddbc7d1e5f092c5de4393c32166ac053061",
    "67001fb2182bd6604df4a582fddbc7f7f7f7d1e5f092c5de4393c32166ac053061"
  ).map(colors);
  var RdBu = ramp$1(scheme$m);
  var scheme$l = new Array(3).concat(
    "ef8a62ffffff999999",
    "ca0020f4a582bababa404040",
    "ca0020f4a582ffffffbababa404040",
    "b2182bef8a62fddbc7e0e0e09999994d4d4d",
    "b2182bef8a62fddbc7ffffffe0e0e09999994d4d4d",
    "b2182bd6604df4a582fddbc7e0e0e0bababa8787874d4d4d",
    "b2182bd6604df4a582fddbc7ffffffe0e0e0bababa8787874d4d4d",
    "67001fb2182bd6604df4a582fddbc7e0e0e0bababa8787874d4d4d1a1a1a",
    "67001fb2182bd6604df4a582fddbc7ffffffe0e0e0bababa8787874d4d4d1a1a1a"
  ).map(colors);
  var RdGy = ramp$1(scheme$l);
  var scheme$k = new Array(3).concat(
    "fc8d59ffffbf91bfdb",
    "d7191cfdae61abd9e92c7bb6",
    "d7191cfdae61ffffbfabd9e92c7bb6",
    "d73027fc8d59fee090e0f3f891bfdb4575b4",
    "d73027fc8d59fee090ffffbfe0f3f891bfdb4575b4",
    "d73027f46d43fdae61fee090e0f3f8abd9e974add14575b4",
    "d73027f46d43fdae61fee090ffffbfe0f3f8abd9e974add14575b4",
    "a50026d73027f46d43fdae61fee090e0f3f8abd9e974add14575b4313695",
    "a50026d73027f46d43fdae61fee090ffffbfe0f3f8abd9e974add14575b4313695"
  ).map(colors);
  var RdYlBu = ramp$1(scheme$k);
  var scheme$j = new Array(3).concat(
    "fc8d59ffffbf91cf60",
    "d7191cfdae61a6d96a1a9641",
    "d7191cfdae61ffffbfa6d96a1a9641",
    "d73027fc8d59fee08bd9ef8b91cf601a9850",
    "d73027fc8d59fee08bffffbfd9ef8b91cf601a9850",
    "d73027f46d43fdae61fee08bd9ef8ba6d96a66bd631a9850",
    "d73027f46d43fdae61fee08bffffbfd9ef8ba6d96a66bd631a9850",
    "a50026d73027f46d43fdae61fee08bd9ef8ba6d96a66bd631a9850006837",
    "a50026d73027f46d43fdae61fee08bffffbfd9ef8ba6d96a66bd631a9850006837"
  ).map(colors);
  var RdYlGn = ramp$1(scheme$j);
  var scheme$i = new Array(3).concat(
    "fc8d59ffffbf99d594",
    "d7191cfdae61abdda42b83ba",
    "d7191cfdae61ffffbfabdda42b83ba",
    "d53e4ffc8d59fee08be6f59899d5943288bd",
    "d53e4ffc8d59fee08bffffbfe6f59899d5943288bd",
    "d53e4ff46d43fdae61fee08be6f598abdda466c2a53288bd",
    "d53e4ff46d43fdae61fee08bffffbfe6f598abdda466c2a53288bd",
    "9e0142d53e4ff46d43fdae61fee08be6f598abdda466c2a53288bd5e4fa2",
    "9e0142d53e4ff46d43fdae61fee08bffffbfe6f598abdda466c2a53288bd5e4fa2"
  ).map(colors);
  var Spectral = ramp$1(scheme$i);
  var scheme$h = new Array(3).concat(
    "e5f5f999d8c92ca25f",
    "edf8fbb2e2e266c2a4238b45",
    "edf8fbb2e2e266c2a42ca25f006d2c",
    "edf8fbccece699d8c966c2a42ca25f006d2c",
    "edf8fbccece699d8c966c2a441ae76238b45005824",
    "f7fcfde5f5f9ccece699d8c966c2a441ae76238b45005824",
    "f7fcfde5f5f9ccece699d8c966c2a441ae76238b45006d2c00441b"
  ).map(colors);
  var BuGn = ramp$1(scheme$h);
  var scheme$g = new Array(3).concat(
    "e0ecf49ebcda8856a7",
    "edf8fbb3cde38c96c688419d",
    "edf8fbb3cde38c96c68856a7810f7c",
    "edf8fbbfd3e69ebcda8c96c68856a7810f7c",
    "edf8fbbfd3e69ebcda8c96c68c6bb188419d6e016b",
    "f7fcfde0ecf4bfd3e69ebcda8c96c68c6bb188419d6e016b",
    "f7fcfde0ecf4bfd3e69ebcda8c96c68c6bb188419d810f7c4d004b"
  ).map(colors);
  var BuPu = ramp$1(scheme$g);
  var scheme$f = new Array(3).concat(
    "e0f3dba8ddb543a2ca",
    "f0f9e8bae4bc7bccc42b8cbe",
    "f0f9e8bae4bc7bccc443a2ca0868ac",
    "f0f9e8ccebc5a8ddb57bccc443a2ca0868ac",
    "f0f9e8ccebc5a8ddb57bccc44eb3d32b8cbe08589e",
    "f7fcf0e0f3dbccebc5a8ddb57bccc44eb3d32b8cbe08589e",
    "f7fcf0e0f3dbccebc5a8ddb57bccc44eb3d32b8cbe0868ac084081"
  ).map(colors);
  var GnBu = ramp$1(scheme$f);
  var scheme$e = new Array(3).concat(
    "fee8c8fdbb84e34a33",
    "fef0d9fdcc8afc8d59d7301f",
    "fef0d9fdcc8afc8d59e34a33b30000",
    "fef0d9fdd49efdbb84fc8d59e34a33b30000",
    "fef0d9fdd49efdbb84fc8d59ef6548d7301f990000",
    "fff7ecfee8c8fdd49efdbb84fc8d59ef6548d7301f990000",
    "fff7ecfee8c8fdd49efdbb84fc8d59ef6548d7301fb300007f0000"
  ).map(colors);
  var OrRd = ramp$1(scheme$e);
  var scheme$d = new Array(3).concat(
    "ece2f0a6bddb1c9099",
    "f6eff7bdc9e167a9cf02818a",
    "f6eff7bdc9e167a9cf1c9099016c59",
    "f6eff7d0d1e6a6bddb67a9cf1c9099016c59",
    "f6eff7d0d1e6a6bddb67a9cf3690c002818a016450",
    "fff7fbece2f0d0d1e6a6bddb67a9cf3690c002818a016450",
    "fff7fbece2f0d0d1e6a6bddb67a9cf3690c002818a016c59014636"
  ).map(colors);
  var PuBuGn = ramp$1(scheme$d);
  var scheme$c = new Array(3).concat(
    "ece7f2a6bddb2b8cbe",
    "f1eef6bdc9e174a9cf0570b0",
    "f1eef6bdc9e174a9cf2b8cbe045a8d",
    "f1eef6d0d1e6a6bddb74a9cf2b8cbe045a8d",
    "f1eef6d0d1e6a6bddb74a9cf3690c00570b0034e7b",
    "fff7fbece7f2d0d1e6a6bddb74a9cf3690c00570b0034e7b",
    "fff7fbece7f2d0d1e6a6bddb74a9cf3690c00570b0045a8d023858"
  ).map(colors);
  var PuBu = ramp$1(scheme$c);
  var scheme$b = new Array(3).concat(
    "e7e1efc994c7dd1c77",
    "f1eef6d7b5d8df65b0ce1256",
    "f1eef6d7b5d8df65b0dd1c77980043",
    "f1eef6d4b9dac994c7df65b0dd1c77980043",
    "f1eef6d4b9dac994c7df65b0e7298ace125691003f",
    "f7f4f9e7e1efd4b9dac994c7df65b0e7298ace125691003f",
    "f7f4f9e7e1efd4b9dac994c7df65b0e7298ace125698004367001f"
  ).map(colors);
  var PuRd = ramp$1(scheme$b);
  var scheme$a = new Array(3).concat(
    "fde0ddfa9fb5c51b8a",
    "feebe2fbb4b9f768a1ae017e",
    "feebe2fbb4b9f768a1c51b8a7a0177",
    "feebe2fcc5c0fa9fb5f768a1c51b8a7a0177",
    "feebe2fcc5c0fa9fb5f768a1dd3497ae017e7a0177",
    "fff7f3fde0ddfcc5c0fa9fb5f768a1dd3497ae017e7a0177",
    "fff7f3fde0ddfcc5c0fa9fb5f768a1dd3497ae017e7a017749006a"
  ).map(colors);
  var RdPu = ramp$1(scheme$a);
  var scheme$9 = new Array(3).concat(
    "edf8b17fcdbb2c7fb8",
    "ffffcca1dab441b6c4225ea8",
    "ffffcca1dab441b6c42c7fb8253494",
    "ffffccc7e9b47fcdbb41b6c42c7fb8253494",
    "ffffccc7e9b47fcdbb41b6c41d91c0225ea80c2c84",
    "ffffd9edf8b1c7e9b47fcdbb41b6c41d91c0225ea80c2c84",
    "ffffd9edf8b1c7e9b47fcdbb41b6c41d91c0225ea8253494081d58"
  ).map(colors);
  var YlGnBu = ramp$1(scheme$9);
  var scheme$8 = new Array(3).concat(
    "f7fcb9addd8e31a354",
    "ffffccc2e69978c679238443",
    "ffffccc2e69978c67931a354006837",
    "ffffccd9f0a3addd8e78c67931a354006837",
    "ffffccd9f0a3addd8e78c67941ab5d238443005a32",
    "ffffe5f7fcb9d9f0a3addd8e78c67941ab5d238443005a32",
    "ffffe5f7fcb9d9f0a3addd8e78c67941ab5d238443006837004529"
  ).map(colors);
  var YlGn = ramp$1(scheme$8);
  var scheme$7 = new Array(3).concat(
    "fff7bcfec44fd95f0e",
    "ffffd4fed98efe9929cc4c02",
    "ffffd4fed98efe9929d95f0e993404",
    "ffffd4fee391fec44ffe9929d95f0e993404",
    "ffffd4fee391fec44ffe9929ec7014cc4c028c2d04",
    "ffffe5fff7bcfee391fec44ffe9929ec7014cc4c028c2d04",
    "ffffe5fff7bcfee391fec44ffe9929ec7014cc4c02993404662506"
  ).map(colors);
  var YlOrBr = ramp$1(scheme$7);
  var scheme$6 = new Array(3).concat(
    "ffeda0feb24cf03b20",
    "ffffb2fecc5cfd8d3ce31a1c",
    "ffffb2fecc5cfd8d3cf03b20bd0026",
    "ffffb2fed976feb24cfd8d3cf03b20bd0026",
    "ffffb2fed976feb24cfd8d3cfc4e2ae31a1cb10026",
    "ffffccffeda0fed976feb24cfd8d3cfc4e2ae31a1cb10026",
    "ffffccffeda0fed976feb24cfd8d3cfc4e2ae31a1cbd0026800026"
  ).map(colors);
  var YlOrRd = ramp$1(scheme$6);
  var scheme$5 = new Array(3).concat(
    "deebf79ecae13182bd",
    "eff3ffbdd7e76baed62171b5",
    "eff3ffbdd7e76baed63182bd08519c",
    "eff3ffc6dbef9ecae16baed63182bd08519c",
    "eff3ffc6dbef9ecae16baed64292c62171b5084594",
    "f7fbffdeebf7c6dbef9ecae16baed64292c62171b5084594",
    "f7fbffdeebf7c6dbef9ecae16baed64292c62171b508519c08306b"
  ).map(colors);
  var Blues = ramp$1(scheme$5);
  var scheme$4 = new Array(3).concat(
    "e5f5e0a1d99b31a354",
    "edf8e9bae4b374c476238b45",
    "edf8e9bae4b374c47631a354006d2c",
    "edf8e9c7e9c0a1d99b74c47631a354006d2c",
    "edf8e9c7e9c0a1d99b74c47641ab5d238b45005a32",
    "f7fcf5e5f5e0c7e9c0a1d99b74c47641ab5d238b45005a32",
    "f7fcf5e5f5e0c7e9c0a1d99b74c47641ab5d238b45006d2c00441b"
  ).map(colors);
  var Greens = ramp$1(scheme$4);
  var scheme$3 = new Array(3).concat(
    "f0f0f0bdbdbd636363",
    "f7f7f7cccccc969696525252",
    "f7f7f7cccccc969696636363252525",
    "f7f7f7d9d9d9bdbdbd969696636363252525",
    "f7f7f7d9d9d9bdbdbd969696737373525252252525",
    "fffffff0f0f0d9d9d9bdbdbd969696737373525252252525",
    "fffffff0f0f0d9d9d9bdbdbd969696737373525252252525000000"
  ).map(colors);
  var Greys = ramp$1(scheme$3);
  var scheme$2 = new Array(3).concat(
    "efedf5bcbddc756bb1",
    "f2f0f7cbc9e29e9ac86a51a3",
    "f2f0f7cbc9e29e9ac8756bb154278f",
    "f2f0f7dadaebbcbddc9e9ac8756bb154278f",
    "f2f0f7dadaebbcbddc9e9ac8807dba6a51a34a1486",
    "fcfbfdefedf5dadaebbcbddc9e9ac8807dba6a51a34a1486",
    "fcfbfdefedf5dadaebbcbddc9e9ac8807dba6a51a354278f3f007d"
  ).map(colors);
  var Purples = ramp$1(scheme$2);
  var scheme$1 = new Array(3).concat(
    "fee0d2fc9272de2d26",
    "fee5d9fcae91fb6a4acb181d",
    "fee5d9fcae91fb6a4ade2d26a50f15",
    "fee5d9fcbba1fc9272fb6a4ade2d26a50f15",
    "fee5d9fcbba1fc9272fb6a4aef3b2ccb181d99000d",
    "fff5f0fee0d2fcbba1fc9272fb6a4aef3b2ccb181d99000d",
    "fff5f0fee0d2fcbba1fc9272fb6a4aef3b2ccb181da50f1567000d"
  ).map(colors);
  var Reds = ramp$1(scheme$1);
  var scheme = new Array(3).concat(
    "fee6cefdae6be6550d",
    "feeddefdbe85fd8d3cd94701",
    "feeddefdbe85fd8d3ce6550da63603",
    "feeddefdd0a2fdae6bfd8d3ce6550da63603",
    "feeddefdd0a2fdae6bfd8d3cf16913d948018c2d04",
    "fff5ebfee6cefdd0a2fdae6bfd8d3cf16913d948018c2d04",
    "fff5ebfee6cefdd0a2fdae6bfd8d3cf16913d94801a636037f2704"
  ).map(colors);
  var Oranges = ramp$1(scheme);
  function cividis(t) {
    t = Math.max(0, Math.min(1, t));
    return "rgb(" + Math.max(0, Math.min(255, Math.round(-4.54 - t * (35.34 - t * (2381.73 - t * (6402.7 - t * (7024.72 - t * 2710.57))))))) + ", " + Math.max(0, Math.min(255, Math.round(32.49 + t * (170.73 + t * (52.82 - t * (131.46 - t * (176.58 - t * 67.37))))))) + ", " + Math.max(0, Math.min(255, Math.round(81.24 + t * (442.36 - t * (2482.43 - t * (6167.24 - t * (6614.94 - t * 2475.67))))))) + ")";
  }
  var cubehelix3 = cubehelixLong(cubehelix(300, 0.5, 0), cubehelix(-240, 0.5, 1));
  var warm = cubehelixLong(cubehelix(-100, 0.75, 0.35), cubehelix(80, 1.5, 0.8));
  var cool = cubehelixLong(cubehelix(260, 0.75, 0.35), cubehelix(80, 1.5, 0.8));
  var c$1 = cubehelix();
  function rainbow(t) {
    if (t < 0 || t > 1) t -= Math.floor(t);
    var ts = Math.abs(t - 0.5);
    c$1.h = 360 * t - 100;
    c$1.s = 1.5 - 1.5 * ts;
    c$1.l = 0.8 - 0.9 * ts;
    return c$1 + "";
  }
  var c3 = rgb();
  var pi_1_3 = Math.PI / 3;
  var pi_2_3 = Math.PI * 2 / 3;
  function sinebow(t) {
    var x3;
    t = (0.5 - t) * Math.PI;
    c3.r = 255 * (x3 = Math.sin(t)) * x3;
    c3.g = 255 * (x3 = Math.sin(t + pi_1_3)) * x3;
    c3.b = 255 * (x3 = Math.sin(t + pi_2_3)) * x3;
    return c3 + "";
  }
  function turbo(t) {
    t = Math.max(0, Math.min(1, t));
    return "rgb(" + Math.max(0, Math.min(255, Math.round(34.61 + t * (1172.33 - t * (10793.56 - t * (33300.12 - t * (38394.49 - t * 14825.05))))))) + ", " + Math.max(0, Math.min(255, Math.round(23.31 + t * (557.33 + t * (1225.33 - t * (3574.96 - t * (1073.77 + t * 707.56))))))) + ", " + Math.max(0, Math.min(255, Math.round(27.2 + t * (3211.1 - t * (15327.97 - t * (27814 - t * (22569.18 - t * 6838.66))))))) + ")";
  }
  function ramp(range4) {
    var n = range4.length;
    return function(t) {
      return range4[Math.max(0, Math.min(n - 1, Math.floor(t * n)))];
    };
  }
  var viridis = ramp(colors("44015444025645045745055946075a46085c460a5d460b5e470d60470e6147106347116447136548146748166848176948186a481a6c481b6d481c6e481d6f481f70482071482173482374482475482576482677482878482979472a7a472c7a472d7b472e7c472f7d46307e46327e46337f463480453581453781453882443983443a83443b84433d84433e85423f854240864241864142874144874045884046883f47883f48893e49893e4a893e4c8a3d4d8a3d4e8a3c4f8a3c508b3b518b3b528b3a538b3a548c39558c39568c38588c38598c375a8c375b8d365c8d365d8d355e8d355f8d34608d34618d33628d33638d32648e32658e31668e31678e31688e30698e306a8e2f6b8e2f6c8e2e6d8e2e6e8e2e6f8e2d708e2d718e2c718e2c728e2c738e2b748e2b758e2a768e2a778e2a788e29798e297a8e297b8e287c8e287d8e277e8e277f8e27808e26818e26828e26828e25838e25848e25858e24868e24878e23888e23898e238a8d228b8d228c8d228d8d218e8d218f8d21908d21918c20928c20928c20938c1f948c1f958b1f968b1f978b1f988b1f998a1f9a8a1e9b8a1e9c891e9d891f9e891f9f881fa0881fa1881fa1871fa28720a38620a48621a58521a68522a78522a88423a98324aa8325ab8225ac8226ad8127ad8128ae8029af7f2ab07f2cb17e2db27d2eb37c2fb47c31b57b32b67a34b67935b77937b87838b9773aba763bbb753dbc743fbc7340bd7242be7144bf7046c06f48c16e4ac16d4cc26c4ec36b50c46a52c56954c56856c66758c7655ac8645cc8635ec96260ca6063cb5f65cb5e67cc5c69cd5b6ccd5a6ece5870cf5773d05675d05477d1537ad1517cd2507fd34e81d34d84d44b86d54989d5488bd6468ed64590d74393d74195d84098d83e9bd93c9dd93ba0da39a2da37a5db36a8db34aadc32addc30b0dd2fb2dd2db5de2bb8de29bade28bddf26c0df25c2df23c5e021c8e020cae11fcde11dd0e11cd2e21bd5e21ad8e219dae319dde318dfe318e2e418e5e419e7e419eae51aece51befe51cf1e51df4e61ef6e620f8e621fbe723fde725"));
  var magma = ramp(colors("00000401000501010601010802010902020b02020d03030f03031204041405041606051806051a07061c08071e0907200a08220b09240c09260d0a290e0b2b100b2d110c2f120d31130d34140e36150e38160f3b180f3d19103f1a10421c10441d11471e114920114b21114e22115024125325125527125829115a2a115c2c115f2d11612f116331116533106734106936106b38106c390f6e3b0f703d0f713f0f72400f74420f75440f764510774710784910784a10794c117a4e117b4f127b51127c52137c54137d56147d57157e59157e5a167e5c167f5d177f5f187f601880621980641a80651a80671b80681c816a1c816b1d816d1d816e1e81701f81721f817320817521817621817822817922827b23827c23827e24828025828125818326818426818627818827818928818b29818c29818e2a81902a81912b81932b80942c80962c80982d80992d809b2e7f9c2e7f9e2f7fa02f7fa1307ea3307ea5317ea6317da8327daa337dab337cad347cae347bb0357bb2357bb3367ab5367ab73779b83779ba3878bc3978bd3977bf3a77c03a76c23b75c43c75c53c74c73d73c83e73ca3e72cc3f71cd4071cf4070d0416fd2426fd3436ed5446dd6456cd8456cd9466bdb476adc4869de4968df4a68e04c67e24d66e34e65e44f64e55064e75263e85362e95462ea5661eb5760ec5860ed5a5fee5b5eef5d5ef05f5ef1605df2625df2645cf3655cf4675cf4695cf56b5cf66c5cf66e5cf7705cf7725cf8745cf8765cf9785df9795df97b5dfa7d5efa7f5efa815ffb835ffb8560fb8761fc8961fc8a62fc8c63fc8e64fc9065fd9266fd9467fd9668fd9869fd9a6afd9b6bfe9d6cfe9f6dfea16efea36ffea571fea772fea973feaa74feac76feae77feb078feb27afeb47bfeb67cfeb77efeb97ffebb81febd82febf84fec185fec287fec488fec68afec88cfeca8dfecc8ffecd90fecf92fed194fed395fed597fed799fed89afdda9cfddc9efddea0fde0a1fde2a3fde3a5fde5a7fde7a9fde9aafdebacfcecaefceeb0fcf0b2fcf2b4fcf4b6fcf6b8fcf7b9fcf9bbfcfbbdfcfdbf"));
  var inferno = ramp(colors("00000401000501010601010802010a02020c02020e03021004031204031405041706041907051b08051d09061f0a07220b07240c08260d08290e092b10092d110a30120a32140b34150b37160b39180c3c190c3e1b0c411c0c431e0c451f0c48210c4a230c4c240c4f260c51280b53290b552b0b572d0b592f0a5b310a5c320a5e340a5f3609613809623909633b09643d09653e0966400a67420a68440a68450a69470b6a490b6a4a0c6b4c0c6b4d0d6c4f0d6c510e6c520e6d540f6d550f6d57106e59106e5a116e5c126e5d126e5f136e61136e62146e64156e65156e67166e69166e6a176e6c186e6d186e6f196e71196e721a6e741a6e751b6e771c6d781c6d7a1d6d7c1d6d7d1e6d7f1e6c801f6c82206c84206b85216b87216b88226a8a226a8c23698d23698f24699025689225689326679526679727669827669a28659b29649d29649f2a63a02a63a22b62a32c61a52c60a62d60a82e5fa92e5eab2f5ead305dae305cb0315bb1325ab3325ab43359b63458b73557b93556ba3655bc3754bd3853bf3952c03a51c13a50c33b4fc43c4ec63d4dc73e4cc83f4bca404acb4149cc4248ce4347cf4446d04545d24644d34743d44842d54a41d74b3fd84c3ed94d3dda4e3cdb503bdd513ade5238df5337e05536e15635e25734e35933e45a31e55c30e65d2fe75e2ee8602de9612bea632aeb6429eb6628ec6726ed6925ee6a24ef6c23ef6e21f06f20f1711ff1731df2741cf3761bf37819f47918f57b17f57d15f67e14f68013f78212f78410f8850ff8870ef8890cf98b0bf98c0af98e09fa9008fa9207fa9407fb9606fb9706fb9906fb9b06fb9d07fc9f07fca108fca309fca50afca60cfca80dfcaa0ffcac11fcae12fcb014fcb216fcb418fbb61afbb81dfbba1ffbbc21fbbe23fac026fac228fac42afac62df9c72ff9c932f9cb35f8cd37f8cf3af7d13df7d340f6d543f6d746f5d949f5db4cf4dd4ff4df53f4e156f3e35af3e55df2e661f2e865f2ea69f1ec6df1ed71f1ef75f1f179f2f27df2f482f3f586f3f68af4f88ef5f992f6fa96f8fb9af9fc9dfafda1fcffa4"));
  var plasma = ramp(colors("0d088710078813078916078a19068c1b068d1d068e20068f2206902406912605912805922a05932c05942e05952f059631059733059735049837049938049a3a049a3c049b3e049c3f049c41049d43039e44039e46039f48039f4903a04b03a14c02a14e02a25002a25102a35302a35502a45601a45801a45901a55b01a55c01a65e01a66001a66100a76300a76400a76600a76700a86900a86a00a86c00a86e00a86f00a87100a87201a87401a87501a87701a87801a87a02a87b02a87d03a87e03a88004a88104a78305a78405a78606a68707a68808a68a09a58b0aa58d0ba58e0ca48f0da4910ea3920fa39410a29511a19613a19814a099159f9a169f9c179e9d189d9e199da01a9ca11b9ba21d9aa31e9aa51f99a62098a72197a82296aa2395ab2494ac2694ad2793ae2892b02991b12a90b22b8fb32c8eb42e8db52f8cb6308bb7318ab83289ba3388bb3488bc3587bd3786be3885bf3984c03a83c13b82c23c81c33d80c43e7fc5407ec6417dc7427cc8437bc9447aca457acb4679cc4778cc4977cd4a76ce4b75cf4c74d04d73d14e72d24f71d35171d45270d5536fd5546ed6556dd7566cd8576bd9586ada5a6ada5b69db5c68dc5d67dd5e66de5f65de6164df6263e06363e16462e26561e26660e3685fe4695ee56a5de56b5de66c5ce76e5be76f5ae87059e97158e97257ea7457eb7556eb7655ec7754ed7953ed7a52ee7b51ef7c51ef7e50f07f4ff0804ef1814df1834cf2844bf3854bf3874af48849f48948f58b47f58c46f68d45f68f44f79044f79143f79342f89441f89540f9973ff9983ef99a3efa9b3dfa9c3cfa9e3bfb9f3afba139fba238fca338fca537fca636fca835fca934fdab33fdac33fdae32fdaf31fdb130fdb22ffdb42ffdb52efeb72dfeb82cfeba2cfebb2bfebd2afebe2afec029fdc229fdc328fdc527fdc627fdc827fdca26fdcb26fccd25fcce25fcd025fcd225fbd324fbd524fbd724fad824fada24f9dc24f9dd25f8df25f8e125f7e225f7e425f6e626f6e826f5e926f5eb27f4ed27f3ee27f3f027f2f227f1f426f1f525f0f724f0f921"));

  // node_modules/d3-shape/dist/d3-shape.mjs
  function constant11(x3) {
    return function constant13() {
      return x3;
    };
  }
  var abs4 = Math.abs;
  var atan22 = Math.atan2;
  var cos3 = Math.cos;
  var max4 = Math.max;
  var min3 = Math.min;
  var sin3 = Math.sin;
  var sqrt3 = Math.sqrt;
  var epsilon7 = 1e-12;
  var pi5 = Math.PI;
  var halfPi4 = pi5 / 2;
  var tau6 = 2 * pi5;
  function acos2(x3) {
    return x3 > 1 ? 0 : x3 < -1 ? pi5 : Math.acos(x3);
  }
  function asin2(x3) {
    return x3 >= 1 ? halfPi4 : x3 <= -1 ? -halfPi4 : Math.asin(x3);
  }
  function withPath(shape) {
    let digits = 3;
    shape.digits = function(_) {
      if (!arguments.length) return digits;
      if (_ == null) {
        digits = null;
      } else {
        const d = Math.floor(_);
        if (!(d >= 0)) throw new RangeError(`invalid digits: ${_}`);
        digits = d;
      }
      return shape;
    };
    return () => new Path(digits);
  }
  function arcInnerRadius(d) {
    return d.innerRadius;
  }
  function arcOuterRadius(d) {
    return d.outerRadius;
  }
  function arcStartAngle(d) {
    return d.startAngle;
  }
  function arcEndAngle(d) {
    return d.endAngle;
  }
  function arcPadAngle(d) {
    return d && d.padAngle;
  }
  function intersect(x02, y02, x12, y12, x22, y22, x3, y3) {
    var x10 = x12 - x02, y10 = y12 - y02, x32 = x3 - x22, y32 = y3 - y22, t = y32 * x10 - x32 * y10;
    if (t * t < epsilon7) return;
    t = (x32 * (y02 - y22) - y32 * (x02 - x22)) / t;
    return [x02 + t * x10, y02 + t * y10];
  }
  function cornerTangents(x02, y02, x12, y12, r1, rc, cw) {
    var x01 = x02 - x12, y01 = y02 - y12, lo = (cw ? rc : -rc) / sqrt3(x01 * x01 + y01 * y01), ox = lo * y01, oy = -lo * x01, x11 = x02 + ox, y11 = y02 + oy, x10 = x12 + ox, y10 = y12 + oy, x002 = (x11 + x10) / 2, y002 = (y11 + y10) / 2, dx = x10 - x11, dy = y10 - y11, d2 = dx * dx + dy * dy, r = r1 - rc, D3 = x11 * y10 - x10 * y11, d = (dy < 0 ? -1 : 1) * sqrt3(max4(0, r * r * d2 - D3 * D3)), cx0 = (D3 * dy - dx * d) / d2, cy0 = (-D3 * dx - dy * d) / d2, cx1 = (D3 * dy + dx * d) / d2, cy1 = (-D3 * dx + dy * d) / d2, dx0 = cx0 - x002, dy0 = cy0 - y002, dx1 = cx1 - x002, dy1 = cy1 - y002;
    if (dx0 * dx0 + dy0 * dy0 > dx1 * dx1 + dy1 * dy1) cx0 = cx1, cy0 = cy1;
    return {
      cx: cx0,
      cy: cy0,
      x01: -ox,
      y01: -oy,
      x11: cx0 * (r1 / r - 1),
      y11: cy0 * (r1 / r - 1)
    };
  }
  function arc() {
    var innerRadius = arcInnerRadius, outerRadius = arcOuterRadius, cornerRadius = constant11(0), padRadius = null, startAngle = arcStartAngle, endAngle = arcEndAngle, padAngle = arcPadAngle, context = null, path2 = withPath(arc2);
    function arc2() {
      var buffer2, r, r0 = +innerRadius.apply(this, arguments), r1 = +outerRadius.apply(this, arguments), a0 = startAngle.apply(this, arguments) - halfPi4, a1 = endAngle.apply(this, arguments) - halfPi4, da = abs4(a1 - a0), cw = a1 > a0;
      if (!context) context = buffer2 = path2();
      if (r1 < r0) r = r1, r1 = r0, r0 = r;
      if (!(r1 > epsilon7)) context.moveTo(0, 0);
      else if (da > tau6 - epsilon7) {
        context.moveTo(r1 * cos3(a0), r1 * sin3(a0));
        context.arc(0, 0, r1, a0, a1, !cw);
        if (r0 > epsilon7) {
          context.moveTo(r0 * cos3(a1), r0 * sin3(a1));
          context.arc(0, 0, r0, a1, a0, cw);
        }
      } else {
        var a01 = a0, a11 = a1, a00 = a0, a10 = a1, da0 = da, da1 = da, ap = padAngle.apply(this, arguments) / 2, rp = ap > epsilon7 && (padRadius ? +padRadius.apply(this, arguments) : sqrt3(r0 * r0 + r1 * r1)), rc = min3(abs4(r1 - r0) / 2, +cornerRadius.apply(this, arguments)), rc0 = rc, rc1 = rc, t03, t13;
        if (rp > epsilon7) {
          var p02 = asin2(rp / r0 * sin3(ap)), p1 = asin2(rp / r1 * sin3(ap));
          if ((da0 -= p02 * 2) > epsilon7) p02 *= cw ? 1 : -1, a00 += p02, a10 -= p02;
          else da0 = 0, a00 = a10 = (a0 + a1) / 2;
          if ((da1 -= p1 * 2) > epsilon7) p1 *= cw ? 1 : -1, a01 += p1, a11 -= p1;
          else da1 = 0, a01 = a11 = (a0 + a1) / 2;
        }
        var x01 = r1 * cos3(a01), y01 = r1 * sin3(a01), x10 = r0 * cos3(a10), y10 = r0 * sin3(a10);
        if (rc > epsilon7) {
          var x11 = r1 * cos3(a11), y11 = r1 * sin3(a11), x002 = r0 * cos3(a00), y002 = r0 * sin3(a00), oc;
          if (da < pi5) {
            if (oc = intersect(x01, y01, x002, y002, x11, y11, x10, y10)) {
              var ax = x01 - oc[0], ay = y01 - oc[1], bx = x11 - oc[0], by = y11 - oc[1], kc = 1 / sin3(acos2((ax * bx + ay * by) / (sqrt3(ax * ax + ay * ay) * sqrt3(bx * bx + by * by))) / 2), lc = sqrt3(oc[0] * oc[0] + oc[1] * oc[1]);
              rc0 = min3(rc, (r0 - lc) / (kc - 1));
              rc1 = min3(rc, (r1 - lc) / (kc + 1));
            } else {
              rc0 = rc1 = 0;
            }
          }
        }
        if (!(da1 > epsilon7)) context.moveTo(x01, y01);
        else if (rc1 > epsilon7) {
          t03 = cornerTangents(x002, y002, x01, y01, r1, rc1, cw);
          t13 = cornerTangents(x11, y11, x10, y10, r1, rc1, cw);
          context.moveTo(t03.cx + t03.x01, t03.cy + t03.y01);
          if (rc1 < rc) context.arc(t03.cx, t03.cy, rc1, atan22(t03.y01, t03.x01), atan22(t13.y01, t13.x01), !cw);
          else {
            context.arc(t03.cx, t03.cy, rc1, atan22(t03.y01, t03.x01), atan22(t03.y11, t03.x11), !cw);
            context.arc(0, 0, r1, atan22(t03.cy + t03.y11, t03.cx + t03.x11), atan22(t13.cy + t13.y11, t13.cx + t13.x11), !cw);
            context.arc(t13.cx, t13.cy, rc1, atan22(t13.y11, t13.x11), atan22(t13.y01, t13.x01), !cw);
          }
        } else context.moveTo(x01, y01), context.arc(0, 0, r1, a01, a11, !cw);
        if (!(r0 > epsilon7) || !(da0 > epsilon7)) context.lineTo(x10, y10);
        else if (rc0 > epsilon7) {
          t03 = cornerTangents(x10, y10, x11, y11, r0, -rc0, cw);
          t13 = cornerTangents(x01, y01, x002, y002, r0, -rc0, cw);
          context.lineTo(t03.cx + t03.x01, t03.cy + t03.y01);
          if (rc0 < rc) context.arc(t03.cx, t03.cy, rc0, atan22(t03.y01, t03.x01), atan22(t13.y01, t13.x01), !cw);
          else {
            context.arc(t03.cx, t03.cy, rc0, atan22(t03.y01, t03.x01), atan22(t03.y11, t03.x11), !cw);
            context.arc(0, 0, r0, atan22(t03.cy + t03.y11, t03.cx + t03.x11), atan22(t13.cy + t13.y11, t13.cx + t13.x11), cw);
            context.arc(t13.cx, t13.cy, rc0, atan22(t13.y11, t13.x11), atan22(t13.y01, t13.x01), !cw);
          }
        } else context.arc(0, 0, r0, a10, a00, cw);
      }
      context.closePath();
      if (buffer2) return context = null, buffer2 + "" || null;
    }
    arc2.centroid = function() {
      var r = (+innerRadius.apply(this, arguments) + +outerRadius.apply(this, arguments)) / 2, a4 = (+startAngle.apply(this, arguments) + +endAngle.apply(this, arguments)) / 2 - pi5 / 2;
      return [cos3(a4) * r, sin3(a4) * r];
    };
    arc2.innerRadius = function(_) {
      return arguments.length ? (innerRadius = typeof _ === "function" ? _ : constant11(+_), arc2) : innerRadius;
    };
    arc2.outerRadius = function(_) {
      return arguments.length ? (outerRadius = typeof _ === "function" ? _ : constant11(+_), arc2) : outerRadius;
    };
    arc2.cornerRadius = function(_) {
      return arguments.length ? (cornerRadius = typeof _ === "function" ? _ : constant11(+_), arc2) : cornerRadius;
    };
    arc2.padRadius = function(_) {
      return arguments.length ? (padRadius = _ == null ? null : typeof _ === "function" ? _ : constant11(+_), arc2) : padRadius;
    };
    arc2.startAngle = function(_) {
      return arguments.length ? (startAngle = typeof _ === "function" ? _ : constant11(+_), arc2) : startAngle;
    };
    arc2.endAngle = function(_) {
      return arguments.length ? (endAngle = typeof _ === "function" ? _ : constant11(+_), arc2) : endAngle;
    };
    arc2.padAngle = function(_) {
      return arguments.length ? (padAngle = typeof _ === "function" ? _ : constant11(+_), arc2) : padAngle;
    };
    arc2.context = function(_) {
      return arguments.length ? (context = _ == null ? null : _, arc2) : context;
    };
    return arc2;
  }
  var slice4 = Array.prototype.slice;
  function array6(x3) {
    return typeof x3 === "object" && "length" in x3 ? x3 : Array.from(x3);
  }
  function Linear(context) {
    this._context = context;
  }
  Linear.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._point = 0;
    },
    lineEnd: function() {
      if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
      this._line = 1 - this._line;
    },
    point: function(x3, y3) {
      x3 = +x3, y3 = +y3;
      switch (this._point) {
        case 0:
          this._point = 1;
          this._line ? this._context.lineTo(x3, y3) : this._context.moveTo(x3, y3);
          break;
        case 1:
          this._point = 2;
        // falls through
        default:
          this._context.lineTo(x3, y3);
          break;
      }
    }
  };
  function curveLinear(context) {
    return new Linear(context);
  }
  function x2(p) {
    return p[0];
  }
  function y2(p) {
    return p[1];
  }
  function line(x$12, y$12) {
    var defined = constant11(true), context = null, curve = curveLinear, output = null, path2 = withPath(line2);
    x$12 = typeof x$12 === "function" ? x$12 : x$12 === void 0 ? x2 : constant11(x$12);
    y$12 = typeof y$12 === "function" ? y$12 : y$12 === void 0 ? y2 : constant11(y$12);
    function line2(data) {
      var i, n = (data = array6(data)).length, d, defined0 = false, buffer2;
      if (context == null) output = curve(buffer2 = path2());
      for (i = 0; i <= n; ++i) {
        if (!(i < n && defined(d = data[i], i, data)) === defined0) {
          if (defined0 = !defined0) output.lineStart();
          else output.lineEnd();
        }
        if (defined0) output.point(+x$12(d, i, data), +y$12(d, i, data));
      }
      if (buffer2) return output = null, buffer2 + "" || null;
    }
    line2.x = function(_) {
      return arguments.length ? (x$12 = typeof _ === "function" ? _ : constant11(+_), line2) : x$12;
    };
    line2.y = function(_) {
      return arguments.length ? (y$12 = typeof _ === "function" ? _ : constant11(+_), line2) : y$12;
    };
    line2.defined = function(_) {
      return arguments.length ? (defined = typeof _ === "function" ? _ : constant11(!!_), line2) : defined;
    };
    line2.curve = function(_) {
      return arguments.length ? (curve = _, context != null && (output = curve(context)), line2) : curve;
    };
    line2.context = function(_) {
      return arguments.length ? (_ == null ? context = output = null : output = curve(context = _), line2) : context;
    };
    return line2;
  }
  function area4(x02, y02, y12) {
    var x12 = null, defined = constant11(true), context = null, curve = curveLinear, output = null, path2 = withPath(area5);
    x02 = typeof x02 === "function" ? x02 : x02 === void 0 ? x2 : constant11(+x02);
    y02 = typeof y02 === "function" ? y02 : y02 === void 0 ? constant11(0) : constant11(+y02);
    y12 = typeof y12 === "function" ? y12 : y12 === void 0 ? y2 : constant11(+y12);
    function area5(data) {
      var i, j, k2, n = (data = array6(data)).length, d, defined0 = false, buffer2, x0z = new Array(n), y0z = new Array(n);
      if (context == null) output = curve(buffer2 = path2());
      for (i = 0; i <= n; ++i) {
        if (!(i < n && defined(d = data[i], i, data)) === defined0) {
          if (defined0 = !defined0) {
            j = i;
            output.areaStart();
            output.lineStart();
          } else {
            output.lineEnd();
            output.lineStart();
            for (k2 = i - 1; k2 >= j; --k2) {
              output.point(x0z[k2], y0z[k2]);
            }
            output.lineEnd();
            output.areaEnd();
          }
        }
        if (defined0) {
          x0z[i] = +x02(d, i, data), y0z[i] = +y02(d, i, data);
          output.point(x12 ? +x12(d, i, data) : x0z[i], y12 ? +y12(d, i, data) : y0z[i]);
        }
      }
      if (buffer2) return output = null, buffer2 + "" || null;
    }
    function arealine() {
      return line().defined(defined).curve(curve).context(context);
    }
    area5.x = function(_) {
      return arguments.length ? (x02 = typeof _ === "function" ? _ : constant11(+_), x12 = null, area5) : x02;
    };
    area5.x0 = function(_) {
      return arguments.length ? (x02 = typeof _ === "function" ? _ : constant11(+_), area5) : x02;
    };
    area5.x1 = function(_) {
      return arguments.length ? (x12 = _ == null ? null : typeof _ === "function" ? _ : constant11(+_), area5) : x12;
    };
    area5.y = function(_) {
      return arguments.length ? (y02 = typeof _ === "function" ? _ : constant11(+_), y12 = null, area5) : y02;
    };
    area5.y0 = function(_) {
      return arguments.length ? (y02 = typeof _ === "function" ? _ : constant11(+_), area5) : y02;
    };
    area5.y1 = function(_) {
      return arguments.length ? (y12 = _ == null ? null : typeof _ === "function" ? _ : constant11(+_), area5) : y12;
    };
    area5.lineX0 = area5.lineY0 = function() {
      return arealine().x(x02).y(y02);
    };
    area5.lineY1 = function() {
      return arealine().x(x02).y(y12);
    };
    area5.lineX1 = function() {
      return arealine().x(x12).y(y02);
    };
    area5.defined = function(_) {
      return arguments.length ? (defined = typeof _ === "function" ? _ : constant11(!!_), area5) : defined;
    };
    area5.curve = function(_) {
      return arguments.length ? (curve = _, context != null && (output = curve(context)), area5) : curve;
    };
    area5.context = function(_) {
      return arguments.length ? (_ == null ? context = output = null : output = curve(context = _), area5) : context;
    };
    return area5;
  }
  function descending$1(a4, b) {
    return b < a4 ? -1 : b > a4 ? 1 : b >= a4 ? 0 : NaN;
  }
  function identity7(d) {
    return d;
  }
  function pie() {
    var value2 = identity7, sortValues = descending$1, sort2 = null, startAngle = constant11(0), endAngle = constant11(tau6), padAngle = constant11(0);
    function pie2(data) {
      var i, n = (data = array6(data)).length, j, k2, sum4 = 0, index5 = new Array(n), arcs = new Array(n), a0 = +startAngle.apply(this, arguments), da = Math.min(tau6, Math.max(-tau6, endAngle.apply(this, arguments) - a0)), a1, p = Math.min(Math.abs(da) / n, padAngle.apply(this, arguments)), pa = p * (da < 0 ? -1 : 1), v;
      for (i = 0; i < n; ++i) {
        if ((v = arcs[index5[i] = i] = +value2(data[i], i, data)) > 0) {
          sum4 += v;
        }
      }
      if (sortValues != null) index5.sort(function(i2, j2) {
        return sortValues(arcs[i2], arcs[j2]);
      });
      else if (sort2 != null) index5.sort(function(i2, j2) {
        return sort2(data[i2], data[j2]);
      });
      for (i = 0, k2 = sum4 ? (da - n * pa) / sum4 : 0; i < n; ++i, a0 = a1) {
        j = index5[i], v = arcs[j], a1 = a0 + (v > 0 ? v * k2 : 0) + pa, arcs[j] = {
          data: data[j],
          index: i,
          value: v,
          startAngle: a0,
          endAngle: a1,
          padAngle: p
        };
      }
      return arcs;
    }
    pie2.value = function(_) {
      return arguments.length ? (value2 = typeof _ === "function" ? _ : constant11(+_), pie2) : value2;
    };
    pie2.sortValues = function(_) {
      return arguments.length ? (sortValues = _, sort2 = null, pie2) : sortValues;
    };
    pie2.sort = function(_) {
      return arguments.length ? (sort2 = _, sortValues = null, pie2) : sort2;
    };
    pie2.startAngle = function(_) {
      return arguments.length ? (startAngle = typeof _ === "function" ? _ : constant11(+_), pie2) : startAngle;
    };
    pie2.endAngle = function(_) {
      return arguments.length ? (endAngle = typeof _ === "function" ? _ : constant11(+_), pie2) : endAngle;
    };
    pie2.padAngle = function(_) {
      return arguments.length ? (padAngle = typeof _ === "function" ? _ : constant11(+_), pie2) : padAngle;
    };
    return pie2;
  }
  var curveRadialLinear = curveRadial(curveLinear);
  function Radial(curve) {
    this._curve = curve;
  }
  Radial.prototype = {
    areaStart: function() {
      this._curve.areaStart();
    },
    areaEnd: function() {
      this._curve.areaEnd();
    },
    lineStart: function() {
      this._curve.lineStart();
    },
    lineEnd: function() {
      this._curve.lineEnd();
    },
    point: function(a4, r) {
      this._curve.point(r * Math.sin(a4), r * -Math.cos(a4));
    }
  };
  function curveRadial(curve) {
    function radial3(context) {
      return new Radial(curve(context));
    }
    radial3._curve = curve;
    return radial3;
  }
  function lineRadial(l) {
    var c5 = l.curve;
    l.angle = l.x, delete l.x;
    l.radius = l.y, delete l.y;
    l.curve = function(_) {
      return arguments.length ? c5(curveRadial(_)) : c5()._curve;
    };
    return l;
  }
  function lineRadial_default() {
    return lineRadial(line().curve(curveRadialLinear));
  }
  function areaRadial() {
    var a4 = area4().curve(curveRadialLinear), c5 = a4.curve, x02 = a4.lineX0, x12 = a4.lineX1, y02 = a4.lineY0, y12 = a4.lineY1;
    a4.angle = a4.x, delete a4.x;
    a4.startAngle = a4.x0, delete a4.x0;
    a4.endAngle = a4.x1, delete a4.x1;
    a4.radius = a4.y, delete a4.y;
    a4.innerRadius = a4.y0, delete a4.y0;
    a4.outerRadius = a4.y1, delete a4.y1;
    a4.lineStartAngle = function() {
      return lineRadial(x02());
    }, delete a4.lineX0;
    a4.lineEndAngle = function() {
      return lineRadial(x12());
    }, delete a4.lineX1;
    a4.lineInnerRadius = function() {
      return lineRadial(y02());
    }, delete a4.lineY0;
    a4.lineOuterRadius = function() {
      return lineRadial(y12());
    }, delete a4.lineY1;
    a4.curve = function(_) {
      return arguments.length ? c5(curveRadial(_)) : c5()._curve;
    };
    return a4;
  }
  function pointRadial(x3, y3) {
    return [(y3 = +y3) * Math.cos(x3 -= Math.PI / 2), y3 * Math.sin(x3)];
  }
  var Bump = class {
    constructor(context, x3) {
      this._context = context;
      this._x = x3;
    }
    areaStart() {
      this._line = 0;
    }
    areaEnd() {
      this._line = NaN;
    }
    lineStart() {
      this._point = 0;
    }
    lineEnd() {
      if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
      this._line = 1 - this._line;
    }
    point(x3, y3) {
      x3 = +x3, y3 = +y3;
      switch (this._point) {
        case 0: {
          this._point = 1;
          if (this._line) this._context.lineTo(x3, y3);
          else this._context.moveTo(x3, y3);
          break;
        }
        case 1:
          this._point = 2;
        // falls through
        default: {
          if (this._x) this._context.bezierCurveTo(this._x0 = (this._x0 + x3) / 2, this._y0, this._x0, y3, x3, y3);
          else this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + y3) / 2, x3, this._y0, x3, y3);
          break;
        }
      }
      this._x0 = x3, this._y0 = y3;
    }
  };
  var BumpRadial = class {
    constructor(context) {
      this._context = context;
    }
    lineStart() {
      this._point = 0;
    }
    lineEnd() {
    }
    point(x3, y3) {
      x3 = +x3, y3 = +y3;
      if (this._point === 0) {
        this._point = 1;
      } else {
        const p02 = pointRadial(this._x0, this._y0);
        const p1 = pointRadial(this._x0, this._y0 = (this._y0 + y3) / 2);
        const p2 = pointRadial(x3, this._y0);
        const p3 = pointRadial(x3, y3);
        this._context.moveTo(...p02);
        this._context.bezierCurveTo(...p1, ...p2, ...p3);
      }
      this._x0 = x3, this._y0 = y3;
    }
  };
  function bumpX(context) {
    return new Bump(context, true);
  }
  function bumpY(context) {
    return new Bump(context, false);
  }
  function bumpRadial(context) {
    return new BumpRadial(context);
  }
  function linkSource(d) {
    return d.source;
  }
  function linkTarget(d) {
    return d.target;
  }
  function link3(curve) {
    let source = linkSource, target = linkTarget, x$12 = x2, y$12 = y2, context = null, output = null, path2 = withPath(link4);
    function link4() {
      let buffer2;
      const argv = slice4.call(arguments);
      const s2 = source.apply(this, argv);
      const t = target.apply(this, argv);
      if (context == null) output = curve(buffer2 = path2());
      output.lineStart();
      argv[0] = s2, output.point(+x$12.apply(this, argv), +y$12.apply(this, argv));
      argv[0] = t, output.point(+x$12.apply(this, argv), +y$12.apply(this, argv));
      output.lineEnd();
      if (buffer2) return output = null, buffer2 + "" || null;
    }
    link4.source = function(_) {
      return arguments.length ? (source = _, link4) : source;
    };
    link4.target = function(_) {
      return arguments.length ? (target = _, link4) : target;
    };
    link4.x = function(_) {
      return arguments.length ? (x$12 = typeof _ === "function" ? _ : constant11(+_), link4) : x$12;
    };
    link4.y = function(_) {
      return arguments.length ? (y$12 = typeof _ === "function" ? _ : constant11(+_), link4) : y$12;
    };
    link4.context = function(_) {
      return arguments.length ? (_ == null ? context = output = null : output = curve(context = _), link4) : context;
    };
    return link4;
  }
  function linkHorizontal() {
    return link3(bumpX);
  }
  function linkVertical() {
    return link3(bumpY);
  }
  function linkRadial() {
    const l = link3(bumpRadial);
    l.angle = l.x, delete l.x;
    l.radius = l.y, delete l.y;
    return l;
  }
  var sqrt3$2 = sqrt3(3);
  var asterisk = {
    draw(context, size) {
      const r = sqrt3(size + min3(size / 28, 0.75)) * 0.59436;
      const t = r / 2;
      const u2 = t * sqrt3$2;
      context.moveTo(0, r);
      context.lineTo(0, -r);
      context.moveTo(-u2, -t);
      context.lineTo(u2, t);
      context.moveTo(-u2, t);
      context.lineTo(u2, -t);
    }
  };
  var circle2 = {
    draw(context, size) {
      const r = sqrt3(size / pi5);
      context.moveTo(r, 0);
      context.arc(0, 0, r, 0, tau6);
    }
  };
  var cross3 = {
    draw(context, size) {
      const r = sqrt3(size / 5) / 2;
      context.moveTo(-3 * r, -r);
      context.lineTo(-r, -r);
      context.lineTo(-r, -3 * r);
      context.lineTo(r, -3 * r);
      context.lineTo(r, -r);
      context.lineTo(3 * r, -r);
      context.lineTo(3 * r, r);
      context.lineTo(r, r);
      context.lineTo(r, 3 * r);
      context.lineTo(-r, 3 * r);
      context.lineTo(-r, r);
      context.lineTo(-3 * r, r);
      context.closePath();
    }
  };
  var tan30 = sqrt3(1 / 3);
  var tan30_2 = tan30 * 2;
  var diamond = {
    draw(context, size) {
      const y3 = sqrt3(size / tan30_2);
      const x3 = y3 * tan30;
      context.moveTo(0, -y3);
      context.lineTo(x3, 0);
      context.lineTo(0, y3);
      context.lineTo(-x3, 0);
      context.closePath();
    }
  };
  var diamond2 = {
    draw(context, size) {
      const r = sqrt3(size) * 0.62625;
      context.moveTo(0, -r);
      context.lineTo(r, 0);
      context.lineTo(0, r);
      context.lineTo(-r, 0);
      context.closePath();
    }
  };
  var plus = {
    draw(context, size) {
      const r = sqrt3(size - min3(size / 7, 2)) * 0.87559;
      context.moveTo(-r, 0);
      context.lineTo(r, 0);
      context.moveTo(0, r);
      context.lineTo(0, -r);
    }
  };
  var square2 = {
    draw(context, size) {
      const w = sqrt3(size);
      const x3 = -w / 2;
      context.rect(x3, x3, w, w);
    }
  };
  var square22 = {
    draw(context, size) {
      const r = sqrt3(size) * 0.4431;
      context.moveTo(r, r);
      context.lineTo(r, -r);
      context.lineTo(-r, -r);
      context.lineTo(-r, r);
      context.closePath();
    }
  };
  var ka = 0.8908130915292852;
  var kr = sin3(pi5 / 10) / sin3(7 * pi5 / 10);
  var kx = sin3(tau6 / 10) * kr;
  var ky = -cos3(tau6 / 10) * kr;
  var star = {
    draw(context, size) {
      const r = sqrt3(size * ka);
      const x3 = kx * r;
      const y3 = ky * r;
      context.moveTo(0, -r);
      context.lineTo(x3, y3);
      for (let i = 1; i < 5; ++i) {
        const a4 = tau6 * i / 5;
        const c5 = cos3(a4);
        const s2 = sin3(a4);
        context.lineTo(s2 * r, -c5 * r);
        context.lineTo(c5 * x3 - s2 * y3, s2 * x3 + c5 * y3);
      }
      context.closePath();
    }
  };
  var sqrt3$1 = sqrt3(3);
  var triangle = {
    draw(context, size) {
      const y3 = -sqrt3(size / (sqrt3$1 * 3));
      context.moveTo(0, y3 * 2);
      context.lineTo(-sqrt3$1 * y3, -y3);
      context.lineTo(sqrt3$1 * y3, -y3);
      context.closePath();
    }
  };
  var sqrt32 = sqrt3(3);
  var triangle2 = {
    draw(context, size) {
      const s2 = sqrt3(size) * 0.6824;
      const t = s2 / 2;
      const u2 = s2 * sqrt32 / 2;
      context.moveTo(0, -s2);
      context.lineTo(u2, t);
      context.lineTo(-u2, t);
      context.closePath();
    }
  };
  var c4 = -0.5;
  var s = sqrt3(3) / 2;
  var k = 1 / sqrt3(12);
  var a3 = (k / 2 + 1) * 3;
  var wye = {
    draw(context, size) {
      const r = sqrt3(size / a3);
      const x02 = r / 2, y02 = r * k;
      const x12 = x02, y12 = r * k + r;
      const x22 = -x12, y22 = y12;
      context.moveTo(x02, y02);
      context.lineTo(x12, y12);
      context.lineTo(x22, y22);
      context.lineTo(c4 * x02 - s * y02, s * x02 + c4 * y02);
      context.lineTo(c4 * x12 - s * y12, s * x12 + c4 * y12);
      context.lineTo(c4 * x22 - s * y22, s * x22 + c4 * y22);
      context.lineTo(c4 * x02 + s * y02, c4 * y02 - s * x02);
      context.lineTo(c4 * x12 + s * y12, c4 * y12 - s * x12);
      context.lineTo(c4 * x22 + s * y22, c4 * y22 - s * x22);
      context.closePath();
    }
  };
  var times = {
    draw(context, size) {
      const r = sqrt3(size - min3(size / 6, 1.7)) * 0.6189;
      context.moveTo(-r, -r);
      context.lineTo(r, r);
      context.moveTo(-r, r);
      context.lineTo(r, -r);
    }
  };
  var symbolsFill = [
    circle2,
    cross3,
    diamond,
    square2,
    star,
    triangle,
    wye
  ];
  var symbolsStroke = [
    circle2,
    plus,
    times,
    triangle2,
    asterisk,
    square22,
    diamond2
  ];
  function Symbol2(type2, size) {
    let context = null, path2 = withPath(symbol);
    type2 = typeof type2 === "function" ? type2 : constant11(type2 || circle2);
    size = typeof size === "function" ? size : constant11(size === void 0 ? 64 : +size);
    function symbol() {
      let buffer2;
      if (!context) context = buffer2 = path2();
      type2.apply(this, arguments).draw(context, +size.apply(this, arguments));
      if (buffer2) return context = null, buffer2 + "" || null;
    }
    symbol.type = function(_) {
      return arguments.length ? (type2 = typeof _ === "function" ? _ : constant11(_), symbol) : type2;
    };
    symbol.size = function(_) {
      return arguments.length ? (size = typeof _ === "function" ? _ : constant11(+_), symbol) : size;
    };
    symbol.context = function(_) {
      return arguments.length ? (context = _ == null ? null : _, symbol) : context;
    };
    return symbol;
  }
  function noop4() {
  }
  function point$3(that, x3, y3) {
    that._context.bezierCurveTo(
      (2 * that._x0 + that._x1) / 3,
      (2 * that._y0 + that._y1) / 3,
      (that._x0 + 2 * that._x1) / 3,
      (that._y0 + 2 * that._y1) / 3,
      (that._x0 + 4 * that._x1 + x3) / 6,
      (that._y0 + 4 * that._y1 + y3) / 6
    );
  }
  function Basis(context) {
    this._context = context;
  }
  Basis.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x0 = this._x1 = this._y0 = this._y1 = NaN;
      this._point = 0;
    },
    lineEnd: function() {
      switch (this._point) {
        case 3:
          point$3(this, this._x1, this._y1);
        // falls through
        case 2:
          this._context.lineTo(this._x1, this._y1);
          break;
      }
      if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
      this._line = 1 - this._line;
    },
    point: function(x3, y3) {
      x3 = +x3, y3 = +y3;
      switch (this._point) {
        case 0:
          this._point = 1;
          this._line ? this._context.lineTo(x3, y3) : this._context.moveTo(x3, y3);
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3;
          this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
        // falls through
        default:
          point$3(this, x3, y3);
          break;
      }
      this._x0 = this._x1, this._x1 = x3;
      this._y0 = this._y1, this._y1 = y3;
    }
  };
  function basis2(context) {
    return new Basis(context);
  }
  function BasisClosed(context) {
    this._context = context;
  }
  BasisClosed.prototype = {
    areaStart: noop4,
    areaEnd: noop4,
    lineStart: function() {
      this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN;
      this._point = 0;
    },
    lineEnd: function() {
      switch (this._point) {
        case 1: {
          this._context.moveTo(this._x2, this._y2);
          this._context.closePath();
          break;
        }
        case 2: {
          this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3);
          this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3);
          this._context.closePath();
          break;
        }
        case 3: {
          this.point(this._x2, this._y2);
          this.point(this._x3, this._y3);
          this.point(this._x4, this._y4);
          break;
        }
      }
    },
    point: function(x3, y3) {
      x3 = +x3, y3 = +y3;
      switch (this._point) {
        case 0:
          this._point = 1;
          this._x2 = x3, this._y2 = y3;
          break;
        case 1:
          this._point = 2;
          this._x3 = x3, this._y3 = y3;
          break;
        case 2:
          this._point = 3;
          this._x4 = x3, this._y4 = y3;
          this._context.moveTo((this._x0 + 4 * this._x1 + x3) / 6, (this._y0 + 4 * this._y1 + y3) / 6);
          break;
        default:
          point$3(this, x3, y3);
          break;
      }
      this._x0 = this._x1, this._x1 = x3;
      this._y0 = this._y1, this._y1 = y3;
    }
  };
  function basisClosed2(context) {
    return new BasisClosed(context);
  }
  function BasisOpen(context) {
    this._context = context;
  }
  BasisOpen.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x0 = this._x1 = this._y0 = this._y1 = NaN;
      this._point = 0;
    },
    lineEnd: function() {
      if (this._line || this._line !== 0 && this._point === 3) this._context.closePath();
      this._line = 1 - this._line;
    },
    point: function(x3, y3) {
      x3 = +x3, y3 = +y3;
      switch (this._point) {
        case 0:
          this._point = 1;
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3;
          var x02 = (this._x0 + 4 * this._x1 + x3) / 6, y02 = (this._y0 + 4 * this._y1 + y3) / 6;
          this._line ? this._context.lineTo(x02, y02) : this._context.moveTo(x02, y02);
          break;
        case 3:
          this._point = 4;
        // falls through
        default:
          point$3(this, x3, y3);
          break;
      }
      this._x0 = this._x1, this._x1 = x3;
      this._y0 = this._y1, this._y1 = y3;
    }
  };
  function basisOpen(context) {
    return new BasisOpen(context);
  }
  function Bundle(context, beta2) {
    this._basis = new Basis(context);
    this._beta = beta2;
  }
  Bundle.prototype = {
    lineStart: function() {
      this._x = [];
      this._y = [];
      this._basis.lineStart();
    },
    lineEnd: function() {
      var x3 = this._x, y3 = this._y, j = x3.length - 1;
      if (j > 0) {
        var x02 = x3[0], y02 = y3[0], dx = x3[j] - x02, dy = y3[j] - y02, i = -1, t;
        while (++i <= j) {
          t = i / j;
          this._basis.point(
            this._beta * x3[i] + (1 - this._beta) * (x02 + t * dx),
            this._beta * y3[i] + (1 - this._beta) * (y02 + t * dy)
          );
        }
      }
      this._x = this._y = null;
      this._basis.lineEnd();
    },
    point: function(x3, y3) {
      this._x.push(+x3);
      this._y.push(+y3);
    }
  };
  var bundle = (function custom12(beta2) {
    function bundle2(context) {
      return beta2 === 1 ? new Basis(context) : new Bundle(context, beta2);
    }
    bundle2.beta = function(beta3) {
      return custom12(+beta3);
    };
    return bundle2;
  })(0.85);
  function point$2(that, x3, y3) {
    that._context.bezierCurveTo(
      that._x1 + that._k * (that._x2 - that._x0),
      that._y1 + that._k * (that._y2 - that._y0),
      that._x2 + that._k * (that._x1 - x3),
      that._y2 + that._k * (that._y1 - y3),
      that._x2,
      that._y2
    );
  }
  function Cardinal(context, tension) {
    this._context = context;
    this._k = (1 - tension) / 6;
  }
  Cardinal.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
      this._point = 0;
    },
    lineEnd: function() {
      switch (this._point) {
        case 2:
          this._context.lineTo(this._x2, this._y2);
          break;
        case 3:
          point$2(this, this._x1, this._y1);
          break;
      }
      if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
      this._line = 1 - this._line;
    },
    point: function(x3, y3) {
      x3 = +x3, y3 = +y3;
      switch (this._point) {
        case 0:
          this._point = 1;
          this._line ? this._context.lineTo(x3, y3) : this._context.moveTo(x3, y3);
          break;
        case 1:
          this._point = 2;
          this._x1 = x3, this._y1 = y3;
          break;
        case 2:
          this._point = 3;
        // falls through
        default:
          point$2(this, x3, y3);
          break;
      }
      this._x0 = this._x1, this._x1 = this._x2, this._x2 = x3;
      this._y0 = this._y1, this._y1 = this._y2, this._y2 = y3;
    }
  };
  var cardinal = (function custom13(tension) {
    function cardinal2(context) {
      return new Cardinal(context, tension);
    }
    cardinal2.tension = function(tension2) {
      return custom13(+tension2);
    };
    return cardinal2;
  })(0);
  function CardinalClosed(context, tension) {
    this._context = context;
    this._k = (1 - tension) / 6;
  }
  CardinalClosed.prototype = {
    areaStart: noop4,
    areaEnd: noop4,
    lineStart: function() {
      this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN;
      this._point = 0;
    },
    lineEnd: function() {
      switch (this._point) {
        case 1: {
          this._context.moveTo(this._x3, this._y3);
          this._context.closePath();
          break;
        }
        case 2: {
          this._context.lineTo(this._x3, this._y3);
          this._context.closePath();
          break;
        }
        case 3: {
          this.point(this._x3, this._y3);
          this.point(this._x4, this._y4);
          this.point(this._x5, this._y5);
          break;
        }
      }
    },
    point: function(x3, y3) {
      x3 = +x3, y3 = +y3;
      switch (this._point) {
        case 0:
          this._point = 1;
          this._x3 = x3, this._y3 = y3;
          break;
        case 1:
          this._point = 2;
          this._context.moveTo(this._x4 = x3, this._y4 = y3);
          break;
        case 2:
          this._point = 3;
          this._x5 = x3, this._y5 = y3;
          break;
        default:
          point$2(this, x3, y3);
          break;
      }
      this._x0 = this._x1, this._x1 = this._x2, this._x2 = x3;
      this._y0 = this._y1, this._y1 = this._y2, this._y2 = y3;
    }
  };
  var cardinalClosed = (function custom14(tension) {
    function cardinal2(context) {
      return new CardinalClosed(context, tension);
    }
    cardinal2.tension = function(tension2) {
      return custom14(+tension2);
    };
    return cardinal2;
  })(0);
  function CardinalOpen(context, tension) {
    this._context = context;
    this._k = (1 - tension) / 6;
  }
  CardinalOpen.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
      this._point = 0;
    },
    lineEnd: function() {
      if (this._line || this._line !== 0 && this._point === 3) this._context.closePath();
      this._line = 1 - this._line;
    },
    point: function(x3, y3) {
      x3 = +x3, y3 = +y3;
      switch (this._point) {
        case 0:
          this._point = 1;
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3;
          this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
          break;
        case 3:
          this._point = 4;
        // falls through
        default:
          point$2(this, x3, y3);
          break;
      }
      this._x0 = this._x1, this._x1 = this._x2, this._x2 = x3;
      this._y0 = this._y1, this._y1 = this._y2, this._y2 = y3;
    }
  };
  var cardinalOpen = (function custom15(tension) {
    function cardinal2(context) {
      return new CardinalOpen(context, tension);
    }
    cardinal2.tension = function(tension2) {
      return custom15(+tension2);
    };
    return cardinal2;
  })(0);
  function point$1(that, x3, y3) {
    var x12 = that._x1, y12 = that._y1, x22 = that._x2, y22 = that._y2;
    if (that._l01_a > epsilon7) {
      var a4 = 2 * that._l01_2a + 3 * that._l01_a * that._l12_a + that._l12_2a, n = 3 * that._l01_a * (that._l01_a + that._l12_a);
      x12 = (x12 * a4 - that._x0 * that._l12_2a + that._x2 * that._l01_2a) / n;
      y12 = (y12 * a4 - that._y0 * that._l12_2a + that._y2 * that._l01_2a) / n;
    }
    if (that._l23_a > epsilon7) {
      var b = 2 * that._l23_2a + 3 * that._l23_a * that._l12_a + that._l12_2a, m3 = 3 * that._l23_a * (that._l23_a + that._l12_a);
      x22 = (x22 * b + that._x1 * that._l23_2a - x3 * that._l12_2a) / m3;
      y22 = (y22 * b + that._y1 * that._l23_2a - y3 * that._l12_2a) / m3;
    }
    that._context.bezierCurveTo(x12, y12, x22, y22, that._x2, that._y2);
  }
  function CatmullRom(context, alpha) {
    this._context = context;
    this._alpha = alpha;
  }
  CatmullRom.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
      this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
    },
    lineEnd: function() {
      switch (this._point) {
        case 2:
          this._context.lineTo(this._x2, this._y2);
          break;
        case 3:
          this.point(this._x2, this._y2);
          break;
      }
      if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
      this._line = 1 - this._line;
    },
    point: function(x3, y3) {
      x3 = +x3, y3 = +y3;
      if (this._point) {
        var x23 = this._x2 - x3, y23 = this._y2 - y3;
        this._l23_a = Math.sqrt(this._l23_2a = Math.pow(x23 * x23 + y23 * y23, this._alpha));
      }
      switch (this._point) {
        case 0:
          this._point = 1;
          this._line ? this._context.lineTo(x3, y3) : this._context.moveTo(x3, y3);
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3;
        // falls through
        default:
          point$1(this, x3, y3);
          break;
      }
      this._l01_a = this._l12_a, this._l12_a = this._l23_a;
      this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a;
      this._x0 = this._x1, this._x1 = this._x2, this._x2 = x3;
      this._y0 = this._y1, this._y1 = this._y2, this._y2 = y3;
    }
  };
  var catmullRom = (function custom16(alpha) {
    function catmullRom2(context) {
      return alpha ? new CatmullRom(context, alpha) : new Cardinal(context, 0);
    }
    catmullRom2.alpha = function(alpha2) {
      return custom16(+alpha2);
    };
    return catmullRom2;
  })(0.5);
  function CatmullRomClosed(context, alpha) {
    this._context = context;
    this._alpha = alpha;
  }
  CatmullRomClosed.prototype = {
    areaStart: noop4,
    areaEnd: noop4,
    lineStart: function() {
      this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN;
      this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
    },
    lineEnd: function() {
      switch (this._point) {
        case 1: {
          this._context.moveTo(this._x3, this._y3);
          this._context.closePath();
          break;
        }
        case 2: {
          this._context.lineTo(this._x3, this._y3);
          this._context.closePath();
          break;
        }
        case 3: {
          this.point(this._x3, this._y3);
          this.point(this._x4, this._y4);
          this.point(this._x5, this._y5);
          break;
        }
      }
    },
    point: function(x3, y3) {
      x3 = +x3, y3 = +y3;
      if (this._point) {
        var x23 = this._x2 - x3, y23 = this._y2 - y3;
        this._l23_a = Math.sqrt(this._l23_2a = Math.pow(x23 * x23 + y23 * y23, this._alpha));
      }
      switch (this._point) {
        case 0:
          this._point = 1;
          this._x3 = x3, this._y3 = y3;
          break;
        case 1:
          this._point = 2;
          this._context.moveTo(this._x4 = x3, this._y4 = y3);
          break;
        case 2:
          this._point = 3;
          this._x5 = x3, this._y5 = y3;
          break;
        default:
          point$1(this, x3, y3);
          break;
      }
      this._l01_a = this._l12_a, this._l12_a = this._l23_a;
      this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a;
      this._x0 = this._x1, this._x1 = this._x2, this._x2 = x3;
      this._y0 = this._y1, this._y1 = this._y2, this._y2 = y3;
    }
  };
  var catmullRomClosed = (function custom17(alpha) {
    function catmullRom2(context) {
      return alpha ? new CatmullRomClosed(context, alpha) : new CardinalClosed(context, 0);
    }
    catmullRom2.alpha = function(alpha2) {
      return custom17(+alpha2);
    };
    return catmullRom2;
  })(0.5);
  function CatmullRomOpen(context, alpha) {
    this._context = context;
    this._alpha = alpha;
  }
  CatmullRomOpen.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
      this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
    },
    lineEnd: function() {
      if (this._line || this._line !== 0 && this._point === 3) this._context.closePath();
      this._line = 1 - this._line;
    },
    point: function(x3, y3) {
      x3 = +x3, y3 = +y3;
      if (this._point) {
        var x23 = this._x2 - x3, y23 = this._y2 - y3;
        this._l23_a = Math.sqrt(this._l23_2a = Math.pow(x23 * x23 + y23 * y23, this._alpha));
      }
      switch (this._point) {
        case 0:
          this._point = 1;
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3;
          this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
          break;
        case 3:
          this._point = 4;
        // falls through
        default:
          point$1(this, x3, y3);
          break;
      }
      this._l01_a = this._l12_a, this._l12_a = this._l23_a;
      this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a;
      this._x0 = this._x1, this._x1 = this._x2, this._x2 = x3;
      this._y0 = this._y1, this._y1 = this._y2, this._y2 = y3;
    }
  };
  var catmullRomOpen = (function custom18(alpha) {
    function catmullRom2(context) {
      return alpha ? new CatmullRomOpen(context, alpha) : new CardinalOpen(context, 0);
    }
    catmullRom2.alpha = function(alpha2) {
      return custom18(+alpha2);
    };
    return catmullRom2;
  })(0.5);
  function LinearClosed(context) {
    this._context = context;
  }
  LinearClosed.prototype = {
    areaStart: noop4,
    areaEnd: noop4,
    lineStart: function() {
      this._point = 0;
    },
    lineEnd: function() {
      if (this._point) this._context.closePath();
    },
    point: function(x3, y3) {
      x3 = +x3, y3 = +y3;
      if (this._point) this._context.lineTo(x3, y3);
      else this._point = 1, this._context.moveTo(x3, y3);
    }
  };
  function linearClosed(context) {
    return new LinearClosed(context);
  }
  function sign2(x3) {
    return x3 < 0 ? -1 : 1;
  }
  function slope3(that, x22, y22) {
    var h0 = that._x1 - that._x0, h1 = x22 - that._x1, s0 = (that._y1 - that._y0) / (h0 || h1 < 0 && -0), s1 = (y22 - that._y1) / (h1 || h0 < 0 && -0), p = (s0 * h1 + s1 * h0) / (h0 + h1);
    return (sign2(s0) + sign2(s1)) * Math.min(Math.abs(s0), Math.abs(s1), 0.5 * Math.abs(p)) || 0;
  }
  function slope2(that, t) {
    var h = that._x1 - that._x0;
    return h ? (3 * (that._y1 - that._y0) / h - t) / 2 : t;
  }
  function point2(that, t03, t13) {
    var x02 = that._x0, y02 = that._y0, x12 = that._x1, y12 = that._y1, dx = (x12 - x02) / 3;
    that._context.bezierCurveTo(x02 + dx, y02 + dx * t03, x12 - dx, y12 - dx * t13, x12, y12);
  }
  function MonotoneX(context) {
    this._context = context;
  }
  MonotoneX.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN;
      this._point = 0;
    },
    lineEnd: function() {
      switch (this._point) {
        case 2:
          this._context.lineTo(this._x1, this._y1);
          break;
        case 3:
          point2(this, this._t0, slope2(this, this._t0));
          break;
      }
      if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
      this._line = 1 - this._line;
    },
    point: function(x3, y3) {
      var t13 = NaN;
      x3 = +x3, y3 = +y3;
      if (x3 === this._x1 && y3 === this._y1) return;
      switch (this._point) {
        case 0:
          this._point = 1;
          this._line ? this._context.lineTo(x3, y3) : this._context.moveTo(x3, y3);
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3;
          point2(this, slope2(this, t13 = slope3(this, x3, y3)), t13);
          break;
        default:
          point2(this, this._t0, t13 = slope3(this, x3, y3));
          break;
      }
      this._x0 = this._x1, this._x1 = x3;
      this._y0 = this._y1, this._y1 = y3;
      this._t0 = t13;
    }
  };
  function MonotoneY(context) {
    this._context = new ReflectContext(context);
  }
  (MonotoneY.prototype = Object.create(MonotoneX.prototype)).point = function(x3, y3) {
    MonotoneX.prototype.point.call(this, y3, x3);
  };
  function ReflectContext(context) {
    this._context = context;
  }
  ReflectContext.prototype = {
    moveTo: function(x3, y3) {
      this._context.moveTo(y3, x3);
    },
    closePath: function() {
      this._context.closePath();
    },
    lineTo: function(x3, y3) {
      this._context.lineTo(y3, x3);
    },
    bezierCurveTo: function(x12, y12, x22, y22, x3, y3) {
      this._context.bezierCurveTo(y12, x12, y22, x22, y3, x3);
    }
  };
  function monotoneX(context) {
    return new MonotoneX(context);
  }
  function monotoneY(context) {
    return new MonotoneY(context);
  }
  function Natural(context) {
    this._context = context;
  }
  Natural.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x = [];
      this._y = [];
    },
    lineEnd: function() {
      var x3 = this._x, y3 = this._y, n = x3.length;
      if (n) {
        this._line ? this._context.lineTo(x3[0], y3[0]) : this._context.moveTo(x3[0], y3[0]);
        if (n === 2) {
          this._context.lineTo(x3[1], y3[1]);
        } else {
          var px = controlPoints(x3), py = controlPoints(y3);
          for (var i0 = 0, i1 = 1; i1 < n; ++i0, ++i1) {
            this._context.bezierCurveTo(px[0][i0], py[0][i0], px[1][i0], py[1][i0], x3[i1], y3[i1]);
          }
        }
      }
      if (this._line || this._line !== 0 && n === 1) this._context.closePath();
      this._line = 1 - this._line;
      this._x = this._y = null;
    },
    point: function(x3, y3) {
      this._x.push(+x3);
      this._y.push(+y3);
    }
  };
  function controlPoints(x3) {
    var i, n = x3.length - 1, m3, a4 = new Array(n), b = new Array(n), r = new Array(n);
    a4[0] = 0, b[0] = 2, r[0] = x3[0] + 2 * x3[1];
    for (i = 1; i < n - 1; ++i) a4[i] = 1, b[i] = 4, r[i] = 4 * x3[i] + 2 * x3[i + 1];
    a4[n - 1] = 2, b[n - 1] = 7, r[n - 1] = 8 * x3[n - 1] + x3[n];
    for (i = 1; i < n; ++i) m3 = a4[i] / b[i - 1], b[i] -= m3, r[i] -= m3 * r[i - 1];
    a4[n - 1] = r[n - 1] / b[n - 1];
    for (i = n - 2; i >= 0; --i) a4[i] = (r[i] - a4[i + 1]) / b[i];
    b[n - 1] = (x3[n] + a4[n - 1]) / 2;
    for (i = 0; i < n - 1; ++i) b[i] = 2 * x3[i + 1] - a4[i + 1];
    return [a4, b];
  }
  function natural(context) {
    return new Natural(context);
  }
  function Step(context, t) {
    this._context = context;
    this._t = t;
  }
  Step.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x = this._y = NaN;
      this._point = 0;
    },
    lineEnd: function() {
      if (0 < this._t && this._t < 1 && this._point === 2) this._context.lineTo(this._x, this._y);
      if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
      if (this._line >= 0) this._t = 1 - this._t, this._line = 1 - this._line;
    },
    point: function(x3, y3) {
      x3 = +x3, y3 = +y3;
      switch (this._point) {
        case 0:
          this._point = 1;
          this._line ? this._context.lineTo(x3, y3) : this._context.moveTo(x3, y3);
          break;
        case 1:
          this._point = 2;
        // falls through
        default: {
          if (this._t <= 0) {
            this._context.lineTo(this._x, y3);
            this._context.lineTo(x3, y3);
          } else {
            var x12 = this._x * (1 - this._t) + x3 * this._t;
            this._context.lineTo(x12, this._y);
            this._context.lineTo(x12, y3);
          }
          break;
        }
      }
      this._x = x3, this._y = y3;
    }
  };
  function step(context) {
    return new Step(context, 0.5);
  }
  function stepBefore(context) {
    return new Step(context, 0);
  }
  function stepAfter(context) {
    return new Step(context, 1);
  }
  function none$1(series, order) {
    if (!((n = series.length) > 1)) return;
    for (var i = 1, j, s0, s1 = series[order[0]], n, m3 = s1.length; i < n; ++i) {
      s0 = s1, s1 = series[order[i]];
      for (j = 0; j < m3; ++j) {
        s1[j][1] += s1[j][0] = isNaN(s0[j][1]) ? s0[j][0] : s0[j][1];
      }
    }
  }
  function none2(series) {
    var n = series.length, o = new Array(n);
    while (--n >= 0) o[n] = n;
    return o;
  }
  function stackValue(d, key) {
    return d[key];
  }
  function stackSeries(key) {
    const series = [];
    series.key = key;
    return series;
  }
  function stack() {
    var keys = constant11([]), order = none2, offset = none$1, value2 = stackValue;
    function stack2(data) {
      var sz = Array.from(keys.apply(this, arguments), stackSeries), i, n = sz.length, j = -1, oz;
      for (const d of data) {
        for (i = 0, ++j; i < n; ++i) {
          (sz[i][j] = [0, +value2(d, sz[i].key, j, data)]).data = d;
        }
      }
      for (i = 0, oz = array6(order(sz)); i < n; ++i) {
        sz[oz[i]].index = i;
      }
      offset(sz, oz);
      return sz;
    }
    stack2.keys = function(_) {
      return arguments.length ? (keys = typeof _ === "function" ? _ : constant11(Array.from(_)), stack2) : keys;
    };
    stack2.value = function(_) {
      return arguments.length ? (value2 = typeof _ === "function" ? _ : constant11(+_), stack2) : value2;
    };
    stack2.order = function(_) {
      return arguments.length ? (order = _ == null ? none2 : typeof _ === "function" ? _ : constant11(Array.from(_)), stack2) : order;
    };
    stack2.offset = function(_) {
      return arguments.length ? (offset = _ == null ? none$1 : _, stack2) : offset;
    };
    return stack2;
  }
  function expand(series, order) {
    if (!((n = series.length) > 0)) return;
    for (var i, n, j = 0, m3 = series[0].length, y3; j < m3; ++j) {
      for (y3 = i = 0; i < n; ++i) y3 += series[i][j][1] || 0;
      if (y3) for (i = 0; i < n; ++i) series[i][j][1] /= y3;
    }
    none$1(series, order);
  }
  function diverging2(series, order) {
    if (!((n = series.length) > 0)) return;
    for (var i, j = 0, d, dy, yp, yn, n, m3 = series[order[0]].length; j < m3; ++j) {
      for (yp = yn = 0, i = 0; i < n; ++i) {
        if ((dy = (d = series[order[i]][j])[1] - d[0]) > 0) {
          d[0] = yp, d[1] = yp += dy;
        } else if (dy < 0) {
          d[1] = yn, d[0] = yn += dy;
        } else {
          d[0] = 0, d[1] = dy;
        }
      }
    }
  }
  function silhouette(series, order) {
    if (!((n = series.length) > 0)) return;
    for (var j = 0, s0 = series[order[0]], n, m3 = s0.length; j < m3; ++j) {
      for (var i = 0, y3 = 0; i < n; ++i) y3 += series[i][j][1] || 0;
      s0[j][1] += s0[j][0] = -y3 / 2;
    }
    none$1(series, order);
  }
  function wiggle(series, order) {
    if (!((n = series.length) > 0) || !((m3 = (s0 = series[order[0]]).length) > 0)) return;
    for (var y3 = 0, j = 1, s0, m3, n; j < m3; ++j) {
      for (var i = 0, s1 = 0, s2 = 0; i < n; ++i) {
        var si = series[order[i]], sij0 = si[j][1] || 0, sij1 = si[j - 1][1] || 0, s3 = (sij0 - sij1) / 2;
        for (var k2 = 0; k2 < i; ++k2) {
          var sk = series[order[k2]], skj0 = sk[j][1] || 0, skj1 = sk[j - 1][1] || 0;
          s3 += skj0 - skj1;
        }
        s1 += sij0, s2 += s3 * sij0;
      }
      s0[j - 1][1] += s0[j - 1][0] = y3;
      if (s1) y3 -= s2 / s1;
    }
    s0[j - 1][1] += s0[j - 1][0] = y3;
    none$1(series, order);
  }
  function appearance(series) {
    var peaks = series.map(peak);
    return none2(series).sort(function(a4, b) {
      return peaks[a4] - peaks[b];
    });
  }
  function peak(series) {
    var i = -1, j = 0, n = series.length, vi, vj = -Infinity;
    while (++i < n) if ((vi = +series[i][1]) > vj) vj = vi, j = i;
    return j;
  }
  function ascending4(series) {
    var sums = series.map(sum3);
    return none2(series).sort(function(a4, b) {
      return sums[a4] - sums[b];
    });
  }
  function sum3(series) {
    var s2 = 0, i = -1, n = series.length, v;
    while (++i < n) if (v = +series[i][1]) s2 += v;
    return s2;
  }
  function descending2(series) {
    return ascending4(series).reverse();
  }
  function insideOut(series) {
    var n = series.length, i, j, sums = series.map(sum3), order = appearance(series), top2 = 0, bottom2 = 0, tops = [], bottoms = [];
    for (i = 0; i < n; ++i) {
      j = order[i];
      if (top2 < bottom2) {
        top2 += sums[j];
        tops.push(j);
      } else {
        bottom2 += sums[j];
        bottoms.push(j);
      }
    }
    return bottoms.reverse().concat(tops);
  }
  function reverse2(series) {
    return none2(series).reverse();
  }

  // node_modules/d3-zoom/dist/d3-zoom.mjs
  var constant12 = (x3) => () => x3;
  function ZoomEvent(type2, {
    sourceEvent: sourceEvent2,
    target,
    transform: transform3,
    dispatch: dispatch2
  }) {
    Object.defineProperties(this, {
      type: { value: type2, enumerable: true, configurable: true },
      sourceEvent: { value: sourceEvent2, enumerable: true, configurable: true },
      target: { value: target, enumerable: true, configurable: true },
      transform: { value: transform3, enumerable: true, configurable: true },
      _: { value: dispatch2 }
    });
  }
  function Transform(k2, x3, y3) {
    this.k = k2;
    this.x = x3;
    this.y = y3;
  }
  Transform.prototype = {
    constructor: Transform,
    scale: function(k2) {
      return k2 === 1 ? this : new Transform(this.k * k2, this.x, this.y);
    },
    translate: function(x3, y3) {
      return x3 === 0 & y3 === 0 ? this : new Transform(this.k, this.x + this.k * x3, this.y + this.k * y3);
    },
    apply: function(point3) {
      return [point3[0] * this.k + this.x, point3[1] * this.k + this.y];
    },
    applyX: function(x3) {
      return x3 * this.k + this.x;
    },
    applyY: function(y3) {
      return y3 * this.k + this.y;
    },
    invert: function(location) {
      return [(location[0] - this.x) / this.k, (location[1] - this.y) / this.k];
    },
    invertX: function(x3) {
      return (x3 - this.x) / this.k;
    },
    invertY: function(y3) {
      return (y3 - this.y) / this.k;
    },
    rescaleX: function(x3) {
      return x3.copy().domain(x3.range().map(this.invertX, this).map(x3.invert, x3));
    },
    rescaleY: function(y3) {
      return y3.copy().domain(y3.range().map(this.invertY, this).map(y3.invert, y3));
    },
    toString: function() {
      return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
    }
  };
  var identity8 = new Transform(1, 0, 0);
  transform2.prototype = Transform.prototype;
  function transform2(node) {
    while (!node.__zoom) if (!(node = node.parentNode)) return identity8;
    return node.__zoom;
  }
  function nopropagation3(event) {
    event.stopImmediatePropagation();
  }
  function noevent3(event) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
  function defaultFilter3(event) {
    return (!event.ctrlKey || event.type === "wheel") && !event.button;
  }
  function defaultExtent2() {
    var e = this;
    if (e instanceof SVGElement) {
      e = e.ownerSVGElement || e;
      if (e.hasAttribute("viewBox")) {
        e = e.viewBox.baseVal;
        return [[e.x, e.y], [e.x + e.width, e.y + e.height]];
      }
      return [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]];
    }
    return [[0, 0], [e.clientWidth, e.clientHeight]];
  }
  function defaultTransform() {
    return this.__zoom || identity8;
  }
  function defaultWheelDelta(event) {
    return -event.deltaY * (event.deltaMode === 1 ? 0.05 : event.deltaMode ? 1 : 2e-3) * (event.ctrlKey ? 10 : 1);
  }
  function defaultTouchable3() {
    return navigator.maxTouchPoints || "ontouchstart" in this;
  }
  function defaultConstrain(transform3, extent3, translateExtent) {
    var dx0 = transform3.invertX(extent3[0][0]) - translateExtent[0][0], dx1 = transform3.invertX(extent3[1][0]) - translateExtent[1][0], dy0 = transform3.invertY(extent3[0][1]) - translateExtent[0][1], dy1 = transform3.invertY(extent3[1][1]) - translateExtent[1][1];
    return transform3.translate(
      dx1 > dx0 ? (dx0 + dx1) / 2 : Math.min(0, dx0) || Math.max(0, dx1),
      dy1 > dy0 ? (dy0 + dy1) / 2 : Math.min(0, dy0) || Math.max(0, dy1)
    );
  }
  function zoom2() {
    var filter3 = defaultFilter3, extent3 = defaultExtent2, constrain = defaultConstrain, wheelDelta = defaultWheelDelta, touchable = defaultTouchable3, scaleExtent = [0, Infinity], translateExtent = [[-Infinity, -Infinity], [Infinity, Infinity]], duration = 250, interpolate3 = zoom, listeners = dispatch("start", "zoom", "end"), touchstarting, touchfirst, touchending, touchDelay = 500, wheelDelay = 150, clickDistance2 = 0, tapDistance = 10;
    function zoom3(selection2) {
      selection2.property("__zoom", defaultTransform).on("wheel.zoom", wheeled, { passive: false }).on("mousedown.zoom", mousedowned).on("dblclick.zoom", dblclicked).filter(touchable).on("touchstart.zoom", touchstarted).on("touchmove.zoom", touchmoved).on("touchend.zoom touchcancel.zoom", touchended).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
    }
    zoom3.transform = function(collection, transform3, point3, event) {
      var selection2 = collection.selection ? collection.selection() : collection;
      selection2.property("__zoom", defaultTransform);
      if (collection !== selection2) {
        schedule2(collection, transform3, point3, event);
      } else {
        selection2.interrupt().each(function() {
          gesture(this, arguments).event(event).start().zoom(null, typeof transform3 === "function" ? transform3.apply(this, arguments) : transform3).end();
        });
      }
    };
    zoom3.scaleBy = function(selection2, k2, p, event) {
      zoom3.scaleTo(selection2, function() {
        var k0 = this.__zoom.k, k1 = typeof k2 === "function" ? k2.apply(this, arguments) : k2;
        return k0 * k1;
      }, p, event);
    };
    zoom3.scaleTo = function(selection2, k2, p, event) {
      zoom3.transform(selection2, function() {
        var e = extent3.apply(this, arguments), t03 = this.__zoom, p02 = p == null ? centroid3(e) : typeof p === "function" ? p.apply(this, arguments) : p, p1 = t03.invert(p02), k1 = typeof k2 === "function" ? k2.apply(this, arguments) : k2;
        return constrain(translate(scale(t03, k1), p02, p1), e, translateExtent);
      }, p, event);
    };
    zoom3.translateBy = function(selection2, x3, y3, event) {
      zoom3.transform(selection2, function() {
        return constrain(this.__zoom.translate(
          typeof x3 === "function" ? x3.apply(this, arguments) : x3,
          typeof y3 === "function" ? y3.apply(this, arguments) : y3
        ), extent3.apply(this, arguments), translateExtent);
      }, null, event);
    };
    zoom3.translateTo = function(selection2, x3, y3, p, event) {
      zoom3.transform(selection2, function() {
        var e = extent3.apply(this, arguments), t = this.__zoom, p02 = p == null ? centroid3(e) : typeof p === "function" ? p.apply(this, arguments) : p;
        return constrain(identity8.translate(p02[0], p02[1]).scale(t.k).translate(
          typeof x3 === "function" ? -x3.apply(this, arguments) : -x3,
          typeof y3 === "function" ? -y3.apply(this, arguments) : -y3
        ), e, translateExtent);
      }, p, event);
    };
    function scale(transform3, k2) {
      k2 = Math.max(scaleExtent[0], Math.min(scaleExtent[1], k2));
      return k2 === transform3.k ? transform3 : new Transform(k2, transform3.x, transform3.y);
    }
    function translate(transform3, p02, p1) {
      var x3 = p02[0] - p1[0] * transform3.k, y3 = p02[1] - p1[1] * transform3.k;
      return x3 === transform3.x && y3 === transform3.y ? transform3 : new Transform(transform3.k, x3, y3);
    }
    function centroid3(extent4) {
      return [(+extent4[0][0] + +extent4[1][0]) / 2, (+extent4[0][1] + +extent4[1][1]) / 2];
    }
    function schedule2(transition2, transform3, point3, event) {
      transition2.on("start.zoom", function() {
        gesture(this, arguments).event(event).start();
      }).on("interrupt.zoom end.zoom", function() {
        gesture(this, arguments).event(event).end();
      }).tween("zoom", function() {
        var that = this, args = arguments, g = gesture(that, args).event(event), e = extent3.apply(that, args), p = point3 == null ? centroid3(e) : typeof point3 === "function" ? point3.apply(that, args) : point3, w = Math.max(e[1][0] - e[0][0], e[1][1] - e[0][1]), a4 = that.__zoom, b = typeof transform3 === "function" ? transform3.apply(that, args) : transform3, i = interpolate3(a4.invert(p).concat(w / a4.k), b.invert(p).concat(w / b.k));
        return function(t) {
          if (t === 1) t = b;
          else {
            var l = i(t), k2 = w / l[2];
            t = new Transform(k2, p[0] - l[0] * k2, p[1] - l[1] * k2);
          }
          g.zoom(null, t);
        };
      });
    }
    function gesture(that, args, clean) {
      return !clean && that.__zooming || new Gesture(that, args);
    }
    function Gesture(that, args) {
      this.that = that;
      this.args = args;
      this.active = 0;
      this.sourceEvent = null;
      this.extent = extent3.apply(that, args);
      this.taps = 0;
    }
    Gesture.prototype = {
      event: function(event) {
        if (event) this.sourceEvent = event;
        return this;
      },
      start: function() {
        if (++this.active === 1) {
          this.that.__zooming = this;
          this.emit("start");
        }
        return this;
      },
      zoom: function(key, transform3) {
        if (this.mouse && key !== "mouse") this.mouse[1] = transform3.invert(this.mouse[0]);
        if (this.touch0 && key !== "touch") this.touch0[1] = transform3.invert(this.touch0[0]);
        if (this.touch1 && key !== "touch") this.touch1[1] = transform3.invert(this.touch1[0]);
        this.that.__zoom = transform3;
        this.emit("zoom");
        return this;
      },
      end: function() {
        if (--this.active === 0) {
          delete this.that.__zooming;
          this.emit("end");
        }
        return this;
      },
      emit: function(type2) {
        var d = select(this.that).datum();
        listeners.call(
          type2,
          this.that,
          new ZoomEvent(type2, {
            sourceEvent: this.sourceEvent,
            target: zoom3,
            transform: this.that.__zoom,
            dispatch: listeners
          }),
          d
        );
      }
    };
    function wheeled(event, ...args) {
      if (!filter3.apply(this, arguments)) return;
      var g = gesture(this, args).event(event), t = this.__zoom, k2 = Math.max(scaleExtent[0], Math.min(scaleExtent[1], t.k * Math.pow(2, wheelDelta.apply(this, arguments)))), p = pointer(event);
      if (g.wheel) {
        if (g.mouse[0][0] !== p[0] || g.mouse[0][1] !== p[1]) {
          g.mouse[1] = t.invert(g.mouse[0] = p);
        }
        clearTimeout(g.wheel);
      } else if (t.k === k2) return;
      else {
        g.mouse = [p, t.invert(p)];
        interrupt(this);
        g.start();
      }
      noevent3(event);
      g.wheel = setTimeout(wheelidled, wheelDelay);
      g.zoom("mouse", constrain(translate(scale(t, k2), g.mouse[0], g.mouse[1]), g.extent, translateExtent));
      function wheelidled() {
        g.wheel = null;
        g.end();
      }
    }
    function mousedowned(event, ...args) {
      if (touchending || !filter3.apply(this, arguments)) return;
      var currentTarget = event.currentTarget, g = gesture(this, args, true).event(event), v = select(event.view).on("mousemove.zoom", mousemoved, true).on("mouseup.zoom", mouseupped, true), p = pointer(event, currentTarget), x02 = event.clientX, y02 = event.clientY;
      nodrag(event.view);
      nopropagation3(event);
      g.mouse = [p, this.__zoom.invert(p)];
      interrupt(this);
      g.start();
      function mousemoved(event2) {
        noevent3(event2);
        if (!g.moved) {
          var dx = event2.clientX - x02, dy = event2.clientY - y02;
          g.moved = dx * dx + dy * dy > clickDistance2;
        }
        g.event(event2).zoom("mouse", constrain(translate(g.that.__zoom, g.mouse[0] = pointer(event2, currentTarget), g.mouse[1]), g.extent, translateExtent));
      }
      function mouseupped(event2) {
        v.on("mousemove.zoom mouseup.zoom", null);
        yesdrag(event2.view, g.moved);
        noevent3(event2);
        g.event(event2).end();
      }
    }
    function dblclicked(event, ...args) {
      if (!filter3.apply(this, arguments)) return;
      var t03 = this.__zoom, p02 = pointer(event.changedTouches ? event.changedTouches[0] : event, this), p1 = t03.invert(p02), k1 = t03.k * (event.shiftKey ? 0.5 : 2), t13 = constrain(translate(scale(t03, k1), p02, p1), extent3.apply(this, args), translateExtent);
      noevent3(event);
      if (duration > 0) select(this).transition().duration(duration).call(schedule2, t13, p02, event);
      else select(this).call(zoom3.transform, t13, p02, event);
    }
    function touchstarted(event, ...args) {
      if (!filter3.apply(this, arguments)) return;
      var touches = event.touches, n = touches.length, g = gesture(this, args, event.changedTouches.length === n).event(event), started, i, t, p;
      nopropagation3(event);
      for (i = 0; i < n; ++i) {
        t = touches[i], p = pointer(t, this);
        p = [p, this.__zoom.invert(p), t.identifier];
        if (!g.touch0) g.touch0 = p, started = true, g.taps = 1 + !!touchstarting;
        else if (!g.touch1 && g.touch0[2] !== p[2]) g.touch1 = p, g.taps = 0;
      }
      if (touchstarting) touchstarting = clearTimeout(touchstarting);
      if (started) {
        if (g.taps < 2) touchfirst = p[0], touchstarting = setTimeout(function() {
          touchstarting = null;
        }, touchDelay);
        interrupt(this);
        g.start();
      }
    }
    function touchmoved(event, ...args) {
      if (!this.__zooming) return;
      var g = gesture(this, args).event(event), touches = event.changedTouches, n = touches.length, i, t, p, l;
      noevent3(event);
      for (i = 0; i < n; ++i) {
        t = touches[i], p = pointer(t, this);
        if (g.touch0 && g.touch0[2] === t.identifier) g.touch0[0] = p;
        else if (g.touch1 && g.touch1[2] === t.identifier) g.touch1[0] = p;
      }
      t = g.that.__zoom;
      if (g.touch1) {
        var p02 = g.touch0[0], l0 = g.touch0[1], p1 = g.touch1[0], l1 = g.touch1[1], dp = (dp = p1[0] - p02[0]) * dp + (dp = p1[1] - p02[1]) * dp, dl = (dl = l1[0] - l0[0]) * dl + (dl = l1[1] - l0[1]) * dl;
        t = scale(t, Math.sqrt(dp / dl));
        p = [(p02[0] + p1[0]) / 2, (p02[1] + p1[1]) / 2];
        l = [(l0[0] + l1[0]) / 2, (l0[1] + l1[1]) / 2];
      } else if (g.touch0) p = g.touch0[0], l = g.touch0[1];
      else return;
      g.zoom("touch", constrain(translate(t, p, l), g.extent, translateExtent));
    }
    function touchended(event, ...args) {
      if (!this.__zooming) return;
      var g = gesture(this, args).event(event), touches = event.changedTouches, n = touches.length, i, t;
      nopropagation3(event);
      if (touchending) clearTimeout(touchending);
      touchending = setTimeout(function() {
        touchending = null;
      }, touchDelay);
      for (i = 0; i < n; ++i) {
        t = touches[i];
        if (g.touch0 && g.touch0[2] === t.identifier) delete g.touch0;
        else if (g.touch1 && g.touch1[2] === t.identifier) delete g.touch1;
      }
      if (g.touch1 && !g.touch0) g.touch0 = g.touch1, delete g.touch1;
      if (g.touch0) g.touch0[1] = this.__zoom.invert(g.touch0[0]);
      else {
        g.end();
        if (g.taps === 2) {
          t = pointer(t, this);
          if (Math.hypot(touchfirst[0] - t[0], touchfirst[1] - t[1]) < tapDistance) {
            var p = select(this).on("dblclick.zoom");
            if (p) p.apply(this, arguments);
          }
        }
      }
    }
    zoom3.wheelDelta = function(_) {
      return arguments.length ? (wheelDelta = typeof _ === "function" ? _ : constant12(+_), zoom3) : wheelDelta;
    };
    zoom3.filter = function(_) {
      return arguments.length ? (filter3 = typeof _ === "function" ? _ : constant12(!!_), zoom3) : filter3;
    };
    zoom3.touchable = function(_) {
      return arguments.length ? (touchable = typeof _ === "function" ? _ : constant12(!!_), zoom3) : touchable;
    };
    zoom3.extent = function(_) {
      return arguments.length ? (extent3 = typeof _ === "function" ? _ : constant12([[+_[0][0], +_[0][1]], [+_[1][0], +_[1][1]]]), zoom3) : extent3;
    };
    zoom3.scaleExtent = function(_) {
      return arguments.length ? (scaleExtent[0] = +_[0], scaleExtent[1] = +_[1], zoom3) : [scaleExtent[0], scaleExtent[1]];
    };
    zoom3.translateExtent = function(_) {
      return arguments.length ? (translateExtent[0][0] = +_[0][0], translateExtent[1][0] = +_[1][0], translateExtent[0][1] = +_[0][1], translateExtent[1][1] = +_[1][1], zoom3) : [[translateExtent[0][0], translateExtent[0][1]], [translateExtent[1][0], translateExtent[1][1]]];
    };
    zoom3.constrain = function(_) {
      return arguments.length ? (constrain = _, zoom3) : constrain;
    };
    zoom3.duration = function(_) {
      return arguments.length ? (duration = +_, zoom3) : duration;
    };
    zoom3.interpolate = function(_) {
      return arguments.length ? (interpolate3 = _, zoom3) : interpolate3;
    };
    zoom3.on = function() {
      var value2 = listeners.on.apply(listeners, arguments);
      return value2 === listeners ? zoom3 : value2;
    };
    zoom3.clickDistance = function(_) {
      return arguments.length ? (clickDistance2 = (_ = +_) * _, zoom3) : Math.sqrt(clickDistance2);
    };
    zoom3.tapDistance = function(_) {
      return arguments.length ? (tapDistance = +_, zoom3) : tapDistance;
    };
    return zoom3;
  }

  // node_modules/d3/dist/d3.mjs
  var version = "7.9.2";

  // main.js
  var import_springs = __toESM(require_springs());
  var width = 1e3;
  var height = 600;
  var svg2 = select("body").insert("svg", ":first-child").attr("width", width).attr("height", height);
  var originX = width / 2;
  var originY = height / 2;
  var arrowheadSize = 40;
  var vectorColor = "#333";
  var vectorStroke = 2;
  var stringColor = "#ccc";
  var stringWidth = 1;
  var beadRadius = 10;
  var beadColor = "#ccc";
  var beadStroke = 2;
  var beadStrokeColor = "#333";
  function fromCartesianX(x3) {
    return originX + x3;
  }
  function fromCartesianY(y3) {
    return originY - y3;
  }
  function createVectorsSVG(beads) {
    let vectorContainers = svg2.selectAll(".forces").data(beads).enter().append("g");
    let vectors = vectorContainers.append("line").attr("x1", function(d) {
      return fromCartesianX(d.position.x);
    }).attr("y1", function(d) {
      return fromCartesianY(d.position.y);
    }).attr("x2", function(d) {
      return fromCartesianX(d.displayForce().x);
    }).attr("y2", function(d) {
      return fromCartesianY(d.displayForce().y);
    });
    let triangleSymbol = Symbol2().size(arrowheadSize).type(triangle);
    let arrowheads = vectorContainers.append("g").append("path").attr("d", triangleSymbol);
    arrowheads.attr("transform", function(d) {
      let offset = d.acceleration.arrowheadOffset();
      let displayForce = d.displayForce();
      let displayX = fromCartesianX(displayForce.x) + offset[0];
      let displayY = fromCartesianY(displayForce.y) + offset[1];
      let rotationFromVertical = offset[2];
      return "translate(" + displayX + " " + displayY + ") rotate(" + rotationFromVertical + ")";
    });
    return { vectors, arrowheads };
  }
  function vectorsStyle(vectorSVG) {
    vectorSVG.vectors.attr("stroke", vectorColor).attr("stroke-width", vectorStroke);
    vectorSVG.arrowheads.style("fill", vectorColor);
  }
  function createStringsSVG(beads) {
    let beadPairs = [];
    for (let i = 0; i < beads.length - 1; i++) {
      beadPairs.push([beads[i], beads[i + 1]]);
    }
    let stringContainers = svg2.selectAll(".string").data(beadPairs).enter().append("g");
    let strings = stringContainers.append("line");
    strings.attr("x1", function(d) {
      return fromCartesianX(d[0].position.x);
    }).attr("y1", function(d) {
      return fromCartesianY(d[0].position.y);
    }).attr("x2", function(d) {
      return fromCartesianX(d[1].position.x);
    }).attr("y2", function(d) {
      return fromCartesianY(d[1].position.y);
    });
    return strings;
  }
  function stringsStyle(stringsSVG) {
    stringsSVG.attr("stroke", stringColor).attr("stroke-width", stringWidth);
  }
  function createBeadsSVG(beads) {
    let circleContainers = svg2.selectAll(".point").data(beads).enter().append("g");
    let circles = circleContainers.append("circle");
    circles.attr("cx", function(d) {
      return fromCartesianX(d.position.x);
    }).attr("cy", function(d) {
      return fromCartesianY(d.position.y);
    }).attr("r", beadRadius).attr("id", function(d) {
      return d.id;
    });
    return circles;
  }
  function beadsStyle(beadsSVG) {
    beadsSVG.attr("fill", beadColor).attr("stroke", beadStrokeColor).attr("stroke-width", beadStroke);
    return beadsSVG;
  }
  function createSystemSVG(system2) {
    let beadsSVG = createBeadsSVG(system2.beads);
    beadsStyle(beadsSVG);
    let vectorsSVG = createVectorsSVG(system2.beads);
    vectorsStyle(vectorsSVG);
    let stringsSVG = createStringsSVG(system2.beads);
    stringsStyle(stringsSVG);
    return { beads: beadsSVG, forces: vectorsSVG, strings: stringsSVG };
  }
  function updatePositions(systemSVG2) {
    let { beads, forces, strings } = systemSVG2;
    beads.attr("cx", function(d) {
      return fromCartesianX(d.position.x);
    }).attr("cy", function(d) {
      return fromCartesianY(d.position.y);
    });
    forces.vectors.attr("x1", function(d) {
      return fromCartesianX(d.position.x);
    }).attr("y1", function(d) {
      return fromCartesianY(d.position.y);
    }).attr("x2", function(d) {
      return fromCartesianX(d.displayForce().x);
    }).attr("y2", function(d) {
      return fromCartesianY(d.displayForce().y);
    });
    strings.attr("x1", function(d) {
      return fromCartesianX(d[0].position.x);
    }).attr("y1", function(d) {
      return fromCartesianY(d[0].position.y);
    }).attr("x2", function(d) {
      return fromCartesianX(d[1].position.x);
    }).attr("y2", function(d) {
      return fromCartesianY(d[1].position.y);
    });
    forces.arrowheads.attr("transform", function(d) {
      let offset = d.acceleration.arrowheadOffset();
      let displayForce = d.displayForce();
      let displayX = fromCartesianX(displayForce.x) + offset[0];
      let displayY = fromCartesianY(displayForce.y) + offset[1];
      let rotationFromVertical = offset[2];
      return "translate(" + displayX + " " + displayY + ") rotate(" + rotationFromVertical + ")";
    });
  }
  function resetPositions(displacements) {
    for (let i = 0; i < displacements.length; i++) {
      system.beads[i + 1].position.y = displacements[i];
      system.beads[i + 1].velocity.x = 0;
      system.beads[i + 1].velocity.y = 0;
      system.beads[i + 1].acceleration.x = 0;
      system.beads[i + 1].acceleration.y = 0;
    }
    if (timer2) {
      window.clearInterval(timer2);
    }
    timer2 = window.setInterval(function() {
      system.simulateStep();
      updatePositions(systemSVG);
    }, 1e3 / 40);
  }
  function resetPositionsButton() {
    let inputNodes = selectAll("input").nodes();
    let displacements = [];
    for (let node of inputNodes) {
      displacements.push(parseInt(node.value));
    }
    resetPositions(displacements);
  }
  function resetInputs(values) {
    let inputNodes = selectAll("input").nodes();
    for (let i = 0; i < values.length; i++) {
      inputNodes[i].value = values[i];
    }
    resetPositions(values);
  }
  var system = new import_springs.System(width, 5);
  var timer2 = null;
  var systemSVG = createSystemSVG(system);
  var initialDisplacements = [0, 50, 0, 0, 0];
  var eigs = [
    [29, 50, 58, 50, 29],
    [-50, -50, 0, 50, 50],
    [58, 0, -58, 0, 58],
    [-50, 50, 0, -50, 50],
    [-29, 50, -58, 50, -29]
  ];
  function initialize() {
    select("#reset_positions").on("click", resetPositionsButton);
    select("#eig1").on("click", () => resetInputs(eigs[0]));
    select("#eig2").on("click", () => resetInputs(eigs[1]));
    select("#eig3").on("click", () => resetInputs(eigs[2]));
    select("#eig4").on("click", () => resetInputs(eigs[3]));
    select("#eig5").on("click", () => resetInputs(eigs[4]));
    resetPositions(initialDisplacements);
  }
  window.d3 = d3_exports;
  window.onload = initialize;
})();
//# sourceMappingURL=main.bundle.js.map
