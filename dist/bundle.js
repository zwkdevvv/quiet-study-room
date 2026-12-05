(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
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

  // ../tmp/pf-build-phaser-shim-kkcons/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-kkcons/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // ../home/sandbox/node_modules/heap/lib/heap.js
  var require_heap = __commonJS({
    "../home/sandbox/node_modules/heap/lib/heap.js"(exports, module) {
      (function() {
        var Heap, defaultCmp, floor, heapify, heappop, heappush, heappushpop, heapreplace, insort, min, nlargest, nsmallest, updateItem, _siftdown, _siftup;
        floor = Math.floor, min = Math.min;
        defaultCmp = function(x, y) {
          if (x < y) {
            return -1;
          }
          if (x > y) {
            return 1;
          }
          return 0;
        };
        insort = function(a, x, lo, hi, cmp) {
          var mid;
          if (lo == null) {
            lo = 0;
          }
          if (cmp == null) {
            cmp = defaultCmp;
          }
          if (lo < 0) {
            throw new Error("lo must be non-negative");
          }
          if (hi == null) {
            hi = a.length;
          }
          while (lo < hi) {
            mid = floor((lo + hi) / 2);
            if (cmp(x, a[mid]) < 0) {
              hi = mid;
            } else {
              lo = mid + 1;
            }
          }
          return [].splice.apply(a, [lo, lo - lo].concat(x)), x;
        };
        heappush = function(array, item, cmp) {
          if (cmp == null) {
            cmp = defaultCmp;
          }
          array.push(item);
          return _siftdown(array, 0, array.length - 1, cmp);
        };
        heappop = function(array, cmp) {
          var lastelt, returnitem;
          if (cmp == null) {
            cmp = defaultCmp;
          }
          lastelt = array.pop();
          if (array.length) {
            returnitem = array[0];
            array[0] = lastelt;
            _siftup(array, 0, cmp);
          } else {
            returnitem = lastelt;
          }
          return returnitem;
        };
        heapreplace = function(array, item, cmp) {
          var returnitem;
          if (cmp == null) {
            cmp = defaultCmp;
          }
          returnitem = array[0];
          array[0] = item;
          _siftup(array, 0, cmp);
          return returnitem;
        };
        heappushpop = function(array, item, cmp) {
          var _ref;
          if (cmp == null) {
            cmp = defaultCmp;
          }
          if (array.length && cmp(array[0], item) < 0) {
            _ref = [array[0], item], item = _ref[0], array[0] = _ref[1];
            _siftup(array, 0, cmp);
          }
          return item;
        };
        heapify = function(array, cmp) {
          var i, _i, _j, _len, _ref, _ref1, _results, _results1;
          if (cmp == null) {
            cmp = defaultCmp;
          }
          _ref1 = (function() {
            _results1 = [];
            for (var _j2 = 0, _ref2 = floor(array.length / 2); 0 <= _ref2 ? _j2 < _ref2 : _j2 > _ref2; 0 <= _ref2 ? _j2++ : _j2--) {
              _results1.push(_j2);
            }
            return _results1;
          }).apply(this).reverse();
          _results = [];
          for (_i = 0, _len = _ref1.length; _i < _len; _i++) {
            i = _ref1[_i];
            _results.push(_siftup(array, i, cmp));
          }
          return _results;
        };
        updateItem = function(array, item, cmp) {
          var pos;
          if (cmp == null) {
            cmp = defaultCmp;
          }
          pos = array.indexOf(item);
          if (pos === -1) {
            return;
          }
          _siftdown(array, 0, pos, cmp);
          return _siftup(array, pos, cmp);
        };
        nlargest = function(array, n, cmp) {
          var elem, result, _i, _len, _ref;
          if (cmp == null) {
            cmp = defaultCmp;
          }
          result = array.slice(0, n);
          if (!result.length) {
            return result;
          }
          heapify(result, cmp);
          _ref = array.slice(n);
          for (_i = 0, _len = _ref.length; _i < _len; _i++) {
            elem = _ref[_i];
            heappushpop(result, elem, cmp);
          }
          return result.sort(cmp).reverse();
        };
        nsmallest = function(array, n, cmp) {
          var elem, i, los, result, _i, _j, _len, _ref, _ref1, _results;
          if (cmp == null) {
            cmp = defaultCmp;
          }
          if (n * 10 <= array.length) {
            result = array.slice(0, n).sort(cmp);
            if (!result.length) {
              return result;
            }
            los = result[result.length - 1];
            _ref = array.slice(n);
            for (_i = 0, _len = _ref.length; _i < _len; _i++) {
              elem = _ref[_i];
              if (cmp(elem, los) < 0) {
                insort(result, elem, 0, null, cmp);
                result.pop();
                los = result[result.length - 1];
              }
            }
            return result;
          }
          heapify(array, cmp);
          _results = [];
          for (i = _j = 0, _ref1 = min(n, array.length); 0 <= _ref1 ? _j < _ref1 : _j > _ref1; i = 0 <= _ref1 ? ++_j : --_j) {
            _results.push(heappop(array, cmp));
          }
          return _results;
        };
        _siftdown = function(array, startpos, pos, cmp) {
          var newitem, parent, parentpos;
          if (cmp == null) {
            cmp = defaultCmp;
          }
          newitem = array[pos];
          while (pos > startpos) {
            parentpos = pos - 1 >> 1;
            parent = array[parentpos];
            if (cmp(newitem, parent) < 0) {
              array[pos] = parent;
              pos = parentpos;
              continue;
            }
            break;
          }
          return array[pos] = newitem;
        };
        _siftup = function(array, pos, cmp) {
          var childpos, endpos, newitem, rightpos, startpos;
          if (cmp == null) {
            cmp = defaultCmp;
          }
          endpos = array.length;
          startpos = pos;
          newitem = array[pos];
          childpos = 2 * pos + 1;
          while (childpos < endpos) {
            rightpos = childpos + 1;
            if (rightpos < endpos && !(cmp(array[childpos], array[rightpos]) < 0)) {
              childpos = rightpos;
            }
            array[pos] = array[childpos];
            pos = childpos;
            childpos = 2 * pos + 1;
          }
          array[pos] = newitem;
          return _siftdown(array, startpos, pos, cmp);
        };
        Heap = (function() {
          Heap2.push = heappush;
          Heap2.pop = heappop;
          Heap2.replace = heapreplace;
          Heap2.pushpop = heappushpop;
          Heap2.heapify = heapify;
          Heap2.updateItem = updateItem;
          Heap2.nlargest = nlargest;
          Heap2.nsmallest = nsmallest;
          function Heap2(cmp) {
            this.cmp = cmp != null ? cmp : defaultCmp;
            this.nodes = [];
          }
          Heap2.prototype.push = function(x) {
            return heappush(this.nodes, x, this.cmp);
          };
          Heap2.prototype.pop = function() {
            return heappop(this.nodes, this.cmp);
          };
          Heap2.prototype.peek = function() {
            return this.nodes[0];
          };
          Heap2.prototype.contains = function(x) {
            return this.nodes.indexOf(x) !== -1;
          };
          Heap2.prototype.replace = function(x) {
            return heapreplace(this.nodes, x, this.cmp);
          };
          Heap2.prototype.pushpop = function(x) {
            return heappushpop(this.nodes, x, this.cmp);
          };
          Heap2.prototype.heapify = function() {
            return heapify(this.nodes, this.cmp);
          };
          Heap2.prototype.updateItem = function(x) {
            return updateItem(this.nodes, x, this.cmp);
          };
          Heap2.prototype.clear = function() {
            return this.nodes = [];
          };
          Heap2.prototype.empty = function() {
            return this.nodes.length === 0;
          };
          Heap2.prototype.size = function() {
            return this.nodes.length;
          };
          Heap2.prototype.clone = function() {
            var heap;
            heap = new Heap2();
            heap.nodes = this.nodes.slice(0);
            return heap;
          };
          Heap2.prototype.toArray = function() {
            return this.nodes.slice(0);
          };
          Heap2.prototype.insert = Heap2.prototype.push;
          Heap2.prototype.top = Heap2.prototype.peek;
          Heap2.prototype.front = Heap2.prototype.peek;
          Heap2.prototype.has = Heap2.prototype.contains;
          Heap2.prototype.copy = Heap2.prototype.clone;
          return Heap2;
        })();
        if (typeof module !== "undefined" && module !== null ? module.exports : void 0) {
          module.exports = Heap;
        } else {
          window.Heap = Heap;
        }
      }).call(exports);
    }
  });

  // ../home/sandbox/node_modules/heap/index.js
  var require_heap2 = __commonJS({
    "../home/sandbox/node_modules/heap/index.js"(exports, module) {
      module.exports = require_heap();
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/core/Node.js
  var require_Node = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/core/Node.js"(exports, module) {
      function Node(x, y, walkable) {
        this.x = x;
        this.y = y;
        this.walkable = walkable === void 0 ? true : walkable;
      }
      module.exports = Node;
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/core/DiagonalMovement.js
  var require_DiagonalMovement = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/core/DiagonalMovement.js"(exports, module) {
      var DiagonalMovement = {
        Always: 1,
        Never: 2,
        IfAtMostOneObstacle: 3,
        OnlyWhenNoObstacles: 4
      };
      module.exports = DiagonalMovement;
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/core/Grid.js
  var require_Grid = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/core/Grid.js"(exports, module) {
      var Node = require_Node();
      var DiagonalMovement = require_DiagonalMovement();
      function Grid2(width_or_matrix, height, matrix) {
        var width;
        if (typeof width_or_matrix !== "object") {
          width = width_or_matrix;
        } else {
          height = width_or_matrix.length;
          width = width_or_matrix[0].length;
          matrix = width_or_matrix;
        }
        this.width = width;
        this.height = height;
        this.nodes = this._buildNodes(width, height, matrix);
      }
      Grid2.prototype._buildNodes = function(width, height, matrix) {
        var i, j, nodes = new Array(height);
        for (i = 0; i < height; ++i) {
          nodes[i] = new Array(width);
          for (j = 0; j < width; ++j) {
            nodes[i][j] = new Node(j, i);
          }
        }
        if (matrix === void 0) {
          return nodes;
        }
        if (matrix.length !== height || matrix[0].length !== width) {
          throw new Error("Matrix size does not fit");
        }
        for (i = 0; i < height; ++i) {
          for (j = 0; j < width; ++j) {
            if (matrix[i][j]) {
              nodes[i][j].walkable = false;
            }
          }
        }
        return nodes;
      };
      Grid2.prototype.getNodeAt = function(x, y) {
        return this.nodes[y][x];
      };
      Grid2.prototype.isWalkableAt = function(x, y) {
        return this.isInside(x, y) && this.nodes[y][x].walkable;
      };
      Grid2.prototype.isInside = function(x, y) {
        return x >= 0 && x < this.width && (y >= 0 && y < this.height);
      };
      Grid2.prototype.setWalkableAt = function(x, y, walkable) {
        this.nodes[y][x].walkable = walkable;
      };
      Grid2.prototype.getNeighbors = function(node, diagonalMovement) {
        var x = node.x, y = node.y, neighbors = [], s0 = false, d0 = false, s1 = false, d1 = false, s2 = false, d2 = false, s3 = false, d3 = false, nodes = this.nodes;
        if (this.isWalkableAt(x, y - 1)) {
          neighbors.push(nodes[y - 1][x]);
          s0 = true;
        }
        if (this.isWalkableAt(x + 1, y)) {
          neighbors.push(nodes[y][x + 1]);
          s1 = true;
        }
        if (this.isWalkableAt(x, y + 1)) {
          neighbors.push(nodes[y + 1][x]);
          s2 = true;
        }
        if (this.isWalkableAt(x - 1, y)) {
          neighbors.push(nodes[y][x - 1]);
          s3 = true;
        }
        if (diagonalMovement === DiagonalMovement.Never) {
          return neighbors;
        }
        if (diagonalMovement === DiagonalMovement.OnlyWhenNoObstacles) {
          d0 = s3 && s0;
          d1 = s0 && s1;
          d2 = s1 && s2;
          d3 = s2 && s3;
        } else if (diagonalMovement === DiagonalMovement.IfAtMostOneObstacle) {
          d0 = s3 || s0;
          d1 = s0 || s1;
          d2 = s1 || s2;
          d3 = s2 || s3;
        } else if (diagonalMovement === DiagonalMovement.Always) {
          d0 = true;
          d1 = true;
          d2 = true;
          d3 = true;
        } else {
          throw new Error("Incorrect value of diagonalMovement");
        }
        if (d0 && this.isWalkableAt(x - 1, y - 1)) {
          neighbors.push(nodes[y - 1][x - 1]);
        }
        if (d1 && this.isWalkableAt(x + 1, y - 1)) {
          neighbors.push(nodes[y - 1][x + 1]);
        }
        if (d2 && this.isWalkableAt(x + 1, y + 1)) {
          neighbors.push(nodes[y + 1][x + 1]);
        }
        if (d3 && this.isWalkableAt(x - 1, y + 1)) {
          neighbors.push(nodes[y + 1][x - 1]);
        }
        return neighbors;
      };
      Grid2.prototype.clone = function() {
        var i, j, width = this.width, height = this.height, thisNodes = this.nodes, newGrid = new Grid2(width, height), newNodes = new Array(height);
        for (i = 0; i < height; ++i) {
          newNodes[i] = new Array(width);
          for (j = 0; j < width; ++j) {
            newNodes[i][j] = new Node(j, i, thisNodes[i][j].walkable);
          }
        }
        newGrid.nodes = newNodes;
        return newGrid;
      };
      module.exports = Grid2;
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/core/Util.js
  var require_Util = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/core/Util.js"(exports) {
      function backtrace(node) {
        var path = [[node.x, node.y]];
        while (node.parent) {
          node = node.parent;
          path.push([node.x, node.y]);
        }
        return path.reverse();
      }
      exports.backtrace = backtrace;
      function biBacktrace(nodeA, nodeB) {
        var pathA = backtrace(nodeA), pathB = backtrace(nodeB);
        return pathA.concat(pathB.reverse());
      }
      exports.biBacktrace = biBacktrace;
      function pathLength(path) {
        var i, sum = 0, a, b, dx, dy;
        for (i = 1; i < path.length; ++i) {
          a = path[i - 1];
          b = path[i];
          dx = a[0] - b[0];
          dy = a[1] - b[1];
          sum += Math.sqrt(dx * dx + dy * dy);
        }
        return sum;
      }
      exports.pathLength = pathLength;
      function interpolate(x0, y0, x1, y1) {
        var abs = Math.abs, line = [], sx, sy, dx, dy, err, e2;
        dx = abs(x1 - x0);
        dy = abs(y1 - y0);
        sx = x0 < x1 ? 1 : -1;
        sy = y0 < y1 ? 1 : -1;
        err = dx - dy;
        while (true) {
          line.push([x0, y0]);
          if (x0 === x1 && y0 === y1) {
            break;
          }
          e2 = 2 * err;
          if (e2 > -dy) {
            err = err - dy;
            x0 = x0 + sx;
          }
          if (e2 < dx) {
            err = err + dx;
            y0 = y0 + sy;
          }
        }
        return line;
      }
      exports.interpolate = interpolate;
      function expandPath(path) {
        var expanded = [], len = path.length, coord0, coord1, interpolated, interpolatedLen, i, j;
        if (len < 2) {
          return expanded;
        }
        for (i = 0; i < len - 1; ++i) {
          coord0 = path[i];
          coord1 = path[i + 1];
          interpolated = interpolate(coord0[0], coord0[1], coord1[0], coord1[1]);
          interpolatedLen = interpolated.length;
          for (j = 0; j < interpolatedLen - 1; ++j) {
            expanded.push(interpolated[j]);
          }
        }
        expanded.push(path[len - 1]);
        return expanded;
      }
      exports.expandPath = expandPath;
      function smoothenPath(grid, path) {
        var len = path.length, x0 = path[0][0], y0 = path[0][1], x1 = path[len - 1][0], y1 = path[len - 1][1], sx, sy, ex, ey, newPath, i, j, coord, line, testCoord, blocked;
        sx = x0;
        sy = y0;
        newPath = [[sx, sy]];
        for (i = 2; i < len; ++i) {
          coord = path[i];
          ex = coord[0];
          ey = coord[1];
          line = interpolate(sx, sy, ex, ey);
          blocked = false;
          for (j = 1; j < line.length; ++j) {
            testCoord = line[j];
            if (!grid.isWalkableAt(testCoord[0], testCoord[1])) {
              blocked = true;
              break;
            }
          }
          if (blocked) {
            lastValidCoord = path[i - 1];
            newPath.push(lastValidCoord);
            sx = lastValidCoord[0];
            sy = lastValidCoord[1];
          }
        }
        newPath.push([x1, y1]);
        return newPath;
      }
      exports.smoothenPath = smoothenPath;
      function compressPath(path) {
        if (path.length < 3) {
          return path;
        }
        var compressed = [], sx = path[0][0], sy = path[0][1], px = path[1][0], py = path[1][1], dx = px - sx, dy = py - sy, lx, ly, ldx, ldy, sq, i;
        sq = Math.sqrt(dx * dx + dy * dy);
        dx /= sq;
        dy /= sq;
        compressed.push([sx, sy]);
        for (i = 2; i < path.length; i++) {
          lx = px;
          ly = py;
          ldx = dx;
          ldy = dy;
          px = path[i][0];
          py = path[i][1];
          dx = px - lx;
          dy = py - ly;
          sq = Math.sqrt(dx * dx + dy * dy);
          dx /= sq;
          dy /= sq;
          if (dx !== ldx || dy !== ldy) {
            compressed.push([lx, ly]);
          }
        }
        compressed.push([px, py]);
        return compressed;
      }
      exports.compressPath = compressPath;
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/core/Heuristic.js
  var require_Heuristic = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/core/Heuristic.js"(exports, module) {
      module.exports = {
        /**
         * Manhattan distance.
         * @param {number} dx - Difference in x.
         * @param {number} dy - Difference in y.
         * @return {number} dx + dy
         */
        manhattan: function(dx, dy) {
          return dx + dy;
        },
        /**
         * Euclidean distance.
         * @param {number} dx - Difference in x.
         * @param {number} dy - Difference in y.
         * @return {number} sqrt(dx * dx + dy * dy)
         */
        euclidean: function(dx, dy) {
          return Math.sqrt(dx * dx + dy * dy);
        },
        /**
         * Octile distance.
         * @param {number} dx - Difference in x.
         * @param {number} dy - Difference in y.
         * @return {number} sqrt(dx * dx + dy * dy) for grids
         */
        octile: function(dx, dy) {
          var F = Math.SQRT2 - 1;
          return dx < dy ? F * dx + dy : F * dy + dx;
        },
        /**
         * Chebyshev distance.
         * @param {number} dx - Difference in x.
         * @param {number} dy - Difference in y.
         * @return {number} max(dx, dy)
         */
        chebyshev: function(dx, dy) {
          return Math.max(dx, dy);
        }
      };
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/finders/AStarFinder.js
  var require_AStarFinder = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/finders/AStarFinder.js"(exports, module) {
      var Heap = require_heap2();
      var Util = require_Util();
      var Heuristic = require_Heuristic();
      var DiagonalMovement = require_DiagonalMovement();
      function AStarFinder2(opt) {
        opt = opt || {};
        this.allowDiagonal = opt.allowDiagonal;
        this.dontCrossCorners = opt.dontCrossCorners;
        this.heuristic = opt.heuristic || Heuristic.manhattan;
        this.weight = opt.weight || 1;
        this.diagonalMovement = opt.diagonalMovement;
        if (!this.diagonalMovement) {
          if (!this.allowDiagonal) {
            this.diagonalMovement = DiagonalMovement.Never;
          } else {
            if (this.dontCrossCorners) {
              this.diagonalMovement = DiagonalMovement.OnlyWhenNoObstacles;
            } else {
              this.diagonalMovement = DiagonalMovement.IfAtMostOneObstacle;
            }
          }
        }
        if (this.diagonalMovement === DiagonalMovement.Never) {
          this.heuristic = opt.heuristic || Heuristic.manhattan;
        } else {
          this.heuristic = opt.heuristic || Heuristic.octile;
        }
      }
      AStarFinder2.prototype.findPath = function(startX, startY, endX, endY, grid) {
        var openList = new Heap(function(nodeA, nodeB) {
          return nodeA.f - nodeB.f;
        }), startNode = grid.getNodeAt(startX, startY), endNode = grid.getNodeAt(endX, endY), heuristic = this.heuristic, diagonalMovement = this.diagonalMovement, weight = this.weight, abs = Math.abs, SQRT2 = Math.SQRT2, node, neighbors, neighbor, i, l, x, y, ng;
        startNode.g = 0;
        startNode.f = 0;
        openList.push(startNode);
        startNode.opened = true;
        while (!openList.empty()) {
          node = openList.pop();
          node.closed = true;
          if (node === endNode) {
            return Util.backtrace(endNode);
          }
          neighbors = grid.getNeighbors(node, diagonalMovement);
          for (i = 0, l = neighbors.length; i < l; ++i) {
            neighbor = neighbors[i];
            if (neighbor.closed) {
              continue;
            }
            x = neighbor.x;
            y = neighbor.y;
            ng = node.g + (x - node.x === 0 || y - node.y === 0 ? 1 : SQRT2);
            if (!neighbor.opened || ng < neighbor.g) {
              neighbor.g = ng;
              neighbor.h = neighbor.h || weight * heuristic(abs(x - endX), abs(y - endY));
              neighbor.f = neighbor.g + neighbor.h;
              neighbor.parent = node;
              if (!neighbor.opened) {
                openList.push(neighbor);
                neighbor.opened = true;
              } else {
                openList.updateItem(neighbor);
              }
            }
          }
        }
        return [];
      };
      module.exports = AStarFinder2;
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/finders/BestFirstFinder.js
  var require_BestFirstFinder = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/finders/BestFirstFinder.js"(exports, module) {
      var AStarFinder2 = require_AStarFinder();
      function BestFirstFinder(opt) {
        AStarFinder2.call(this, opt);
        var orig = this.heuristic;
        this.heuristic = function(dx, dy) {
          return orig(dx, dy) * 1e6;
        };
      }
      BestFirstFinder.prototype = new AStarFinder2();
      BestFirstFinder.prototype.constructor = BestFirstFinder;
      module.exports = BestFirstFinder;
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/finders/BreadthFirstFinder.js
  var require_BreadthFirstFinder = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/finders/BreadthFirstFinder.js"(exports, module) {
      var Util = require_Util();
      var DiagonalMovement = require_DiagonalMovement();
      function BreadthFirstFinder(opt) {
        opt = opt || {};
        this.allowDiagonal = opt.allowDiagonal;
        this.dontCrossCorners = opt.dontCrossCorners;
        this.diagonalMovement = opt.diagonalMovement;
        if (!this.diagonalMovement) {
          if (!this.allowDiagonal) {
            this.diagonalMovement = DiagonalMovement.Never;
          } else {
            if (this.dontCrossCorners) {
              this.diagonalMovement = DiagonalMovement.OnlyWhenNoObstacles;
            } else {
              this.diagonalMovement = DiagonalMovement.IfAtMostOneObstacle;
            }
          }
        }
      }
      BreadthFirstFinder.prototype.findPath = function(startX, startY, endX, endY, grid) {
        var openList = [], diagonalMovement = this.diagonalMovement, startNode = grid.getNodeAt(startX, startY), endNode = grid.getNodeAt(endX, endY), neighbors, neighbor, node, i, l;
        openList.push(startNode);
        startNode.opened = true;
        while (openList.length) {
          node = openList.shift();
          node.closed = true;
          if (node === endNode) {
            return Util.backtrace(endNode);
          }
          neighbors = grid.getNeighbors(node, diagonalMovement);
          for (i = 0, l = neighbors.length; i < l; ++i) {
            neighbor = neighbors[i];
            if (neighbor.closed || neighbor.opened) {
              continue;
            }
            openList.push(neighbor);
            neighbor.opened = true;
            neighbor.parent = node;
          }
        }
        return [];
      };
      module.exports = BreadthFirstFinder;
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/finders/DijkstraFinder.js
  var require_DijkstraFinder = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/finders/DijkstraFinder.js"(exports, module) {
      var AStarFinder2 = require_AStarFinder();
      function DijkstraFinder(opt) {
        AStarFinder2.call(this, opt);
        this.heuristic = function(dx, dy) {
          return 0;
        };
      }
      DijkstraFinder.prototype = new AStarFinder2();
      DijkstraFinder.prototype.constructor = DijkstraFinder;
      module.exports = DijkstraFinder;
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/finders/BiAStarFinder.js
  var require_BiAStarFinder = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/finders/BiAStarFinder.js"(exports, module) {
      var Heap = require_heap2();
      var Util = require_Util();
      var Heuristic = require_Heuristic();
      var DiagonalMovement = require_DiagonalMovement();
      function BiAStarFinder(opt) {
        opt = opt || {};
        this.allowDiagonal = opt.allowDiagonal;
        this.dontCrossCorners = opt.dontCrossCorners;
        this.diagonalMovement = opt.diagonalMovement;
        this.heuristic = opt.heuristic || Heuristic.manhattan;
        this.weight = opt.weight || 1;
        if (!this.diagonalMovement) {
          if (!this.allowDiagonal) {
            this.diagonalMovement = DiagonalMovement.Never;
          } else {
            if (this.dontCrossCorners) {
              this.diagonalMovement = DiagonalMovement.OnlyWhenNoObstacles;
            } else {
              this.diagonalMovement = DiagonalMovement.IfAtMostOneObstacle;
            }
          }
        }
        if (this.diagonalMovement === DiagonalMovement.Never) {
          this.heuristic = opt.heuristic || Heuristic.manhattan;
        } else {
          this.heuristic = opt.heuristic || Heuristic.octile;
        }
      }
      BiAStarFinder.prototype.findPath = function(startX, startY, endX, endY, grid) {
        var cmp = function(nodeA, nodeB) {
          return nodeA.f - nodeB.f;
        }, startOpenList = new Heap(cmp), endOpenList = new Heap(cmp), startNode = grid.getNodeAt(startX, startY), endNode = grid.getNodeAt(endX, endY), heuristic = this.heuristic, diagonalMovement = this.diagonalMovement, weight = this.weight, abs = Math.abs, SQRT2 = Math.SQRT2, node, neighbors, neighbor, i, l, x, y, ng, BY_START = 1, BY_END = 2;
        startNode.g = 0;
        startNode.f = 0;
        startOpenList.push(startNode);
        startNode.opened = BY_START;
        endNode.g = 0;
        endNode.f = 0;
        endOpenList.push(endNode);
        endNode.opened = BY_END;
        while (!startOpenList.empty() && !endOpenList.empty()) {
          node = startOpenList.pop();
          node.closed = true;
          neighbors = grid.getNeighbors(node, diagonalMovement);
          for (i = 0, l = neighbors.length; i < l; ++i) {
            neighbor = neighbors[i];
            if (neighbor.closed) {
              continue;
            }
            if (neighbor.opened === BY_END) {
              return Util.biBacktrace(node, neighbor);
            }
            x = neighbor.x;
            y = neighbor.y;
            ng = node.g + (x - node.x === 0 || y - node.y === 0 ? 1 : SQRT2);
            if (!neighbor.opened || ng < neighbor.g) {
              neighbor.g = ng;
              neighbor.h = neighbor.h || weight * heuristic(abs(x - endX), abs(y - endY));
              neighbor.f = neighbor.g + neighbor.h;
              neighbor.parent = node;
              if (!neighbor.opened) {
                startOpenList.push(neighbor);
                neighbor.opened = BY_START;
              } else {
                startOpenList.updateItem(neighbor);
              }
            }
          }
          node = endOpenList.pop();
          node.closed = true;
          neighbors = grid.getNeighbors(node, diagonalMovement);
          for (i = 0, l = neighbors.length; i < l; ++i) {
            neighbor = neighbors[i];
            if (neighbor.closed) {
              continue;
            }
            if (neighbor.opened === BY_START) {
              return Util.biBacktrace(neighbor, node);
            }
            x = neighbor.x;
            y = neighbor.y;
            ng = node.g + (x - node.x === 0 || y - node.y === 0 ? 1 : SQRT2);
            if (!neighbor.opened || ng < neighbor.g) {
              neighbor.g = ng;
              neighbor.h = neighbor.h || weight * heuristic(abs(x - startX), abs(y - startY));
              neighbor.f = neighbor.g + neighbor.h;
              neighbor.parent = node;
              if (!neighbor.opened) {
                endOpenList.push(neighbor);
                neighbor.opened = BY_END;
              } else {
                endOpenList.updateItem(neighbor);
              }
            }
          }
        }
        return [];
      };
      module.exports = BiAStarFinder;
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/finders/BiBestFirstFinder.js
  var require_BiBestFirstFinder = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/finders/BiBestFirstFinder.js"(exports, module) {
      var BiAStarFinder = require_BiAStarFinder();
      function BiBestFirstFinder(opt) {
        BiAStarFinder.call(this, opt);
        var orig = this.heuristic;
        this.heuristic = function(dx, dy) {
          return orig(dx, dy) * 1e6;
        };
      }
      BiBestFirstFinder.prototype = new BiAStarFinder();
      BiBestFirstFinder.prototype.constructor = BiBestFirstFinder;
      module.exports = BiBestFirstFinder;
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/finders/BiBreadthFirstFinder.js
  var require_BiBreadthFirstFinder = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/finders/BiBreadthFirstFinder.js"(exports, module) {
      var Util = require_Util();
      var DiagonalMovement = require_DiagonalMovement();
      function BiBreadthFirstFinder(opt) {
        opt = opt || {};
        this.allowDiagonal = opt.allowDiagonal;
        this.dontCrossCorners = opt.dontCrossCorners;
        this.diagonalMovement = opt.diagonalMovement;
        if (!this.diagonalMovement) {
          if (!this.allowDiagonal) {
            this.diagonalMovement = DiagonalMovement.Never;
          } else {
            if (this.dontCrossCorners) {
              this.diagonalMovement = DiagonalMovement.OnlyWhenNoObstacles;
            } else {
              this.diagonalMovement = DiagonalMovement.IfAtMostOneObstacle;
            }
          }
        }
      }
      BiBreadthFirstFinder.prototype.findPath = function(startX, startY, endX, endY, grid) {
        var startNode = grid.getNodeAt(startX, startY), endNode = grid.getNodeAt(endX, endY), startOpenList = [], endOpenList = [], neighbors, neighbor, node, diagonalMovement = this.diagonalMovement, BY_START = 0, BY_END = 1, i, l;
        startOpenList.push(startNode);
        startNode.opened = true;
        startNode.by = BY_START;
        endOpenList.push(endNode);
        endNode.opened = true;
        endNode.by = BY_END;
        while (startOpenList.length && endOpenList.length) {
          node = startOpenList.shift();
          node.closed = true;
          neighbors = grid.getNeighbors(node, diagonalMovement);
          for (i = 0, l = neighbors.length; i < l; ++i) {
            neighbor = neighbors[i];
            if (neighbor.closed) {
              continue;
            }
            if (neighbor.opened) {
              if (neighbor.by === BY_END) {
                return Util.biBacktrace(node, neighbor);
              }
              continue;
            }
            startOpenList.push(neighbor);
            neighbor.parent = node;
            neighbor.opened = true;
            neighbor.by = BY_START;
          }
          node = endOpenList.shift();
          node.closed = true;
          neighbors = grid.getNeighbors(node, diagonalMovement);
          for (i = 0, l = neighbors.length; i < l; ++i) {
            neighbor = neighbors[i];
            if (neighbor.closed) {
              continue;
            }
            if (neighbor.opened) {
              if (neighbor.by === BY_START) {
                return Util.biBacktrace(neighbor, node);
              }
              continue;
            }
            endOpenList.push(neighbor);
            neighbor.parent = node;
            neighbor.opened = true;
            neighbor.by = BY_END;
          }
        }
        return [];
      };
      module.exports = BiBreadthFirstFinder;
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/finders/BiDijkstraFinder.js
  var require_BiDijkstraFinder = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/finders/BiDijkstraFinder.js"(exports, module) {
      var BiAStarFinder = require_BiAStarFinder();
      function BiDijkstraFinder(opt) {
        BiAStarFinder.call(this, opt);
        this.heuristic = function(dx, dy) {
          return 0;
        };
      }
      BiDijkstraFinder.prototype = new BiAStarFinder();
      BiDijkstraFinder.prototype.constructor = BiDijkstraFinder;
      module.exports = BiDijkstraFinder;
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/finders/IDAStarFinder.js
  var require_IDAStarFinder = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/finders/IDAStarFinder.js"(exports, module) {
      var Util = require_Util();
      var Heuristic = require_Heuristic();
      var Node = require_Node();
      var DiagonalMovement = require_DiagonalMovement();
      function IDAStarFinder(opt) {
        opt = opt || {};
        this.allowDiagonal = opt.allowDiagonal;
        this.dontCrossCorners = opt.dontCrossCorners;
        this.diagonalMovement = opt.diagonalMovement;
        this.heuristic = opt.heuristic || Heuristic.manhattan;
        this.weight = opt.weight || 1;
        this.trackRecursion = opt.trackRecursion || false;
        this.timeLimit = opt.timeLimit || Infinity;
        if (!this.diagonalMovement) {
          if (!this.allowDiagonal) {
            this.diagonalMovement = DiagonalMovement.Never;
          } else {
            if (this.dontCrossCorners) {
              this.diagonalMovement = DiagonalMovement.OnlyWhenNoObstacles;
            } else {
              this.diagonalMovement = DiagonalMovement.IfAtMostOneObstacle;
            }
          }
        }
        if (this.diagonalMovement === DiagonalMovement.Never) {
          this.heuristic = opt.heuristic || Heuristic.manhattan;
        } else {
          this.heuristic = opt.heuristic || Heuristic.octile;
        }
      }
      IDAStarFinder.prototype.findPath = function(startX, startY, endX, endY, grid) {
        var nodesVisited = 0;
        var startTime = (/* @__PURE__ */ new Date()).getTime();
        var h = function(a, b) {
          return this.heuristic(Math.abs(b.x - a.x), Math.abs(b.y - a.y));
        }.bind(this);
        var cost = function(a, b) {
          return a.x === b.x || a.y === b.y ? 1 : Math.SQRT2;
        };
        var search = function(node, g, cutoff, route2, depth) {
          nodesVisited++;
          if (this.timeLimit > 0 && (/* @__PURE__ */ new Date()).getTime() - startTime > this.timeLimit * 1e3) {
            return Infinity;
          }
          var f = g + h(node, end) * this.weight;
          if (f > cutoff) {
            return f;
          }
          if (node == end) {
            route2[depth] = [node.x, node.y];
            return node;
          }
          var min, t3, k, neighbour;
          var neighbours = grid.getNeighbors(node, this.diagonalMovement);
          for (k = 0, min = Infinity; neighbour = neighbours[k]; ++k) {
            if (this.trackRecursion) {
              neighbour.retainCount = neighbour.retainCount + 1 || 1;
              if (neighbour.tested !== true) {
                neighbour.tested = true;
              }
            }
            t3 = search(neighbour, g + cost(node, neighbour), cutoff, route2, depth + 1);
            if (t3 instanceof Node) {
              route2[depth] = [node.x, node.y];
              return t3;
            }
            if (this.trackRecursion && --neighbour.retainCount === 0) {
              neighbour.tested = false;
            }
            if (t3 < min) {
              min = t3;
            }
          }
          return min;
        }.bind(this);
        var start = grid.getNodeAt(startX, startY);
        var end = grid.getNodeAt(endX, endY);
        var cutOff = h(start, end);
        var j, route, t2;
        for (j = 0; true; ++j) {
          route = [];
          t2 = search(start, 0, cutOff, route, 0);
          if (t2 === Infinity) {
            return [];
          }
          if (t2 instanceof Node) {
            return route;
          }
          cutOff = t2;
        }
        return [];
      };
      module.exports = IDAStarFinder;
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/finders/JumpPointFinderBase.js
  var require_JumpPointFinderBase = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/finders/JumpPointFinderBase.js"(exports, module) {
      var Heap = require_heap2();
      var Util = require_Util();
      var Heuristic = require_Heuristic();
      var DiagonalMovement = require_DiagonalMovement();
      function JumpPointFinderBase(opt) {
        opt = opt || {};
        this.heuristic = opt.heuristic || Heuristic.manhattan;
        this.trackJumpRecursion = opt.trackJumpRecursion || false;
      }
      JumpPointFinderBase.prototype.findPath = function(startX, startY, endX, endY, grid) {
        var openList = this.openList = new Heap(function(nodeA, nodeB) {
          return nodeA.f - nodeB.f;
        }), startNode = this.startNode = grid.getNodeAt(startX, startY), endNode = this.endNode = grid.getNodeAt(endX, endY), node;
        this.grid = grid;
        startNode.g = 0;
        startNode.f = 0;
        openList.push(startNode);
        startNode.opened = true;
        while (!openList.empty()) {
          node = openList.pop();
          node.closed = true;
          if (node === endNode) {
            return Util.expandPath(Util.backtrace(endNode));
          }
          this._identifySuccessors(node);
        }
        return [];
      };
      JumpPointFinderBase.prototype._identifySuccessors = function(node) {
        var grid = this.grid, heuristic = this.heuristic, openList = this.openList, endX = this.endNode.x, endY = this.endNode.y, neighbors, neighbor, jumpPoint, i, l, x = node.x, y = node.y, jx, jy, dx, dy, d, ng, jumpNode, abs = Math.abs, max = Math.max;
        neighbors = this._findNeighbors(node);
        for (i = 0, l = neighbors.length; i < l; ++i) {
          neighbor = neighbors[i];
          jumpPoint = this._jump(neighbor[0], neighbor[1], x, y);
          if (jumpPoint) {
            jx = jumpPoint[0];
            jy = jumpPoint[1];
            jumpNode = grid.getNodeAt(jx, jy);
            if (jumpNode.closed) {
              continue;
            }
            d = Heuristic.octile(abs(jx - x), abs(jy - y));
            ng = node.g + d;
            if (!jumpNode.opened || ng < jumpNode.g) {
              jumpNode.g = ng;
              jumpNode.h = jumpNode.h || heuristic(abs(jx - endX), abs(jy - endY));
              jumpNode.f = jumpNode.g + jumpNode.h;
              jumpNode.parent = node;
              if (!jumpNode.opened) {
                openList.push(jumpNode);
                jumpNode.opened = true;
              } else {
                openList.updateItem(jumpNode);
              }
            }
          }
        }
      };
      module.exports = JumpPointFinderBase;
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/finders/JPFNeverMoveDiagonally.js
  var require_JPFNeverMoveDiagonally = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/finders/JPFNeverMoveDiagonally.js"(exports, module) {
      var JumpPointFinderBase = require_JumpPointFinderBase();
      var DiagonalMovement = require_DiagonalMovement();
      function JPFNeverMoveDiagonally(opt) {
        JumpPointFinderBase.call(this, opt);
      }
      JPFNeverMoveDiagonally.prototype = new JumpPointFinderBase();
      JPFNeverMoveDiagonally.prototype.constructor = JPFNeverMoveDiagonally;
      JPFNeverMoveDiagonally.prototype._jump = function(x, y, px, py) {
        var grid = this.grid, dx = x - px, dy = y - py;
        if (!grid.isWalkableAt(x, y)) {
          return null;
        }
        if (this.trackJumpRecursion === true) {
          grid.getNodeAt(x, y).tested = true;
        }
        if (grid.getNodeAt(x, y) === this.endNode) {
          return [x, y];
        }
        if (dx !== 0) {
          if (grid.isWalkableAt(x, y - 1) && !grid.isWalkableAt(x - dx, y - 1) || grid.isWalkableAt(x, y + 1) && !grid.isWalkableAt(x - dx, y + 1)) {
            return [x, y];
          }
        } else if (dy !== 0) {
          if (grid.isWalkableAt(x - 1, y) && !grid.isWalkableAt(x - 1, y - dy) || grid.isWalkableAt(x + 1, y) && !grid.isWalkableAt(x + 1, y - dy)) {
            return [x, y];
          }
          if (this._jump(x + 1, y, x, y) || this._jump(x - 1, y, x, y)) {
            return [x, y];
          }
        } else {
          throw new Error("Only horizontal and vertical movements are allowed");
        }
        return this._jump(x + dx, y + dy, x, y);
      };
      JPFNeverMoveDiagonally.prototype._findNeighbors = function(node) {
        var parent = node.parent, x = node.x, y = node.y, grid = this.grid, px, py, nx, ny, dx, dy, neighbors = [], neighborNodes, neighborNode, i, l;
        if (parent) {
          px = parent.x;
          py = parent.y;
          dx = (x - px) / Math.max(Math.abs(x - px), 1);
          dy = (y - py) / Math.max(Math.abs(y - py), 1);
          if (dx !== 0) {
            if (grid.isWalkableAt(x, y - 1)) {
              neighbors.push([x, y - 1]);
            }
            if (grid.isWalkableAt(x, y + 1)) {
              neighbors.push([x, y + 1]);
            }
            if (grid.isWalkableAt(x + dx, y)) {
              neighbors.push([x + dx, y]);
            }
          } else if (dy !== 0) {
            if (grid.isWalkableAt(x - 1, y)) {
              neighbors.push([x - 1, y]);
            }
            if (grid.isWalkableAt(x + 1, y)) {
              neighbors.push([x + 1, y]);
            }
            if (grid.isWalkableAt(x, y + dy)) {
              neighbors.push([x, y + dy]);
            }
          }
        } else {
          neighborNodes = grid.getNeighbors(node, DiagonalMovement.Never);
          for (i = 0, l = neighborNodes.length; i < l; ++i) {
            neighborNode = neighborNodes[i];
            neighbors.push([neighborNode.x, neighborNode.y]);
          }
        }
        return neighbors;
      };
      module.exports = JPFNeverMoveDiagonally;
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/finders/JPFAlwaysMoveDiagonally.js
  var require_JPFAlwaysMoveDiagonally = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/finders/JPFAlwaysMoveDiagonally.js"(exports, module) {
      var JumpPointFinderBase = require_JumpPointFinderBase();
      var DiagonalMovement = require_DiagonalMovement();
      function JPFAlwaysMoveDiagonally(opt) {
        JumpPointFinderBase.call(this, opt);
      }
      JPFAlwaysMoveDiagonally.prototype = new JumpPointFinderBase();
      JPFAlwaysMoveDiagonally.prototype.constructor = JPFAlwaysMoveDiagonally;
      JPFAlwaysMoveDiagonally.prototype._jump = function(x, y, px, py) {
        var grid = this.grid, dx = x - px, dy = y - py;
        if (!grid.isWalkableAt(x, y)) {
          return null;
        }
        if (this.trackJumpRecursion === true) {
          grid.getNodeAt(x, y).tested = true;
        }
        if (grid.getNodeAt(x, y) === this.endNode) {
          return [x, y];
        }
        if (dx !== 0 && dy !== 0) {
          if (grid.isWalkableAt(x - dx, y + dy) && !grid.isWalkableAt(x - dx, y) || grid.isWalkableAt(x + dx, y - dy) && !grid.isWalkableAt(x, y - dy)) {
            return [x, y];
          }
          if (this._jump(x + dx, y, x, y) || this._jump(x, y + dy, x, y)) {
            return [x, y];
          }
        } else {
          if (dx !== 0) {
            if (grid.isWalkableAt(x + dx, y + 1) && !grid.isWalkableAt(x, y + 1) || grid.isWalkableAt(x + dx, y - 1) && !grid.isWalkableAt(x, y - 1)) {
              return [x, y];
            }
          } else {
            if (grid.isWalkableAt(x + 1, y + dy) && !grid.isWalkableAt(x + 1, y) || grid.isWalkableAt(x - 1, y + dy) && !grid.isWalkableAt(x - 1, y)) {
              return [x, y];
            }
          }
        }
        return this._jump(x + dx, y + dy, x, y);
      };
      JPFAlwaysMoveDiagonally.prototype._findNeighbors = function(node) {
        var parent = node.parent, x = node.x, y = node.y, grid = this.grid, px, py, nx, ny, dx, dy, neighbors = [], neighborNodes, neighborNode, i, l;
        if (parent) {
          px = parent.x;
          py = parent.y;
          dx = (x - px) / Math.max(Math.abs(x - px), 1);
          dy = (y - py) / Math.max(Math.abs(y - py), 1);
          if (dx !== 0 && dy !== 0) {
            if (grid.isWalkableAt(x, y + dy)) {
              neighbors.push([x, y + dy]);
            }
            if (grid.isWalkableAt(x + dx, y)) {
              neighbors.push([x + dx, y]);
            }
            if (grid.isWalkableAt(x + dx, y + dy)) {
              neighbors.push([x + dx, y + dy]);
            }
            if (!grid.isWalkableAt(x - dx, y)) {
              neighbors.push([x - dx, y + dy]);
            }
            if (!grid.isWalkableAt(x, y - dy)) {
              neighbors.push([x + dx, y - dy]);
            }
          } else {
            if (dx === 0) {
              if (grid.isWalkableAt(x, y + dy)) {
                neighbors.push([x, y + dy]);
              }
              if (!grid.isWalkableAt(x + 1, y)) {
                neighbors.push([x + 1, y + dy]);
              }
              if (!grid.isWalkableAt(x - 1, y)) {
                neighbors.push([x - 1, y + dy]);
              }
            } else {
              if (grid.isWalkableAt(x + dx, y)) {
                neighbors.push([x + dx, y]);
              }
              if (!grid.isWalkableAt(x, y + 1)) {
                neighbors.push([x + dx, y + 1]);
              }
              if (!grid.isWalkableAt(x, y - 1)) {
                neighbors.push([x + dx, y - 1]);
              }
            }
          }
        } else {
          neighborNodes = grid.getNeighbors(node, DiagonalMovement.Always);
          for (i = 0, l = neighborNodes.length; i < l; ++i) {
            neighborNode = neighborNodes[i];
            neighbors.push([neighborNode.x, neighborNode.y]);
          }
        }
        return neighbors;
      };
      module.exports = JPFAlwaysMoveDiagonally;
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/finders/JPFMoveDiagonallyIfNoObstacles.js
  var require_JPFMoveDiagonallyIfNoObstacles = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/finders/JPFMoveDiagonallyIfNoObstacles.js"(exports, module) {
      var JumpPointFinderBase = require_JumpPointFinderBase();
      var DiagonalMovement = require_DiagonalMovement();
      function JPFMoveDiagonallyIfNoObstacles(opt) {
        JumpPointFinderBase.call(this, opt);
      }
      JPFMoveDiagonallyIfNoObstacles.prototype = new JumpPointFinderBase();
      JPFMoveDiagonallyIfNoObstacles.prototype.constructor = JPFMoveDiagonallyIfNoObstacles;
      JPFMoveDiagonallyIfNoObstacles.prototype._jump = function(x, y, px, py) {
        var grid = this.grid, dx = x - px, dy = y - py;
        if (!grid.isWalkableAt(x, y)) {
          return null;
        }
        if (this.trackJumpRecursion === true) {
          grid.getNodeAt(x, y).tested = true;
        }
        if (grid.getNodeAt(x, y) === this.endNode) {
          return [x, y];
        }
        if (dx !== 0 && dy !== 0) {
          if (this._jump(x + dx, y, x, y) || this._jump(x, y + dy, x, y)) {
            return [x, y];
          }
        } else {
          if (dx !== 0) {
            if (grid.isWalkableAt(x, y - 1) && !grid.isWalkableAt(x - dx, y - 1) || grid.isWalkableAt(x, y + 1) && !grid.isWalkableAt(x - dx, y + 1)) {
              return [x, y];
            }
          } else if (dy !== 0) {
            if (grid.isWalkableAt(x - 1, y) && !grid.isWalkableAt(x - 1, y - dy) || grid.isWalkableAt(x + 1, y) && !grid.isWalkableAt(x + 1, y - dy)) {
              return [x, y];
            }
          }
        }
        if (grid.isWalkableAt(x + dx, y) && grid.isWalkableAt(x, y + dy)) {
          return this._jump(x + dx, y + dy, x, y);
        } else {
          return null;
        }
      };
      JPFMoveDiagonallyIfNoObstacles.prototype._findNeighbors = function(node) {
        var parent = node.parent, x = node.x, y = node.y, grid = this.grid, px, py, nx, ny, dx, dy, neighbors = [], neighborNodes, neighborNode, i, l;
        if (parent) {
          px = parent.x;
          py = parent.y;
          dx = (x - px) / Math.max(Math.abs(x - px), 1);
          dy = (y - py) / Math.max(Math.abs(y - py), 1);
          if (dx !== 0 && dy !== 0) {
            if (grid.isWalkableAt(x, y + dy)) {
              neighbors.push([x, y + dy]);
            }
            if (grid.isWalkableAt(x + dx, y)) {
              neighbors.push([x + dx, y]);
            }
            if (grid.isWalkableAt(x, y + dy) && grid.isWalkableAt(x + dx, y)) {
              neighbors.push([x + dx, y + dy]);
            }
          } else {
            var isNextWalkable;
            if (dx !== 0) {
              isNextWalkable = grid.isWalkableAt(x + dx, y);
              var isTopWalkable = grid.isWalkableAt(x, y + 1);
              var isBottomWalkable = grid.isWalkableAt(x, y - 1);
              if (isNextWalkable) {
                neighbors.push([x + dx, y]);
                if (isTopWalkable) {
                  neighbors.push([x + dx, y + 1]);
                }
                if (isBottomWalkable) {
                  neighbors.push([x + dx, y - 1]);
                }
              }
              if (isTopWalkable) {
                neighbors.push([x, y + 1]);
              }
              if (isBottomWalkable) {
                neighbors.push([x, y - 1]);
              }
            } else if (dy !== 0) {
              isNextWalkable = grid.isWalkableAt(x, y + dy);
              var isRightWalkable = grid.isWalkableAt(x + 1, y);
              var isLeftWalkable = grid.isWalkableAt(x - 1, y);
              if (isNextWalkable) {
                neighbors.push([x, y + dy]);
                if (isRightWalkable) {
                  neighbors.push([x + 1, y + dy]);
                }
                if (isLeftWalkable) {
                  neighbors.push([x - 1, y + dy]);
                }
              }
              if (isRightWalkable) {
                neighbors.push([x + 1, y]);
              }
              if (isLeftWalkable) {
                neighbors.push([x - 1, y]);
              }
            }
          }
        } else {
          neighborNodes = grid.getNeighbors(node, DiagonalMovement.OnlyWhenNoObstacles);
          for (i = 0, l = neighborNodes.length; i < l; ++i) {
            neighborNode = neighborNodes[i];
            neighbors.push([neighborNode.x, neighborNode.y]);
          }
        }
        return neighbors;
      };
      module.exports = JPFMoveDiagonallyIfNoObstacles;
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/finders/JPFMoveDiagonallyIfAtMostOneObstacle.js
  var require_JPFMoveDiagonallyIfAtMostOneObstacle = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/finders/JPFMoveDiagonallyIfAtMostOneObstacle.js"(exports, module) {
      var JumpPointFinderBase = require_JumpPointFinderBase();
      var DiagonalMovement = require_DiagonalMovement();
      function JPFMoveDiagonallyIfAtMostOneObstacle(opt) {
        JumpPointFinderBase.call(this, opt);
      }
      JPFMoveDiagonallyIfAtMostOneObstacle.prototype = new JumpPointFinderBase();
      JPFMoveDiagonallyIfAtMostOneObstacle.prototype.constructor = JPFMoveDiagonallyIfAtMostOneObstacle;
      JPFMoveDiagonallyIfAtMostOneObstacle.prototype._jump = function(x, y, px, py) {
        var grid = this.grid, dx = x - px, dy = y - py;
        if (!grid.isWalkableAt(x, y)) {
          return null;
        }
        if (this.trackJumpRecursion === true) {
          grid.getNodeAt(x, y).tested = true;
        }
        if (grid.getNodeAt(x, y) === this.endNode) {
          return [x, y];
        }
        if (dx !== 0 && dy !== 0) {
          if (grid.isWalkableAt(x - dx, y + dy) && !grid.isWalkableAt(x - dx, y) || grid.isWalkableAt(x + dx, y - dy) && !grid.isWalkableAt(x, y - dy)) {
            return [x, y];
          }
          if (this._jump(x + dx, y, x, y) || this._jump(x, y + dy, x, y)) {
            return [x, y];
          }
        } else {
          if (dx !== 0) {
            if (grid.isWalkableAt(x + dx, y + 1) && !grid.isWalkableAt(x, y + 1) || grid.isWalkableAt(x + dx, y - 1) && !grid.isWalkableAt(x, y - 1)) {
              return [x, y];
            }
          } else {
            if (grid.isWalkableAt(x + 1, y + dy) && !grid.isWalkableAt(x + 1, y) || grid.isWalkableAt(x - 1, y + dy) && !grid.isWalkableAt(x - 1, y)) {
              return [x, y];
            }
          }
        }
        if (grid.isWalkableAt(x + dx, y) || grid.isWalkableAt(x, y + dy)) {
          return this._jump(x + dx, y + dy, x, y);
        } else {
          return null;
        }
      };
      JPFMoveDiagonallyIfAtMostOneObstacle.prototype._findNeighbors = function(node) {
        var parent = node.parent, x = node.x, y = node.y, grid = this.grid, px, py, nx, ny, dx, dy, neighbors = [], neighborNodes, neighborNode, i, l;
        if (parent) {
          px = parent.x;
          py = parent.y;
          dx = (x - px) / Math.max(Math.abs(x - px), 1);
          dy = (y - py) / Math.max(Math.abs(y - py), 1);
          if (dx !== 0 && dy !== 0) {
            if (grid.isWalkableAt(x, y + dy)) {
              neighbors.push([x, y + dy]);
            }
            if (grid.isWalkableAt(x + dx, y)) {
              neighbors.push([x + dx, y]);
            }
            if (grid.isWalkableAt(x, y + dy) || grid.isWalkableAt(x + dx, y)) {
              neighbors.push([x + dx, y + dy]);
            }
            if (!grid.isWalkableAt(x - dx, y) && grid.isWalkableAt(x, y + dy)) {
              neighbors.push([x - dx, y + dy]);
            }
            if (!grid.isWalkableAt(x, y - dy) && grid.isWalkableAt(x + dx, y)) {
              neighbors.push([x + dx, y - dy]);
            }
          } else {
            if (dx === 0) {
              if (grid.isWalkableAt(x, y + dy)) {
                neighbors.push([x, y + dy]);
                if (!grid.isWalkableAt(x + 1, y)) {
                  neighbors.push([x + 1, y + dy]);
                }
                if (!grid.isWalkableAt(x - 1, y)) {
                  neighbors.push([x - 1, y + dy]);
                }
              }
            } else {
              if (grid.isWalkableAt(x + dx, y)) {
                neighbors.push([x + dx, y]);
                if (!grid.isWalkableAt(x, y + 1)) {
                  neighbors.push([x + dx, y + 1]);
                }
                if (!grid.isWalkableAt(x, y - 1)) {
                  neighbors.push([x + dx, y - 1]);
                }
              }
            }
          }
        } else {
          neighborNodes = grid.getNeighbors(node, DiagonalMovement.IfAtMostOneObstacle);
          for (i = 0, l = neighborNodes.length; i < l; ++i) {
            neighborNode = neighborNodes[i];
            neighbors.push([neighborNode.x, neighborNode.y]);
          }
        }
        return neighbors;
      };
      module.exports = JPFMoveDiagonallyIfAtMostOneObstacle;
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/finders/JumpPointFinder.js
  var require_JumpPointFinder = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/finders/JumpPointFinder.js"(exports, module) {
      var DiagonalMovement = require_DiagonalMovement();
      var JPFNeverMoveDiagonally = require_JPFNeverMoveDiagonally();
      var JPFAlwaysMoveDiagonally = require_JPFAlwaysMoveDiagonally();
      var JPFMoveDiagonallyIfNoObstacles = require_JPFMoveDiagonallyIfNoObstacles();
      var JPFMoveDiagonallyIfAtMostOneObstacle = require_JPFMoveDiagonallyIfAtMostOneObstacle();
      function JumpPointFinder(opt) {
        opt = opt || {};
        if (opt.diagonalMovement === DiagonalMovement.Never) {
          return new JPFNeverMoveDiagonally(opt);
        } else if (opt.diagonalMovement === DiagonalMovement.Always) {
          return new JPFAlwaysMoveDiagonally(opt);
        } else if (opt.diagonalMovement === DiagonalMovement.OnlyWhenNoObstacles) {
          return new JPFMoveDiagonallyIfNoObstacles(opt);
        } else {
          return new JPFMoveDiagonallyIfAtMostOneObstacle(opt);
        }
      }
      module.exports = JumpPointFinder;
    }
  });

  // ../home/sandbox/node_modules/pathfinding/src/PathFinding.js
  var require_PathFinding = __commonJS({
    "../home/sandbox/node_modules/pathfinding/src/PathFinding.js"(exports, module) {
      module.exports = {
        "Heap": require_heap2(),
        "Node": require_Node(),
        "Grid": require_Grid(),
        "Util": require_Util(),
        "DiagonalMovement": require_DiagonalMovement(),
        "Heuristic": require_Heuristic(),
        "AStarFinder": require_AStarFinder(),
        "BestFirstFinder": require_BestFirstFinder(),
        "BreadthFirstFinder": require_BreadthFirstFinder(),
        "DijkstraFinder": require_DijkstraFinder(),
        "BiAStarFinder": require_BiAStarFinder(),
        "BiBestFirstFinder": require_BiBestFirstFinder(),
        "BiBreadthFirstFinder": require_BiBreadthFirstFinder(),
        "BiDijkstraFinder": require_BiDijkstraFinder(),
        "IDAStarFinder": require_IDAStarFinder(),
        "JumpPointFinder": require_JumpPointFinder()
      };
    }
  });

  // ../home/sandbox/node_modules/pathfinding/index.js
  var require_pathfinding = __commonJS({
    "../home/sandbox/node_modules/pathfinding/index.js"(exports, module) {
      module.exports = require_PathFinding();
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/audio.ts
  var SoundManager = class {
    ctx = null;
    buffers = /* @__PURE__ */ new Map();
    bgmEl = null;
    unlocked = false;
    enabled = true;
    loadingStarted = false;
    setEnabled(enabled) {
      this.enabled = enabled;
      if (this.bgmEl) {
        this.bgmEl.muted = !enabled;
        if (enabled && this.unlocked && this.bgmEl.paused) {
          this.bgmEl.play().catch(() => {
          });
        }
      }
    }
    isEnabled() {
      return this.enabled;
    }
    unlock() {
      if (!this.unlocked) {
        this.unlocked = true;
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx && !this.ctx) {
            this.ctx = new AudioCtx();
          }
          if (this.ctx && this.ctx.state === "suspended") {
            this.ctx.resume().catch(() => {
            });
          }
        } catch {
        }
      }
      if (!this.loadingStarted) {
        this.loadingStarted = true;
        this.preloadBuffers();
        this.startBgm();
      } else if (this.bgmEl && this.enabled && this.bgmEl.paused) {
        this.bgmEl.play().catch(() => {
        });
      }
    }
    startBgm() {
      try {
        const audio = new Audio("assets/audio/study_bgm.mp3");
        audio.loop = true;
        audio.volume = 0.28;
        audio.muted = !this.enabled;
        this.bgmEl = audio;
        if (this.enabled) {
          audio.play().catch(() => {
          });
        }
      } catch {
      }
    }
    preloadBuffers() {
      const map = {
        pen_click: "assets/audio/pen_click.wav",
        page_turn: "assets/audio/page_turn.wav",
        wood_chime: "assets/audio/wood_chime.wav",
        footstep: "assets/audio/footstep.wav",
        ui_tap: "assets/audio/ui_tap.wav",
        coin_roll: "assets/audio/coin_roll.wav"
      };
      for (const [key, url] of Object.entries(map)) {
        fetch(url).then((res) => res.arrayBuffer()).then((ab) => this.ctx ? this.ctx.decodeAudioData(ab) : Promise.reject("no ctx")).then((buf) => {
          this.buffers.set(key, buf);
        }).catch(() => {
        });
      }
    }
    play(key, volume = 0.6) {
      if (!this.enabled) return;
      if (!this.unlocked) return;
      const buf = this.buffers.get(key);
      if (this.ctx && buf) {
        try {
          if (this.ctx.state === "suspended") {
            this.ctx.resume().catch(() => {
            });
          }
          const src = this.ctx.createBufferSource();
          const gain = this.ctx.createGain();
          src.buffer = buf;
          gain.gain.value = volume;
          src.connect(gain);
          gain.connect(this.ctx.destination);
          src.start();
          return;
        } catch {
        }
      }
      if (this.ctx) {
        try {
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = "triangle";
          const freq = key === "wood_chime" ? 587 : key === "coin_roll" ? 880 : key === "pen_click" ? 1400 : 420;
          osc.frequency.setValueAtTime(freq, now);
          gain.gain.setValueAtTime(0.08 * volume, now);
          gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.12);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + 0.13);
        } catch {
        }
      }
    }
  };

  // src/i18n.ts
  var KO = {
    appTitle: "\uC870\uC6A9\uD55C \uB098\uB9CC\uC758 \uACF5\uBD80\uBC29",
    appSubtitle: "Quiet Study Room",
    tagline: "\uB530\uB73B\uD55C \uB098\uBB34 \uCC45\uC0C1\uACFC \uC794\uC794\uD55C \uBD88\uBE5B \uC544\uB798, \uD568\uAED8 \uC870\uC6A9\uD788 \uC9D1\uC911\uD558\uB294 \uAC00\uC0C1 \uB3C5\uC11C\uC2E4",
    nicknameLabel: "\uC5F4\uB78C\uC99D \uB2C9\uB124\uC784",
    nicknamePlaceholder: "\uC608: \uB2E4\uB78C\uC950, \uC218\uBE48",
    avatarPickLabel: "\uC544\uBC14\uD0C0 \uC120\uD0DD",
    female: "\uC5EC\uD559\uC0DD",
    male: "\uB0A8\uD559\uC0DD",
    femaleShort: "\uC5EC",
    maleShort: "\uB0A8",
    enterRoom: "\uACF5\uBD80\uBC29 \uC785\uC7A5\uD558\uAE30",
    defaultNickname: "\uACF5\uBD80\uD558\uB294 \uB2E4\uB78C\uC950",
    actStudy: "\uACF5\uBD80\uD558\uAE30",
    actNap: "\uB0AE\uC7A0",
    actPen: "\uD39C \uB538\uAE4D",
    actPage: "\uD398\uC774\uC9C0 \uB118\uAE30\uAE30",
    actBathroom: "\uD654\uC7A5\uC2E4",
    studying: "\uACF5\uBD80 \uC911",
    napping: "\uB0AE\uC7A0 \uC911",
    away: "\uC790\uB9AC \uBE44\uC6C0",
    walking: "\uC774\uB3D9 \uC911",
    openSeat: "\uBE48 \uC790\uB9AC",
    mySeat: "\uB0B4 \uC790\uB9AC",
    freeSeat: "\uC790\uC720\uC11D",
    privateBooth: "\uAC1C\uC778 \uBD80\uC2A4",
    sharedDesk: "\uACF5\uC6A9 \uCC45\uC0C1",
    soundLabel: "\uC0AC\uC6B4\uB4DC (BGM & \uD6A8\uACFC\uC74C)",
    langLabel: "\uC5B8\uC5B4 / Language",
    avatarLabel: "\uC544\uBC14\uD0C0",
    rentBoothBtn: "\uAC1C\uC778 \uBD80\uC2A4 \uB300\uC5EC\uD558\uAE30",
    postNoteBtn: "\uD3EC\uC2A4\uD2B8\uC787 \uB0A8\uAE30\uAE30",
    watchAdBtn: "\uAD11\uACE0 \uBCF4\uACE0 \uCF54\uC778 \uC5BB\uAE30 (+10)",
    shopBtn: "\uC0C1\uC810",
    shopSoon: "\uC900\uBE44 \uC911",
    switchProfileBtn: "\uD504\uB85C\uD544",
    coinsUnit: "\uCF54\uC778",
    rentModalTitle: "\uAC1C\uC778 \uBD80\uC2A4 \uB300\uC5EC",
    rentDesc: "\uCF54\uC778\uC744 \uC0AC\uC6A9\uD574 \uB4B7\uBCBD\uC758 \uC870\uC6A9\uD55C \uAC1C\uC778 \uBD80\uC2A4\uB97C \uB300\uC5EC\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uB300\uC5EC\uAC00 \uB05D\uB098\uBA74 \uC790\uB3D9\uC73C\uB85C \uBC18\uB0A9\uB429\uB2C8\uB2E4.",
    selectBooth: "\uBD80\uC2A4 \uC120\uD0DD",
    selectDuration: "\uB300\uC5EC \uC2DC\uAC04",
    hourUnit: "\uC2DC\uAC04",
    rentConfirm: "\uB300\uC5EC\uD558\uAE30",
    rentSuccess: "\uBD80\uC2A4 \uB300\uC5EC\uAC00 \uC644\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4! \uC790\uB9AC\uC5D0 \uC549\uC544 \uC9D1\uC911\uD574 \uBCF4\uC138\uC694.",
    notEnoughCoins: "\uCF54\uC778\uC774 \uBD80\uC871\uD569\uB2C8\uB2E4. \uAD11\uACE0 \uC2DC\uCCAD\uC73C\uB85C \uCF54\uC778\uC744 \uBAA8\uC544\uBCF4\uC138\uC694.",
    boothOccupied: "\uB2E4\uB978 \uC774\uC6A9\uC790\uAC00 \uC0AC\uC6A9 \uC911\uC778 \uBD80\uC2A4\uC785\uB2C8\uB2E4.",
    alreadyOwnBooth: "\uC774\uBBF8 \uB300\uC5EC \uC911\uC778 \uBD80\uC2A4\uAC00 \uC788\uC2B5\uB2C8\uB2E4.",
    rentalExpired: "\uAC1C\uC778 \uBD80\uC2A4 \uB300\uC5EC \uC2DC\uAC04\uC774 \uC885\uB8CC\uB418\uC5B4 \uBC18\uB0A9\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
    remainingRental: "\uB0A8\uC740 \uB300\uC5EC \uC2DC\uAC04",
    noteModalTitle: "\uCC45\uC0C1 \uD3EC\uC2A4\uD2B8\uC787",
    noteEmpty: "\uC544\uC9C1 \uB0A8\uACA8\uC9C4 \uD3EC\uC2A4\uD2B8\uC787\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
    notePlaceholder: "\uC751\uC6D0\uC758 \uD55C \uB9C8\uB514 (\uCD5C\uB300 40\uC790)",
    noteSubmit: "\uBD99\uC774\uAE30",
    noteLimitReached: "\uC774 \uBD80\uC2A4\uC5D0\uB294 \uCD5C\uB300 8\uC7A5\uAE4C\uC9C0\uB9CC \uBD99\uC77C \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
    noteNeedText: "\uBA54\uBAA8 \uB0B4\uC6A9\uC744 \uC785\uB825\uD574 \uC8FC\uC138\uC694.",
    noteAdded: "\uD3EC\uC2A4\uD2B8\uC787\uC744 \uB0A8\uACBC\uC2B5\uB2C8\uB2E4.",
    notePickTarget: "\uD3EC\uC2A4\uD2B8\uC787\uC744 \uB0A8\uAE38 \uBD80\uC2A4/\uCC45\uC0C1\uC744 \uC120\uD0DD\uD558\uC138\uC694",
    noteClose: "\uB2EB\uAE30",
    adModalTitle: "\uD6C4\uC6D0 \uAD11\uACE0 \uC2DC\uCCAD",
    adSponsorTitle: "\uC870\uC6A9\uD55C \uB3C5\uC11C\uC2E4 \uD6C4\uC6D0 \uBE0C\uB808\uC774\uD06C",
    adSponsorDesc: "30\uCD08 \uB3D9\uC548 \uC7A0\uC2DC \uB208\uC744 \uC26C\uACE0 \uCF54\uC778 +10\uC744 \uBC1B\uC544\uAC00\uC138\uC694. (\uD558\uB8E8 \uCD5C\uB300 5\uD68C)",
    adWatching: "\uB0A8\uC740 \uC2DC\uAC04",
    adCancel: "\uADF8\uB9CC \uBCF4\uAE30",
    adRewardSuccess: "+10 \uCF54\uC778\uC744 \uBC1B\uC558\uC2B5\uB2C8\uB2E4!",
    adQuotaEmpty: "\uC624\uB298\uC758 \uAD11\uACE0 \uC2DC\uCCAD \uD69F\uC218(5\uD68C)\uB97C \uBAA8\uB450 \uC0AC\uC6A9\uD588\uC2B5\uB2C8\uB2E4.",
    profileModalTitle: "\uC5F4\uB78C\uC99D \uD504\uB85C\uD544 \uAD00\uB9AC",
    profileCreateTitle: "\uC0C8 \uC5F4\uB78C\uC99D \uB9CC\uB4E4\uAE30 / \uC774\uB984 \uBCC0\uACBD",
    profileSwitchLabel: "\uC800\uC7A5\uB41C \uC5F4\uB78C\uC99D \uBD88\uB7EC\uC624\uAE30",
    profileSaveBtn: "\uC801\uC6A9\uD558\uAE30",
    toastSeated: "\uC790\uB9AC\uC5D0 \uC549\uC558\uC2B5\uB2C8\uB2E4. \uCC28\uBD84\uD788 \uACF5\uBD80\uB97C \uC2DC\uC791\uD574 \uBCF4\uC138\uC694.",
    toastTimerPaused: "\uC790\uB9AC\uC5D0\uC11C \uC77C\uC5B4\uB098 \uC9D1\uC911 \uD0C0\uC774\uBA38\uAC00 \uC77C\uC2DC\uC815\uC9C0\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
    toastTimerStarted: "\uC9D1\uC911 \uD0C0\uC774\uBA38\uB97C \uC2DC\uC791\uD588\uC2B5\uB2C8\uB2E4.",
    toastTimerDone: "30\uBD84 \uC9D1\uC911 \uC138\uC158\uC744 \uC644\uB8CC\uD588\uC2B5\uB2C8\uB2E4! \uC7A0\uAE50 \uC26C\uC5B4\uAC00\uC138\uC694.",
    toastNapStart: "\uC7A0\uC2DC \uC5CE\uB4DC\uB824 \uD734\uC2DD\uC744 \uCDE8\uD569\uB2C8\uB2E4...",
    toastBathroom: "\uD654\uC7A5\uC2E4\uC5D0 \uB2E4\uB140\uC635\uB2C8\uB2E4. (\uC790\uB9AC \uBE44\uC6C0)",
    toastPenClick: "\uB538\uAE4D\u2014 \uD39C\uC744 \uC950\uACE0 \uB2E4\uC2DC \uC9D1\uC911\uD569\uB2C8\uB2E4.",
    toastPageTurn: "\uC0AC\uB77D\u2014 \uB2E4\uC74C \uD398\uC774\uC9C0\uB85C \uC870\uC6A9\uD788 \uB118\uC5B4\uAC11\uB2C8\uB2E4.",
    toastCannotWhileAway: "\uC790\uB9AC\uC5D0 \uC549\uC740 \uC0C1\uD0DC\uC5D0\uC11C\uB9CC \uC0AC\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
    toastCannotWhileNap: "\uB0AE\uC7A0 \uC911\uC5D0\uB294 \uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uBA3C\uC800 \uACF5\uBD80\uD558\uAE30\uB97C \uB20C\uB7EC\uC8FC\uC138\uC694.",
    toastSeatTaken: "\uC774\uBBF8 \uB2E4\uB978 \uC0AC\uB78C\uC774 \uC774\uC6A9 \uC911\uC778 \uC790\uB9AC\uC785\uB2C8\uB2E4.",
    toastBlocked: "\uADF8\uACF3\uC73C\uB85C\uB294 \uC774\uB3D9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
    toastWalkBack: "\uB0B4 \uC790\uB9AC\uB85C \uAC78\uC5B4\uAC11\uB2C8\uB2E4...",
    toastLangSwitched: "\uC5B8\uC5B4\uAC00 \uD55C\uAD6D\uC5B4\uB85C \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
    toastPrivateBoothOccupied: "\uC774\uBBF8 \uC0AC\uC6A9 \uC911\uC778 \uAC1C\uC778 \uBD80\uC2A4\uC785\uB2C8\uB2E4.",
    toastPrivateBoothNeedRent: "\uAC1C\uC778 \uBD80\uC2A4\uB294 \uB300\uC5EC \uD6C4 \uC774\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
    toastPrivateBoothAlreadyOther: "\uC774\uBBF8 \uB300\uC5EC \uC911\uC778 \uBD80\uC2A4\uAC00 \uC788\uC5B4 \uB2E4\uB978 \uAC1C\uC778 \uBD80\uC2A4\uC5D0\uB294 \uC549\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
    boothMineBadge: "\uB0B4 \uB300\uC5EC \uBD80\uC2A4",
    syncBtnLabel: "\uACC4\uC815 \uB3D9\uAE30\uD654",
    syncModalTitle: "\uACC4\uC815 \uBC0F \uAE30\uAE30 \uAC04 \uB3D9\uAE30\uD654",
    syncStatusSynced: "\uD074\uB77C\uC6B0\uB4DC \uB3D9\uAE30\uD654\uB428",
    syncStatusSyncing: "\uB3D9\uAE30\uD654 \uC911...",
    syncStatusSignedOut: "\uB85C\uCEEC \uC800\uC7A5 \uC911 (\uBBF8\uB85C\uADF8\uC778)",
    syncStatusUnconfigured: "\uB85C\uCEEC \uBAA8\uB4DC (\uD074\uB77C\uC6B0\uB4DC \uBBF8\uC124\uC815)",
    syncStatusError: "\uB3D9\uAE30\uD654 \uC624\uB958 (\uB85C\uCEEC \uC720\uC9C0)",
    syncGoogleBtn: "Google\uB85C \uB85C\uADF8\uC778\uD558\uC5EC \uB3D9\uAE30\uD654",
    syncOrEmail: "\uB610\uB294 \uC774\uBA54\uC77C \uB9E4\uC9C1 \uB9C1\uD06C",
    syncEmailPlaceholder: "\uC774\uBA54\uC77C \uC8FC\uC18C (\uC608: study@example.com)",
    syncSendLinkBtn: "\uB85C\uADF8\uC778 \uB9C1\uD06C \uBCF4\uB0B4\uAE30",
    syncLinkSent: "\uC774\uBA54\uC77C\uB85C \uB85C\uADF8\uC778 \uB9C1\uD06C\uB97C \uBCF4\uB0C8\uC2B5\uB2C8\uB2E4. \uBA54\uC77C\uD568\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694!",
    syncInvalidEmail: "\uC62C\uBC14\uB978 \uC774\uBA54\uC77C \uC8FC\uC18C\uB97C \uC785\uB825\uD574 \uC8FC\uC138\uC694.",
    syncNowBtn: "\uC9C0\uAE08 \uB3D9\uAE30\uD654",
    syncSignOutBtn: "\uB85C\uADF8\uC544\uC6C3",
    syncSignedOutToast: "\uB85C\uADF8\uC544\uC6C3\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB85C\uCEEC \uC800\uC7A5 \uBAA8\uB4DC\uB85C \uC804\uD658\uD569\uB2C8\uB2E4.",
    syncDoneToast: "\uD074\uB77C\uC6B0\uB4DC \uACC4\uC815\uACFC \uB3D9\uAE30\uD654\uB418\uC5C8\uC2B5\uB2C8\uB2E4!",
    syncDesc: "Google \uB610\uB294 \uC774\uBA54\uC77C\uB85C \uB85C\uADF8\uC778\uD558\uBA74 \uB2C9\uB124\uC784, \uC544\uBC14\uD0C0, \uCF54\uC778, \uB300\uC5EC \uC911\uC778 \uAC1C\uC778 \uBD80\uC2A4\uAC00 \uB2E4\uB978 \uBE0C\uB77C\uC6B0\uC800\uC640 \uAE30\uAE30\uC5D0\uC11C\uB3C4 \uC720\uC9C0\uB429\uB2C8\uB2E4.",
    syncUnconfiguredHint: "\uD604\uC7AC \uBE0C\uB77C\uC6B0\uC800 \uB85C\uCEEC \uC800\uC7A5\uC18C\uB85C \uB3D9\uC791 \uC911\uC785\uB2C8\uB2E4. \uAE30\uAE30 \uAC04 \uB3D9\uAE30\uD654\uB97C \uC0AC\uC6A9\uD558\uB824\uBA74 VITE_SUPABASE_URL \uBC0F VITE_SUPABASE_ANON_KEY \uC124\uC815\uACFC supabase/schema.sql \uC801\uC6A9\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.",
    syncLastUpdated: "\uCD5C\uADFC \uB3D9\uAE30\uD654",
    syncAccountLabel: "\uC5F0\uACB0\uB41C \uACC4\uC815"
  };
  var EN = {
    appTitle: "\uC870\uC6A9\uD55C \uB098\uB9CC\uC758 \uACF5\uBD80\uBC29",
    appSubtitle: "Quiet Study Room",
    tagline: "A warm, slow-paced virtual Korean study room to focus quietly side by side.",
    nicknameLabel: "Study Pass Nickname",
    nicknamePlaceholder: "e.g. Miso, Joon",
    avatarPickLabel: "Choose Avatar",
    female: "Female",
    male: "Male",
    femaleShort: "F",
    maleShort: "M",
    enterRoom: "Enter Study Room",
    defaultNickname: "Study Guest",
    actStudy: "Study",
    actNap: "Nap",
    actPen: "Pen Click",
    actPage: "Page Turn",
    actBathroom: "Bathroom",
    studying: "Studying",
    napping: "Napping",
    away: "Away",
    walking: "Walking",
    openSeat: "Empty",
    mySeat: "My Seat",
    freeSeat: "Open Desk",
    privateBooth: "Private Booth",
    sharedDesk: "Shared Desk",
    soundLabel: "Sound (BGM & SFX)",
    langLabel: "Language / \uC5B8\uC5B4",
    avatarLabel: "Avatar",
    rentBoothBtn: "Rent a Private Booth",
    postNoteBtn: "Leave a Sticky Note",
    watchAdBtn: "Watch Ad for Coins (+10)",
    shopBtn: "Shop",
    shopSoon: "Coming soon",
    switchProfileBtn: "Profile",
    coinsUnit: "coins",
    rentModalTitle: "Rent a Private Booth",
    rentDesc: "Reserve a quiet cubicle along the back wall with coins. When time expires, the booth is released.",
    selectBooth: "Select Booth",
    selectDuration: "Duration",
    hourUnit: "h",
    rentConfirm: "Reserve",
    rentSuccess: "Booth reserved! Walking over to your private desk.",
    notEnoughCoins: "Not enough coins. Watch a short ad to earn more.",
    boothOccupied: "This booth is currently occupied.",
    alreadyOwnBooth: "You already have an active booth rental.",
    rentalExpired: "Your booth rental ended and the desk was released.",
    remainingRental: "Remaining time",
    noteModalTitle: "Desk Sticky Notes",
    noteEmpty: "No sticky notes here yet.",
    notePlaceholder: "Kind study note (max 40 chars)",
    noteSubmit: "Stick Note",
    noteLimitReached: "Maximum 8 notes per booth reached.",
    noteNeedText: "Please write a short note first.",
    noteAdded: "Sticky note placed on the desk!",
    notePickTarget: "Choose a booth or desk to leave a note",
    noteClose: "Close",
    adModalTitle: "Sponsor Break",
    adSponsorTitle: "Quiet Study Room Sponsor Break",
    adSponsorDesc: "Rest your eyes for 30 seconds to earn +10 coins. (Up to 5/day)",
    adWatching: "Time left",
    adCancel: "Cancel",
    adRewardSuccess: "Earned +10 coins!",
    adQuotaEmpty: "Daily limit (5 ads/day) reached. Come back tomorrow!",
    profileModalTitle: "Study Pass Profiles",
    profileCreateTitle: "Create / Rename Study Pass",
    profileSwitchLabel: "Saved Study Passes",
    profileSaveBtn: "Apply",
    toastSeated: "Seated at your desk. Time for calm focus.",
    toastTimerPaused: "Left your seat \u2014 focus timer paused.",
    toastTimerStarted: "Focus timer started.",
    toastTimerDone: "30-minute focus session complete! Take a gentle breath.",
    toastNapStart: "Resting your head for a short nap...",
    toastBathroom: "Stepped away for a quick break. (Away)",
    toastPenClick: "Click\u2014 settling back into focus.",
    toastPageTurn: "Rustle\u2014 turning smoothly to the next page.",
    toastCannotWhileAway: "Please sit at your desk first.",
    toastCannotWhileNap: "Wake up by tapping Study before doing that.",
    toastSeatTaken: "Someone else is currently using that seat.",
    toastBlocked: "Cannot walk there.",
    toastWalkBack: "Walking back to your seat...",
    toastLangSwitched: "Switched language to English.",
    toastPrivateBoothOccupied: "This private booth is occupied.",
    toastPrivateBoothNeedRent: "Please rent this private booth first to sit here.",
    toastPrivateBoothAlreadyOther: "You already rent a booth. Return to your booth or pick an open desk.",
    boothMineBadge: "My Rented Booth",
    syncBtnLabel: "Account Sync",
    syncModalTitle: "Account & Cross-Device Sync",
    syncStatusSynced: "Cloud Synced",
    syncStatusSyncing: "Syncing...",
    syncStatusSignedOut: "Local Save (Not Signed In)",
    syncStatusUnconfigured: "Local Mode (Cloud Not Set)",
    syncStatusError: "Sync Error (Saved Locally)",
    syncGoogleBtn: "Sign in with Google to Sync",
    syncOrEmail: "or Email Magic Link",
    syncEmailPlaceholder: "Enter email (e.g. study@example.com)",
    syncSendLinkBtn: "Send Magic Link",
    syncLinkSent: "Magic link sent! Please check your inbox to sign in.",
    syncInvalidEmail: "Please enter a valid email address.",
    syncNowBtn: "Sync Now",
    syncSignOutBtn: "Sign Out",
    syncSignedOutToast: "Signed out. Switched to local storage mode.",
    syncDoneToast: "Synced with your cloud account!",
    syncDesc: "Sign in with Google or email to persist your nickname, avatar, coins, and active booth rental across browsers and devices.",
    syncUnconfiguredHint: "Saving locally on this browser. To enable live cross-device sync, configure VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY and apply supabase/schema.sql.",
    syncLastUpdated: "Last synced",
    syncAccountLabel: "Connected account"
  };
  function t(lang) {
    return lang === "ko" ? KO : EN;
  }

  // src/platform.ts
  var STORAGE_KEY = "quiet_study_room_v1";
  var memoryFallback = /* @__PURE__ */ new Map();
  function todayDateStr() {
    const now = /* @__PURE__ */ new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  function createDefaultProfile(id, nickname, gender = "female", lang = "ko") {
    return {
      id,
      nickname,
      gender,
      coins: 10,
      adDate: todayDateStr(),
      adCountToday: 0,
      soundEnabled: true,
      lang,
      rentedBoothId: null,
      rentedUntil: null,
      preferredSeatId: "O1",
      updatedAt: 0
    };
  }
  function isBoothRentalActive(profile, now = Date.now()) {
    return Boolean(profile.rentedBoothId && profile.rentedUntil && profile.rentedUntil > now);
  }
  function createDefaultState() {
    const defaultId = "profile_default";
    return {
      schemaVersion: 1,
      activeProfileId: defaultId,
      profiles: {
        [defaultId]: createDefaultProfile(defaultId, "\uACF5\uBD80\uD558\uB294 \uB2E4\uB78C\uC950", "female", "ko")
      },
      boothNotes: {},
      lang: "ko",
      soundEnabled: true
    };
  }
  function safeLocalRead(key) {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        return window.localStorage.getItem(key);
      }
    } catch {
    }
    return memoryFallback.get(key) ?? null;
  }
  function safeLocalWrite(key, value) {
    memoryFallback.set(key, value);
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(key, value);
      }
    } catch {
    }
  }
  function hydrateState(raw) {
    const def = createDefaultState();
    if (!raw || typeof raw !== "object") return def;
    const obj = raw;
    const lang = obj.lang === "en" ? "en" : "ko";
    const soundEnabled = typeof obj.soundEnabled === "boolean" ? obj.soundEnabled : true;
    const profiles = {};
    if (obj.profiles && typeof obj.profiles === "object") {
      for (const [id, p] of Object.entries(obj.profiles)) {
        if (!p || typeof p !== "object") continue;
        const base = createDefaultProfile(id, typeof p.nickname === "string" && p.nickname.trim() ? p.nickname : "Guest");
        const rentedUntil = typeof p.rentedUntil === "number" && Number.isFinite(p.rentedUntil) ? p.rentedUntil : null;
        const rentedBoothId = typeof p.rentedBoothId === "string" ? p.rentedBoothId : null;
        const rentalValid = Boolean(rentedBoothId && rentedUntil && rentedUntil > Date.now());
        const rawPref = typeof p.preferredSeatId === "string" ? p.preferredSeatId : "O1";
        const safePref = rawPref.startsWith("B") && (!rentalValid || rawPref !== rentedBoothId) ? "O1" : rawPref;
        profiles[id] = {
          ...base,
          ...p,
          id,
          gender: p.gender === "male" ? "male" : "female",
          coins: Number.isFinite(p.coins) && p.coins >= 0 ? Math.floor(p.coins) : 10,
          adCountToday: p.adDate === todayDateStr() && Number.isFinite(p.adCountToday) ? Math.max(0, Math.min(5, Math.floor(p.adCountToday))) : 0,
          adDate: todayDateStr(),
          soundEnabled: typeof p.soundEnabled === "boolean" ? p.soundEnabled : soundEnabled,
          lang: p.lang === "en" ? "en" : "ko",
          rentedBoothId: rentalValid ? rentedBoothId : null,
          rentedUntil: rentalValid ? rentedUntil : null,
          preferredSeatId: safePref,
          updatedAt: typeof p.updatedAt === "number" && Number.isFinite(p.updatedAt) ? p.updatedAt : 0
        };
      }
    }
    if (Object.keys(profiles).length === 0) {
      profiles[def.activeProfileId] = def.profiles[def.activeProfileId];
    }
    const activeProfileId = typeof obj.activeProfileId === "string" && profiles[obj.activeProfileId] ? obj.activeProfileId : Object.keys(profiles)[0];
    const boothNotes = {};
    if (obj.boothNotes && typeof obj.boothNotes === "object") {
      for (const [seatId, arr] of Object.entries(obj.boothNotes)) {
        if (!Array.isArray(arr)) continue;
        boothNotes[seatId] = arr.filter((n) => n && typeof n.text === "string" && typeof n.author === "string").slice(0, 8);
      }
    }
    return {
      schemaVersion: 1,
      activeProfileId,
      profiles,
      boothNotes,
      lang,
      soundEnabled
    };
  }
  async function loadPersistedState() {
    try {
      const pf = window.pillowfort?.storage;
      if (pf) {
        const fromPf = await Promise.race([
          pf.get(STORAGE_KEY, void 0),
          new Promise((resolve) => setTimeout(() => resolve(null), 500))
        ]);
        if (fromPf) return hydrateState(fromPf);
      }
    } catch {
    }
    const rawStr = safeLocalRead(STORAGE_KEY);
    if (rawStr) {
      try {
        return hydrateState(JSON.parse(rawStr));
      } catch {
        return createDefaultState();
      }
    }
    return createDefaultState();
  }
  function savePersistedState(state) {
    const json = JSON.stringify(state);
    safeLocalWrite(STORAGE_KEY, json);
    try {
      window.pillowfort?.storage?.set(STORAGE_KEY, state).catch(() => {
      });
    } catch {
    }
  }
  function registerAutoSave(getState) {
    try {
      const onAutoSave = window.pillowfort?.storage?.onAutoSave;
      if (onAutoSave) {
        return onAutoSave(() => ({ [STORAGE_KEY]: getState() }), { intervalMs: 1e4 });
      }
    } catch {
    }
    return () => {
    };
  }

  // src/roomData.ts
  var GRID_SIZE = 14;
  var TILE_W = 96;
  var TILE_H = 48;
  var RENTAL_TIERS = [
    { hours: 1, price: 10 },
    { hours: 3, price: 25 },
    { hours: 12, price: 40 },
    { hours: 24, price: 60 }
  ];
  var SEATS = [
    // 5 Private Booths along back-right wall (facing south-west)
    { id: "B1", kind: "booth", labelKo: "\uAC1C\uC778 \uBD80\uC2A4 1", labelEn: "Booth 1", deskGridX: 3, deskGridY: 1, seatGridX: 3, seatGridY: 2, facing: "sw" },
    { id: "B2", kind: "booth", labelKo: "\uAC1C\uC778 \uBD80\uC2A4 2", labelEn: "Booth 2", deskGridX: 5, deskGridY: 1, seatGridX: 5, seatGridY: 2, facing: "sw" },
    { id: "B3", kind: "booth", labelKo: "\uAC1C\uC778 \uBD80\uC2A4 3", labelEn: "Booth 3", deskGridX: 7, deskGridY: 1, seatGridX: 7, seatGridY: 2, facing: "sw" },
    { id: "B4", kind: "booth", labelKo: "\uAC1C\uC778 \uBD80\uC2A4 4", labelEn: "Booth 4", deskGridX: 9, deskGridY: 1, seatGridX: 9, seatGridY: 2, facing: "sw" },
    { id: "B5", kind: "booth", labelKo: "\uAC1C\uC778 \uBD80\uC2A4 5", labelEn: "Booth 5", deskGridX: 11, deskGridY: 1, seatGridX: 11, seatGridY: 2, facing: "sw" },
    // 5 Private Booths along back-left wall (facing south-east)
    { id: "B6", kind: "booth", labelKo: "\uAC1C\uC778 \uBD80\uC2A4 6", labelEn: "Booth 6", deskGridX: 1, deskGridY: 3, seatGridX: 2, seatGridY: 3, facing: "se" },
    { id: "B7", kind: "booth", labelKo: "\uAC1C\uC778 \uBD80\uC2A4 7", labelEn: "Booth 7", deskGridX: 1, deskGridY: 5, seatGridX: 2, seatGridY: 5, facing: "se" },
    { id: "B8", kind: "booth", labelKo: "\uAC1C\uC778 \uBD80\uC2A4 8", labelEn: "Booth 8", deskGridX: 1, deskGridY: 7, seatGridX: 2, seatGridY: 7, facing: "se" },
    { id: "B9", kind: "booth", labelKo: "\uAC1C\uC778 \uBD80\uC2A4 9", labelEn: "Booth 9", deskGridX: 1, deskGridY: 9, seatGridX: 2, seatGridY: 9, facing: "se" },
    { id: "B10", kind: "booth", labelKo: "\uAC1C\uC778 \uBD80\uC2A4 10", labelEn: "Booth 10", deskGridX: 1, deskGridY: 11, seatGridX: 2, seatGridY: 11, facing: "se" },
    // 6 Shared Open Desks in the center of the room
    { id: "O1", kind: "open", labelKo: "\uC790\uC720\uC11D A1", labelEn: "Open Desk A1", deskGridX: 6, deskGridY: 5, seatGridX: 6, seatGridY: 6, facing: "sw" },
    { id: "O2", kind: "open", labelKo: "\uC790\uC720\uC11D A2", labelEn: "Open Desk A2", deskGridX: 8, deskGridY: 5, seatGridX: 8, seatGridY: 6, facing: "sw" },
    { id: "O3", kind: "open", labelKo: "\uC790\uC720\uC11D A3", labelEn: "Open Desk A3", deskGridX: 10, deskGridY: 5, seatGridX: 10, seatGridY: 6, facing: "sw" },
    { id: "O4", kind: "open", labelKo: "\uC790\uC720\uC11D B1", labelEn: "Open Desk B1", deskGridX: 6, deskGridY: 9, seatGridX: 6, seatGridY: 10, facing: "sw" },
    { id: "O5", kind: "open", labelKo: "\uC790\uC720\uC11D B2", labelEn: "Open Desk B2", deskGridX: 8, deskGridY: 9, seatGridX: 8, seatGridY: 10, facing: "sw" },
    { id: "O6", kind: "open", labelKo: "\uC790\uC720\uC11D B3", labelEn: "Open Desk B3", deskGridX: 10, deskGridY: 9, seatGridX: 10, seatGridY: 10, facing: "sw" }
  ];
  var FLOOR_DECORS = [
    { id: "plant_corner", key: "potted_plant", gridX: 1, gridY: 1, scale: 0.36 },
    { id: "water_cooler", key: "water_cooler", gridX: 12, gridY: 3, scale: 0.42, flipX: true },
    { id: "plant_right", key: "potted_plant", gridX: 12, gridY: 11, scale: 0.36 },
    { id: "plant_bottom", key: "potted_plant", gridX: 4, gridY: 12, scale: 0.34 }
  ];
  var DEMO_CHARACTERS = [
    {
      id: "demo_jiwoo",
      nameKo: "\uC9C0\uC6B0",
      nameEn: "Jiwoo",
      gender: "female",
      homeSeatId: "B2",
      initialPose: "seated",
      initialNotes: [
        {
          authorKo: "\uC9C0\uC6B0",
          authorEn: "Jiwoo",
          textKo: "\uC624\uB298\uB3C4 30\uBD84\uC529 \uCC9C\uCC9C\uD788 \uD654\uC774\uD305!",
          textEn: "Taking it slow, 30 mins at a time!",
          color: "#fff19c"
        },
        {
          authorKo: "\uC775\uBA85",
          authorEn: "Anon",
          textKo: "\uB530\uB73B\uD55C \uBB3C \uB9C8\uC2DC\uACE0 \uACF5\uBD80\uD558\uC138\uC694 :)",
          textEn: "Stay hydrated while studying :)",
          color: "#c8f0d4"
        }
      ]
    },
    {
      id: "demo_hyunwoo",
      nameKo: "\uD604\uC6B0",
      nameEn: "Hyunwoo",
      gender: "male",
      homeSeatId: "B4",
      initialPose: "seated",
      initialNotes: [
        {
          authorKo: "\uD604\uC6B0",
          authorEn: "Hyunwoo",
          textKo: "\uC790\uACA9\uC99D \uC2DC\uD5D8 D-14, \uC870\uC6A9\uD788 \uC9D1\uC911!",
          textEn: "Exam in 14 days. Quiet focus!",
          color: "#cde8ff"
        }
      ]
    },
    {
      id: "demo_seoyeon",
      nameKo: "\uC11C\uC5F0",
      nameEn: "Seoyeon",
      gender: "female",
      homeSeatId: "O2",
      initialPose: "nap",
      initialNotes: [
        {
          authorKo: "\uC11C\uC5F0",
          authorEn: "Seoyeon",
          textKo: "\uC7A0\uAE50 \uB208 \uBD99\uC774\uACE0 \uB2E4\uC2DC \uC2DC\uC791\uD560\uAC8C\uC694~",
          textEn: "Quick power nap, back soon~",
          color: "#ffd1c7"
        }
      ]
    }
  ];
  function gridToIso(gx, gy) {
    return {
      x: (gx - gy) * (TILE_W * 0.5),
      y: (gx + gy) * (TILE_H * 0.5)
    };
  }
  function isoToGrid(wx, wy) {
    const halfW = TILE_W * 0.5;
    const halfH = TILE_H * 0.5;
    const gx = (wx / halfW + wy / halfH) * 0.5;
    const gy = (wy / halfH - wx / halfW) * 0.5;
    return { gx: Math.round(gx), gy: Math.round(gy) };
  }
  function getSeatById(id) {
    if (!id) return void 0;
    return SEATS.find((s) => s.id === id);
  }

  // src/scenes/StudyRoomScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/pathfinding.ts
  var PF = __toESM(require_pathfinding());
  var RoomPathfinder = class {
    baseWalkable;
    finder;
    constructor() {
      this.baseWalkable = [];
      for (let y = 0; y < GRID_SIZE; y++) {
        const row = [];
        for (let x = 0; x < GRID_SIZE; x++) {
          const inRoom = x >= 1 && x <= GRID_SIZE - 2 && y >= 1 && y <= GRID_SIZE - 2;
          row.push(inRoom ? 0 : 1);
        }
        this.baseWalkable.push(row);
      }
      for (const seat of SEATS) {
        this.baseWalkable[seat.deskGridY][seat.deskGridX] = 1;
        this.baseWalkable[seat.seatGridY][seat.seatGridX] = 1;
      }
      for (const d of FLOOR_DECORS) {
        this.baseWalkable[d.gridY][d.gridX] = 1;
      }
      this.finder = new PF.AStarFinder({
        allowDiagonal: false,
        dontCrossCorners: true
      });
    }
    isFloorWalkable(gx, gy) {
      if (gx < 1 || gx > GRID_SIZE - 2 || gy < 1 || gy > GRID_SIZE - 2) return false;
      return this.baseWalkable[gy][gx] === 0;
    }
    findPath(start, goal, allowStartSeat = true, allowGoalSeat = true) {
      if (start.gx < 0 || start.gx >= GRID_SIZE || start.gy < 0 || start.gy >= GRID_SIZE || goal.gx < 0 || goal.gx >= GRID_SIZE || goal.gy < 0 || goal.gy >= GRID_SIZE) {
        return [];
      }
      const matrix = this.baseWalkable.map((r) => [...r]);
      if (allowStartSeat) {
        matrix[start.gy][start.gx] = 0;
      }
      if (allowGoalSeat) {
        matrix[goal.gy][goal.gx] = 0;
      }
      const grid = new PF.Grid(matrix);
      const rawPath = this.finder.findPath(start.gx, start.gy, goal.gx, goal.gy, grid);
      if (!rawPath || rawPath.length <= 1) return [];
      return rawPath.slice(1).map(([gx, gy]) => ({ gx, gy }));
    }
  };

  // src/scenes/StudyRoomScene.ts
  var AVATAR_BASE_SCALE = 0.38;
  var StudyRoomScene = class extends import_phaser.default.Scene {
    callbacks;
    pathfinder = new RoomPathfinder();
    playerActor;
    demoActors = [];
    seatVisuals = /* @__PURE__ */ new Map();
    hoverDiamond;
    pathDots = [];
    // Camera pan/zoom state
    isDragging = false;
    dragStartX = 0;
    dragStartY = 0;
    camStartScrollX = 0;
    camStartScrollY = 0;
    dragMovedDist = 0;
    pinchPrevDist = 0;
    defaultZoom = 1;
    roomCenterX = 0;
    roomCenterY = 0;
    constructor() {
      super("StudyRoomScene");
    }
    setCallbacks(cb) {
      this.callbacks = cb;
    }
    preload() {
      this.load.image("avatar_female", "assets/sprites/avatar_female.png");
      this.load.image("avatar_female_seated", "assets/sprites/avatar_female_seated.png");
      this.load.image("avatar_female_nap", "assets/sprites/avatar_female_nap.png");
      this.load.image("avatar_male", "assets/sprites/avatar_male.png");
      this.load.image("avatar_male_seated", "assets/sprites/avatar_male_seated.png");
      this.load.image("avatar_male_nap", "assets/sprites/avatar_male_nap.png");
      this.load.spritesheet("avatar_female_walk", "assets/sprites/avatar_female_walk_8x4.png", {
        frameWidth: 256,
        frameHeight: 256
      });
      this.load.spritesheet("avatar_male_walk", "assets/sprites/avatar_male_walk_8x4.png", {
        frameWidth: 256,
        frameHeight: 256
      });
      this.load.image("booth_cubicle", "assets/sprites/booth_cubicle.png");
      this.load.image("open_desk", "assets/sprites/open_desk.png");
      this.load.image("wooden_chair", "assets/sprites/wooden_chair.png");
      this.load.image("water_cooler", "assets/sprites/water_cooler.png");
      this.load.image("potted_plant", "assets/sprites/potted_plant.png");
      this.load.image("wall_clock", "assets/sprites/wall_clock.png");
      this.load.image("wood_floor_tile", "assets/sprites/wood_floor_tile.png");
      this.load.image("sticky_notes_cluster", "assets/sprites/sticky_notes_cluster.png");
    }
    create() {
      this.seatVisuals.clear();
      this.demoActors = [];
      this.pathDots = [];
      this.input.addPointer(1);
      this.createAnimations();
      this.createLampGlowTexture();
      this.buildIsoRoom();
      this.buildFurnitureAndSeats();
      this.buildHoverIndicator();
      this.spawnDemoCharacters();
      this.spawnPlayer();
      this.setupCameraAndInput();
      this.refreshSeatVisuals();
    }
    createAnimations() {
      if (!this.anims.exists("female_walk")) {
        this.anims.create({
          key: "female_walk",
          frames: this.anims.generateFrameNumbers("avatar_female_walk", { start: 3, end: 22 }),
          frameRate: 10,
          repeat: -1
        });
      }
      if (!this.anims.exists("male_walk")) {
        this.anims.create({
          key: "male_walk",
          frames: this.anims.generateFrameNumbers("avatar_male_walk", { start: 4, end: 25 }),
          frameRate: 10,
          repeat: -1
        });
      }
    }
    createLampGlowTexture() {
      if (this.textures.exists("lamp_glow")) return;
      const size = 128;
      const canvasTex = this.textures.createCanvas("lamp_glow", size, size);
      if (!canvasTex) return;
      const ctx = canvasTex.getContext();
      const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
      grad.addColorStop(0, "rgba(255, 207, 112, 0.38)");
      grad.addColorStop(0.5, "rgba(255, 178, 70, 0.14)");
      grad.addColorStop(1, "rgba(255, 178, 70, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      canvasTex.refresh();
    }
    buildIsoRoom() {
      this.cameras.main.setBackgroundColor("#1b2230");
      const minX = -GRID_SIZE * (TILE_W * 0.5) - 40;
      const maxX = GRID_SIZE * (TILE_W * 0.5) + 40;
      const minY = -40;
      const maxY = GRID_SIZE * TILE_H + 80;
      const texW = Math.ceil(maxX - minX);
      const texH = Math.ceil(maxY - minY);
      if (!this.textures.exists("iso_floor_baked")) {
        const floorTex = this.textures.createCanvas("iso_floor_baked", texW, texH);
        if (floorTex) {
          const ctx = floorTex.getContext();
          const woodImg = this.textures.get("wood_floor_tile").getSourceImage();
          const cTop = gridToIso(0.5, 0.5);
          const cRight = gridToIso(GRID_SIZE - 1.5, 0.5);
          const cBottom = gridToIso(GRID_SIZE - 1.5, GRID_SIZE - 1.5);
          const cLeft = gridToIso(0.5, GRID_SIZE - 1.5);
          const ox = -minX;
          const oy = -minY;
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(cTop.x + ox, cTop.y + oy);
          ctx.lineTo(cRight.x + ox, cRight.y + oy);
          ctx.lineTo(cBottom.x + ox, cBottom.y + oy + 14);
          ctx.lineTo(cLeft.x + ox, cLeft.y + oy + 14);
          ctx.closePath();
          ctx.fillStyle = "#121620";
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(cTop.x + ox, cTop.y + oy);
          ctx.lineTo(cRight.x + ox, cRight.y + oy);
          ctx.lineTo(cBottom.x + ox, cBottom.y + oy);
          ctx.lineTo(cLeft.x + ox, cLeft.y + oy);
          ctx.closePath();
          ctx.clip();
          if (woodImg) {
            const pattern = ctx.createPattern(woodImg, "repeat");
            if (pattern) {
              ctx.save();
              ctx.translate(ox, oy);
              ctx.transform(0.5, 0.25, -0.5, 0.25, 0, 0);
              ctx.fillStyle = pattern;
              ctx.fillRect(-1600, -1600, 3200, 3200);
              ctx.restore();
            }
          }
          const grad = ctx.createRadialGradient(
            (cTop.x + cBottom.x) * 0.5 + ox,
            (cTop.y + cBottom.y) * 0.5 + oy,
            60,
            (cTop.x + cBottom.x) * 0.5 + ox,
            (cTop.y + cBottom.y) * 0.5 + oy,
            560
          );
          grad.addColorStop(0, "rgba(255, 200, 120, 0.08)");
          grad.addColorStop(1, "rgba(20, 24, 36, 0.36)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, texW, texH);
          ctx.restore();
          ctx.strokeStyle = "rgba(30, 18, 10, 0.14)";
          ctx.lineWidth = 1;
          for (let i = 1; i <= GRID_SIZE - 2; i++) {
            const a = gridToIso(i - 0.5, 0.5);
            const b = gridToIso(i - 0.5, GRID_SIZE - 1.5);
            ctx.beginPath();
            ctx.moveTo(a.x + ox, a.y + oy);
            ctx.lineTo(b.x + ox, b.y + oy);
            ctx.stroke();
            const c = gridToIso(0.5, i - 0.5);
            const d = gridToIso(GRID_SIZE - 1.5, i - 0.5);
            ctx.beginPath();
            ctx.moveTo(c.x + ox, c.y + oy);
            ctx.lineTo(d.x + ox, d.y + oy);
            ctx.stroke();
          }
          ctx.fillStyle = "#5c3c26";
          ctx.beginPath();
          ctx.moveTo(cLeft.x + ox, cLeft.y + oy);
          ctx.lineTo(cBottom.x + ox, cBottom.y + oy);
          ctx.lineTo(cBottom.x + ox, cBottom.y + oy + 14);
          ctx.lineTo(cLeft.x + ox, cLeft.y + oy + 14);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "#1d130d";
          ctx.stroke();
          ctx.fillStyle = "#472d1c";
          ctx.beginPath();
          ctx.moveTo(cBottom.x + ox, cBottom.y + oy);
          ctx.lineTo(cRight.x + ox, cRight.y + oy);
          ctx.lineTo(cRight.x + ox, cRight.y + oy + 14);
          ctx.lineTo(cBottom.x + ox, cBottom.y + oy + 14);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          floorTex.refresh();
        }
      }
      const floorImg = this.add.image(minX + texW * 0.5, minY + texH * 0.5, "iso_floor_baked");
      floorImg.setDepth(1);
      const wallG = this.add.graphics().setDepth(5);
      const wallH = 128;
      const wainscotH = 44;
      const topCorner = gridToIso(0.5, 0.5);
      const leftCorner = gridToIso(0.5, GRID_SIZE - 1.5);
      const rightCorner = gridToIso(GRID_SIZE - 1.5, 0.5);
      wallG.fillStyle(3292498, 1);
      wallG.beginPath();
      wallG.moveTo(leftCorner.x, leftCorner.y);
      wallG.lineTo(topCorner.x, topCorner.y);
      wallG.lineTo(topCorner.x, topCorner.y - wallH);
      wallG.lineTo(leftCorner.x, leftCorner.y - wallH);
      wallG.closePath();
      wallG.fillPath();
      wallG.fillStyle(7621422, 1);
      wallG.beginPath();
      wallG.moveTo(leftCorner.x, leftCorner.y);
      wallG.lineTo(topCorner.x, topCorner.y);
      wallG.lineTo(topCorner.x, topCorner.y - wainscotH);
      wallG.lineTo(leftCorner.x, leftCorner.y - wainscotH);
      wallG.closePath();
      wallG.fillPath();
      wallG.fillStyle(2765638, 1);
      wallG.beginPath();
      wallG.moveTo(topCorner.x, topCorner.y);
      wallG.lineTo(rightCorner.x, rightCorner.y);
      wallG.lineTo(rightCorner.x, rightCorner.y - wallH);
      wallG.lineTo(topCorner.x, topCorner.y - wallH);
      wallG.closePath();
      wallG.fillPath();
      wallG.fillStyle(6109988, 1);
      wallG.beginPath();
      wallG.moveTo(topCorner.x, topCorner.y);
      wallG.lineTo(rightCorner.x, rightCorner.y);
      wallG.lineTo(rightCorner.x, rightCorner.y - wainscotH);
      wallG.lineTo(topCorner.x, topCorner.y - wainscotH);
      wallG.closePath();
      wallG.fillPath();
      wallG.lineStyle(4, 6044708, 1);
      wallG.lineBetween(leftCorner.x, leftCorner.y - wallH + 2, topCorner.x, topCorner.y - wallH + 2);
      wallG.lineBetween(topCorner.x, topCorner.y - wallH + 2, rightCorner.x, rightCorner.y - wallH + 2);
      wallG.lineStyle(2, 1774608, 1);
      wallG.beginPath();
      wallG.moveTo(leftCorner.x, leftCorner.y);
      wallG.lineTo(leftCorner.x, leftCorner.y - wallH);
      wallG.lineTo(topCorner.x, topCorner.y - wallH);
      wallG.lineTo(rightCorner.x, rightCorner.y - wallH);
      wallG.lineTo(rightCorner.x, rightCorner.y);
      wallG.strokePath();
      wallG.lineBetween(topCorner.x, topCorner.y, topCorner.x, topCorner.y - wallH);
      wallG.lineStyle(2, 3810325, 1);
      wallG.lineBetween(leftCorner.x, leftCorner.y - wainscotH, topCorner.x, topCorner.y - wainscotH);
      wallG.lineBetween(topCorner.x, topCorner.y - wainscotH, rightCorner.x, rightCorner.y - wainscotH);
      const clockBase = gridToIso(7, 0.5);
      const clock = this.add.image(clockBase.x, clockBase.y - 78, "wall_clock");
      clock.setScale(0.23).setDepth(8).setFlipX(true);
      const center = gridToIso(6.5, 6.5);
      this.roomCenterX = center.x;
      this.roomCenterY = center.y - 24;
    }
    buildFurnitureAndSeats() {
      for (const d of FLOOR_DECORS) {
        const pos = gridToIso(d.gridX, d.gridY);
        const sp = this.add.image(pos.x, pos.y + 8, d.key);
        sp.setOrigin(0.5, 0.85);
        sp.setScale(d.scale);
        if (d.flipX) sp.setFlipX(true);
        sp.setDepth((d.gridX + d.gridY) * 10 + 4);
      }
      for (const seat of SEATS) {
        const deskPos = gridToIso(seat.deskGridX, seat.deskGridY);
        const seatPos = gridToIso(seat.seatGridX, seat.seatGridY);
        const flip = seat.facing === "se";
        const glow = this.add.image(deskPos.x, deskPos.y - 28, "lamp_glow");
        glow.setBlendMode(import_phaser.default.BlendModes.ADD);
        glow.setScale(seat.kind === "booth" ? 1.15 : 0.95);
        glow.setDepth((seat.deskGridX + seat.deskGridY) * 10 + 1);
        const texKey = seat.kind === "booth" ? "booth_cubicle" : "open_desk";
        const deskSprite = this.add.image(deskPos.x, deskPos.y + 12, texKey);
        deskSprite.setOrigin(0.5, 0.82);
        deskSprite.setScale(seat.kind === "booth" ? 0.45 : 0.39);
        deskSprite.setFlipX(seat.kind === "open" ? !flip : flip);
        deskSprite.setDepth((seat.deskGridX + seat.deskGridY) * 10 + 2);
        deskSprite.setInteractive({ useHandCursor: true });
        const tuckX = flip ? -14 : 14;
        const tuckY = -6;
        const chairSprite = this.add.image(seatPos.x + tuckX, seatPos.y + tuckY, "wooden_chair");
        chairSprite.setOrigin(0.5, 0.82);
        chairSprite.setScale(0.26);
        chairSprite.setFlipX(flip);
        chairSprite.setDepth((seat.seatGridX + seat.seatGridY) * 10 + 6);
        chairSprite.setInteractive({ useHandCursor: true });
        const noteCluster = this.add.image(
          deskPos.x + (seat.kind === "booth" ? flip ? 4 : -4 : flip ? -16 : 16),
          deskPos.y - (seat.kind === "booth" ? 34 : 26),
          "sticky_notes_cluster"
        );
        noteCluster.setScale(0.105);
        noteCluster.setDepth((seat.deskGridX + seat.deskGridY) * 10 + 6);
        noteCluster.setInteractive({ useHandCursor: true });
        const ownerRing = this.add.graphics();
        ownerRing.setDepth(4);
        const awayTagBg = this.add.graphics().setDepth(900);
        const awayTagText = this.add.text(seatPos.x + tuckX, seatPos.y - 48, "", {
          fontFamily: "SpaceMono, Apple SD Gothic Neo, Malgun Gothic, sans-serif",
          fontSize: "11px",
          fontStyle: "bold",
          color: "#ffcf70"
        }).setOrigin(0.5).setDepth(901);
        const handleTap = () => {
          if (this.dragMovedDist > 8) return;
          if (!this.callbacks.canInteractWorld()) return;
          this.handleSeatOrBoothClick(seat);
        };
        deskSprite.on("pointerup", handleTap);
        chairSprite.on("pointerup", handleTap);
        noteCluster.on("pointerup", () => {
          if (this.dragMovedDist > 8) return;
          if (!this.callbacks.canInteractWorld()) return;
          if (this.callbacks.onNoteClusterTap) {
            this.callbacks.onNoteClusterTap(seat);
          } else {
            this.callbacks.onSeatOccupiedTap(seat);
          }
        });
        this.seatVisuals.set(seat.id, {
          seat,
          deskSprite,
          chairSprite,
          noteCluster,
          awayTagBg,
          awayTagText,
          ownerRing
        });
      }
    }
    buildHoverIndicator() {
      this.hoverDiamond = this.add.graphics().setDepth(3);
    }
    getActivePlayerRentedBoothId() {
      const pInfo = this.callbacks.getPlayerInfo();
      if (pInfo.rentedBoothId && pInfo.rentedUntil && pInfo.rentedUntil > Date.now()) {
        return pInfo.rentedBoothId;
      }
      return null;
    }
    isPlayerBoothOwner(seatId) {
      return this.getActivePlayerRentedBoothId() === seatId;
    }
    findAvailableDemoSeat(excludeSeatId) {
      const activePlayerBooth = this.getActivePlayerRentedBoothId();
      const takenByOtherDemo = new Set(this.demoActors.map((d) => d.homeSeatId));
      return SEATS.find(
        (s) => s.id !== excludeSeatId && s.id !== activePlayerBooth && this.playerActor?.seatId !== s.id && !takenByOtherDemo.has(s.id)
      );
    }
    spawnDemoCharacters() {
      const activePlayerBooth = this.getActivePlayerRentedBoothId();
      for (const cfg of DEMO_CHARACTERS) {
        let seat = getSeatById(cfg.homeSeatId);
        if (seat && seat.id === activePlayerBooth) {
          seat = this.findAvailableDemoSeat(seat.id);
        }
        if (!seat) continue;
        const pos = gridToIso(seat.seatGridX, seat.seatGridY);
        const actor = this.createActorEntity(
          cfg.id,
          this.callbacks.getLang() === "ko" ? cfg.nameKo : cfg.nameEn,
          cfg.gender,
          cfg.initialPose,
          seat.seatGridX,
          seat.seatGridY,
          seat.facing,
          seat.id
        );
        actor.worldX = pos.x;
        actor.worldY = pos.y;
        this.applyActorVisuals(actor);
        this.demoActors.push({
          ...actor,
          homeSeatId: seat.id,
          stateTimer: 12 + Math.random() * 14,
          awayGoingToSeat: false
        });
      }
    }
    spawnPlayer() {
      const pInfo = this.callbacks.getPlayerInfo();
      const activeBoothId = this.getActivePlayerRentedBoothId();
      const rentedSeat = activeBoothId ? getSeatById(activeBoothId) : void 0;
      const prefSeat = pInfo.preferredSeatId ? getSeatById(pInfo.preferredSeatId) : void 0;
      const prefAllowed = prefSeat && !this.getSeatOccupant(prefSeat.id) && (prefSeat.kind === "open" || prefSeat.id === activeBoothId);
      const fallbackOpen = SEATS.find((s) => s.kind === "open" && !this.getSeatOccupant(s.id));
      const startSeat = (rentedSeat && !this.getSeatOccupant(rentedSeat.id) ? rentedSeat : void 0) ?? (prefAllowed ? prefSeat : void 0) ?? fallbackOpen ?? getSeatById("O1");
      const pos = gridToIso(startSeat.seatGridX, startSeat.seatGridY);
      this.playerActor = this.createActorEntity(
        "player",
        pInfo.nickname,
        pInfo.gender,
        "seated",
        startSeat.seatGridX,
        startSeat.seatGridY,
        startSeat.facing,
        startSeat.id
      );
      this.playerActor.worldX = pos.x;
      this.playerActor.worldY = pos.y;
      this.applyActorVisuals(this.playerActor);
    }
    createActorEntity(id, name, gender, pose, gridX, gridY, facing, seatId) {
      const pos = gridToIso(gridX, gridY);
      const sprite = this.add.sprite(pos.x, pos.y + 4, `avatar_${gender}`);
      sprite.setOrigin(0.5, 0.94);
      sprite.setScale(AVATAR_BASE_SCALE);
      const nameBg = this.add.graphics().setDepth(920);
      const nameText = this.add.text(pos.x, pos.y - 94, name, {
        fontFamily: "SpaceMono, Apple SD Gothic Neo, Malgun Gothic, sans-serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#f7eedc"
      }).setOrigin(0.5).setDepth(921);
      const napText = this.add.text(pos.x + 14, pos.y - 78, "zZz", {
        fontFamily: "SpaceMono, sans-serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#ffcf70"
      }).setOrigin(0.5).setDepth(922).setVisible(false);
      return {
        id,
        name,
        gender,
        pose,
        gridX,
        gridY,
        worldX: pos.x,
        worldY: pos.y,
        facing,
        seatId,
        path: [],
        targetSeat: null,
        sprite,
        nameBg,
        nameText,
        napText,
        footstepAccum: 0
      };
    }
    applyActorVisuals(actor) {
      const flip = actor.facing === "se";
      actor.sprite.setFlipX(flip);
      if (actor.pose === "away") {
        actor.sprite.setVisible(false);
        actor.nameBg.setVisible(false);
        actor.nameText.setVisible(false);
        actor.napText.setVisible(false);
        return;
      }
      actor.sprite.setVisible(true);
      actor.nameBg.setVisible(true);
      actor.nameText.setVisible(true);
      if (actor.pose === "walking") {
        const animKey = actor.gender === "female" ? "female_walk" : "male_walk";
        if (actor.sprite.anims.currentAnim?.key !== animKey || !actor.sprite.anims.isPlaying) {
          actor.sprite.play(animKey);
        }
        actor.napText.setVisible(false);
      } else {
        actor.sprite.stop();
        if (actor.pose === "seated") {
          actor.sprite.setTexture(`avatar_${actor.gender}_seated`);
          actor.napText.setVisible(false);
        } else if (actor.pose === "nap") {
          actor.sprite.setTexture(`avatar_${actor.gender}_nap`);
          actor.napText.setVisible(true);
        } else {
          actor.sprite.setTexture(`avatar_${actor.gender}`);
          actor.napText.setVisible(false);
        }
      }
      let seatOffsetX = 0;
      let seatOffsetY = 2;
      if ((actor.pose === "seated" || actor.pose === "nap") && actor.seatId) {
        seatOffsetY = -12;
        seatOffsetX = actor.facing === "se" ? -14 : 14;
      }
      actor.sprite.setPosition(actor.worldX + seatOffsetX, actor.worldY + seatOffsetY);
      const isAtSeat = (actor.pose === "seated" || actor.pose === "nap") && Boolean(actor.seatId);
      const depth = (actor.gridX + actor.gridY) * 10 + (isAtSeat ? 4 : 5);
      actor.sprite.setDepth(depth);
      const labelY = actor.worldY - (actor.pose === "nap" ? 86 : actor.pose === "seated" ? 96 : 98);
      actor.nameText.setText(actor.name);
      actor.nameText.setPosition(actor.worldX + seatOffsetX, labelY);
      const padX = 7;
      const w = Math.max(36, actor.nameText.width + padX * 2);
      const h = 18;
      actor.nameBg.clear();
      actor.nameBg.fillStyle(actor.id === "player" ? 4927777 : 2239032, 0.9);
      actor.nameBg.lineStyle(1.5, actor.id === "player" ? 16764784 : 1774608, 1);
      actor.nameBg.fillRoundedRect(actor.worldX + seatOffsetX - w / 2, labelY - h / 2, w, h, 5);
      actor.nameBg.strokeRoundedRect(actor.worldX + seatOffsetX - w / 2, labelY - h / 2, w, h, 5);
      if (actor.pose === "nap") {
        actor.napText.setPosition(actor.worldX + seatOffsetX + 18, labelY + 14);
      }
    }
    setupCameraAndInput() {
      const cam = this.cameras.main;
      this.fitCameraToViewport(true);
      this.scale.on("resize", () => {
        this.fitCameraToViewport(false);
      });
      this.input.on("wheel", (_p, _go, _dx, dy) => {
        const next = import_phaser.default.Math.Clamp(cam.zoom - dy * 1e-3, 0.55, 2.2);
        cam.setZoom(next);
      });
      this.input.on("pointerdown", (pointer) => {
        const p1 = this.input.pointer1;
        const p2 = this.input.pointer2;
        if (p1.isDown && p2.isDown) {
          this.pinchPrevDist = import_phaser.default.Math.Distance.Between(p1.x, p1.y, p2.x, p2.y);
          this.isDragging = false;
          return;
        }
        this.isDragging = true;
        this.dragMovedDist = 0;
        this.dragStartX = pointer.x;
        this.dragStartY = pointer.y;
        this.camStartScrollX = cam.scrollX;
        this.camStartScrollY = cam.scrollY;
      });
      this.input.on("pointermove", (pointer) => {
        const p1 = this.input.pointer1;
        const p2 = this.input.pointer2;
        if (p1.isDown && p2.isDown) {
          const dist = import_phaser.default.Math.Distance.Between(p1.x, p1.y, p2.x, p2.y);
          if (this.pinchPrevDist > 0) {
            const delta = (dist - this.pinchPrevDist) * 4e-3;
            cam.setZoom(import_phaser.default.Math.Clamp(cam.zoom + delta, 0.55, 2.2));
          }
          this.pinchPrevDist = dist;
          return;
        }
        if (this.isDragging && pointer.isDown) {
          const dx = pointer.x - this.dragStartX;
          const dy = pointer.y - this.dragStartY;
          this.dragMovedDist = Math.max(this.dragMovedDist, Math.hypot(dx, dy));
          if (this.dragMovedDist > 6) {
            cam.panEffect?.reset?.();
            cam.scrollX = this.camStartScrollX - dx / cam.zoom;
            cam.scrollY = this.camStartScrollY - dy / cam.zoom;
          }
        }
        const worldPt = cam.getWorldPoint(pointer.x, pointer.y);
        const g = isoToGrid(worldPt.x, worldPt.y);
        this.drawHoverTile(g.gx, g.gy);
      });
      this.input.on("pointerup", (pointer, currentlyOver) => {
        this.pinchPrevDist = 0;
        const wasTap = this.isDragging && this.dragMovedDist <= 8;
        this.isDragging = false;
        if (!wasTap) return;
        if (!this.callbacks.canInteractWorld()) return;
        if (currentlyOver && currentlyOver.length > 0) return;
        const worldPt = cam.getWorldPoint(pointer.x, pointer.y);
        const { gx, gy } = isoToGrid(worldPt.x, worldPt.y);
        this.handleFloorClick(gx, gy);
      });
    }
    drawHoverTile(gx, gy) {
      this.hoverDiamond.clear();
      if (!this.pathfinder.isFloorWalkable(gx, gy)) return;
      const c = gridToIso(gx, gy);
      this.hoverDiamond.lineStyle(1.5, 16764784, 0.45);
      this.hoverDiamond.fillStyle(16764784, 0.12);
      this.hoverDiamond.beginPath();
      this.hoverDiamond.moveTo(c.x, c.y - TILE_H * 0.5);
      this.hoverDiamond.lineTo(c.x + TILE_W * 0.5, c.y);
      this.hoverDiamond.lineTo(c.x, c.y + TILE_H * 0.5);
      this.hoverDiamond.lineTo(c.x - TILE_W * 0.5, c.y);
      this.hoverDiamond.closePath();
      this.hoverDiamond.fillPath();
      this.hoverDiamond.strokePath();
    }
    fitCameraToViewport(resetPosition) {
      const cam = this.cameras.main;
      const w = this.scale.width;
      const h = this.scale.height;
      const roomW = GRID_SIZE * TILE_W;
      const roomH = GRID_SIZE * TILE_H + 140;
      const fit = Math.min(w / roomW, h / roomH) * 1.18;
      this.defaultZoom = import_phaser.default.Math.Clamp(fit, 0.65, 1.45);
      if (resetPosition) {
        cam.setZoom(this.defaultZoom);
        cam.centerOn(this.roomCenterX, this.roomCenterY);
      }
    }
    zoomBy(delta) {
      const cam = this.cameras.main;
      cam.setZoom(import_phaser.default.Math.Clamp(cam.zoom + delta, 0.55, 2.2));
    }
    resetCamera() {
      const cam = this.cameras.main;
      cam.panEffect?.reset?.();
      this.fitCameraToViewport(true);
      cam.centerOn(this.roomCenterX, this.roomCenterY);
    }
    focusOnSeat(seatId) {
      const seat = getSeatById(seatId);
      if (!seat) return;
      const pos = gridToIso(seat.deskGridX, seat.deskGridY);
      this.cameras.main.pan(pos.x, pos.y - 20, 320, "Sine.easeOut");
    }
    handleFloorClick(gx, gy) {
      const seatAtTile = SEATS.find((s) => s.seatGridX === gx && s.seatGridY === gy);
      if (seatAtTile) {
        this.handleSeatOrBoothClick(seatAtTile);
        return;
      }
      if (!this.pathfinder.isFloorWalkable(gx, gy)) return;
      const path = this.pathfinder.findPath(
        { gx: Math.round(this.playerActor.gridX), gy: Math.round(this.playerActor.gridY) },
        { gx, gy },
        true,
        false
      );
      if (path.length === 0) return;
      this.playerActor.seatId = null;
      this.playerActor.targetSeat = null;
      this.playerActor.path = path;
      this.playerActor.pose = "walking";
      this.drawPathDots(path);
      this.applyActorVisuals(this.playerActor);
      this.callbacks.onFloorWalkStarted();
      this.refreshSeatVisuals();
    }
    handleSeatOrBoothClick(seat) {
      const occupant = this.getSeatOccupant(seat.id);
      if (seat.kind === "booth") {
        if (occupant && occupant.id !== "player") {
          this.callbacks.onPrivateBoothBlocked?.(seat, "occupied");
          return;
        }
        if (!this.isPlayerBoothOwner(seat.id)) {
          const hasOwnBooth = Boolean(this.getActivePlayerRentedBoothId());
          this.callbacks.onPrivateBoothBlocked?.(
            seat,
            hasOwnBooth ? "already_rented_other" : "unrented"
          );
          return;
        }
        this.walkPlayerToSeat(seat);
        this.callbacks.onSeatTapped(seat);
        return;
      }
      if (occupant && occupant.id !== "player") {
        this.callbacks.onSeatOccupiedTap(seat);
        return;
      }
      this.walkPlayerToSeat(seat);
      this.callbacks.onSeatTapped(seat);
    }
    walkPlayerToSeat(seat) {
      const occ = this.getSeatOccupant(seat.id);
      if (occ && occ.id !== "player") {
        return;
      }
      if (seat.kind === "booth" && !this.isPlayerBoothOwner(seat.id)) {
        return;
      }
      const startX = Math.round(this.playerActor.gridX);
      const startY = Math.round(this.playerActor.gridY);
      if (startX === seat.seatGridX && startY === seat.seatGridY && this.playerActor.pose !== "walking") {
        this.playerActor.seatId = seat.id;
        this.playerActor.facing = seat.facing;
        this.playerActor.pose = "seated";
        this.playerActor.targetSeat = null;
        this.playerActor.path = [];
        this.clearPathDots();
        this.applyActorVisuals(this.playerActor);
        this.refreshSeatVisuals();
        this.callbacks.onPlayerArrivedAtSeat(seat);
        return;
      }
      const path = this.pathfinder.findPath(
        { gx: startX, gy: startY },
        { gx: seat.seatGridX, gy: seat.seatGridY },
        true,
        true
      );
      if (path.length === 0) {
        const pos = gridToIso(seat.seatGridX, seat.seatGridY);
        this.playerActor.gridX = seat.seatGridX;
        this.playerActor.gridY = seat.seatGridY;
        this.playerActor.worldX = pos.x;
        this.playerActor.worldY = pos.y;
        this.playerActor.seatId = seat.id;
        this.playerActor.facing = seat.facing;
        this.playerActor.pose = "seated";
        this.applyActorVisuals(this.playerActor);
        this.refreshSeatVisuals();
        this.callbacks.onPlayerArrivedAtSeat(seat);
        return;
      }
      if (this.playerActor.seatId && this.playerActor.seatId !== seat.id) {
        this.callbacks.onFloorWalkStarted();
      }
      this.playerActor.seatId = null;
      this.playerActor.targetSeat = seat;
      this.playerActor.path = path;
      this.playerActor.pose = "walking";
      this.drawPathDots(path);
      this.applyActorVisuals(this.playerActor);
      this.refreshSeatVisuals();
    }
    setPlayerPose(pose, seatId) {
      this.playerActor.pose = pose;
      this.playerActor.seatId = seatId;
      if (seatId) {
        const seat = getSeatById(seatId);
        if (seat) {
          const pos = gridToIso(seat.seatGridX, seat.seatGridY);
          this.playerActor.gridX = seat.seatGridX;
          this.playerActor.gridY = seat.seatGridY;
          this.playerActor.worldX = pos.x;
          this.playerActor.worldY = pos.y;
          this.playerActor.facing = seat.facing;
        }
      }
      this.playerActor.path = [];
      this.playerActor.targetSeat = null;
      this.clearPathDots();
      this.applyActorVisuals(this.playerActor);
      this.refreshSeatVisuals();
    }
    syncPlayerProfile(nickname, gender) {
      if (!this.playerActor) return;
      this.playerActor.name = nickname;
      this.playerActor.gender = gender;
      this.applyActorVisuals(this.playerActor);
    }
    syncLanguage() {
      const lang = this.callbacks.getLang();
      for (const demo of this.demoActors) {
        const cfg = DEMO_CHARACTERS.find((c) => c.id === demo.id);
        if (cfg) {
          demo.name = lang === "ko" ? cfg.nameKo : cfg.nameEn;
          this.applyActorVisuals(demo);
        }
      }
      this.refreshSeatVisuals();
    }
    evictDemoFromSeat(seatId) {
      for (const demo of this.demoActors) {
        if (demo.homeSeatId === seatId) {
          const fallback = this.findAvailableDemoSeat(seatId);
          if (fallback) {
            demo.homeSeatId = fallback.id;
            if (demo.seatId === seatId) {
              const pos = gridToIso(fallback.seatGridX, fallback.seatGridY);
              demo.seatId = fallback.id;
              demo.gridX = fallback.seatGridX;
              demo.gridY = fallback.seatGridY;
              demo.worldX = pos.x;
              demo.worldY = pos.y;
              demo.facing = fallback.facing;
              demo.path = [];
              demo.targetSeat = null;
              this.applyActorVisuals(demo);
            }
          }
        }
      }
      this.refreshSeatVisuals();
    }
    getPlayerState() {
      if (!this.playerActor) {
        return { pose: "seated", gridX: 6, gridY: 6, seatId: "O1" };
      }
      return {
        pose: this.playerActor.pose,
        gridX: Number(this.playerActor.gridX.toFixed(2)),
        gridY: Number(this.playerActor.gridY.toFixed(2)),
        seatId: this.playerActor.seatId
      };
    }
    getDemoSummary() {
      return this.demoActors.map((d) => ({
        id: d.id,
        name: d.name,
        pose: d.pose,
        seatId: d.homeSeatId
      }));
    }
    getSeatOccupant(seatId) {
      if (this.playerActor && this.playerActor.seatId === seatId) {
        return { id: "player", name: this.playerActor.name, pose: this.playerActor.pose };
      }
      const demo = this.demoActors.find((d) => d.homeSeatId === seatId);
      if (demo) {
        return { id: demo.id, name: demo.name, pose: demo.pose };
      }
      return null;
    }
    refreshSeatVisuals() {
      const lang = this.callbacks.getLang();
      const strings = t(lang);
      const notesBySeat = this.callbacks.getNotesBySeat();
      const activeOwnedBooth = this.getActivePlayerRentedBoothId();
      for (const [seatId, vis] of this.seatVisuals.entries()) {
        const notes = notesBySeat[seatId] ?? [];
        vis.noteCluster.setVisible(notes.length > 0);
        const occ = this.getSeatOccupant(seatId);
        const isAway = Boolean(occ && occ.pose === "away");
        vis.awayTagBg.clear();
        vis.awayTagText.setVisible(isAway);
        if (isAway) {
          vis.awayTagText.setText(strings.away);
          const seatPos = gridToIso(vis.seat.seatGridX, vis.seat.seatGridY);
          const w = vis.awayTagText.width + 14;
          const h = 20;
          const tx = seatPos.x;
          const ty = seatPos.y - 48;
          vis.awayTagText.setPosition(tx, ty);
          vis.awayTagBg.fillStyle(2037522, 0.92);
          vis.awayTagBg.lineStyle(1.5, 16764784, 0.9);
          vis.awayTagBg.fillRoundedRect(tx - w / 2, ty - h / 2, w, h, 5);
          vis.awayTagBg.strokeRoundedRect(tx - w / 2, ty - h / 2, w, h, 5);
        }
        vis.ownerRing.clear();
        if (activeOwnedBooth === seatId) {
          const c = gridToIso(vis.seat.seatGridX, vis.seat.seatGridY);
          vis.ownerRing.lineStyle(2, 16764784, 0.85);
          vis.ownerRing.beginPath();
          vis.ownerRing.moveTo(c.x, c.y - TILE_H * 0.45);
          vis.ownerRing.lineTo(c.x + TILE_W * 0.45, c.y);
          vis.ownerRing.lineTo(c.x, c.y + TILE_H * 0.45);
          vis.ownerRing.lineTo(c.x - TILE_W * 0.45, c.y);
          vis.ownerRing.closePath();
          vis.ownerRing.strokePath();
        }
      }
    }
    drawPathDots(path) {
      this.clearPathDots();
      for (const pt of path) {
        const c = gridToIso(pt.gx, pt.gy);
        const g = this.add.graphics().setDepth(4);
        g.fillStyle(16764784, 0.65);
        g.fillCircle(c.x, c.y, 3.5);
        this.pathDots.push(g);
      }
    }
    clearPathDots() {
      for (const d of this.pathDots) d.destroy();
      this.pathDots = [];
    }
    update(_time, delta) {
      this.stepSimulation(delta / 1e3);
    }
    stepSimulation(dtSec) {
      if (dtSec <= 0) return;
      this.stepActorWalk(this.playerActor, dtSec, true);
      for (const demo of this.demoActors) {
        if (demo.pose === "walking") {
          this.stepActorWalk(demo, dtSec, false);
          continue;
        }
        demo.stateTimer -= dtSec;
        if (demo.stateTimer <= 0) {
          this.advanceDemoBehavior(demo);
        }
      }
    }
    stepActorWalk(actor, dtSec, isPlayer) {
      if (actor.pose !== "walking" || actor.path.length === 0) return;
      const nextTile = actor.path[0];
      const targetIso = gridToIso(nextTile.gx, nextTile.gy);
      const dx = targetIso.x - actor.worldX;
      const dy = targetIso.y - actor.worldY;
      const dist = Math.hypot(dx, dy);
      const speedPx = 115;
      const step = speedPx * dtSec;
      if (Math.abs(dx) > 1) {
        actor.facing = dx > 0 ? "se" : "sw";
      }
      if (isPlayer) {
        actor.footstepAccum += dtSec;
        if (actor.footstepAccum >= 0.36) {
          actor.footstepAccum = 0;
          this.callbacks.onFootstep();
        }
      }
      if (dist <= step) {
        actor.worldX = targetIso.x;
        actor.worldY = targetIso.y;
        actor.gridX = nextTile.gx;
        actor.gridY = nextTile.gy;
        actor.path.shift();
        if (isPlayer && this.pathDots.length > 0) {
          const dot = this.pathDots.shift();
          dot?.destroy();
        }
        if (actor.path.length === 0) {
          if (actor.targetSeat) {
            const seat = actor.targetSeat;
            actor.targetSeat = null;
            actor.seatId = seat.id;
            actor.facing = seat.facing;
            actor.pose = "seated";
            this.applyActorVisuals(actor);
            if (isPlayer) {
              this.clearPathDots();
              this.refreshSeatVisuals();
              this.callbacks.onPlayerArrivedAtSeat(seat);
            }
          } else if (!isPlayer && actor.awayGoingToSeat === false) {
            actor.pose = "away";
            this.applyActorVisuals(actor);
            this.refreshSeatVisuals();
          } else {
            actor.pose = "standing";
            this.applyActorVisuals(actor);
            if (isPlayer) this.clearPathDots();
          }
          return;
        }
      } else {
        actor.worldX += dx / dist * step;
        actor.worldY += dy / dist * step;
        const g = isoToGrid(actor.worldX, actor.worldY);
        actor.gridX = g.gx;
        actor.gridY = g.gy;
      }
      this.applyActorVisuals(actor);
    }
    advanceDemoBehavior(demo) {
      const homeSeat = getSeatById(demo.homeSeatId);
      if (!homeSeat) return;
      if (demo.pose === "seated") {
        const roll = Math.random();
        if (roll < 0.45) {
          demo.pose = "nap";
          demo.stateTimer = 16 + Math.random() * 14;
          this.applyActorVisuals(demo);
        } else {
          const path = this.pathfinder.findPath(
            { gx: Math.round(demo.gridX), gy: Math.round(demo.gridY) },
            { gx: 11, gy: 4 },
            true,
            false
          );
          if (path.length > 0) {
            demo.awayGoingToSeat = false;
            demo.path = path;
            demo.targetSeat = null;
            demo.pose = "walking";
            demo.stateTimer = 14 + Math.random() * 12;
            this.applyActorVisuals(demo);
          } else {
            demo.pose = "away";
            demo.stateTimer = 14 + Math.random() * 12;
            this.applyActorVisuals(demo);
            this.refreshSeatVisuals();
          }
        }
      } else if (demo.pose === "nap") {
        demo.pose = "seated";
        demo.stateTimer = 22 + Math.random() * 18;
        this.applyActorVisuals(demo);
      } else if (demo.pose === "away") {
        let targetSeat = homeSeat;
        if (this.isPlayerBoothOwner(targetSeat.id) || this.playerActor?.seatId === targetSeat.id) {
          const fallback = this.findAvailableDemoSeat(targetSeat.id);
          if (!fallback) {
            demo.stateTimer = 10;
            return;
          }
          demo.homeSeatId = fallback.id;
          targetSeat = fallback;
        }
        const entry = gridToIso(11, 4);
        demo.gridX = 11;
        demo.gridY = 4;
        demo.worldX = entry.x;
        demo.worldY = entry.y;
        const path = this.pathfinder.findPath(
          { gx: 11, gy: 4 },
          { gx: targetSeat.seatGridX, gy: targetSeat.seatGridY },
          true,
          true
        );
        if (path.length > 0) {
          demo.awayGoingToSeat = true;
          demo.targetSeat = targetSeat;
          demo.path = path;
          demo.pose = "walking";
        } else {
          const pos = gridToIso(targetSeat.seatGridX, targetSeat.seatGridY);
          demo.gridX = targetSeat.seatGridX;
          demo.gridY = targetSeat.seatGridY;
          demo.worldX = pos.x;
          demo.worldY = pos.y;
          demo.seatId = targetSeat.id;
          demo.pose = "seated";
        }
        demo.stateTimer = 24 + Math.random() * 18;
        this.applyActorVisuals(demo);
        this.refreshSeatVisuals();
      }
    }
  };

  // src/supabase.ts
  var SESSION_KEY = "qsr_supabase_session_v1";
  var PKCE_KEY = "qsr_supabase_pkce_verifier_v1";
  var memoryMap = /* @__PURE__ */ new Map();
  function readStorage(key) {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        return window.localStorage.getItem(key);
      }
    } catch {
    }
    return memoryMap.get(key) ?? null;
  }
  function writeStorage(key, val) {
    if (val === null) {
      memoryMap.delete(key);
    } else {
      memoryMap.set(key, val);
    }
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        if (val === null) window.localStorage.removeItem(key);
        else window.localStorage.setItem(key, val);
      }
    } catch {
    }
  }
  function readSessionStorage(key) {
    try {
      if (typeof window !== "undefined" && window.sessionStorage) {
        return window.sessionStorage.getItem(key);
      }
    } catch {
    }
    return readStorage(key);
  }
  function writeSessionStorage(key, val) {
    try {
      if (typeof window !== "undefined" && window.sessionStorage) {
        if (val === null) window.sessionStorage.removeItem(key);
        else window.sessionStorage.setItem(key, val);
      }
    } catch {
    }
    writeStorage(key, val);
  }
  function getMetaContent(name) {
    if (typeof document === "undefined") return void 0;
    const el = document.querySelector(`meta[name="${name}"]`);
    const content = el?.getAttribute("content")?.trim();
    return content || void 0;
  }
  function getProcessEnv(name) {
    try {
      const p = globalThis.process;
      return p?.env?.[name]?.trim() || void 0;
    } catch {
      return void 0;
    }
  }
  function getSupabaseConfig() {
    const win = typeof window !== "undefined" ? window : void 0;
    const url = win?.__SUPABASE_CONFIG__?.url?.trim() || win?.__ENV__?.VITE_SUPABASE_URL?.trim() || win?.__ENV__?.SUPABASE_URL?.trim() || getMetaContent("supabase-url") || getProcessEnv("VITE_SUPABASE_URL") || getProcessEnv("SUPABASE_URL");
    const anonKey = win?.__SUPABASE_CONFIG__?.anonKey?.trim() || win?.__ENV__?.VITE_SUPABASE_ANON_KEY?.trim() || win?.__ENV__?.SUPABASE_ANON_KEY?.trim() || getMetaContent("supabase-anon-key") || getProcessEnv("VITE_SUPABASE_ANON_KEY") || getProcessEnv("SUPABASE_ANON_KEY");
    if (!url || !anonKey) return null;
    if (url.includes("your-project") || anonKey.includes("your-anon-key")) return null;
    return {
      url: url.replace(/\/+$/, ""),
      anonKey
    };
  }
  function base64UrlEncode(bytes) {
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  async function createPkcePair() {
    try {
      if (typeof window === "undefined" || !window.crypto?.getRandomValues || !window.crypto?.subtle) {
        return null;
      }
      const raw = new Uint8Array(48);
      window.crypto.getRandomValues(raw);
      const verifier = base64UrlEncode(raw);
      const digest = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
      const challenge = base64UrlEncode(new Uint8Array(digest));
      return { verifier, challenge };
    } catch {
      return null;
    }
  }
  function mergeProfileWithCloud(local, remote, now = Date.now()) {
    const remoteRentalValid = Boolean(remote.rented_booth_id && remote.rented_until && remote.rented_until > now);
    const localRentalValid = Boolean(local.rentedBoothId && local.rentedUntil && local.rentedUntil > now);
    const localUpdated = local.updatedAt ?? 0;
    const remoteUpdated = remote.updated_at ?? 0;
    const localLooksFreshDefault = localUpdated === 0 && !localRentalValid && local.coins === 10 && local.adCountToday === 0;
    if (localLooksFreshDefault || remoteUpdated >= localUpdated) {
      const rawPref = remote.preferred_seat_id || "O1";
      const safePref = rawPref.startsWith("B") && (!remoteRentalValid || rawPref !== remote.rented_booth_id) ? "O1" : rawPref;
      return {
        ...local,
        nickname: remote.nickname?.trim() || local.nickname,
        gender: remote.gender === "male" ? "male" : "female",
        coins: Number.isFinite(remote.coins) && remote.coins >= 0 ? Math.floor(remote.coins) : local.coins,
        adDate: todayDateStr(),
        adCountToday: remote.ad_date === todayDateStr() && Number.isFinite(remote.ad_count_today) ? Math.max(0, Math.min(5, Math.floor(remote.ad_count_today))) : 0,
        soundEnabled: typeof remote.sound_enabled === "boolean" ? remote.sound_enabled : local.soundEnabled,
        lang: remote.lang === "en" ? "en" : "ko",
        rentedBoothId: remoteRentalValid ? remote.rented_booth_id : null,
        rentedUntil: remoteRentalValid ? remote.rented_until : null,
        preferredSeatId: safePref,
        updatedAt: remoteUpdated || now
      };
    }
    return {
      ...local,
      rentedBoothId: localRentalValid ? local.rentedBoothId : null,
      rentedUntil: localRentalValid ? local.rentedUntil : null
    };
  }
  var SupabaseSyncClient = class {
    config;
    session = null;
    syncState = "unconfigured";
    lastSyncedAt = null;
    errorMsg = null;
    pushTimer = null;
    listeners = /* @__PURE__ */ new Set();
    constructor() {
      this.config = getSupabaseConfig();
      this.syncState = this.config ? "signed_out" : "unconfigured";
    }
    subscribe(listener) {
      this.listeners.add(listener);
      return () => this.listeners.delete(listener);
    }
    emit() {
      for (const fn of this.listeners) fn();
    }
    getSnapshot() {
      return {
        configured: Boolean(this.config),
        state: this.syncState,
        userId: this.session?.user?.id ?? null,
        provider: this.session?.user?.app_metadata?.provider ?? null,
        displayEmail: this.session?.user?.email ?? null,
        lastSyncedAt: this.lastSyncedAt,
        errorMsg: this.errorMsg
      };
    }
    isSignedIn() {
      return Boolean(this.config && this.session?.access_token && this.session?.user?.id);
    }
    async init() {
      this.config = getSupabaseConfig();
      if (!this.config) {
        this.syncState = "unconfigured";
        this.emit();
        return;
      }
      this.syncState = "signed_out";
      try {
        const urlObj = new URL(window.location.href);
        const authCode = urlObj.searchParams.get("code");
        const authErr = urlObj.searchParams.get("error_description") || urlObj.searchParams.get("error");
        if (authErr) {
          this.errorMsg = authErr;
          this.syncState = "error";
          urlObj.searchParams.delete("error");
          urlObj.searchParams.delete("error_description");
          window.history.replaceState({}, document.title, urlObj.toString());
          this.emit();
          return;
        }
        if (authCode) {
          const verifier = readSessionStorage(PKCE_KEY);
          writeSessionStorage(PKCE_KEY, null);
          urlObj.searchParams.delete("code");
          urlObj.searchParams.delete("state");
          window.history.replaceState({}, document.title, urlObj.toString());
          if (verifier) {
            const ok = await this.exchangePkceCode(authCode, verifier);
            if (ok) {
              this.syncState = "synced";
              this.emit();
              return;
            }
          }
        }
        if (window.location.hash && window.location.hash.includes("access_token=")) {
          const hashParams = new URLSearchParams(window.location.hash.slice(1));
          const accessToken = hashParams.get("access_token");
          const refreshToken = hashParams.get("refresh_token") || "";
          const expiresIn = Number(hashParams.get("expires_in") || "3600");
          window.history.replaceState({}, document.title, window.location.pathname + window.location.search);
          if (accessToken) {
            const user = await this.fetchUser(accessToken);
            if (user) {
              this.saveSession({
                access_token: accessToken,
                refresh_token: refreshToken,
                expires_at: Math.floor(Date.now() / 1e3) + (Number.isFinite(expiresIn) ? expiresIn : 3600),
                user
              });
              this.syncState = "synced";
              this.emit();
              return;
            }
          }
        }
        const raw = readStorage(SESSION_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed?.access_token && parsed?.user?.id) {
            this.session = parsed;
            const valid = await this.ensureValidSession();
            this.syncState = valid ? "synced" : "signed_out";
          }
        }
      } catch (err) {
        this.errorMsg = err instanceof Error ? err.message : "Auth init failed";
        this.syncState = "error";
      }
      this.emit();
    }
    saveSession(session) {
      this.session = session;
      writeStorage(SESSION_KEY, session ? JSON.stringify(session) : null);
    }
    async fetchUser(accessToken) {
      if (!this.config) return null;
      const res = await fetch(`${this.config.url}/auth/v1/user`, {
        headers: {
          apikey: this.config.anonKey,
          Authorization: `Bearer ${accessToken}`
        }
      });
      if (!res.ok) return null;
      const data = await res.json();
      return data?.id ? data : null;
    }
    async exchangePkceCode(authCode, codeVerifier) {
      if (!this.config) return false;
      const res = await fetch(`${this.config.url}/auth/v1/token?grant_type=pkce`, {
        method: "POST",
        headers: {
          apikey: this.config.anonKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ auth_code: authCode, code_verifier: codeVerifier })
      });
      if (!res.ok) {
        this.errorMsg = `OAuth exchange failed (${res.status})`;
        return false;
      }
      const data = await res.json();
      if (!data.access_token || !data.user?.id) return false;
      this.saveSession({
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        expires_at: Math.floor(Date.now() / 1e3) + (data.expires_in ?? 3600),
        user: data.user
      });
      return true;
    }
    async ensureValidSession() {
      if (!this.config || !this.session) return false;
      const nowSec = Math.floor(Date.now() / 1e3);
      if (this.session.expires_at > nowSec + 60) {
        return true;
      }
      if (!this.session.refresh_token) {
        this.saveSession(null);
        return false;
      }
      try {
        const res = await fetch(`${this.config.url}/auth/v1/token?grant_type=refresh_token`, {
          method: "POST",
          headers: {
            apikey: this.config.anonKey,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ refresh_token: this.session.refresh_token })
        });
        if (!res.ok) {
          this.saveSession(null);
          return false;
        }
        const data = await res.json();
        if (!data.access_token) {
          this.saveSession(null);
          return false;
        }
        this.saveSession({
          access_token: data.access_token,
          refresh_token: data.refresh_token || this.session.refresh_token,
          expires_at: nowSec + (data.expires_in ?? 3600),
          user: data.user ?? this.session.user
        });
        return true;
      } catch {
        return false;
      }
    }
    async signInWithGoogle() {
      if (!this.config) {
        return { ok: false, error: "Supabase not configured" };
      }
      this.errorMsg = null;
      const redirectTo = window.location.origin + window.location.pathname;
      const pkce = await createPkcePair();
      const params = new URLSearchParams({
        provider: "google",
        redirect_to: redirectTo
      });
      if (pkce) {
        writeSessionStorage(PKCE_KEY, pkce.verifier);
        params.set("code_challenge", pkce.challenge);
        params.set("code_challenge_method", "s256");
      }
      window.location.assign(`${this.config.url}/auth/v1/authorize?${params.toString()}`);
      return { ok: true };
    }
    async sendMagicLink(email) {
      if (!this.config) {
        return { ok: false, error: "Supabase not configured" };
      }
      const cleanEmail = email.trim();
      if (!cleanEmail || !cleanEmail.includes("@")) {
        return { ok: false, error: "Invalid email" };
      }
      try {
        const redirectTo = window.location.origin + window.location.pathname;
        const res = await fetch(`${this.config.url}/auth/v1/otp`, {
          method: "POST",
          headers: {
            apikey: this.config.anonKey,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: cleanEmail,
            create_user: true,
            options: { emailRedirectTo: redirectTo }
          })
        });
        if (!res.ok) {
          const errBody = await res.text().catch(() => "");
          return { ok: false, error: errBody || `HTTP ${res.status}` };
        }
        return { ok: true };
      } catch (err) {
        return { ok: false, error: err instanceof Error ? err.message : "Network error" };
      }
    }
    async signOut() {
      if (this.pushTimer !== null) {
        window.clearTimeout(this.pushTimer);
        this.pushTimer = null;
      }
      const token = this.session?.access_token;
      const cfg = this.config;
      this.saveSession(null);
      this.lastSyncedAt = null;
      this.errorMsg = null;
      this.syncState = cfg ? "signed_out" : "unconfigured";
      this.emit();
      if (cfg && token) {
        fetch(`${cfg.url}/auth/v1/logout`, {
          method: "POST",
          headers: {
            apikey: cfg.anonKey,
            Authorization: `Bearer ${token}`
          }
        }).catch(() => {
        });
      }
    }
    async pullProfile() {
      if (!this.config || !this.session) return null;
      const valid = await this.ensureValidSession();
      if (!valid || !this.session) {
        this.syncState = "signed_out";
        this.emit();
        return null;
      }
      this.syncState = "syncing";
      this.emit();
      try {
        const userId = encodeURIComponent(this.session.user.id);
        const res = await fetch(`${this.config.url}/rest/v1/study_profiles?user_id=eq.${userId}&select=*`, {
          headers: {
            apikey: this.config.anonKey,
            Authorization: `Bearer ${this.session.access_token}`
          }
        });
        if (!res.ok) {
          this.errorMsg = `Sync pull failed (${res.status})`;
          this.syncState = "error";
          this.emit();
          return null;
        }
        const rows = await res.json();
        this.lastSyncedAt = Date.now();
        this.errorMsg = null;
        this.syncState = "synced";
        this.emit();
        return rows[0] ?? null;
      } catch (err) {
        this.errorMsg = err instanceof Error ? err.message : "Sync pull failed";
        this.syncState = "error";
        this.emit();
        return null;
      }
    }
    async pushProfile(profile) {
      if (!this.config || !this.session) return false;
      const valid = await this.ensureValidSession();
      if (!valid || !this.session) {
        this.syncState = "signed_out";
        this.emit();
        return false;
      }
      this.syncState = "syncing";
      this.emit();
      const payload = {
        user_id: this.session.user.id,
        nickname: profile.nickname,
        gender: profile.gender,
        coins: profile.coins,
        ad_date: profile.adDate,
        ad_count_today: profile.adCountToday,
        sound_enabled: profile.soundEnabled,
        lang: profile.lang,
        rented_booth_id: profile.rentedBoothId,
        rented_until: profile.rentedUntil,
        preferred_seat_id: profile.preferredSeatId,
        updated_at: profile.updatedAt || Date.now()
      };
      try {
        const res = await fetch(`${this.config.url}/rest/v1/study_profiles?on_conflict=user_id`, {
          method: "POST",
          headers: {
            apikey: this.config.anonKey,
            Authorization: `Bearer ${this.session.access_token}`,
            "Content-Type": "application/json",
            Prefer: "resolution=merge-duplicates,return=minimal"
          },
          body: JSON.stringify(payload)
        });
        if (!res.ok) {
          this.errorMsg = `Sync push failed (${res.status})`;
          this.syncState = "error";
          this.emit();
          return false;
        }
        this.lastSyncedAt = Date.now();
        this.errorMsg = null;
        this.syncState = "synced";
        this.emit();
        return true;
      } catch (err) {
        this.errorMsg = err instanceof Error ? err.message : "Sync push failed";
        this.syncState = "error";
        this.emit();
        return false;
      }
    }
    schedulePush(profile, delayMs = 600) {
      if (!this.isSignedIn()) return;
      if (this.pushTimer !== null) {
        window.clearTimeout(this.pushTimer);
      }
      this.pushTimer = window.setTimeout(() => {
        this.pushTimer = null;
        void this.pushProfile(profile);
      }, delayMs);
    }
  };

  // src/uiManager.ts
  var UIManager = class {
    actions;
    getSnapshot;
    activeModal = null;
    adTimerHandle = null;
    adSecondsLeft = 30;
    selectedRentBoothId = null;
    selectedNoteColor = "#fff19c";
    titleSelectedGender = "female";
    // Cached DOM references
    titleScreen = document.getElementById("title-screen");
    topBar = document.getElementById("top-bar");
    bottomBar = document.getElementById("bottom-bar");
    inputNickname = document.getElementById("input-nickname");
    pickFemale = document.getElementById("pick-female");
    pickMale = document.getElementById("pick-male");
    btnStart = document.getElementById("btn-start");
    btnTitleLang = document.getElementById("btn-title-lang");
    btnTitleSync = document.getElementById("btn-title-sync");
    timerDisplay = document.getElementById("timer-display");
    timerDot = document.getElementById("timer-status-dot");
    btnTimerToggle = document.getElementById("btn-timer-toggle");
    btnTimerReset = document.getElementById("btn-timer-reset");
    coinCount = document.getElementById("coin-count");
    coinPill = document.getElementById("coin-pill");
    toastContainer = document.getElementById("toast-container");
    menuDrawer = document.getElementById("menu-drawer");
    modalBackdrop = document.getElementById("modal-backdrop");
    modalTitle = document.getElementById("modal-title");
    modalBody = document.getElementById("modal-body");
    stickyFloatBackdrop = document.getElementById("sticky-float-backdrop");
    stickyFloatMeta = document.getElementById("sticky-float-meta");
    stickyFloatText = document.getElementById("sticky-float-text");
    stickyFloatClose = document.getElementById("sticky-float-close");
    coinRewardFx = document.getElementById("coin-reward-fx");
    coinRewardText = document.getElementById("coin-reward-text");
    actStudy = document.getElementById("act-study");
    actNap = document.getElementById("act-nap");
    actPen = document.getElementById("act-pen");
    actPage = document.getElementById("act-page");
    actBathroom = document.getElementById("act-bathroom");
    constructor(actions, getSnapshot) {
      this.actions = actions;
      this.getSnapshot = getSnapshot;
      this.bindEvents();
    }
    getActiveModal() {
      return this.activeModal;
    }
    bindEvents() {
      this.pickFemale.addEventListener("click", () => {
        this.titleSelectedGender = "female";
        this.pickFemale.classList.add("active");
        this.pickMale.classList.remove("active");
      });
      this.pickMale.addEventListener("click", () => {
        this.titleSelectedGender = "male";
        this.pickMale.classList.add("active");
        this.pickFemale.classList.remove("active");
      });
      this.btnTitleLang.addEventListener("click", () => {
        this.actions.onToggleLanguage();
      });
      this.btnTitleSync.addEventListener("click", () => {
        this.openAuthModal();
      });
      this.btnStart.addEventListener("click", () => {
        const snap = this.getSnapshot();
        const strings = t(snap.lang);
        const rawName = this.inputNickname.value.trim();
        const nickname = rawName || snap.profile.nickname || strings.defaultNickname;
        this.actions.onStartGame(nickname, this.titleSelectedGender);
      });
      this.inputNickname.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          this.btnStart.click();
        }
      });
      document.getElementById("btn-menu").addEventListener("click", () => this.openDrawer());
      document.getElementById("btn-close-menu").addEventListener("click", () => this.closeDrawer());
      document.getElementById("drawer-backdrop").addEventListener("click", () => this.closeDrawer());
      this.btnTimerToggle.addEventListener("click", () => this.actions.onTimerToggle());
      this.btnTimerReset.addEventListener("click", () => this.actions.onTimerReset());
      document.getElementById("btn-zoom-in").addEventListener("click", () => this.actions.onZoomIn());
      document.getElementById("btn-zoom-out").addEventListener("click", () => this.actions.onZoomOut());
      document.getElementById("btn-cam-reset").addEventListener("click", () => this.actions.onCamReset());
      document.getElementById("btn-fullscreen").addEventListener("click", () => this.actions.onFullscreen());
      this.coinPill.addEventListener("click", () => this.openAdModal());
      this.actStudy.addEventListener("click", () => this.actions.onActionStudy());
      this.actNap.addEventListener("click", () => this.actions.onActionNap());
      this.actPen.addEventListener("click", () => this.actions.onActionPenClick());
      this.actPage.addEventListener("click", () => this.actions.onActionPageTurn());
      this.actBathroom.addEventListener("click", () => this.actions.onActionBathroom());
      document.getElementById("btn-toggle-sound").addEventListener("click", () => this.actions.onToggleSound());
      document.getElementById("btn-toggle-lang").addEventListener("click", () => this.actions.onToggleLanguage());
      document.getElementById("menu-avatar-f").addEventListener("click", () => this.actions.onChangeGender("female"));
      document.getElementById("menu-avatar-m").addEventListener("click", () => this.actions.onChangeGender("male"));
      document.getElementById("btn-switch-profile").addEventListener("click", () => {
        this.closeDrawer();
        this.openProfileModal();
      });
      document.getElementById("menu-account-sync").addEventListener("click", () => {
        this.closeDrawer();
        this.openAuthModal();
      });
      document.getElementById("menu-rent-booth").addEventListener("click", () => {
        this.closeDrawer();
        this.openRentModal();
      });
      document.getElementById("menu-post-note").addEventListener("click", () => {
        this.closeDrawer();
        this.openNotePickerModal();
      });
      document.getElementById("menu-watch-ad").addEventListener("click", () => {
        this.closeDrawer();
        this.openAdModal();
      });
      document.getElementById("modal-close").addEventListener("click", () => this.closeModal());
      this.modalBackdrop.addEventListener("click", (e) => {
        if (e.target === this.modalBackdrop) this.closeModal();
      });
      this.stickyFloatClose.addEventListener("click", () => this.closeFloatingNote());
      this.stickyFloatBackdrop.addEventListener("click", (e) => {
        if (e.target === this.stickyFloatBackdrop) this.closeFloatingNote();
      });
    }
    initTitleFromProfile(profile) {
      this.titleSelectedGender = profile.gender;
      this.inputNickname.value = profile.nickname;
      this.pickFemale.classList.toggle("active", profile.gender === "female");
      this.pickMale.classList.toggle("active", profile.gender === "male");
    }
    showGameplayHUD() {
      this.titleScreen.classList.add("hidden");
      this.topBar.classList.remove("hidden");
      this.bottomBar.classList.remove("hidden");
      this.syncAll();
    }
    showTitleScreen() {
      this.titleScreen.classList.remove("hidden");
      this.topBar.classList.add("hidden");
      this.bottomBar.classList.add("hidden");
      this.closeDrawer();
      this.closeModal();
    }
    showToast(message) {
      const el = document.createElement("div");
      el.className = "toast-item";
      el.textContent = message;
      this.toastContainer.appendChild(el);
      while (this.toastContainer.children.length > 3) {
        this.toastContainer.firstChild?.remove();
      }
      window.setTimeout(() => {
        el.remove();
      }, 2600);
    }
    playCoinRollAnimation(amount) {
      this.coinRewardText.textContent = `+${amount}`;
      this.coinRewardFx.classList.remove("hidden");
      window.setTimeout(() => {
        this.coinRewardFx.classList.add("hidden");
      }, 1450);
    }
    openDrawer() {
      this.syncAll();
      this.menuDrawer.classList.remove("hidden");
      this.menuDrawer.setAttribute("aria-hidden", "false");
      this.activeModal = "menu";
    }
    closeDrawer() {
      this.menuDrawer.classList.add("hidden");
      this.menuDrawer.setAttribute("aria-hidden", "true");
      if (this.activeModal === "menu") this.activeModal = null;
    }
    closeModal() {
      if (this.adTimerHandle !== null) {
        window.clearInterval(this.adTimerHandle);
        this.adTimerHandle = null;
      }
      this.modalBackdrop.classList.add("hidden");
      this.modalBody.innerHTML = "";
      this.activeModal = null;
    }
    openFloatingNote(note, seatLabel) {
      const snap = this.getSnapshot();
      const strings = t(snap.lang);
      const card = document.getElementById("sticky-float-card");
      card.style.background = `linear-gradient(165deg, ${note.color} 0%, #f1de7a 100%)`;
      this.stickyFloatMeta.textContent = `${seatLabel} \xB7 ${note.author}`;
      this.stickyFloatText.textContent = note.text;
      this.stickyFloatClose.textContent = strings.noteClose;
      this.stickyFloatBackdrop.classList.remove("hidden");
      this.activeModal = "sticky-card";
    }
    closeFloatingNote() {
      this.stickyFloatBackdrop.classList.add("hidden");
      if (this.activeModal === "sticky-card") this.activeModal = null;
    }
    syncAll() {
      const snap = this.getSnapshot();
      const strings = t(snap.lang);
      document.getElementById("title-tagline").textContent = strings.tagline;
      document.getElementById("lbl-nickname").textContent = strings.nicknameLabel;
      this.inputNickname.placeholder = strings.nicknamePlaceholder;
      document.getElementById("lbl-avatar-pick").textContent = strings.avatarPickLabel;
      document.getElementById("lbl-female").textContent = strings.female;
      document.getElementById("lbl-male").textContent = strings.male;
      this.btnStart.textContent = strings.enterRoom;
      const lblTitleSync = document.getElementById("lbl-title-sync");
      if (lblTitleSync) {
        lblTitleSync.textContent = snap.auth.state === "synced" ? strings.syncStatusSynced : strings.syncBtnLabel;
      }
      this.coinCount.textContent = String(snap.profile.coins);
      const mins = Math.floor(snap.timerSeconds / 60);
      const secs = snap.timerSeconds % 60;
      this.timerDisplay.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
      this.timerDot.className = `status-dot ${snap.timerRunning ? "running" : "paused"}`;
      this.btnTimerToggle.textContent = snap.timerRunning ? "\u23F8" : "\u25B6";
      this.actStudy.querySelector(".act-label").textContent = strings.actStudy;
      this.actNap.querySelector(".act-label").textContent = strings.actNap;
      this.actPen.querySelector(".act-label").textContent = strings.actPen;
      this.actPage.querySelector(".act-label").textContent = strings.actPage;
      this.actBathroom.querySelector(".act-label").textContent = strings.actBathroom;
      const isSeated = snap.pose === "seated";
      const isNapping = snap.pose === "nap";
      const isAwayOrStanding = snap.pose === "away" || snap.pose === "standing" || snap.pose === "walking";
      this.actStudy.classList.toggle("active-state", isSeated);
      this.actNap.classList.toggle("active-state", isNapping);
      this.actBathroom.classList.toggle("active-state", snap.pose === "away");
      this.actNap.disabled = isAwayOrStanding;
      this.actPen.disabled = isAwayOrStanding || isNapping;
      this.actPage.disabled = isAwayOrStanding || isNapping;
      const avatarImg = document.getElementById("drawer-avatar-img");
      avatarImg.src = snap.profile.gender === "female" ? "assets/sprites/avatar_female.png" : "assets/sprites/avatar_male.png";
      document.getElementById("drawer-prof-name").textContent = snap.profile.nickname;
      document.getElementById("drawer-prof-coins").textContent = `${snap.profile.coins} ${strings.coinsUnit}`;
      const hasActiveRental = isBoothRentalActive(snap.profile);
      const rentedSeat = hasActiveRental ? getSeatById(snap.profile.rentedBoothId) : void 0;
      const boothText = rentedSeat ? snap.lang === "ko" ? rentedSeat.labelKo : rentedSeat.labelEn : strings.freeSeat;
      document.getElementById("drawer-booth-status").textContent = boothText;
      document.getElementById("btn-switch-profile").textContent = strings.switchProfileBtn;
      const lblMenuSync = document.getElementById("lbl-menu-sync");
      if (lblMenuSync) lblMenuSync.textContent = strings.syncBtnLabel;
      const syncBadge = document.getElementById("drawer-sync-badge");
      if (syncBadge) {
        if (snap.auth.state === "synced") {
          syncBadge.textContent = snap.lang === "ko" ? "\uB3D9\uAE30\uD654" : "Synced";
        } else if (snap.auth.state === "syncing") {
          syncBadge.textContent = "...";
        } else if (snap.auth.state === "error") {
          syncBadge.textContent = "!";
        } else {
          syncBadge.textContent = snap.lang === "ko" ? "\uB85C\uCEEC" : "Local";
        }
      }
      document.getElementById("lbl-sound").textContent = strings.soundLabel;
      const btnSound = document.getElementById("btn-toggle-sound");
      btnSound.textContent = snap.soundEnabled ? "ON" : "OFF";
      btnSound.classList.toggle("on", snap.soundEnabled);
      document.getElementById("lbl-lang").textContent = strings.langLabel;
      document.getElementById("btn-toggle-lang").textContent = snap.lang === "ko" ? "\uD55C\uAD6D\uC5B4" : "English";
      document.getElementById("lbl-menu-avatar").textContent = strings.avatarLabel;
      const fBtn = document.getElementById("menu-avatar-f");
      const mBtn = document.getElementById("menu-avatar-m");
      fBtn.textContent = strings.femaleShort;
      mBtn.textContent = strings.maleShort;
      fBtn.classList.toggle("active", snap.profile.gender === "female");
      mBtn.classList.toggle("active", snap.profile.gender === "male");
      document.getElementById("lbl-rent-booth").textContent = strings.rentBoothBtn;
      document.getElementById("lbl-post-note").textContent = strings.postNoteBtn;
      document.getElementById("lbl-watch-ad").textContent = strings.watchAdBtn;
      document.getElementById("lbl-shop").textContent = strings.shopBtn;
      document.getElementById("lbl-shop-soon").textContent = strings.shopSoon;
      document.getElementById("ad-quota-badge").textContent = `${Math.max(0, 5 - snap.profile.adCountToday)}/5`;
    }
    openRentModal(preselectSeatId) {
      const snap = this.getSnapshot();
      const strings = t(snap.lang);
      this.activeModal = "rent";
      this.modalTitle.textContent = strings.rentModalTitle;
      const booths = SEATS.filter((s) => s.kind === "booth");
      const activeOwnedId = isBoothRentalActive(snap.profile) ? snap.profile.rentedBoothId : null;
      if (preselectSeatId) {
        this.selectedRentBoothId = preselectSeatId;
      } else if (activeOwnedId) {
        this.selectedRentBoothId = activeOwnedId;
      } else if (!this.selectedRentBoothId) {
        const firstFree = booths.find((b) => !snap.seatOccupantName(b.id));
        this.selectedRentBoothId = firstFree ? firstFree.id : booths[0].id;
      }
      const renderBody = () => {
        const cur = this.getSnapshot();
        const s = t(cur.lang);
        this.modalBody.innerHTML = "";
        const desc = document.createElement("p");
        desc.style.margin = "0";
        desc.style.color = "#e0d3bc";
        desc.textContent = s.rentDesc;
        this.modalBody.appendChild(desc);
        const ownedId = isBoothRentalActive(cur.profile) ? cur.profile.rentedBoothId : null;
        if (ownedId && cur.profile.rentedUntil) {
          const remMs = Math.max(0, cur.profile.rentedUntil - Date.now());
          const remMins = Math.ceil(remMs / 6e4);
          const ownedInfo = document.createElement("div");
          ownedInfo.style.padding = "8px 10px";
          ownedInfo.style.background = "rgba(255, 207, 112, 0.14)";
          ownedInfo.style.border = "1px solid #ffcf70";
          ownedInfo.style.borderRadius = "6px";
          const seatObj = getSeatById(ownedId);
          const seatLabel = seatObj ? cur.lang === "ko" ? seatObj.labelKo : seatObj.labelEn : ownedId;
          ownedInfo.textContent = `${seatLabel} \xB7 ${s.remainingRental}: ${remMins}m`;
          this.modalBody.appendChild(ownedInfo);
        }
        const secBooth = document.createElement("div");
        secBooth.style.fontWeight = "700";
        secBooth.textContent = s.selectBooth;
        this.modalBody.appendChild(secBooth);
        const grid = document.createElement("div");
        grid.className = "booth-grid";
        for (const booth of booths) {
          const occ = cur.seatOccupantName(booth.id);
          const isOwnedByPlayer = ownedId === booth.id;
          const isTakenByOther = Boolean(occ && !occ.isPlayer);
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `booth-tile-btn ${this.selectedRentBoothId === booth.id ? "selected" : ""} ${isTakenByOther ? "taken" : ""}`;
          const label = cur.lang === "ko" ? booth.labelKo : booth.labelEn;
          const sub = isOwnedByPlayer ? s.boothMineBadge : occ ? occ.name : s.openSeat;
          btn.innerHTML = `<strong>${label}</strong><span style="font-size:11px;color:${isOwnedByPlayer ? "#ffcf70" : "#cbbda4"}">${sub}</span>`;
          btn.addEventListener("click", () => {
            this.selectedRentBoothId = booth.id;
            renderBody();
          });
          grid.appendChild(btn);
        }
        this.modalBody.appendChild(grid);
        const blockedByOwnOther = Boolean(ownedId && this.selectedRentBoothId && this.selectedRentBoothId !== ownedId);
        const selectedOcc = this.selectedRentBoothId ? cur.seatOccupantName(this.selectedRentBoothId) : null;
        const blockedByOtherUser = Boolean(selectedOcc && !selectedOcc.isPlayer);
        if (blockedByOwnOther) {
          const warn = document.createElement("div");
          warn.style.fontSize = "12px";
          warn.style.color = "#ffb246";
          warn.textContent = s.alreadyOwnBooth;
          this.modalBody.appendChild(warn);
        } else if (blockedByOtherUser) {
          const warn = document.createElement("div");
          warn.style.fontSize = "12px";
          warn.style.color = "#ffb246";
          warn.textContent = s.boothOccupied;
          this.modalBody.appendChild(warn);
        }
        const secDur = document.createElement("div");
        secDur.style.fontWeight = "700";
        secDur.textContent = s.selectDuration;
        this.modalBody.appendChild(secDur);
        const tiers = document.createElement("div");
        tiers.className = "tier-grid";
        for (const tier of RENTAL_TIERS) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "tier-btn";
          btn.innerHTML = `<span>${tier.hours}${s.hourUnit}</span><span class="tier-price">${tier.price} ${s.coinsUnit}</span>`;
          btn.disabled = cur.profile.coins < tier.price || blockedByOwnOther || blockedByOtherUser;
          btn.addEventListener("click", () => {
            if (!this.selectedRentBoothId) return;
            const ok = this.actions.onRentBooth(this.selectedRentBoothId, tier.hours);
            if (ok) this.closeModal();
          });
          tiers.appendChild(btn);
        }
        this.modalBody.appendChild(tiers);
      };
      renderBody();
      this.modalBackdrop.classList.remove("hidden");
    }
    openNotePickerModal() {
      const snap = this.getSnapshot();
      const strings = t(snap.lang);
      this.activeModal = "note-picker";
      this.modalTitle.textContent = strings.noteModalTitle;
      this.modalBody.innerHTML = "";
      const tip = document.createElement("p");
      tip.style.margin = "0";
      tip.textContent = strings.notePickTarget;
      this.modalBody.appendChild(tip);
      const grid = document.createElement("div");
      grid.className = "booth-grid";
      for (const seat of SEATS) {
        const occ = snap.seatOccupantName(seat.id);
        const count = (snap.notesBySeat[seat.id] ?? []).length;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "booth-tile-btn";
        const label = snap.lang === "ko" ? seat.labelKo : seat.labelEn;
        const who = occ ? occ.name : strings.openSeat;
        btn.innerHTML = `<strong>${label}</strong><span style="font-size:11px;color:#cbbda4">${who} \xB7 \u{1F4DD} ${count}/8</span>`;
        btn.addEventListener("click", () => {
          this.actions.onFocusSeat(seat.id);
          this.openBoothInspector(seat.id);
        });
        grid.appendChild(btn);
      }
      this.modalBody.appendChild(grid);
      this.modalBackdrop.classList.remove("hidden");
    }
    openBoothInspector(seatId) {
      const snap = this.getSnapshot();
      const strings = t(snap.lang);
      const seat = getSeatById(seatId);
      if (!seat) return;
      this.activeModal = `booth:${seatId}`;
      const seatLabel = snap.lang === "ko" ? seat.labelKo : seat.labelEn;
      const occ = snap.seatOccupantName(seatId);
      this.modalTitle.textContent = occ ? `${seatLabel} \xB7 ${occ.name}` : seatLabel;
      const renderBody = () => {
        const cur = this.getSnapshot();
        const s = t(cur.lang);
        const notes = cur.notesBySeat[seatId] ?? [];
        this.modalBody.innerHTML = "";
        if (notes.length === 0) {
          const empty = document.createElement("div");
          empty.style.color = "#cbbda4";
          empty.textContent = s.noteEmpty;
          this.modalBody.appendChild(empty);
        } else {
          const board = document.createElement("div");
          board.className = "notes-board";
          for (const note of notes) {
            const card = document.createElement("button");
            card.type = "button";
            card.className = "note-thumb";
            card.style.background = note.color;
            card.innerHTML = `<span>${this.escapeHtml(note.text)}</span><span class="note-thumb-author">\u2014 ${this.escapeHtml(note.author)}</span>`;
            card.addEventListener("click", () => {
              this.openFloatingNote(note, seatLabel);
            });
            board.appendChild(card);
          }
          this.modalBody.appendChild(board);
        }
        const composer = document.createElement("div");
        composer.className = "note-compose-box";
        const textarea = document.createElement("textarea");
        textarea.rows = 2;
        textarea.maxLength = 40;
        textarea.placeholder = s.notePlaceholder;
        const rowBottom = document.createElement("div");
        rowBottom.style.display = "flex";
        rowBottom.style.justifyContent = "space-between";
        rowBottom.style.alignItems = "center";
        rowBottom.style.gap = "8px";
        const swatches = document.createElement("div");
        swatches.className = "color-swatches";
        const colors = ["#fff19c", "#c8f0d4", "#ffd1c7", "#cde8ff"];
        for (const c of colors) {
          const sw = document.createElement("button");
          sw.type = "button";
          sw.className = `swatch-btn ${this.selectedNoteColor === c ? "active" : ""}`;
          sw.style.background = c;
          sw.addEventListener("click", () => {
            this.selectedNoteColor = c;
            renderBody();
          });
          swatches.appendChild(sw);
        }
        const charCount = document.createElement("span");
        charCount.style.fontSize = "11px";
        charCount.style.color = "#cbbda4";
        charCount.textContent = `0/40`;
        textarea.addEventListener("input", () => {
          charCount.textContent = `${textarea.value.length}/40`;
        });
        const submitBtn = document.createElement("button");
        submitBtn.type = "button";
        submitBtn.className = "wood-btn mini-text-btn";
        submitBtn.textContent = s.noteSubmit;
        submitBtn.disabled = notes.length >= 8;
        submitBtn.addEventListener("click", () => {
          const ok = this.actions.onAddNote(seatId, textarea.value, this.selectedNoteColor);
          if (ok) renderBody();
        });
        rowBottom.appendChild(swatches);
        rowBottom.appendChild(charCount);
        rowBottom.appendChild(submitBtn);
        composer.appendChild(textarea);
        composer.appendChild(rowBottom);
        this.modalBody.appendChild(composer);
        if (seat.kind === "booth" && !occ) {
          const rentShortcut = document.createElement("button");
          rentShortcut.type = "button";
          rentShortcut.className = "drawer-action-btn highlight";
          rentShortcut.textContent = `\u{1FA91} ${s.rentBoothBtn}`;
          rentShortcut.addEventListener("click", () => {
            this.openRentModal(seatId);
          });
          this.modalBody.appendChild(rentShortcut);
        }
      };
      renderBody();
      this.modalBackdrop.classList.remove("hidden");
    }
    openAdModal() {
      const snap = this.getSnapshot();
      const strings = t(snap.lang);
      if (snap.profile.adCountToday >= 5) {
        this.showToast(strings.adQuotaEmpty);
        return;
      }
      this.activeModal = "ad";
      this.adSecondsLeft = 30;
      this.modalTitle.textContent = strings.adModalTitle;
      this.modalBody.innerHTML = "";
      const box = document.createElement("div");
      box.className = "ad-box";
      const title = document.createElement("div");
      title.style.fontWeight = "700";
      title.style.color = "#ffcf70";
      title.textContent = strings.adSponsorTitle;
      const desc = document.createElement("p");
      desc.style.margin = "0";
      desc.style.fontSize = "12px";
      desc.style.color = "#dbe3f0";
      desc.textContent = strings.adSponsorDesc;
      const track = document.createElement("div");
      track.className = "ad-progress-track";
      const fill = document.createElement("div");
      fill.className = "ad-progress-fill";
      track.appendChild(fill);
      const countdown = document.createElement("div");
      countdown.style.fontFamily = "var(--font-mono)";
      countdown.style.fontSize = "18px";
      countdown.style.fontWeight = "700";
      countdown.textContent = `${strings.adWatching}: ${this.adSecondsLeft}s`;
      const cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.className = "wood-btn mini-text-btn";
      cancelBtn.style.alignSelf = "center";
      cancelBtn.textContent = strings.adCancel;
      cancelBtn.addEventListener("click", () => this.closeModal());
      box.appendChild(title);
      box.appendChild(desc);
      box.appendChild(track);
      box.appendChild(countdown);
      box.appendChild(cancelBtn);
      this.modalBody.appendChild(box);
      this.modalBackdrop.classList.remove("hidden");
      this.adTimerHandle = window.setInterval(() => {
        this.adSecondsLeft = Math.max(0, this.adSecondsLeft - 1);
        const pct = (30 - this.adSecondsLeft) / 30 * 100;
        fill.style.width = `${pct}%`;
        countdown.textContent = `${strings.adWatching}: ${this.adSecondsLeft}s`;
        if (this.adSecondsLeft <= 0) {
          if (this.adTimerHandle !== null) {
            window.clearInterval(this.adTimerHandle);
            this.adTimerHandle = null;
          }
          this.closeModal();
          this.actions.onCompleteAd();
        }
      }, 1e3);
    }
    openProfileModal() {
      const snap = this.getSnapshot();
      const strings = t(snap.lang);
      this.activeModal = "profile";
      this.modalTitle.textContent = strings.profileModalTitle;
      this.modalBody.innerHTML = "";
      const switchLbl = document.createElement("div");
      switchLbl.style.fontWeight = "700";
      switchLbl.textContent = strings.profileSwitchLabel;
      this.modalBody.appendChild(switchLbl);
      const list = document.createElement("div");
      list.className = "booth-grid";
      for (const p of snap.allProfiles) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `booth-tile-btn ${p.id === snap.profile.id ? "selected" : ""}`;
        btn.innerHTML = `<strong>${this.escapeHtml(p.nickname)}</strong><span style="font-size:11px;color:#ffcf70">${p.coins} ${strings.coinsUnit}</span>`;
        btn.addEventListener("click", () => {
          this.actions.onSwitchOrCreateProfile(p.nickname, p.gender, p.id);
          this.closeModal();
        });
        list.appendChild(btn);
      }
      this.modalBody.appendChild(list);
      const createBox = document.createElement("div");
      createBox.className = "note-compose-box";
      const lbl = document.createElement("div");
      lbl.style.fontWeight = "700";
      lbl.textContent = strings.profileCreateTitle;
      const inp = document.createElement("input");
      inp.type = "text";
      inp.maxLength = 12;
      inp.placeholder = strings.nicknamePlaceholder;
      inp.style.background = "#1a120d";
      inp.style.border = "2px solid #593b27";
      inp.style.borderRadius = "6px";
      inp.style.padding = "8px";
      inp.style.color = "#f7eedc";
      inp.style.fontFamily = "var(--font-ui)";
      let chosenGender = snap.profile.gender;
      const gRow = document.createElement("div");
      gRow.style.display = "flex";
      gRow.style.gap = "8px";
      gRow.style.alignItems = "center";
      const btnF = document.createElement("button");
      btnF.type = "button";
      btnF.className = `seg-btn ${chosenGender === "female" ? "active" : ""}`;
      btnF.textContent = strings.female;
      const btnM = document.createElement("button");
      btnM.type = "button";
      btnM.className = `seg-btn ${chosenGender === "male" ? "active" : ""}`;
      btnM.textContent = strings.male;
      btnF.addEventListener("click", () => {
        chosenGender = "female";
        btnF.classList.add("active");
        btnM.classList.remove("active");
      });
      btnM.addEventListener("click", () => {
        chosenGender = "male";
        btnM.classList.add("active");
        btnF.classList.remove("active");
      });
      const saveBtn = document.createElement("button");
      saveBtn.type = "button";
      saveBtn.className = "wood-btn mini-text-btn";
      saveBtn.style.marginLeft = "auto";
      saveBtn.textContent = strings.profileSaveBtn;
      saveBtn.addEventListener("click", () => {
        const nick = inp.value.trim();
        if (!nick) return;
        this.actions.onSwitchOrCreateProfile(nick, chosenGender);
        this.closeModal();
      });
      gRow.appendChild(btnF);
      gRow.appendChild(btnM);
      gRow.appendChild(saveBtn);
      createBox.appendChild(lbl);
      createBox.appendChild(inp);
      createBox.appendChild(gRow);
      this.modalBody.appendChild(createBox);
      this.modalBackdrop.classList.remove("hidden");
    }
    openAuthModal() {
      this.activeModal = "auth";
      const renderBody = () => {
        const snap = this.getSnapshot();
        const strings = t(snap.lang);
        const auth = snap.auth;
        this.modalTitle.textContent = strings.syncModalTitle;
        this.modalBody.innerHTML = "";
        const desc = document.createElement("p");
        desc.style.margin = "0";
        desc.style.color = "#e0d3bc";
        desc.style.lineHeight = "1.45";
        desc.textContent = strings.syncDesc;
        this.modalBody.appendChild(desc);
        const banner = document.createElement("div");
        banner.className = "sync-status-banner";
        const pill = document.createElement("div");
        pill.className = "sync-status-pill";
        let statusLabel = strings.syncStatusUnconfigured;
        let icon = "\u{1F4BE}";
        if (auth.configured) {
          if (auth.state === "synced") {
            statusLabel = strings.syncStatusSynced;
            icon = "\u2601\uFE0F";
          } else if (auth.state === "syncing") {
            statusLabel = strings.syncStatusSyncing;
            icon = "\u{1F504}";
          } else if (auth.state === "error") {
            statusLabel = strings.syncStatusError;
            icon = "\u26A0\uFE0F";
          } else {
            statusLabel = strings.syncStatusSignedOut;
            icon = "\u{1F4BE}";
          }
        }
        pill.textContent = `${icon} ${statusLabel}`;
        banner.appendChild(pill);
        if (auth.userId) {
          const acct = document.createElement("div");
          acct.style.fontSize = "11px";
          acct.style.color = "#cbbda4";
          const providerTag = auth.provider ? auth.provider.toUpperCase() : "AUTH";
          acct.textContent = `${strings.syncAccountLabel}: ${auth.displayEmail || auth.userId.slice(0, 8)} (${providerTag})`;
          banner.appendChild(acct);
        }
        if (auth.lastSyncedAt) {
          const ts = document.createElement("div");
          ts.style.fontSize = "11px";
          ts.style.color = "#cbbda4";
          ts.textContent = `${strings.syncLastUpdated}: ${new Date(auth.lastSyncedAt).toLocaleTimeString()}`;
          banner.appendChild(ts);
        }
        if (auth.errorMsg) {
          const errEl = document.createElement("div");
          errEl.style.fontSize = "11px";
          errEl.style.color = "#ff9c7a";
          errEl.textContent = auth.errorMsg;
          banner.appendChild(errEl);
        }
        this.modalBody.appendChild(banner);
        if (!auth.configured) {
          const hint = document.createElement("div");
          hint.style.padding = "10px 12px";
          hint.style.borderRadius = "8px";
          hint.style.background = "rgba(255, 207, 112, 0.1)";
          hint.style.border = "1px solid rgba(255, 207, 112, 0.45)";
          hint.style.fontSize = "12px";
          hint.style.lineHeight = "1.5";
          hint.style.color = "#f7eedc";
          hint.textContent = strings.syncUnconfiguredHint;
          this.modalBody.appendChild(hint);
          return;
        }
        if (auth.userId) {
          const row = document.createElement("div");
          row.style.display = "grid";
          row.style.gridTemplateColumns = "1fr 1fr";
          row.style.gap = "8px";
          const syncBtn = document.createElement("button");
          syncBtn.type = "button";
          syncBtn.className = "wood-btn mini-text-btn";
          syncBtn.style.padding = "10px";
          syncBtn.textContent = `\u{1F504} ${strings.syncNowBtn}`;
          syncBtn.addEventListener("click", async () => {
            syncBtn.disabled = true;
            await this.actions.onSyncNow();
            if (this.activeModal === "auth") renderBody();
          });
          const signOutBtn = document.createElement("button");
          signOutBtn.type = "button";
          signOutBtn.className = "wood-btn mini-text-btn";
          signOutBtn.style.padding = "10px";
          signOutBtn.textContent = strings.syncSignOutBtn;
          signOutBtn.addEventListener("click", async () => {
            await this.actions.onSignOut();
            if (this.activeModal === "auth") renderBody();
          });
          row.appendChild(syncBtn);
          row.appendChild(signOutBtn);
          this.modalBody.appendChild(row);
          return;
        }
        const googleBtn = document.createElement("button");
        googleBtn.type = "button";
        googleBtn.className = "google-btn";
        googleBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z"/><path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.2C.4 8.2 0 10.1 0 12s.4 3.8 1.2 5.4l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.6l4 3.1c1-2.9 3.7-4.9 6.8-4.9z"/></svg><span>${this.escapeHtml(strings.syncGoogleBtn)}</span>`;
        googleBtn.addEventListener("click", async () => {
          googleBtn.disabled = true;
          const res = await this.actions.onGoogleSignIn();
          if (!res.ok) {
            googleBtn.disabled = false;
            this.showToast(res.error || strings.syncStatusError);
          }
        });
        this.modalBody.appendChild(googleBtn);
        const div = document.createElement("div");
        div.className = "sync-divider";
        div.textContent = strings.syncOrEmail;
        this.modalBody.appendChild(div);
        const emailBox = document.createElement("div");
        emailBox.className = "note-compose-box";
        const emailInput = document.createElement("input");
        emailInput.type = "email";
        emailInput.className = "sync-input";
        emailInput.placeholder = strings.syncEmailPlaceholder;
        const feedback = document.createElement("div");
        feedback.style.fontSize = "11px";
        feedback.style.color = "#ffcf70";
        feedback.style.display = "none";
        const sendBtn = document.createElement("button");
        sendBtn.type = "button";
        sendBtn.className = "wood-btn mini-text-btn";
        sendBtn.textContent = strings.syncSendLinkBtn;
        sendBtn.addEventListener("click", async () => {
          const email = emailInput.value.trim();
          if (!email || !email.includes("@")) {
            feedback.style.display = "block";
            feedback.style.color = "#ff9c7a";
            feedback.textContent = strings.syncInvalidEmail;
            return;
          }
          sendBtn.disabled = true;
          const res = await this.actions.onSendMagicLink(email);
          sendBtn.disabled = false;
          feedback.style.display = "block";
          if (res.ok) {
            feedback.style.color = "#c8f0d4";
            feedback.textContent = strings.syncLinkSent;
          } else {
            feedback.style.color = "#ff9c7a";
            feedback.textContent = res.error || strings.syncStatusError;
          }
        });
        emailBox.appendChild(emailInput);
        emailBox.appendChild(sendBtn);
        emailBox.appendChild(feedback);
        this.modalBody.appendChild(emailBox);
      };
      renderBody();
      this.modalBackdrop.classList.remove("hidden");
    }
    escapeHtml(str) {
      return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }
  };

  // src/main.ts
  var DEFAULT_FOCUS_SECONDS = 30 * 60;
  async function bootstrap() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const persisted = await loadPersistedState();
    const cloudSync = new SupabaseSyncClient();
    await cloudSync.init();
    const getActiveProfile = () => {
      const p = persisted.profiles[persisted.activeProfileId];
      if (p) return p;
      const firstKey = Object.keys(persisted.profiles)[0];
      return persisted.profiles[firstKey];
    };
    if (cloudSync.isSignedIn()) {
      const remote = await cloudSync.pullProfile();
      const prof = getActiveProfile();
      if (remote) {
        const merged = mergeProfileWithCloud(prof, remote);
        persisted.profiles[prof.id] = merged;
        persisted.lang = merged.lang;
        persisted.soundEnabled = merged.soundEnabled;
        savePersistedState(persisted);
      } else {
        prof.updatedAt = prof.updatedAt || Date.now();
        void cloudSync.pushProfile(prof);
      }
    }
    const sound = new SoundManager();
    sound.setEnabled(persisted.soundEnabled);
    let screenState = "title";
    let timerSeconds = DEFAULT_FOCUS_SECONDS;
    let timerRunning = false;
    let timerAccum = 0;
    let paused = false;
    const persistAndSync = (immediate = false) => {
      const prof = getActiveProfile();
      prof.updatedAt = Date.now();
      savePersistedState(persisted);
      if (immediate) {
        void cloudSync.pushProfile(prof);
      } else {
        cloudSync.schedulePush(prof);
      }
    };
    const seedDemoNotes = () => {
      for (const demo of DEMO_CHARACTERS) {
        if (!persisted.boothNotes[demo.homeSeatId] || persisted.boothNotes[demo.homeSeatId].length === 0) {
          persisted.boothNotes[demo.homeSeatId] = demo.initialNotes.map((n, idx) => ({
            id: `seed_${demo.id}_${idx}`,
            author: persisted.lang === "ko" ? n.authorKo : n.authorEn,
            text: persisted.lang === "ko" ? n.textKo : n.textEn,
            color: n.color,
            createdAt: Date.now() - (idx + 1) * 6e4
          }));
        }
      }
    };
    seedDemoNotes();
    const scene = new StudyRoomScene();
    const checkBoothExpiry = (notify = true) => {
      const profile = getActiveProfile();
      if (profile.rentedBoothId && profile.rentedUntil && Date.now() >= profile.rentedUntil) {
        const expiredId = profile.rentedBoothId;
        profile.rentedBoothId = null;
        profile.rentedUntil = null;
        if (profile.preferredSeatId === expiredId) {
          profile.preferredSeatId = "O1";
        }
        const pState = scene.getPlayerState();
        if (pState.seatId === expiredId) {
          if (timerRunning) timerRunning = false;
          scene.setPlayerPose("standing", null);
        }
        persistAndSync(true);
        scene.refreshSeatVisuals();
        ui.syncAll();
        if (notify && screenState === "playing") {
          ui.showToast(t(persisted.lang).rentalExpired);
        }
      }
    };
    const ui = new UIManager(
      {
        onStartGame: (nickname, gender) => {
          sound.unlock();
          sound.play("ui_tap", 0.5);
          const prof = getActiveProfile();
          prof.nickname = nickname;
          prof.gender = gender;
          persisted.soundEnabled = sound.isEnabled();
          persistAndSync(false);
          screenState = "playing";
          scene.syncPlayerProfile(prof.nickname, prof.gender);
          ui.showGameplayHUD();
          ui.syncAll();
          checkBoothExpiry(true);
        },
        onToggleLanguage: () => {
          sound.unlock();
          sound.play("ui_tap", 0.4);
          persisted.lang = persisted.lang === "ko" ? "en" : "ko";
          const prof = getActiveProfile();
          prof.lang = persisted.lang;
          for (const demo of DEMO_CHARACTERS) {
            const curNotes = persisted.boothNotes[demo.homeSeatId] ?? [];
            persisted.boothNotes[demo.homeSeatId] = curNotes.map((note) => {
              if (!note.id.startsWith(`seed_${demo.id}_`)) return note;
              const idx = Number(note.id.split("_").pop());
              const src = demo.initialNotes[idx];
              if (!src) return note;
              return {
                ...note,
                author: persisted.lang === "ko" ? src.authorKo : src.authorEn,
                text: persisted.lang === "ko" ? src.textKo : src.textEn
              };
            });
          }
          persistAndSync(false);
          scene.syncLanguage();
          ui.syncAll();
          if (screenState === "playing") {
            ui.showToast(t(persisted.lang).toastLangSwitched);
          }
        },
        onToggleSound: () => {
          sound.unlock();
          const next = !sound.isEnabled();
          sound.setEnabled(next);
          persisted.soundEnabled = next;
          getActiveProfile().soundEnabled = next;
          persistAndSync(false);
          if (next) sound.play("ui_tap", 0.45);
          ui.syncAll();
        },
        onChangeGender: (gender) => {
          sound.unlock();
          sound.play("ui_tap", 0.45);
          const prof = getActiveProfile();
          prof.gender = gender;
          persistAndSync(false);
          scene.syncPlayerProfile(prof.nickname, prof.gender);
          ui.syncAll();
        },
        onSwitchOrCreateProfile: (nickname, gender, profileId) => {
          sound.unlock();
          sound.play("ui_tap", 0.5);
          if (profileId && persisted.profiles[profileId]) {
            persisted.activeProfileId = profileId;
          } else {
            const newId = `profile_${Date.now()}`;
            persisted.profiles[newId] = createDefaultProfile(newId, nickname, gender, persisted.lang);
            persisted.activeProfileId = newId;
          }
          persistAndSync(true);
          const active = getActiveProfile();
          scene.syncPlayerProfile(active.nickname, active.gender);
          scene.refreshSeatVisuals();
          ui.syncAll();
        },
        onActionStudy: () => {
          sound.unlock();
          sound.play("ui_tap", 0.45);
          checkBoothExpiry(true);
          const prof = getActiveProfile();
          const pState = scene.getPlayerState();
          if (pState.pose === "nap" && pState.seatId) {
            scene.setPlayerPose("seated", pState.seatId);
            ui.showToast(t(persisted.lang).toastSeated);
            ui.syncAll();
            return;
          }
          const canSitIn = (seat) => {
            if (!seat) return false;
            const occ = scene.getSeatOccupant(seat.id);
            if (occ && occ.id !== "player") return false;
            if (seat.kind === "booth") {
              return isBoothRentalActive(prof) && prof.rentedBoothId === seat.id;
            }
            return true;
          };
          const candidates = [
            getSeatById(pState.seatId),
            isBoothRentalActive(prof) ? getSeatById(prof.rentedBoothId) : void 0,
            getSeatById(prof.preferredSeatId),
            SEATS.find((s) => s.kind === "open" && canSitIn(s))
          ];
          const targetSeat = candidates.find(canSitIn) ?? getSeatById("O1");
          if (pState.pose === "away") {
            scene.setPlayerPose("standing", null);
            ui.showToast(t(persisted.lang).toastWalkBack);
          }
          scene.walkPlayerToSeat(targetSeat);
          ui.syncAll();
        },
        onActionNap: () => {
          sound.unlock();
          const pState = scene.getPlayerState();
          if (!pState.seatId || pState.pose === "away" || pState.pose === "walking" || pState.pose === "standing") {
            ui.showToast(t(persisted.lang).toastCannotWhileAway);
            return;
          }
          sound.play("ui_tap", 0.4);
          timerRunning = false;
          scene.setPlayerPose("nap", pState.seatId);
          ui.showToast(t(persisted.lang).toastNapStart);
          ui.syncAll();
        },
        onActionPenClick: () => {
          sound.unlock();
          const pState = scene.getPlayerState();
          if (!pState.seatId || pState.pose === "away" || pState.pose === "walking" || pState.pose === "standing") {
            ui.showToast(t(persisted.lang).toastCannotWhileAway);
            return;
          }
          if (pState.pose === "nap") {
            ui.showToast(t(persisted.lang).toastCannotWhileNap);
            return;
          }
          sound.play("pen_click", 0.7);
          ui.showToast(t(persisted.lang).toastPenClick);
        },
        onActionPageTurn: () => {
          sound.unlock();
          const pState = scene.getPlayerState();
          if (!pState.seatId || pState.pose === "away" || pState.pose === "walking" || pState.pose === "standing") {
            ui.showToast(t(persisted.lang).toastCannotWhileAway);
            return;
          }
          if (pState.pose === "nap") {
            ui.showToast(t(persisted.lang).toastCannotWhileNap);
            return;
          }
          sound.play("page_turn", 0.75);
          ui.showToast(t(persisted.lang).toastPageTurn);
        },
        onActionBathroom: () => {
          sound.unlock();
          sound.play("ui_tap", 0.45);
          const pState = scene.getPlayerState();
          const prof = getActiveProfile();
          const activeBooth = isBoothRentalActive(prof) ? prof.rentedBoothId : null;
          const pref = getSeatById(prof.preferredSeatId);
          const safePrefId = pref && (pref.kind === "open" || pref.id === activeBooth) ? pref.id : null;
          const seatId = pState.seatId || activeBooth || safePrefId || SEATS.find((s) => s.kind === "open" && !scene.getSeatOccupant(s.id))?.id || "O1";
          prof.preferredSeatId = seatId;
          if (timerRunning) {
            timerRunning = false;
          }
          scene.setPlayerPose("away", seatId);
          ui.showToast(t(persisted.lang).toastBathroom);
          ui.syncAll();
        },
        onTimerToggle: () => {
          sound.unlock();
          sound.play("ui_tap", 0.45);
          const pState = scene.getPlayerState();
          if (!timerRunning && (pState.pose !== "seated" || !pState.seatId)) {
            ui.showToast(t(persisted.lang).toastCannotWhileAway);
            return;
          }
          timerRunning = !timerRunning;
          ui.showToast(timerRunning ? t(persisted.lang).toastTimerStarted : t(persisted.lang).toastTimerPaused);
          ui.syncAll();
        },
        onTimerReset: () => {
          sound.unlock();
          sound.play("ui_tap", 0.45);
          timerRunning = false;
          timerSeconds = DEFAULT_FOCUS_SECONDS;
          timerAccum = 0;
          ui.syncAll();
        },
        onZoomIn: () => {
          sound.unlock();
          scene.zoomBy(0.18);
        },
        onZoomOut: () => {
          sound.unlock();
          scene.zoomBy(-0.18);
        },
        onCamReset: () => {
          sound.unlock();
          scene.resetCamera();
        },
        onFullscreen: () => {
          sound.unlock();
          try {
            if (!document.fullscreenElement) {
              document.documentElement.requestFullscreen?.().catch(() => {
              });
            } else {
              document.exitFullscreen?.().catch(() => {
              });
            }
          } catch {
          }
        },
        onRentBooth: (seatId, hours) => {
          sound.unlock();
          checkBoothExpiry(false);
          const strings = t(persisted.lang);
          const prof = getActiveProfile();
          if (isBoothRentalActive(prof) && prof.rentedBoothId !== seatId) {
            ui.showToast(strings.alreadyOwnBooth);
            return false;
          }
          const occ = scene.getSeatOccupant(seatId);
          if (occ && occ.id !== "player") {
            ui.showToast(strings.boothOccupied);
            return false;
          }
          const tier = RENTAL_TIERS.find((r) => r.hours === hours);
          if (!tier) return false;
          if (prof.coins < tier.price) {
            ui.showToast(strings.notEnoughCoins);
            return false;
          }
          prof.coins -= tier.price;
          const baseUntil = isBoothRentalActive(prof) && prof.rentedBoothId === seatId && prof.rentedUntil ? prof.rentedUntil : Date.now();
          prof.rentedBoothId = seatId;
          prof.rentedUntil = baseUntil + hours * 3600 * 1e3;
          prof.preferredSeatId = seatId;
          scene.evictDemoFromSeat(seatId);
          persistAndSync(true);
          sound.play("wood_chime", 0.7);
          const seat = getSeatById(seatId);
          if (seat) {
            scene.walkPlayerToSeat(seat);
            scene.focusOnSeat(seatId);
          }
          scene.refreshSeatVisuals();
          ui.showToast(strings.rentSuccess);
          ui.syncAll();
          return true;
        },
        onAddNote: (seatId, text, color) => {
          sound.unlock();
          const strings = t(persisted.lang);
          const clean = text.trim().slice(0, 40);
          if (!clean) {
            ui.showToast(strings.noteNeedText);
            return false;
          }
          const existing = persisted.boothNotes[seatId] ?? [];
          if (existing.length >= 8) {
            ui.showToast(strings.noteLimitReached);
            return false;
          }
          const prof = getActiveProfile();
          const note = {
            id: `note_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            author: prof.nickname,
            text: clean,
            color,
            createdAt: Date.now()
          };
          persisted.boothNotes[seatId] = [...existing, note];
          savePersistedState(persisted);
          sound.play("page_turn", 0.55);
          scene.refreshSeatVisuals();
          ui.showToast(strings.noteAdded);
          return true;
        },
        onCompleteAd: () => {
          sound.unlock();
          const strings = t(persisted.lang);
          const prof = getActiveProfile();
          const today = todayDateStr();
          if (prof.adDate !== today) {
            prof.adDate = today;
            prof.adCountToday = 0;
          }
          if (prof.adCountToday >= 5) {
            ui.showToast(strings.adQuotaEmpty);
            return;
          }
          prof.adCountToday += 1;
          prof.coins += 10;
          persistAndSync(true);
          sound.play("wood_chime", 0.7);
          sound.play("coin_roll", 0.65);
          ui.playCoinRollAnimation(10);
          ui.showToast(strings.adRewardSuccess);
          ui.syncAll();
        },
        onFocusSeat: (seatId) => {
          scene.focusOnSeat(seatId);
        },
        onGoogleSignIn: () => cloudSync.signInWithGoogle(),
        onSendMagicLink: (email) => cloudSync.sendMagicLink(email),
        onSyncNow: async () => {
          const prof = getActiveProfile();
          const remote = await cloudSync.pullProfile();
          if (remote) {
            const merged = mergeProfileWithCloud(prof, remote);
            persisted.profiles[prof.id] = merged;
            persisted.lang = merged.lang;
            persisted.soundEnabled = merged.soundEnabled;
            sound.setEnabled(merged.soundEnabled);
            savePersistedState(persisted);
            if ((prof.updatedAt ?? 0) > (remote.updated_at ?? 0)) {
              await cloudSync.pushProfile(merged);
            }
            scene.syncPlayerProfile(merged.nickname, merged.gender);
            scene.syncLanguage();
            scene.refreshSeatVisuals();
            ui.initTitleFromProfile(merged);
          } else if (cloudSync.isSignedIn()) {
            await cloudSync.pushProfile(prof);
          }
          ui.syncAll();
          if (cloudSync.getSnapshot().state === "synced") {
            ui.showToast(t(persisted.lang).syncDoneToast);
          }
        },
        onSignOut: async () => {
          await cloudSync.signOut();
          ui.syncAll();
          ui.showToast(t(persisted.lang).syncSignedOutToast);
        }
      },
      () => {
        const prof = getActiveProfile();
        const pState = scene.getPlayerState();
        return {
          profile: prof,
          allProfiles: Object.values(persisted.profiles),
          lang: persisted.lang,
          soundEnabled: sound.isEnabled(),
          pose: pState.pose,
          seatId: pState.seatId,
          timerSeconds,
          timerRunning,
          notesBySeat: persisted.boothNotes,
          auth: cloudSync.getSnapshot(),
          seatOccupantName: (seatId) => {
            const occ = scene.getSeatOccupant(seatId);
            if (!occ) return null;
            const strings = t(persisted.lang);
            const status = occ.pose === "nap" ? strings.napping : occ.pose === "away" ? strings.away : strings.studying;
            return {
              name: `${occ.name} (${status})`,
              status,
              isDemo: occ.id !== "player",
              isPlayer: occ.id === "player"
            };
          }
        };
      }
    );
    cloudSync.subscribe(() => {
      ui.syncAll();
    });
    scene.setCallbacks({
      getLang: () => persisted.lang,
      getPlayerInfo: () => {
        const p = getActiveProfile();
        return {
          nickname: p.nickname,
          gender: p.gender,
          rentedBoothId: p.rentedBoothId,
          rentedUntil: p.rentedUntil,
          preferredSeatId: p.preferredSeatId
        };
      },
      getNotesBySeat: () => persisted.boothNotes,
      canInteractWorld: () => screenState === "playing" && ui.getActiveModal() === null,
      onSeatTapped: (seat) => {
        sound.unlock();
        sound.play("ui_tap", 0.4);
        const prof = getActiveProfile();
        if (seat.kind === "open" || isBoothRentalActive(prof) && prof.rentedBoothId === seat.id) {
          prof.preferredSeatId = seat.id;
          persistAndSync(false);
        }
      },
      onFloorWalkStarted: () => {
        sound.unlock();
        if (timerRunning) {
          timerRunning = false;
          ui.showToast(t(persisted.lang).toastTimerPaused);
        }
        ui.syncAll();
      },
      onPlayerArrivedAtSeat: (seat) => {
        const prof = getActiveProfile();
        if (seat.kind === "open" || isBoothRentalActive(prof) && prof.rentedBoothId === seat.id) {
          prof.preferredSeatId = seat.id;
          persistAndSync(false);
        }
        ui.showToast(t(persisted.lang).toastSeated);
        ui.syncAll();
      },
      onFootstep: () => {
        sound.play("footstep", 0.35);
      },
      onSeatOccupiedTap: (seat) => {
        sound.unlock();
        sound.play("ui_tap", 0.45);
        ui.showToast(t(persisted.lang).toastSeatTaken);
        ui.openBoothInspector(seat.id);
      },
      onNoteClusterTap: (seat) => {
        sound.unlock();
        sound.play("ui_tap", 0.45);
        ui.openBoothInspector(seat.id);
      },
      onPrivateBoothBlocked: (seat, reason) => {
        sound.unlock();
        sound.play("ui_tap", 0.4);
        const strings = t(persisted.lang);
        if (reason === "occupied") {
          ui.showToast(strings.toastPrivateBoothOccupied);
        } else if (reason === "already_rented_other") {
          ui.showToast(strings.toastPrivateBoothAlreadyOther);
        } else {
          ui.showToast(strings.toastPrivateBoothNeedRent);
          ui.openRentModal(seat.id);
        }
      }
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "phaser-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#1b2230",
      pixelArt: true,
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.CENTER_BOTH
      },
      scene: [scene]
    });
    ui.initTitleFromProfile(getActiveProfile());
    ui.syncAll();
    const tickSimulation = (dtSec) => {
      if (paused) return;
      checkBoothExpiry(true);
      if (timerRunning && screenState === "playing") {
        const pState = scene.getPlayerState();
        if (pState.pose !== "seated") {
          timerRunning = false;
          ui.syncAll();
        } else {
          timerAccum += dtSec;
          while (timerAccum >= 1) {
            timerAccum -= 1;
            if (timerSeconds > 0) {
              timerSeconds -= 1;
            }
            if (timerSeconds === 0) {
              timerRunning = false;
              sound.play("wood_chime", 0.75);
              ui.showToast(t(persisted.lang).toastTimerDone);
              break;
            }
          }
          ui.syncAll();
        }
      }
    };
    let lastMs = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.25, (now - lastMs) / 1e3);
      lastMs = now;
      tickSimulation(dt);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    registerAutoSave(() => persisted);
    window.game = {
      get state() {
        const prof = getActiveProfile();
        const pState = scene.getPlayerState();
        return {
          screen: screenState,
          score: prof.coins,
          lives: 1,
          player: {
            nickname: prof.nickname,
            gender: prof.gender,
            pose: pState.pose,
            gridX: pState.gridX,
            gridY: pState.gridY,
            seatId: pState.seatId,
            rentedBoothId: isBoothRentalActive(prof) ? prof.rentedBoothId : null,
            rentedUntil: isBoothRentalActive(prof) ? prof.rentedUntil : null,
            coins: prof.coins,
            lang: persisted.lang
          },
          timerSeconds,
          timerRunning,
          activeModal: ui.getActiveModal(),
          cloudSync: cloudSync.getSnapshot(),
          demoCharacters: scene.getDemoSummary()
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          scene.stepSimulation(dt);
          tickSimulation(dt);
        }
      },
      pause() {
        paused = true;
      },
      resume() {
        paused = false;
      }
    };
    void game;
  }
  bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWtrY29ucy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvaGVhcC9saWIvaGVhcC5qcyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2hlYXAvaW5kZXguanMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9wYXRoZmluZGluZy9zcmMvY29yZS9Ob2RlLmpzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvcGF0aGZpbmRpbmcvc3JjL2NvcmUvRGlhZ29uYWxNb3ZlbWVudC5qcyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL3BhdGhmaW5kaW5nL3NyYy9jb3JlL0dyaWQuanMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9wYXRoZmluZGluZy9zcmMvY29yZS9VdGlsLmpzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvcGF0aGZpbmRpbmcvc3JjL2NvcmUvSGV1cmlzdGljLmpzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvcGF0aGZpbmRpbmcvc3JjL2ZpbmRlcnMvQVN0YXJGaW5kZXIuanMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9wYXRoZmluZGluZy9zcmMvZmluZGVycy9CZXN0Rmlyc3RGaW5kZXIuanMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9wYXRoZmluZGluZy9zcmMvZmluZGVycy9CcmVhZHRoRmlyc3RGaW5kZXIuanMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9wYXRoZmluZGluZy9zcmMvZmluZGVycy9EaWprc3RyYUZpbmRlci5qcyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL3BhdGhmaW5kaW5nL3NyYy9maW5kZXJzL0JpQVN0YXJGaW5kZXIuanMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9wYXRoZmluZGluZy9zcmMvZmluZGVycy9CaUJlc3RGaXJzdEZpbmRlci5qcyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL3BhdGhmaW5kaW5nL3NyYy9maW5kZXJzL0JpQnJlYWR0aEZpcnN0RmluZGVyLmpzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvcGF0aGZpbmRpbmcvc3JjL2ZpbmRlcnMvQmlEaWprc3RyYUZpbmRlci5qcyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL3BhdGhmaW5kaW5nL3NyYy9maW5kZXJzL0lEQVN0YXJGaW5kZXIuanMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9wYXRoZmluZGluZy9zcmMvZmluZGVycy9KdW1wUG9pbnRGaW5kZXJCYXNlLmpzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvcGF0aGZpbmRpbmcvc3JjL2ZpbmRlcnMvSlBGTmV2ZXJNb3ZlRGlhZ29uYWxseS5qcyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL3BhdGhmaW5kaW5nL3NyYy9maW5kZXJzL0pQRkFsd2F5c01vdmVEaWFnb25hbGx5LmpzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvcGF0aGZpbmRpbmcvc3JjL2ZpbmRlcnMvSlBGTW92ZURpYWdvbmFsbHlJZk5vT2JzdGFjbGVzLmpzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvcGF0aGZpbmRpbmcvc3JjL2ZpbmRlcnMvSlBGTW92ZURpYWdvbmFsbHlJZkF0TW9zdE9uZU9ic3RhY2xlLmpzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvcGF0aGZpbmRpbmcvc3JjL2ZpbmRlcnMvSnVtcFBvaW50RmluZGVyLmpzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvcGF0aGZpbmRpbmcvc3JjL1BhdGhGaW5kaW5nLmpzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvcGF0aGZpbmRpbmcvaW5kZXguanMiLCAiLi4vc3JjL21haW4udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9pMThuLnRzIiwgIi4uL3NyYy9wbGF0Zm9ybS50cyIsICIuLi9zcmMvcm9vbURhdGEudHMiLCAiLi4vc3JjL3NjZW5lcy9TdHVkeVJvb21TY2VuZS50cyIsICIuLi9zcmMvcGF0aGZpbmRpbmcudHMiLCAiLi4vc3JjL3N1cGFiYXNlLnRzIiwgIi4uL3NyYy91aU1hbmFnZXIudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiLy8gR2VuZXJhdGVkIGJ5IENvZmZlZVNjcmlwdCAxLjguMFxuKGZ1bmN0aW9uKCkge1xuICB2YXIgSGVhcCwgZGVmYXVsdENtcCwgZmxvb3IsIGhlYXBpZnksIGhlYXBwb3AsIGhlYXBwdXNoLCBoZWFwcHVzaHBvcCwgaGVhcHJlcGxhY2UsIGluc29ydCwgbWluLCBubGFyZ2VzdCwgbnNtYWxsZXN0LCB1cGRhdGVJdGVtLCBfc2lmdGRvd24sIF9zaWZ0dXA7XG5cbiAgZmxvb3IgPSBNYXRoLmZsb29yLCBtaW4gPSBNYXRoLm1pbjtcblxuXG4gIC8qXG4gIERlZmF1bHQgY29tcGFyaXNvbiBmdW5jdGlvbiB0byBiZSB1c2VkXG4gICAqL1xuXG4gIGRlZmF1bHRDbXAgPSBmdW5jdGlvbih4LCB5KSB7XG4gICAgaWYgKHggPCB5KSB7XG4gICAgICByZXR1cm4gLTE7XG4gICAgfVxuICAgIGlmICh4ID4geSkge1xuICAgICAgcmV0dXJuIDE7XG4gICAgfVxuICAgIHJldHVybiAwO1xuICB9O1xuXG5cbiAgLypcbiAgSW5zZXJ0IGl0ZW0geCBpbiBsaXN0IGEsIGFuZCBrZWVwIGl0IHNvcnRlZCBhc3N1bWluZyBhIGlzIHNvcnRlZC5cbiAgXG4gIElmIHggaXMgYWxyZWFkeSBpbiBhLCBpbnNlcnQgaXQgdG8gdGhlIHJpZ2h0IG9mIHRoZSByaWdodG1vc3QgeC5cbiAgXG4gIE9wdGlvbmFsIGFyZ3MgbG8gKGRlZmF1bHQgMCkgYW5kIGhpIChkZWZhdWx0IGEubGVuZ3RoKSBib3VuZCB0aGUgc2xpY2VcbiAgb2YgYSB0byBiZSBzZWFyY2hlZC5cbiAgICovXG5cbiAgaW5zb3J0ID0gZnVuY3Rpb24oYSwgeCwgbG8sIGhpLCBjbXApIHtcbiAgICB2YXIgbWlkO1xuICAgIGlmIChsbyA9PSBudWxsKSB7XG4gICAgICBsbyA9IDA7XG4gICAgfVxuICAgIGlmIChjbXAgPT0gbnVsbCkge1xuICAgICAgY21wID0gZGVmYXVsdENtcDtcbiAgICB9XG4gICAgaWYgKGxvIDwgMCkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdsbyBtdXN0IGJlIG5vbi1uZWdhdGl2ZScpO1xuICAgIH1cbiAgICBpZiAoaGkgPT0gbnVsbCkge1xuICAgICAgaGkgPSBhLmxlbmd0aDtcbiAgICB9XG4gICAgd2hpbGUgKGxvIDwgaGkpIHtcbiAgICAgIG1pZCA9IGZsb29yKChsbyArIGhpKSAvIDIpO1xuICAgICAgaWYgKGNtcCh4LCBhW21pZF0pIDwgMCkge1xuICAgICAgICBoaSA9IG1pZDtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGxvID0gbWlkICsgMTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIChbXS5zcGxpY2UuYXBwbHkoYSwgW2xvLCBsbyAtIGxvXS5jb25jYXQoeCkpLCB4KTtcbiAgfTtcblxuXG4gIC8qXG4gIFB1c2ggaXRlbSBvbnRvIGhlYXAsIG1haW50YWluaW5nIHRoZSBoZWFwIGludmFyaWFudC5cbiAgICovXG5cbiAgaGVhcHB1c2ggPSBmdW5jdGlvbihhcnJheSwgaXRlbSwgY21wKSB7XG4gICAgaWYgKGNtcCA9PSBudWxsKSB7XG4gICAgICBjbXAgPSBkZWZhdWx0Q21wO1xuICAgIH1cbiAgICBhcnJheS5wdXNoKGl0ZW0pO1xuICAgIHJldHVybiBfc2lmdGRvd24oYXJyYXksIDAsIGFycmF5Lmxlbmd0aCAtIDEsIGNtcCk7XG4gIH07XG5cblxuICAvKlxuICBQb3AgdGhlIHNtYWxsZXN0IGl0ZW0gb2ZmIHRoZSBoZWFwLCBtYWludGFpbmluZyB0aGUgaGVhcCBpbnZhcmlhbnQuXG4gICAqL1xuXG4gIGhlYXBwb3AgPSBmdW5jdGlvbihhcnJheSwgY21wKSB7XG4gICAgdmFyIGxhc3RlbHQsIHJldHVybml0ZW07XG4gICAgaWYgKGNtcCA9PSBudWxsKSB7XG4gICAgICBjbXAgPSBkZWZhdWx0Q21wO1xuICAgIH1cbiAgICBsYXN0ZWx0ID0gYXJyYXkucG9wKCk7XG4gICAgaWYgKGFycmF5Lmxlbmd0aCkge1xuICAgICAgcmV0dXJuaXRlbSA9IGFycmF5WzBdO1xuICAgICAgYXJyYXlbMF0gPSBsYXN0ZWx0O1xuICAgICAgX3NpZnR1cChhcnJheSwgMCwgY21wKTtcbiAgICB9IGVsc2Uge1xuICAgICAgcmV0dXJuaXRlbSA9IGxhc3RlbHQ7XG4gICAgfVxuICAgIHJldHVybiByZXR1cm5pdGVtO1xuICB9O1xuXG5cbiAgLypcbiAgUG9wIGFuZCByZXR1cm4gdGhlIGN1cnJlbnQgc21hbGxlc3QgdmFsdWUsIGFuZCBhZGQgdGhlIG5ldyBpdGVtLlxuICBcbiAgVGhpcyBpcyBtb3JlIGVmZmljaWVudCB0aGFuIGhlYXBwb3AoKSBmb2xsb3dlZCBieSBoZWFwcHVzaCgpLCBhbmQgY2FuIGJlXG4gIG1vcmUgYXBwcm9wcmlhdGUgd2hlbiB1c2luZyBhIGZpeGVkIHNpemUgaGVhcC4gTm90ZSB0aGF0IHRoZSB2YWx1ZVxuICByZXR1cm5lZCBtYXkgYmUgbGFyZ2VyIHRoYW4gaXRlbSEgVGhhdCBjb25zdHJhaW5zIHJlYXNvbmFibGUgdXNlIG9mXG4gIHRoaXMgcm91dGluZSB1bmxlc3Mgd3JpdHRlbiBhcyBwYXJ0IG9mIGEgY29uZGl0aW9uYWwgcmVwbGFjZW1lbnQ6XG4gICAgICBpZiBpdGVtID4gYXJyYXlbMF1cbiAgICAgICAgaXRlbSA9IGhlYXByZXBsYWNlKGFycmF5LCBpdGVtKVxuICAgKi9cblxuICBoZWFwcmVwbGFjZSA9IGZ1bmN0aW9uKGFycmF5LCBpdGVtLCBjbXApIHtcbiAgICB2YXIgcmV0dXJuaXRlbTtcbiAgICBpZiAoY21wID09IG51bGwpIHtcbiAgICAgIGNtcCA9IGRlZmF1bHRDbXA7XG4gICAgfVxuICAgIHJldHVybml0ZW0gPSBhcnJheVswXTtcbiAgICBhcnJheVswXSA9IGl0ZW07XG4gICAgX3NpZnR1cChhcnJheSwgMCwgY21wKTtcbiAgICByZXR1cm4gcmV0dXJuaXRlbTtcbiAgfTtcblxuXG4gIC8qXG4gIEZhc3QgdmVyc2lvbiBvZiBhIGhlYXBwdXNoIGZvbGxvd2VkIGJ5IGEgaGVhcHBvcC5cbiAgICovXG5cbiAgaGVhcHB1c2hwb3AgPSBmdW5jdGlvbihhcnJheSwgaXRlbSwgY21wKSB7XG4gICAgdmFyIF9yZWY7XG4gICAgaWYgKGNtcCA9PSBudWxsKSB7XG4gICAgICBjbXAgPSBkZWZhdWx0Q21wO1xuICAgIH1cbiAgICBpZiAoYXJyYXkubGVuZ3RoICYmIGNtcChhcnJheVswXSwgaXRlbSkgPCAwKSB7XG4gICAgICBfcmVmID0gW2FycmF5WzBdLCBpdGVtXSwgaXRlbSA9IF9yZWZbMF0sIGFycmF5WzBdID0gX3JlZlsxXTtcbiAgICAgIF9zaWZ0dXAoYXJyYXksIDAsIGNtcCk7XG4gICAgfVxuICAgIHJldHVybiBpdGVtO1xuICB9O1xuXG5cbiAgLypcbiAgVHJhbnNmb3JtIGxpc3QgaW50byBhIGhlYXAsIGluLXBsYWNlLCBpbiBPKGFycmF5Lmxlbmd0aCkgdGltZS5cbiAgICovXG5cbiAgaGVhcGlmeSA9IGZ1bmN0aW9uKGFycmF5LCBjbXApIHtcbiAgICB2YXIgaSwgX2ksIF9qLCBfbGVuLCBfcmVmLCBfcmVmMSwgX3Jlc3VsdHMsIF9yZXN1bHRzMTtcbiAgICBpZiAoY21wID09IG51bGwpIHtcbiAgICAgIGNtcCA9IGRlZmF1bHRDbXA7XG4gICAgfVxuICAgIF9yZWYxID0gKGZ1bmN0aW9uKCkge1xuICAgICAgX3Jlc3VsdHMxID0gW107XG4gICAgICBmb3IgKHZhciBfaiA9IDAsIF9yZWYgPSBmbG9vcihhcnJheS5sZW5ndGggLyAyKTsgMCA8PSBfcmVmID8gX2ogPCBfcmVmIDogX2ogPiBfcmVmOyAwIDw9IF9yZWYgPyBfaisrIDogX2otLSl7IF9yZXN1bHRzMS5wdXNoKF9qKTsgfVxuICAgICAgcmV0dXJuIF9yZXN1bHRzMTtcbiAgICB9KS5hcHBseSh0aGlzKS5yZXZlcnNlKCk7XG4gICAgX3Jlc3VsdHMgPSBbXTtcbiAgICBmb3IgKF9pID0gMCwgX2xlbiA9IF9yZWYxLmxlbmd0aDsgX2kgPCBfbGVuOyBfaSsrKSB7XG4gICAgICBpID0gX3JlZjFbX2ldO1xuICAgICAgX3Jlc3VsdHMucHVzaChfc2lmdHVwKGFycmF5LCBpLCBjbXApKTtcbiAgICB9XG4gICAgcmV0dXJuIF9yZXN1bHRzO1xuICB9O1xuXG5cbiAgLypcbiAgVXBkYXRlIHRoZSBwb3NpdGlvbiBvZiB0aGUgZ2l2ZW4gaXRlbSBpbiB0aGUgaGVhcC5cbiAgVGhpcyBmdW5jdGlvbiBzaG91bGQgYmUgY2FsbGVkIGV2ZXJ5IHRpbWUgdGhlIGl0ZW0gaXMgYmVpbmcgbW9kaWZpZWQuXG4gICAqL1xuXG4gIHVwZGF0ZUl0ZW0gPSBmdW5jdGlvbihhcnJheSwgaXRlbSwgY21wKSB7XG4gICAgdmFyIHBvcztcbiAgICBpZiAoY21wID09IG51bGwpIHtcbiAgICAgIGNtcCA9IGRlZmF1bHRDbXA7XG4gICAgfVxuICAgIHBvcyA9IGFycmF5LmluZGV4T2YoaXRlbSk7XG4gICAgaWYgKHBvcyA9PT0gLTEpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgX3NpZnRkb3duKGFycmF5LCAwLCBwb3MsIGNtcCk7XG4gICAgcmV0dXJuIF9zaWZ0dXAoYXJyYXksIHBvcywgY21wKTtcbiAgfTtcblxuXG4gIC8qXG4gIEZpbmQgdGhlIG4gbGFyZ2VzdCBlbGVtZW50cyBpbiBhIGRhdGFzZXQuXG4gICAqL1xuXG4gIG5sYXJnZXN0ID0gZnVuY3Rpb24oYXJyYXksIG4sIGNtcCkge1xuICAgIHZhciBlbGVtLCByZXN1bHQsIF9pLCBfbGVuLCBfcmVmO1xuICAgIGlmIChjbXAgPT0gbnVsbCkge1xuICAgICAgY21wID0gZGVmYXVsdENtcDtcbiAgICB9XG4gICAgcmVzdWx0ID0gYXJyYXkuc2xpY2UoMCwgbik7XG4gICAgaWYgKCFyZXN1bHQubGVuZ3RoKSB7XG4gICAgICByZXR1cm4gcmVzdWx0O1xuICAgIH1cbiAgICBoZWFwaWZ5KHJlc3VsdCwgY21wKTtcbiAgICBfcmVmID0gYXJyYXkuc2xpY2Uobik7XG4gICAgZm9yIChfaSA9IDAsIF9sZW4gPSBfcmVmLmxlbmd0aDsgX2kgPCBfbGVuOyBfaSsrKSB7XG4gICAgICBlbGVtID0gX3JlZltfaV07XG4gICAgICBoZWFwcHVzaHBvcChyZXN1bHQsIGVsZW0sIGNtcCk7XG4gICAgfVxuICAgIHJldHVybiByZXN1bHQuc29ydChjbXApLnJldmVyc2UoKTtcbiAgfTtcblxuXG4gIC8qXG4gIEZpbmQgdGhlIG4gc21hbGxlc3QgZWxlbWVudHMgaW4gYSBkYXRhc2V0LlxuICAgKi9cblxuICBuc21hbGxlc3QgPSBmdW5jdGlvbihhcnJheSwgbiwgY21wKSB7XG4gICAgdmFyIGVsZW0sIGksIGxvcywgcmVzdWx0LCBfaSwgX2osIF9sZW4sIF9yZWYsIF9yZWYxLCBfcmVzdWx0cztcbiAgICBpZiAoY21wID09IG51bGwpIHtcbiAgICAgIGNtcCA9IGRlZmF1bHRDbXA7XG4gICAgfVxuICAgIGlmIChuICogMTAgPD0gYXJyYXkubGVuZ3RoKSB7XG4gICAgICByZXN1bHQgPSBhcnJheS5zbGljZSgwLCBuKS5zb3J0KGNtcCk7XG4gICAgICBpZiAoIXJlc3VsdC5sZW5ndGgpIHtcbiAgICAgICAgcmV0dXJuIHJlc3VsdDtcbiAgICAgIH1cbiAgICAgIGxvcyA9IHJlc3VsdFtyZXN1bHQubGVuZ3RoIC0gMV07XG4gICAgICBfcmVmID0gYXJyYXkuc2xpY2Uobik7XG4gICAgICBmb3IgKF9pID0gMCwgX2xlbiA9IF9yZWYubGVuZ3RoOyBfaSA8IF9sZW47IF9pKyspIHtcbiAgICAgICAgZWxlbSA9IF9yZWZbX2ldO1xuICAgICAgICBpZiAoY21wKGVsZW0sIGxvcykgPCAwKSB7XG4gICAgICAgICAgaW5zb3J0KHJlc3VsdCwgZWxlbSwgMCwgbnVsbCwgY21wKTtcbiAgICAgICAgICByZXN1bHQucG9wKCk7XG4gICAgICAgICAgbG9zID0gcmVzdWx0W3Jlc3VsdC5sZW5ndGggLSAxXTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgcmV0dXJuIHJlc3VsdDtcbiAgICB9XG4gICAgaGVhcGlmeShhcnJheSwgY21wKTtcbiAgICBfcmVzdWx0cyA9IFtdO1xuICAgIGZvciAoaSA9IF9qID0gMCwgX3JlZjEgPSBtaW4obiwgYXJyYXkubGVuZ3RoKTsgMCA8PSBfcmVmMSA/IF9qIDwgX3JlZjEgOiBfaiA+IF9yZWYxOyBpID0gMCA8PSBfcmVmMSA/ICsrX2ogOiAtLV9qKSB7XG4gICAgICBfcmVzdWx0cy5wdXNoKGhlYXBwb3AoYXJyYXksIGNtcCkpO1xuICAgIH1cbiAgICByZXR1cm4gX3Jlc3VsdHM7XG4gIH07XG5cbiAgX3NpZnRkb3duID0gZnVuY3Rpb24oYXJyYXksIHN0YXJ0cG9zLCBwb3MsIGNtcCkge1xuICAgIHZhciBuZXdpdGVtLCBwYXJlbnQsIHBhcmVudHBvcztcbiAgICBpZiAoY21wID09IG51bGwpIHtcbiAgICAgIGNtcCA9IGRlZmF1bHRDbXA7XG4gICAgfVxuICAgIG5ld2l0ZW0gPSBhcnJheVtwb3NdO1xuICAgIHdoaWxlIChwb3MgPiBzdGFydHBvcykge1xuICAgICAgcGFyZW50cG9zID0gKHBvcyAtIDEpID4+IDE7XG4gICAgICBwYXJlbnQgPSBhcnJheVtwYXJlbnRwb3NdO1xuICAgICAgaWYgKGNtcChuZXdpdGVtLCBwYXJlbnQpIDwgMCkge1xuICAgICAgICBhcnJheVtwb3NdID0gcGFyZW50O1xuICAgICAgICBwb3MgPSBwYXJlbnRwb3M7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgYnJlYWs7XG4gICAgfVxuICAgIHJldHVybiBhcnJheVtwb3NdID0gbmV3aXRlbTtcbiAgfTtcblxuICBfc2lmdHVwID0gZnVuY3Rpb24oYXJyYXksIHBvcywgY21wKSB7XG4gICAgdmFyIGNoaWxkcG9zLCBlbmRwb3MsIG5ld2l0ZW0sIHJpZ2h0cG9zLCBzdGFydHBvcztcbiAgICBpZiAoY21wID09IG51bGwpIHtcbiAgICAgIGNtcCA9IGRlZmF1bHRDbXA7XG4gICAgfVxuICAgIGVuZHBvcyA9IGFycmF5Lmxlbmd0aDtcbiAgICBzdGFydHBvcyA9IHBvcztcbiAgICBuZXdpdGVtID0gYXJyYXlbcG9zXTtcbiAgICBjaGlsZHBvcyA9IDIgKiBwb3MgKyAxO1xuICAgIHdoaWxlIChjaGlsZHBvcyA8IGVuZHBvcykge1xuICAgICAgcmlnaHRwb3MgPSBjaGlsZHBvcyArIDE7XG4gICAgICBpZiAocmlnaHRwb3MgPCBlbmRwb3MgJiYgIShjbXAoYXJyYXlbY2hpbGRwb3NdLCBhcnJheVtyaWdodHBvc10pIDwgMCkpIHtcbiAgICAgICAgY2hpbGRwb3MgPSByaWdodHBvcztcbiAgICAgIH1cbiAgICAgIGFycmF5W3Bvc10gPSBhcnJheVtjaGlsZHBvc107XG4gICAgICBwb3MgPSBjaGlsZHBvcztcbiAgICAgIGNoaWxkcG9zID0gMiAqIHBvcyArIDE7XG4gICAgfVxuICAgIGFycmF5W3Bvc10gPSBuZXdpdGVtO1xuICAgIHJldHVybiBfc2lmdGRvd24oYXJyYXksIHN0YXJ0cG9zLCBwb3MsIGNtcCk7XG4gIH07XG5cbiAgSGVhcCA9IChmdW5jdGlvbigpIHtcbiAgICBIZWFwLnB1c2ggPSBoZWFwcHVzaDtcblxuICAgIEhlYXAucG9wID0gaGVhcHBvcDtcblxuICAgIEhlYXAucmVwbGFjZSA9IGhlYXByZXBsYWNlO1xuXG4gICAgSGVhcC5wdXNocG9wID0gaGVhcHB1c2hwb3A7XG5cbiAgICBIZWFwLmhlYXBpZnkgPSBoZWFwaWZ5O1xuXG4gICAgSGVhcC51cGRhdGVJdGVtID0gdXBkYXRlSXRlbTtcblxuICAgIEhlYXAubmxhcmdlc3QgPSBubGFyZ2VzdDtcblxuICAgIEhlYXAubnNtYWxsZXN0ID0gbnNtYWxsZXN0O1xuXG4gICAgZnVuY3Rpb24gSGVhcChjbXApIHtcbiAgICAgIHRoaXMuY21wID0gY21wICE9IG51bGwgPyBjbXAgOiBkZWZhdWx0Q21wO1xuICAgICAgdGhpcy5ub2RlcyA9IFtdO1xuICAgIH1cblxuICAgIEhlYXAucHJvdG90eXBlLnB1c2ggPSBmdW5jdGlvbih4KSB7XG4gICAgICByZXR1cm4gaGVhcHB1c2godGhpcy5ub2RlcywgeCwgdGhpcy5jbXApO1xuICAgIH07XG5cbiAgICBIZWFwLnByb3RvdHlwZS5wb3AgPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiBoZWFwcG9wKHRoaXMubm9kZXMsIHRoaXMuY21wKTtcbiAgICB9O1xuXG4gICAgSGVhcC5wcm90b3R5cGUucGVlayA9IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIHRoaXMubm9kZXNbMF07XG4gICAgfTtcblxuICAgIEhlYXAucHJvdG90eXBlLmNvbnRhaW5zID0gZnVuY3Rpb24oeCkge1xuICAgICAgcmV0dXJuIHRoaXMubm9kZXMuaW5kZXhPZih4KSAhPT0gLTE7XG4gICAgfTtcblxuICAgIEhlYXAucHJvdG90eXBlLnJlcGxhY2UgPSBmdW5jdGlvbih4KSB7XG4gICAgICByZXR1cm4gaGVhcHJlcGxhY2UodGhpcy5ub2RlcywgeCwgdGhpcy5jbXApO1xuICAgIH07XG5cbiAgICBIZWFwLnByb3RvdHlwZS5wdXNocG9wID0gZnVuY3Rpb24oeCkge1xuICAgICAgcmV0dXJuIGhlYXBwdXNocG9wKHRoaXMubm9kZXMsIHgsIHRoaXMuY21wKTtcbiAgICB9O1xuXG4gICAgSGVhcC5wcm90b3R5cGUuaGVhcGlmeSA9IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIGhlYXBpZnkodGhpcy5ub2RlcywgdGhpcy5jbXApO1xuICAgIH07XG5cbiAgICBIZWFwLnByb3RvdHlwZS51cGRhdGVJdGVtID0gZnVuY3Rpb24oeCkge1xuICAgICAgcmV0dXJuIHVwZGF0ZUl0ZW0odGhpcy5ub2RlcywgeCwgdGhpcy5jbXApO1xuICAgIH07XG5cbiAgICBIZWFwLnByb3RvdHlwZS5jbGVhciA9IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIHRoaXMubm9kZXMgPSBbXTtcbiAgICB9O1xuXG4gICAgSGVhcC5wcm90b3R5cGUuZW1wdHkgPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiB0aGlzLm5vZGVzLmxlbmd0aCA9PT0gMDtcbiAgICB9O1xuXG4gICAgSGVhcC5wcm90b3R5cGUuc2l6ZSA9IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIHRoaXMubm9kZXMubGVuZ3RoO1xuICAgIH07XG5cbiAgICBIZWFwLnByb3RvdHlwZS5jbG9uZSA9IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIGhlYXA7XG4gICAgICBoZWFwID0gbmV3IEhlYXAoKTtcbiAgICAgIGhlYXAubm9kZXMgPSB0aGlzLm5vZGVzLnNsaWNlKDApO1xuICAgICAgcmV0dXJuIGhlYXA7XG4gICAgfTtcblxuICAgIEhlYXAucHJvdG90eXBlLnRvQXJyYXkgPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiB0aGlzLm5vZGVzLnNsaWNlKDApO1xuICAgIH07XG5cbiAgICBIZWFwLnByb3RvdHlwZS5pbnNlcnQgPSBIZWFwLnByb3RvdHlwZS5wdXNoO1xuXG4gICAgSGVhcC5wcm90b3R5cGUudG9wID0gSGVhcC5wcm90b3R5cGUucGVlaztcblxuICAgIEhlYXAucHJvdG90eXBlLmZyb250ID0gSGVhcC5wcm90b3R5cGUucGVlaztcblxuICAgIEhlYXAucHJvdG90eXBlLmhhcyA9IEhlYXAucHJvdG90eXBlLmNvbnRhaW5zO1xuXG4gICAgSGVhcC5wcm90b3R5cGUuY29weSA9IEhlYXAucHJvdG90eXBlLmNsb25lO1xuXG4gICAgcmV0dXJuIEhlYXA7XG5cbiAgfSkoKTtcblxuICBpZiAodHlwZW9mIG1vZHVsZSAhPT0gXCJ1bmRlZmluZWRcIiAmJiBtb2R1bGUgIT09IG51bGwgPyBtb2R1bGUuZXhwb3J0cyA6IHZvaWQgMCkge1xuICAgIG1vZHVsZS5leHBvcnRzID0gSGVhcDtcbiAgfSBlbHNlIHtcbiAgICB3aW5kb3cuSGVhcCA9IEhlYXA7XG4gIH1cblxufSkuY2FsbCh0aGlzKTtcbiIsICJtb2R1bGUuZXhwb3J0cyA9IHJlcXVpcmUoJy4vbGliL2hlYXAnKTtcbiIsICIvKipcclxuICogQSBub2RlIGluIGdyaWQuIFxyXG4gKiBUaGlzIGNsYXNzIGhvbGRzIHNvbWUgYmFzaWMgaW5mb3JtYXRpb24gYWJvdXQgYSBub2RlIGFuZCBjdXN0b20gXHJcbiAqIGF0dHJpYnV0ZXMgbWF5IGJlIGFkZGVkLCBkZXBlbmRpbmcgb24gdGhlIGFsZ29yaXRobXMnIG5lZWRzLlxyXG4gKiBAY29uc3RydWN0b3JcclxuICogQHBhcmFtIHtudW1iZXJ9IHggLSBUaGUgeCBjb29yZGluYXRlIG9mIHRoZSBub2RlIG9uIHRoZSBncmlkLlxyXG4gKiBAcGFyYW0ge251bWJlcn0geSAtIFRoZSB5IGNvb3JkaW5hdGUgb2YgdGhlIG5vZGUgb24gdGhlIGdyaWQuXHJcbiAqIEBwYXJhbSB7Ym9vbGVhbn0gW3dhbGthYmxlXSAtIFdoZXRoZXIgdGhpcyBub2RlIGlzIHdhbGthYmxlLlxyXG4gKi9cclxuZnVuY3Rpb24gTm9kZSh4LCB5LCB3YWxrYWJsZSkge1xyXG4gICAgLyoqXHJcbiAgICAgKiBUaGUgeCBjb29yZGluYXRlIG9mIHRoZSBub2RlIG9uIHRoZSBncmlkLlxyXG4gICAgICogQHR5cGUgbnVtYmVyXHJcbiAgICAgKi9cclxuICAgIHRoaXMueCA9IHg7XHJcbiAgICAvKipcclxuICAgICAqIFRoZSB5IGNvb3JkaW5hdGUgb2YgdGhlIG5vZGUgb24gdGhlIGdyaWQuXHJcbiAgICAgKiBAdHlwZSBudW1iZXJcclxuICAgICAqL1xyXG4gICAgdGhpcy55ID0geTtcclxuICAgIC8qKlxyXG4gICAgICogV2hldGhlciB0aGlzIG5vZGUgY2FuIGJlIHdhbGtlZCB0aHJvdWdoLlxyXG4gICAgICogQHR5cGUgYm9vbGVhblxyXG4gICAgICovXHJcbiAgICB0aGlzLndhbGthYmxlID0gKHdhbGthYmxlID09PSB1bmRlZmluZWQgPyB0cnVlIDogd2Fsa2FibGUpO1xyXG59XHJcblxyXG5tb2R1bGUuZXhwb3J0cyA9IE5vZGU7XHJcbiIsICJ2YXIgRGlhZ29uYWxNb3ZlbWVudCA9IHtcclxuICAgIEFsd2F5czogMSxcclxuICAgIE5ldmVyOiAyLFxyXG4gICAgSWZBdE1vc3RPbmVPYnN0YWNsZTogMyxcclxuICAgIE9ubHlXaGVuTm9PYnN0YWNsZXM6IDRcclxufTtcclxuXHJcbm1vZHVsZS5leHBvcnRzID0gRGlhZ29uYWxNb3ZlbWVudDsiLCAidmFyIE5vZGUgPSByZXF1aXJlKCcuL05vZGUnKTtcclxudmFyIERpYWdvbmFsTW92ZW1lbnQgPSByZXF1aXJlKCcuL0RpYWdvbmFsTW92ZW1lbnQnKTtcclxuXHJcbi8qKlxyXG4gKiBUaGUgR3JpZCBjbGFzcywgd2hpY2ggc2VydmVzIGFzIHRoZSBlbmNhcHN1bGF0aW9uIG9mIHRoZSBsYXlvdXQgb2YgdGhlIG5vZGVzLlxyXG4gKiBAY29uc3RydWN0b3JcclxuICogQHBhcmFtIHtudW1iZXJ8QXJyYXk8QXJyYXk8KG51bWJlcnxib29sZWFuKT4+fSB3aWR0aF9vcl9tYXRyaXggTnVtYmVyIG9mIGNvbHVtbnMgb2YgdGhlIGdyaWQsIG9yIG1hdHJpeFxyXG4gKiBAcGFyYW0ge251bWJlcn0gaGVpZ2h0IE51bWJlciBvZiByb3dzIG9mIHRoZSBncmlkLlxyXG4gKiBAcGFyYW0ge0FycmF5PEFycmF5PChudW1iZXJ8Ym9vbGVhbik+Pn0gW21hdHJpeF0gLSBBIDAtMSBtYXRyaXhcclxuICogICAgIHJlcHJlc2VudGluZyB0aGUgd2Fsa2FibGUgc3RhdHVzIG9mIHRoZSBub2RlcygwIG9yIGZhbHNlIGZvciB3YWxrYWJsZSkuXHJcbiAqICAgICBJZiB0aGUgbWF0cml4IGlzIG5vdCBzdXBwbGllZCwgYWxsIHRoZSBub2RlcyB3aWxsIGJlIHdhbGthYmxlLiAgKi9cclxuZnVuY3Rpb24gR3JpZCh3aWR0aF9vcl9tYXRyaXgsIGhlaWdodCwgbWF0cml4KSB7XHJcbiAgICB2YXIgd2lkdGg7XHJcblxyXG4gICAgaWYgKHR5cGVvZiB3aWR0aF9vcl9tYXRyaXggIT09ICdvYmplY3QnKSB7XHJcbiAgICAgICAgd2lkdGggPSB3aWR0aF9vcl9tYXRyaXg7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICAgIGhlaWdodCA9IHdpZHRoX29yX21hdHJpeC5sZW5ndGg7XHJcbiAgICAgICAgd2lkdGggPSB3aWR0aF9vcl9tYXRyaXhbMF0ubGVuZ3RoO1xyXG4gICAgICAgIG1hdHJpeCA9IHdpZHRoX29yX21hdHJpeDtcclxuICAgIH1cclxuXHJcbiAgICAvKipcclxuICAgICAqIFRoZSBudW1iZXIgb2YgY29sdW1ucyBvZiB0aGUgZ3JpZC5cclxuICAgICAqIEB0eXBlIG51bWJlclxyXG4gICAgICovXHJcbiAgICB0aGlzLndpZHRoID0gd2lkdGg7XHJcbiAgICAvKipcclxuICAgICAqIFRoZSBudW1iZXIgb2Ygcm93cyBvZiB0aGUgZ3JpZC5cclxuICAgICAqIEB0eXBlIG51bWJlclxyXG4gICAgICovXHJcbiAgICB0aGlzLmhlaWdodCA9IGhlaWdodDtcclxuXHJcbiAgICAvKipcclxuICAgICAqIEEgMkQgYXJyYXkgb2Ygbm9kZXMuXHJcbiAgICAgKi9cclxuICAgIHRoaXMubm9kZXMgPSB0aGlzLl9idWlsZE5vZGVzKHdpZHRoLCBoZWlnaHQsIG1hdHJpeCk7XHJcbn1cclxuXHJcbi8qKlxyXG4gKiBCdWlsZCBhbmQgcmV0dXJuIHRoZSBub2Rlcy5cclxuICogQHByaXZhdGVcclxuICogQHBhcmFtIHtudW1iZXJ9IHdpZHRoXHJcbiAqIEBwYXJhbSB7bnVtYmVyfSBoZWlnaHRcclxuICogQHBhcmFtIHtBcnJheTxBcnJheTxudW1iZXJ8Ym9vbGVhbj4+fSBbbWF0cml4XSAtIEEgMC0xIG1hdHJpeCByZXByZXNlbnRpbmdcclxuICogICAgIHRoZSB3YWxrYWJsZSBzdGF0dXMgb2YgdGhlIG5vZGVzLlxyXG4gKiBAc2VlIEdyaWRcclxuICovXHJcbkdyaWQucHJvdG90eXBlLl9idWlsZE5vZGVzID0gZnVuY3Rpb24od2lkdGgsIGhlaWdodCwgbWF0cml4KSB7XHJcbiAgICB2YXIgaSwgaixcclxuICAgICAgICBub2RlcyA9IG5ldyBBcnJheShoZWlnaHQpO1xyXG5cclxuICAgIGZvciAoaSA9IDA7IGkgPCBoZWlnaHQ7ICsraSkge1xyXG4gICAgICAgIG5vZGVzW2ldID0gbmV3IEFycmF5KHdpZHRoKTtcclxuICAgICAgICBmb3IgKGogPSAwOyBqIDwgd2lkdGg7ICsraikge1xyXG4gICAgICAgICAgICBub2Rlc1tpXVtqXSA9IG5ldyBOb2RlKGosIGkpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcblxyXG4gICAgaWYgKG1hdHJpeCA9PT0gdW5kZWZpbmVkKSB7XHJcbiAgICAgICAgcmV0dXJuIG5vZGVzO1xyXG4gICAgfVxyXG5cclxuICAgIGlmIChtYXRyaXgubGVuZ3RoICE9PSBoZWlnaHQgfHwgbWF0cml4WzBdLmxlbmd0aCAhPT0gd2lkdGgpIHtcclxuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ01hdHJpeCBzaXplIGRvZXMgbm90IGZpdCcpO1xyXG4gICAgfVxyXG5cclxuICAgIGZvciAoaSA9IDA7IGkgPCBoZWlnaHQ7ICsraSkge1xyXG4gICAgICAgIGZvciAoaiA9IDA7IGogPCB3aWR0aDsgKytqKSB7XHJcbiAgICAgICAgICAgIGlmIChtYXRyaXhbaV1bal0pIHtcclxuICAgICAgICAgICAgICAgIC8vIDAsIGZhbHNlLCBudWxsIHdpbGwgYmUgd2Fsa2FibGVcclxuICAgICAgICAgICAgICAgIC8vIHdoaWxlIG90aGVycyB3aWxsIGJlIHVuLXdhbGthYmxlXHJcbiAgICAgICAgICAgICAgICBub2Rlc1tpXVtqXS53YWxrYWJsZSA9IGZhbHNlO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHJldHVybiBub2RlcztcclxufTtcclxuXHJcblxyXG5HcmlkLnByb3RvdHlwZS5nZXROb2RlQXQgPSBmdW5jdGlvbih4LCB5KSB7XHJcbiAgICByZXR1cm4gdGhpcy5ub2Rlc1t5XVt4XTtcclxufTtcclxuXHJcblxyXG4vKipcclxuICogRGV0ZXJtaW5lIHdoZXRoZXIgdGhlIG5vZGUgYXQgdGhlIGdpdmVuIHBvc2l0aW9uIGlzIHdhbGthYmxlLlxyXG4gKiAoQWxzbyByZXR1cm5zIGZhbHNlIGlmIHRoZSBwb3NpdGlvbiBpcyBvdXRzaWRlIHRoZSBncmlkLilcclxuICogQHBhcmFtIHtudW1iZXJ9IHggLSBUaGUgeCBjb29yZGluYXRlIG9mIHRoZSBub2RlLlxyXG4gKiBAcGFyYW0ge251bWJlcn0geSAtIFRoZSB5IGNvb3JkaW5hdGUgb2YgdGhlIG5vZGUuXHJcbiAqIEByZXR1cm4ge2Jvb2xlYW59IC0gVGhlIHdhbGthYmlsaXR5IG9mIHRoZSBub2RlLlxyXG4gKi9cclxuR3JpZC5wcm90b3R5cGUuaXNXYWxrYWJsZUF0ID0gZnVuY3Rpb24oeCwgeSkge1xyXG4gICAgcmV0dXJuIHRoaXMuaXNJbnNpZGUoeCwgeSkgJiYgdGhpcy5ub2Rlc1t5XVt4XS53YWxrYWJsZTtcclxufTtcclxuXHJcblxyXG4vKipcclxuICogRGV0ZXJtaW5lIHdoZXRoZXIgdGhlIHBvc2l0aW9uIGlzIGluc2lkZSB0aGUgZ3JpZC5cclxuICogWFhYOiBgZ3JpZC5pc0luc2lkZSh4LCB5KWAgaXMgd2llcmQgdG8gcmVhZC5cclxuICogSXQgc2hvdWxkIGJlIGAoeCwgeSkgaXMgaW5zaWRlIGdyaWRgLCBidXQgSSBmYWlsZWQgdG8gZmluZCBhIGJldHRlclxyXG4gKiBuYW1lIGZvciB0aGlzIG1ldGhvZC5cclxuICogQHBhcmFtIHtudW1iZXJ9IHhcclxuICogQHBhcmFtIHtudW1iZXJ9IHlcclxuICogQHJldHVybiB7Ym9vbGVhbn1cclxuICovXHJcbkdyaWQucHJvdG90eXBlLmlzSW5zaWRlID0gZnVuY3Rpb24oeCwgeSkge1xyXG4gICAgcmV0dXJuICh4ID49IDAgJiYgeCA8IHRoaXMud2lkdGgpICYmICh5ID49IDAgJiYgeSA8IHRoaXMuaGVpZ2h0KTtcclxufTtcclxuXHJcblxyXG4vKipcclxuICogU2V0IHdoZXRoZXIgdGhlIG5vZGUgb24gdGhlIGdpdmVuIHBvc2l0aW9uIGlzIHdhbGthYmxlLlxyXG4gKiBOT1RFOiB0aHJvd3MgZXhjZXB0aW9uIGlmIHRoZSBjb29yZGluYXRlIGlzIG5vdCBpbnNpZGUgdGhlIGdyaWQuXHJcbiAqIEBwYXJhbSB7bnVtYmVyfSB4IC0gVGhlIHggY29vcmRpbmF0ZSBvZiB0aGUgbm9kZS5cclxuICogQHBhcmFtIHtudW1iZXJ9IHkgLSBUaGUgeSBjb29yZGluYXRlIG9mIHRoZSBub2RlLlxyXG4gKiBAcGFyYW0ge2Jvb2xlYW59IHdhbGthYmxlIC0gV2hldGhlciB0aGUgcG9zaXRpb24gaXMgd2Fsa2FibGUuXHJcbiAqL1xyXG5HcmlkLnByb3RvdHlwZS5zZXRXYWxrYWJsZUF0ID0gZnVuY3Rpb24oeCwgeSwgd2Fsa2FibGUpIHtcclxuICAgIHRoaXMubm9kZXNbeV1beF0ud2Fsa2FibGUgPSB3YWxrYWJsZTtcclxufTtcclxuXHJcblxyXG4vKipcclxuICogR2V0IHRoZSBuZWlnaGJvcnMgb2YgdGhlIGdpdmVuIG5vZGUuXHJcbiAqXHJcbiAqICAgICBvZmZzZXRzICAgICAgZGlhZ29uYWxPZmZzZXRzOlxyXG4gKiAgKy0tLSstLS0rLS0tKyAgICArLS0tKy0tLSstLS0rXHJcbiAqICB8ICAgfCAwIHwgICB8ICAgIHwgMCB8ICAgfCAxIHxcclxuICogICstLS0rLS0tKy0tLSsgICAgKy0tLSstLS0rLS0tK1xyXG4gKiAgfCAzIHwgICB8IDEgfCAgICB8ICAgfCAgIHwgICB8XHJcbiAqICArLS0tKy0tLSstLS0rICAgICstLS0rLS0tKy0tLStcclxuICogIHwgICB8IDIgfCAgIHwgICAgfCAzIHwgICB8IDIgfFxyXG4gKiAgKy0tLSstLS0rLS0tKyAgICArLS0tKy0tLSstLS0rXHJcbiAqXHJcbiAqICBXaGVuIGFsbG93RGlhZ29uYWwgaXMgdHJ1ZSwgaWYgb2Zmc2V0c1tpXSBpcyB2YWxpZCwgdGhlblxyXG4gKiAgZGlhZ29uYWxPZmZzZXRzW2ldIGFuZFxyXG4gKiAgZGlhZ29uYWxPZmZzZXRzWyhpICsgMSkgJSA0XSBpcyB2YWxpZC5cclxuICogQHBhcmFtIHtOb2RlfSBub2RlXHJcbiAqIEBwYXJhbSB7RGlhZ29uYWxNb3ZlbWVudH0gZGlhZ29uYWxNb3ZlbWVudFxyXG4gKi9cclxuR3JpZC5wcm90b3R5cGUuZ2V0TmVpZ2hib3JzID0gZnVuY3Rpb24obm9kZSwgZGlhZ29uYWxNb3ZlbWVudCkge1xyXG4gICAgdmFyIHggPSBub2RlLngsXHJcbiAgICAgICAgeSA9IG5vZGUueSxcclxuICAgICAgICBuZWlnaGJvcnMgPSBbXSxcclxuICAgICAgICBzMCA9IGZhbHNlLCBkMCA9IGZhbHNlLFxyXG4gICAgICAgIHMxID0gZmFsc2UsIGQxID0gZmFsc2UsXHJcbiAgICAgICAgczIgPSBmYWxzZSwgZDIgPSBmYWxzZSxcclxuICAgICAgICBzMyA9IGZhbHNlLCBkMyA9IGZhbHNlLFxyXG4gICAgICAgIG5vZGVzID0gdGhpcy5ub2RlcztcclxuXHJcbiAgICAvLyBcdTIxOTFcclxuICAgIGlmICh0aGlzLmlzV2Fsa2FibGVBdCh4LCB5IC0gMSkpIHtcclxuICAgICAgICBuZWlnaGJvcnMucHVzaChub2Rlc1t5IC0gMV1beF0pO1xyXG4gICAgICAgIHMwID0gdHJ1ZTtcclxuICAgIH1cclxuICAgIC8vIFx1MjE5MlxyXG4gICAgaWYgKHRoaXMuaXNXYWxrYWJsZUF0KHggKyAxLCB5KSkge1xyXG4gICAgICAgIG5laWdoYm9ycy5wdXNoKG5vZGVzW3ldW3ggKyAxXSk7XHJcbiAgICAgICAgczEgPSB0cnVlO1xyXG4gICAgfVxyXG4gICAgLy8gXHUyMTkzXHJcbiAgICBpZiAodGhpcy5pc1dhbGthYmxlQXQoeCwgeSArIDEpKSB7XHJcbiAgICAgICAgbmVpZ2hib3JzLnB1c2gobm9kZXNbeSArIDFdW3hdKTtcclxuICAgICAgICBzMiA9IHRydWU7XHJcbiAgICB9XHJcbiAgICAvLyBcdTIxOTBcclxuICAgIGlmICh0aGlzLmlzV2Fsa2FibGVBdCh4IC0gMSwgeSkpIHtcclxuICAgICAgICBuZWlnaGJvcnMucHVzaChub2Rlc1t5XVt4IC0gMV0pO1xyXG4gICAgICAgIHMzID0gdHJ1ZTtcclxuICAgIH1cclxuXHJcbiAgICBpZiAoZGlhZ29uYWxNb3ZlbWVudCA9PT0gRGlhZ29uYWxNb3ZlbWVudC5OZXZlcikge1xyXG4gICAgICAgIHJldHVybiBuZWlnaGJvcnM7XHJcbiAgICB9XHJcblxyXG4gICAgaWYgKGRpYWdvbmFsTW92ZW1lbnQgPT09IERpYWdvbmFsTW92ZW1lbnQuT25seVdoZW5Ob09ic3RhY2xlcykge1xyXG4gICAgICAgIGQwID0gczMgJiYgczA7XHJcbiAgICAgICAgZDEgPSBzMCAmJiBzMTtcclxuICAgICAgICBkMiA9IHMxICYmIHMyO1xyXG4gICAgICAgIGQzID0gczIgJiYgczM7XHJcbiAgICB9IGVsc2UgaWYgKGRpYWdvbmFsTW92ZW1lbnQgPT09IERpYWdvbmFsTW92ZW1lbnQuSWZBdE1vc3RPbmVPYnN0YWNsZSkge1xyXG4gICAgICAgIGQwID0gczMgfHwgczA7XHJcbiAgICAgICAgZDEgPSBzMCB8fCBzMTtcclxuICAgICAgICBkMiA9IHMxIHx8IHMyO1xyXG4gICAgICAgIGQzID0gczIgfHwgczM7XHJcbiAgICB9IGVsc2UgaWYgKGRpYWdvbmFsTW92ZW1lbnQgPT09IERpYWdvbmFsTW92ZW1lbnQuQWx3YXlzKSB7XHJcbiAgICAgICAgZDAgPSB0cnVlO1xyXG4gICAgICAgIGQxID0gdHJ1ZTtcclxuICAgICAgICBkMiA9IHRydWU7XHJcbiAgICAgICAgZDMgPSB0cnVlO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ0luY29ycmVjdCB2YWx1ZSBvZiBkaWFnb25hbE1vdmVtZW50Jyk7XHJcbiAgICB9XHJcblxyXG4gICAgLy8gXHUyMTk2XHJcbiAgICBpZiAoZDAgJiYgdGhpcy5pc1dhbGthYmxlQXQoeCAtIDEsIHkgLSAxKSkge1xyXG4gICAgICAgIG5laWdoYm9ycy5wdXNoKG5vZGVzW3kgLSAxXVt4IC0gMV0pO1xyXG4gICAgfVxyXG4gICAgLy8gXHUyMTk3XHJcbiAgICBpZiAoZDEgJiYgdGhpcy5pc1dhbGthYmxlQXQoeCArIDEsIHkgLSAxKSkge1xyXG4gICAgICAgIG5laWdoYm9ycy5wdXNoKG5vZGVzW3kgLSAxXVt4ICsgMV0pO1xyXG4gICAgfVxyXG4gICAgLy8gXHUyMTk4XHJcbiAgICBpZiAoZDIgJiYgdGhpcy5pc1dhbGthYmxlQXQoeCArIDEsIHkgKyAxKSkge1xyXG4gICAgICAgIG5laWdoYm9ycy5wdXNoKG5vZGVzW3kgKyAxXVt4ICsgMV0pO1xyXG4gICAgfVxyXG4gICAgLy8gXHUyMTk5XHJcbiAgICBpZiAoZDMgJiYgdGhpcy5pc1dhbGthYmxlQXQoeCAtIDEsIHkgKyAxKSkge1xyXG4gICAgICAgIG5laWdoYm9ycy5wdXNoKG5vZGVzW3kgKyAxXVt4IC0gMV0pO1xyXG4gICAgfVxyXG5cclxuICAgIHJldHVybiBuZWlnaGJvcnM7XHJcbn07XHJcblxyXG5cclxuLyoqXHJcbiAqIEdldCBhIGNsb25lIG9mIHRoaXMgZ3JpZC5cclxuICogQHJldHVybiB7R3JpZH0gQ2xvbmVkIGdyaWQuXHJcbiAqL1xyXG5HcmlkLnByb3RvdHlwZS5jbG9uZSA9IGZ1bmN0aW9uKCkge1xyXG4gICAgdmFyIGksIGosXHJcblxyXG4gICAgICAgIHdpZHRoID0gdGhpcy53aWR0aCxcclxuICAgICAgICBoZWlnaHQgPSB0aGlzLmhlaWdodCxcclxuICAgICAgICB0aGlzTm9kZXMgPSB0aGlzLm5vZGVzLFxyXG5cclxuICAgICAgICBuZXdHcmlkID0gbmV3IEdyaWQod2lkdGgsIGhlaWdodCksXHJcbiAgICAgICAgbmV3Tm9kZXMgPSBuZXcgQXJyYXkoaGVpZ2h0KTtcclxuXHJcbiAgICBmb3IgKGkgPSAwOyBpIDwgaGVpZ2h0OyArK2kpIHtcclxuICAgICAgICBuZXdOb2Rlc1tpXSA9IG5ldyBBcnJheSh3aWR0aCk7XHJcbiAgICAgICAgZm9yIChqID0gMDsgaiA8IHdpZHRoOyArK2opIHtcclxuICAgICAgICAgICAgbmV3Tm9kZXNbaV1bal0gPSBuZXcgTm9kZShqLCBpLCB0aGlzTm9kZXNbaV1bal0ud2Fsa2FibGUpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBuZXdHcmlkLm5vZGVzID0gbmV3Tm9kZXM7XHJcblxyXG4gICAgcmV0dXJuIG5ld0dyaWQ7XHJcbn07XHJcblxyXG5tb2R1bGUuZXhwb3J0cyA9IEdyaWQ7XHJcbiIsICIvKipcclxuICogQmFja3RyYWNlIGFjY29yZGluZyB0byB0aGUgcGFyZW50IHJlY29yZHMgYW5kIHJldHVybiB0aGUgcGF0aC5cclxuICogKGluY2x1ZGluZyBib3RoIHN0YXJ0IGFuZCBlbmQgbm9kZXMpXHJcbiAqIEBwYXJhbSB7Tm9kZX0gbm9kZSBFbmQgbm9kZVxyXG4gKiBAcmV0dXJuIHtBcnJheTxBcnJheTxudW1iZXI+Pn0gdGhlIHBhdGhcclxuICovXHJcbmZ1bmN0aW9uIGJhY2t0cmFjZShub2RlKSB7XHJcbiAgICB2YXIgcGF0aCA9IFtbbm9kZS54LCBub2RlLnldXTtcclxuICAgIHdoaWxlIChub2RlLnBhcmVudCkge1xyXG4gICAgICAgIG5vZGUgPSBub2RlLnBhcmVudDtcclxuICAgICAgICBwYXRoLnB1c2goW25vZGUueCwgbm9kZS55XSk7XHJcbiAgICB9XHJcbiAgICByZXR1cm4gcGF0aC5yZXZlcnNlKCk7XHJcbn1cclxuZXhwb3J0cy5iYWNrdHJhY2UgPSBiYWNrdHJhY2U7XHJcblxyXG4vKipcclxuICogQmFja3RyYWNlIGZyb20gc3RhcnQgYW5kIGVuZCBub2RlLCBhbmQgcmV0dXJuIHRoZSBwYXRoLlxyXG4gKiAoaW5jbHVkaW5nIGJvdGggc3RhcnQgYW5kIGVuZCBub2RlcylcclxuICogQHBhcmFtIHtOb2RlfVxyXG4gKiBAcGFyYW0ge05vZGV9XHJcbiAqL1xyXG5mdW5jdGlvbiBiaUJhY2t0cmFjZShub2RlQSwgbm9kZUIpIHtcclxuICAgIHZhciBwYXRoQSA9IGJhY2t0cmFjZShub2RlQSksXHJcbiAgICAgICAgcGF0aEIgPSBiYWNrdHJhY2Uobm9kZUIpO1xyXG4gICAgcmV0dXJuIHBhdGhBLmNvbmNhdChwYXRoQi5yZXZlcnNlKCkpO1xyXG59XHJcbmV4cG9ydHMuYmlCYWNrdHJhY2UgPSBiaUJhY2t0cmFjZTtcclxuXHJcbi8qKlxyXG4gKiBDb21wdXRlIHRoZSBsZW5ndGggb2YgdGhlIHBhdGguXHJcbiAqIEBwYXJhbSB7QXJyYXk8QXJyYXk8bnVtYmVyPj59IHBhdGggVGhlIHBhdGhcclxuICogQHJldHVybiB7bnVtYmVyfSBUaGUgbGVuZ3RoIG9mIHRoZSBwYXRoXHJcbiAqL1xyXG5mdW5jdGlvbiBwYXRoTGVuZ3RoKHBhdGgpIHtcclxuICAgIHZhciBpLCBzdW0gPSAwLCBhLCBiLCBkeCwgZHk7XHJcbiAgICBmb3IgKGkgPSAxOyBpIDwgcGF0aC5sZW5ndGg7ICsraSkge1xyXG4gICAgICAgIGEgPSBwYXRoW2kgLSAxXTtcclxuICAgICAgICBiID0gcGF0aFtpXTtcclxuICAgICAgICBkeCA9IGFbMF0gLSBiWzBdO1xyXG4gICAgICAgIGR5ID0gYVsxXSAtIGJbMV07XHJcbiAgICAgICAgc3VtICs9IE1hdGguc3FydChkeCAqIGR4ICsgZHkgKiBkeSk7XHJcbiAgICB9XHJcbiAgICByZXR1cm4gc3VtO1xyXG59XHJcbmV4cG9ydHMucGF0aExlbmd0aCA9IHBhdGhMZW5ndGg7XHJcblxyXG5cclxuLyoqXHJcbiAqIEdpdmVuIHRoZSBzdGFydCBhbmQgZW5kIGNvb3JkaW5hdGVzLCByZXR1cm4gYWxsIHRoZSBjb29yZGluYXRlcyBseWluZ1xyXG4gKiBvbiB0aGUgbGluZSBmb3JtZWQgYnkgdGhlc2UgY29vcmRpbmF0ZXMsIGJhc2VkIG9uIEJyZXNlbmhhbSdzIGFsZ29yaXRobS5cclxuICogaHR0cDovL2VuLndpa2lwZWRpYS5vcmcvd2lraS9CcmVzZW5oYW0nc19saW5lX2FsZ29yaXRobSNTaW1wbGlmaWNhdGlvblxyXG4gKiBAcGFyYW0ge251bWJlcn0geDAgU3RhcnQgeCBjb29yZGluYXRlXHJcbiAqIEBwYXJhbSB7bnVtYmVyfSB5MCBTdGFydCB5IGNvb3JkaW5hdGVcclxuICogQHBhcmFtIHtudW1iZXJ9IHgxIEVuZCB4IGNvb3JkaW5hdGVcclxuICogQHBhcmFtIHtudW1iZXJ9IHkxIEVuZCB5IGNvb3JkaW5hdGVcclxuICogQHJldHVybiB7QXJyYXk8QXJyYXk8bnVtYmVyPj59IFRoZSBjb29yZGluYXRlcyBvbiB0aGUgbGluZVxyXG4gKi9cclxuZnVuY3Rpb24gaW50ZXJwb2xhdGUoeDAsIHkwLCB4MSwgeTEpIHtcclxuICAgIHZhciBhYnMgPSBNYXRoLmFicyxcclxuICAgICAgICBsaW5lID0gW10sXHJcbiAgICAgICAgc3gsIHN5LCBkeCwgZHksIGVyciwgZTI7XHJcblxyXG4gICAgZHggPSBhYnMoeDEgLSB4MCk7XHJcbiAgICBkeSA9IGFicyh5MSAtIHkwKTtcclxuXHJcbiAgICBzeCA9ICh4MCA8IHgxKSA/IDEgOiAtMTtcclxuICAgIHN5ID0gKHkwIDwgeTEpID8gMSA6IC0xO1xyXG5cclxuICAgIGVyciA9IGR4IC0gZHk7XHJcblxyXG4gICAgd2hpbGUgKHRydWUpIHtcclxuICAgICAgICBsaW5lLnB1c2goW3gwLCB5MF0pO1xyXG5cclxuICAgICAgICBpZiAoeDAgPT09IHgxICYmIHkwID09PSB5MSkge1xyXG4gICAgICAgICAgICBicmVhaztcclxuICAgICAgICB9XHJcbiAgICAgICAgXHJcbiAgICAgICAgZTIgPSAyICogZXJyO1xyXG4gICAgICAgIGlmIChlMiA+IC1keSkge1xyXG4gICAgICAgICAgICBlcnIgPSBlcnIgLSBkeTtcclxuICAgICAgICAgICAgeDAgPSB4MCArIHN4O1xyXG4gICAgICAgIH1cclxuICAgICAgICBpZiAoZTIgPCBkeCkge1xyXG4gICAgICAgICAgICBlcnIgPSBlcnIgKyBkeDtcclxuICAgICAgICAgICAgeTAgPSB5MCArIHN5O1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICByZXR1cm4gbGluZTtcclxufVxyXG5leHBvcnRzLmludGVycG9sYXRlID0gaW50ZXJwb2xhdGU7XHJcblxyXG5cclxuLyoqXHJcbiAqIEdpdmVuIGEgY29tcHJlc3NlZCBwYXRoLCByZXR1cm4gYSBuZXcgcGF0aCB0aGF0IGhhcyBhbGwgdGhlIHNlZ21lbnRzXHJcbiAqIGluIGl0IGludGVycG9sYXRlZC5cclxuICogQHBhcmFtIHtBcnJheTxBcnJheTxudW1iZXI+Pn0gcGF0aCBUaGUgcGF0aFxyXG4gKiBAcmV0dXJuIHtBcnJheTxBcnJheTxudW1iZXI+Pn0gZXhwYW5kZWQgcGF0aFxyXG4gKi9cclxuZnVuY3Rpb24gZXhwYW5kUGF0aChwYXRoKSB7XHJcbiAgICB2YXIgZXhwYW5kZWQgPSBbXSxcclxuICAgICAgICBsZW4gPSBwYXRoLmxlbmd0aCxcclxuICAgICAgICBjb29yZDAsIGNvb3JkMSxcclxuICAgICAgICBpbnRlcnBvbGF0ZWQsXHJcbiAgICAgICAgaW50ZXJwb2xhdGVkTGVuLFxyXG4gICAgICAgIGksIGo7XHJcblxyXG4gICAgaWYgKGxlbiA8IDIpIHtcclxuICAgICAgICByZXR1cm4gZXhwYW5kZWQ7XHJcbiAgICB9XHJcblxyXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbiAtIDE7ICsraSkge1xyXG4gICAgICAgIGNvb3JkMCA9IHBhdGhbaV07XHJcbiAgICAgICAgY29vcmQxID0gcGF0aFtpICsgMV07XHJcblxyXG4gICAgICAgIGludGVycG9sYXRlZCA9IGludGVycG9sYXRlKGNvb3JkMFswXSwgY29vcmQwWzFdLCBjb29yZDFbMF0sIGNvb3JkMVsxXSk7XHJcbiAgICAgICAgaW50ZXJwb2xhdGVkTGVuID0gaW50ZXJwb2xhdGVkLmxlbmd0aDtcclxuICAgICAgICBmb3IgKGogPSAwOyBqIDwgaW50ZXJwb2xhdGVkTGVuIC0gMTsgKytqKSB7XHJcbiAgICAgICAgICAgIGV4cGFuZGVkLnB1c2goaW50ZXJwb2xhdGVkW2pdKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICBleHBhbmRlZC5wdXNoKHBhdGhbbGVuIC0gMV0pO1xyXG5cclxuICAgIHJldHVybiBleHBhbmRlZDtcclxufVxyXG5leHBvcnRzLmV4cGFuZFBhdGggPSBleHBhbmRQYXRoO1xyXG5cclxuXHJcbi8qKlxyXG4gKiBTbW9vdGhlbiB0aGUgZ2l2ZSBwYXRoLlxyXG4gKiBUaGUgb3JpZ2luYWwgcGF0aCB3aWxsIG5vdCBiZSBtb2RpZmllZDsgYSBuZXcgcGF0aCB3aWxsIGJlIHJldHVybmVkLlxyXG4gKiBAcGFyYW0ge1BGLkdyaWR9IGdyaWRcclxuICogQHBhcmFtIHtBcnJheTxBcnJheTxudW1iZXI+Pn0gcGF0aCBUaGUgcGF0aFxyXG4gKi9cclxuZnVuY3Rpb24gc21vb3RoZW5QYXRoKGdyaWQsIHBhdGgpIHtcclxuICAgIHZhciBsZW4gPSBwYXRoLmxlbmd0aCxcclxuICAgICAgICB4MCA9IHBhdGhbMF1bMF0sICAgICAgICAvLyBwYXRoIHN0YXJ0IHhcclxuICAgICAgICB5MCA9IHBhdGhbMF1bMV0sICAgICAgICAvLyBwYXRoIHN0YXJ0IHlcclxuICAgICAgICB4MSA9IHBhdGhbbGVuIC0gMV1bMF0sICAvLyBwYXRoIGVuZCB4XHJcbiAgICAgICAgeTEgPSBwYXRoW2xlbiAtIDFdWzFdLCAgLy8gcGF0aCBlbmQgeVxyXG4gICAgICAgIHN4LCBzeSwgICAgICAgICAgICAgICAgIC8vIGN1cnJlbnQgc3RhcnQgY29vcmRpbmF0ZVxyXG4gICAgICAgIGV4LCBleSwgICAgICAgICAgICAgICAgIC8vIGN1cnJlbnQgZW5kIGNvb3JkaW5hdGVcclxuICAgICAgICBuZXdQYXRoLFxyXG4gICAgICAgIGksIGosIGNvb3JkLCBsaW5lLCB0ZXN0Q29vcmQsIGJsb2NrZWQ7XHJcblxyXG4gICAgc3ggPSB4MDtcclxuICAgIHN5ID0geTA7XHJcbiAgICBuZXdQYXRoID0gW1tzeCwgc3ldXTtcclxuXHJcbiAgICBmb3IgKGkgPSAyOyBpIDwgbGVuOyArK2kpIHtcclxuICAgICAgICBjb29yZCA9IHBhdGhbaV07XHJcbiAgICAgICAgZXggPSBjb29yZFswXTtcclxuICAgICAgICBleSA9IGNvb3JkWzFdO1xyXG4gICAgICAgIGxpbmUgPSBpbnRlcnBvbGF0ZShzeCwgc3ksIGV4LCBleSk7XHJcblxyXG4gICAgICAgIGJsb2NrZWQgPSBmYWxzZTtcclxuICAgICAgICBmb3IgKGogPSAxOyBqIDwgbGluZS5sZW5ndGg7ICsraikge1xyXG4gICAgICAgICAgICB0ZXN0Q29vcmQgPSBsaW5lW2pdO1xyXG5cclxuICAgICAgICAgICAgaWYgKCFncmlkLmlzV2Fsa2FibGVBdCh0ZXN0Q29vcmRbMF0sIHRlc3RDb29yZFsxXSkpIHtcclxuICAgICAgICAgICAgICAgIGJsb2NrZWQgPSB0cnVlO1xyXG4gICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICAgICAgaWYgKGJsb2NrZWQpIHtcclxuICAgICAgICAgICAgbGFzdFZhbGlkQ29vcmQgPSBwYXRoW2kgLSAxXTtcclxuICAgICAgICAgICAgbmV3UGF0aC5wdXNoKGxhc3RWYWxpZENvb3JkKTtcclxuICAgICAgICAgICAgc3ggPSBsYXN0VmFsaWRDb29yZFswXTtcclxuICAgICAgICAgICAgc3kgPSBsYXN0VmFsaWRDb29yZFsxXTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICBuZXdQYXRoLnB1c2goW3gxLCB5MV0pO1xyXG5cclxuICAgIHJldHVybiBuZXdQYXRoO1xyXG59XHJcbmV4cG9ydHMuc21vb3RoZW5QYXRoID0gc21vb3RoZW5QYXRoO1xyXG5cclxuXHJcbi8qKlxyXG4gKiBDb21wcmVzcyBhIHBhdGgsIHJlbW92ZSByZWR1bmRhbnQgbm9kZXMgd2l0aG91dCBhbHRlcmluZyB0aGUgc2hhcGVcclxuICogVGhlIG9yaWdpbmFsIHBhdGggaXMgbm90IG1vZGlmaWVkXHJcbiAqIEBwYXJhbSB7QXJyYXk8QXJyYXk8bnVtYmVyPj59IHBhdGggVGhlIHBhdGhcclxuICogQHJldHVybiB7QXJyYXk8QXJyYXk8bnVtYmVyPj59IFRoZSBjb21wcmVzc2VkIHBhdGhcclxuICovXHJcbmZ1bmN0aW9uIGNvbXByZXNzUGF0aChwYXRoKSB7XHJcblxyXG4gICAgLy8gbm90aGluZyB0byBjb21wcmVzc1xyXG4gICAgaWYocGF0aC5sZW5ndGggPCAzKSB7XHJcbiAgICAgICAgcmV0dXJuIHBhdGg7XHJcbiAgICB9XHJcblxyXG4gICAgdmFyIGNvbXByZXNzZWQgPSBbXSxcclxuICAgICAgICBzeCA9IHBhdGhbMF1bMF0sIC8vIHN0YXJ0IHhcclxuICAgICAgICBzeSA9IHBhdGhbMF1bMV0sIC8vIHN0YXJ0IHlcclxuICAgICAgICBweCA9IHBhdGhbMV1bMF0sIC8vIHNlY29uZCBwb2ludCB4XHJcbiAgICAgICAgcHkgPSBwYXRoWzFdWzFdLCAvLyBzZWNvbmQgcG9pbnQgeVxyXG4gICAgICAgIGR4ID0gcHggLSBzeCwgLy8gZGlyZWN0aW9uIGJldHdlZW4gdGhlIHR3byBwb2ludHNcclxuICAgICAgICBkeSA9IHB5IC0gc3ksIC8vIGRpcmVjdGlvbiBiZXR3ZWVuIHRoZSB0d28gcG9pbnRzXHJcbiAgICAgICAgbHgsIGx5LFxyXG4gICAgICAgIGxkeCwgbGR5LFxyXG4gICAgICAgIHNxLCBpO1xyXG5cclxuICAgIC8vIG5vcm1hbGl6ZSB0aGUgZGlyZWN0aW9uXHJcbiAgICBzcSA9IE1hdGguc3FydChkeCpkeCArIGR5KmR5KTtcclxuICAgIGR4IC89IHNxO1xyXG4gICAgZHkgLz0gc3E7XHJcblxyXG4gICAgLy8gc3RhcnQgdGhlIG5ldyBwYXRoXHJcbiAgICBjb21wcmVzc2VkLnB1c2goW3N4LHN5XSk7XHJcblxyXG4gICAgZm9yKGkgPSAyOyBpIDwgcGF0aC5sZW5ndGg7IGkrKykge1xyXG5cclxuICAgICAgICAvLyBzdG9yZSB0aGUgbGFzdCBwb2ludFxyXG4gICAgICAgIGx4ID0gcHg7XHJcbiAgICAgICAgbHkgPSBweTtcclxuXHJcbiAgICAgICAgLy8gc3RvcmUgdGhlIGxhc3QgZGlyZWN0aW9uXHJcbiAgICAgICAgbGR4ID0gZHg7XHJcbiAgICAgICAgbGR5ID0gZHk7XHJcblxyXG4gICAgICAgIC8vIG5leHQgcG9pbnRcclxuICAgICAgICBweCA9IHBhdGhbaV1bMF07XHJcbiAgICAgICAgcHkgPSBwYXRoW2ldWzFdO1xyXG5cclxuICAgICAgICAvLyBuZXh0IGRpcmVjdGlvblxyXG4gICAgICAgIGR4ID0gcHggLSBseDtcclxuICAgICAgICBkeSA9IHB5IC0gbHk7XHJcblxyXG4gICAgICAgIC8vIG5vcm1hbGl6ZVxyXG4gICAgICAgIHNxID0gTWF0aC5zcXJ0KGR4KmR4ICsgZHkqZHkpO1xyXG4gICAgICAgIGR4IC89IHNxO1xyXG4gICAgICAgIGR5IC89IHNxO1xyXG5cclxuICAgICAgICAvLyBpZiB0aGUgZGlyZWN0aW9uIGhhcyBjaGFuZ2VkLCBzdG9yZSB0aGUgcG9pbnRcclxuICAgICAgICBpZiAoIGR4ICE9PSBsZHggfHwgZHkgIT09IGxkeSApIHtcclxuICAgICAgICAgICAgY29tcHJlc3NlZC5wdXNoKFtseCxseV0pO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvLyBzdG9yZSB0aGUgbGFzdCBwb2ludFxyXG4gICAgY29tcHJlc3NlZC5wdXNoKFtweCxweV0pO1xyXG5cclxuICAgIHJldHVybiBjb21wcmVzc2VkO1xyXG59XHJcbmV4cG9ydHMuY29tcHJlc3NQYXRoID0gY29tcHJlc3NQYXRoO1xyXG4iLCAiLyoqXHJcbiAqIEBuYW1lc3BhY2UgUEYuSGV1cmlzdGljXHJcbiAqIEBkZXNjcmlwdGlvbiBBIGNvbGxlY3Rpb24gb2YgaGV1cmlzdGljIGZ1bmN0aW9ucy5cclxuICovXHJcbm1vZHVsZS5leHBvcnRzID0ge1xyXG5cclxuICAvKipcclxuICAgKiBNYW5oYXR0YW4gZGlzdGFuY2UuXHJcbiAgICogQHBhcmFtIHtudW1iZXJ9IGR4IC0gRGlmZmVyZW5jZSBpbiB4LlxyXG4gICAqIEBwYXJhbSB7bnVtYmVyfSBkeSAtIERpZmZlcmVuY2UgaW4geS5cclxuICAgKiBAcmV0dXJuIHtudW1iZXJ9IGR4ICsgZHlcclxuICAgKi9cclxuICBtYW5oYXR0YW46IGZ1bmN0aW9uKGR4LCBkeSkge1xyXG4gICAgICByZXR1cm4gZHggKyBkeTtcclxuICB9LFxyXG5cclxuICAvKipcclxuICAgKiBFdWNsaWRlYW4gZGlzdGFuY2UuXHJcbiAgICogQHBhcmFtIHtudW1iZXJ9IGR4IC0gRGlmZmVyZW5jZSBpbiB4LlxyXG4gICAqIEBwYXJhbSB7bnVtYmVyfSBkeSAtIERpZmZlcmVuY2UgaW4geS5cclxuICAgKiBAcmV0dXJuIHtudW1iZXJ9IHNxcnQoZHggKiBkeCArIGR5ICogZHkpXHJcbiAgICovXHJcbiAgZXVjbGlkZWFuOiBmdW5jdGlvbihkeCwgZHkpIHtcclxuICAgICAgcmV0dXJuIE1hdGguc3FydChkeCAqIGR4ICsgZHkgKiBkeSk7XHJcbiAgfSxcclxuXHJcbiAgLyoqXHJcbiAgICogT2N0aWxlIGRpc3RhbmNlLlxyXG4gICAqIEBwYXJhbSB7bnVtYmVyfSBkeCAtIERpZmZlcmVuY2UgaW4geC5cclxuICAgKiBAcGFyYW0ge251bWJlcn0gZHkgLSBEaWZmZXJlbmNlIGluIHkuXHJcbiAgICogQHJldHVybiB7bnVtYmVyfSBzcXJ0KGR4ICogZHggKyBkeSAqIGR5KSBmb3IgZ3JpZHNcclxuICAgKi9cclxuICBvY3RpbGU6IGZ1bmN0aW9uKGR4LCBkeSkge1xyXG4gICAgICB2YXIgRiA9IE1hdGguU1FSVDIgLSAxO1xyXG4gICAgICByZXR1cm4gKGR4IDwgZHkpID8gRiAqIGR4ICsgZHkgOiBGICogZHkgKyBkeDtcclxuICB9LFxyXG5cclxuICAvKipcclxuICAgKiBDaGVieXNoZXYgZGlzdGFuY2UuXHJcbiAgICogQHBhcmFtIHtudW1iZXJ9IGR4IC0gRGlmZmVyZW5jZSBpbiB4LlxyXG4gICAqIEBwYXJhbSB7bnVtYmVyfSBkeSAtIERpZmZlcmVuY2UgaW4geS5cclxuICAgKiBAcmV0dXJuIHtudW1iZXJ9IG1heChkeCwgZHkpXHJcbiAgICovXHJcbiAgY2hlYnlzaGV2OiBmdW5jdGlvbihkeCwgZHkpIHtcclxuICAgICAgcmV0dXJuIE1hdGgubWF4KGR4LCBkeSk7XHJcbiAgfVxyXG5cclxufTtcclxuIiwgInZhciBIZWFwICAgICAgID0gcmVxdWlyZSgnaGVhcCcpO1xyXG52YXIgVXRpbCAgICAgICA9IHJlcXVpcmUoJy4uL2NvcmUvVXRpbCcpO1xyXG52YXIgSGV1cmlzdGljICA9IHJlcXVpcmUoJy4uL2NvcmUvSGV1cmlzdGljJyk7XHJcbnZhciBEaWFnb25hbE1vdmVtZW50ID0gcmVxdWlyZSgnLi4vY29yZS9EaWFnb25hbE1vdmVtZW50Jyk7XHJcblxyXG4vKipcclxuICogQSogcGF0aC1maW5kZXIuIEJhc2VkIHVwb24gaHR0cHM6Ly9naXRodWIuY29tL2Jncmlucy9qYXZhc2NyaXB0LWFzdGFyXHJcbiAqIEBjb25zdHJ1Y3RvclxyXG4gKiBAcGFyYW0ge09iamVjdH0gb3B0XHJcbiAqIEBwYXJhbSB7Ym9vbGVhbn0gb3B0LmFsbG93RGlhZ29uYWwgV2hldGhlciBkaWFnb25hbCBtb3ZlbWVudCBpcyBhbGxvd2VkLlxyXG4gKiAgICAgRGVwcmVjYXRlZCwgdXNlIGRpYWdvbmFsTW92ZW1lbnQgaW5zdGVhZC5cclxuICogQHBhcmFtIHtib29sZWFufSBvcHQuZG9udENyb3NzQ29ybmVycyBEaXNhbGxvdyBkaWFnb25hbCBtb3ZlbWVudCB0b3VjaGluZyBcclxuICogICAgIGJsb2NrIGNvcm5lcnMuIERlcHJlY2F0ZWQsIHVzZSBkaWFnb25hbE1vdmVtZW50IGluc3RlYWQuXHJcbiAqIEBwYXJhbSB7RGlhZ29uYWxNb3ZlbWVudH0gb3B0LmRpYWdvbmFsTW92ZW1lbnQgQWxsb3dlZCBkaWFnb25hbCBtb3ZlbWVudC5cclxuICogQHBhcmFtIHtmdW5jdGlvbn0gb3B0LmhldXJpc3RpYyBIZXVyaXN0aWMgZnVuY3Rpb24gdG8gZXN0aW1hdGUgdGhlIGRpc3RhbmNlXHJcbiAqICAgICAoZGVmYXVsdHMgdG8gbWFuaGF0dGFuKS5cclxuICogQHBhcmFtIHtudW1iZXJ9IG9wdC53ZWlnaHQgV2VpZ2h0IHRvIGFwcGx5IHRvIHRoZSBoZXVyaXN0aWMgdG8gYWxsb3cgZm9yXHJcbiAqICAgICBzdWJvcHRpbWFsIHBhdGhzLCBpbiBvcmRlciB0byBzcGVlZCB1cCB0aGUgc2VhcmNoLlxyXG4gKi9cclxuZnVuY3Rpb24gQVN0YXJGaW5kZXIob3B0KSB7XHJcbiAgICBvcHQgPSBvcHQgfHwge307XHJcbiAgICB0aGlzLmFsbG93RGlhZ29uYWwgPSBvcHQuYWxsb3dEaWFnb25hbDtcclxuICAgIHRoaXMuZG9udENyb3NzQ29ybmVycyA9IG9wdC5kb250Q3Jvc3NDb3JuZXJzO1xyXG4gICAgdGhpcy5oZXVyaXN0aWMgPSBvcHQuaGV1cmlzdGljIHx8IEhldXJpc3RpYy5tYW5oYXR0YW47XHJcbiAgICB0aGlzLndlaWdodCA9IG9wdC53ZWlnaHQgfHwgMTtcclxuICAgIHRoaXMuZGlhZ29uYWxNb3ZlbWVudCA9IG9wdC5kaWFnb25hbE1vdmVtZW50O1xyXG5cclxuICAgIGlmICghdGhpcy5kaWFnb25hbE1vdmVtZW50KSB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmFsbG93RGlhZ29uYWwpIHtcclxuICAgICAgICAgICAgdGhpcy5kaWFnb25hbE1vdmVtZW50ID0gRGlhZ29uYWxNb3ZlbWVudC5OZXZlcjtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICBpZiAodGhpcy5kb250Q3Jvc3NDb3JuZXJzKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmRpYWdvbmFsTW92ZW1lbnQgPSBEaWFnb25hbE1vdmVtZW50Lk9ubHlXaGVuTm9PYnN0YWNsZXM7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmRpYWdvbmFsTW92ZW1lbnQgPSBEaWFnb25hbE1vdmVtZW50LklmQXRNb3N0T25lT2JzdGFjbGU7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLy8gV2hlbiBkaWFnb25hbCBtb3ZlbWVudCBpcyBhbGxvd2VkIHRoZSBtYW5oYXR0YW4gaGV1cmlzdGljIGlzIG5vdFxyXG4gICAgLy9hZG1pc3NpYmxlLiBJdCBzaG91bGQgYmUgb2N0aWxlIGluc3RlYWRcclxuICAgIGlmICh0aGlzLmRpYWdvbmFsTW92ZW1lbnQgPT09IERpYWdvbmFsTW92ZW1lbnQuTmV2ZXIpIHtcclxuICAgICAgICB0aGlzLmhldXJpc3RpYyA9IG9wdC5oZXVyaXN0aWMgfHwgSGV1cmlzdGljLm1hbmhhdHRhbjtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgICAgdGhpcy5oZXVyaXN0aWMgPSBvcHQuaGV1cmlzdGljIHx8IEhldXJpc3RpYy5vY3RpbGU7XHJcbiAgICB9XHJcbn1cclxuXHJcbi8qKlxyXG4gKiBGaW5kIGFuZCByZXR1cm4gdGhlIHRoZSBwYXRoLlxyXG4gKiBAcmV0dXJuIHtBcnJheTxBcnJheTxudW1iZXI+Pn0gVGhlIHBhdGgsIGluY2x1ZGluZyBib3RoIHN0YXJ0IGFuZFxyXG4gKiAgICAgZW5kIHBvc2l0aW9ucy5cclxuICovXHJcbkFTdGFyRmluZGVyLnByb3RvdHlwZS5maW5kUGF0aCA9IGZ1bmN0aW9uKHN0YXJ0WCwgc3RhcnRZLCBlbmRYLCBlbmRZLCBncmlkKSB7XHJcbiAgICB2YXIgb3Blbkxpc3QgPSBuZXcgSGVhcChmdW5jdGlvbihub2RlQSwgbm9kZUIpIHtcclxuICAgICAgICAgICAgcmV0dXJuIG5vZGVBLmYgLSBub2RlQi5mO1xyXG4gICAgICAgIH0pLFxyXG4gICAgICAgIHN0YXJ0Tm9kZSA9IGdyaWQuZ2V0Tm9kZUF0KHN0YXJ0WCwgc3RhcnRZKSxcclxuICAgICAgICBlbmROb2RlID0gZ3JpZC5nZXROb2RlQXQoZW5kWCwgZW5kWSksXHJcbiAgICAgICAgaGV1cmlzdGljID0gdGhpcy5oZXVyaXN0aWMsXHJcbiAgICAgICAgZGlhZ29uYWxNb3ZlbWVudCA9IHRoaXMuZGlhZ29uYWxNb3ZlbWVudCxcclxuICAgICAgICB3ZWlnaHQgPSB0aGlzLndlaWdodCxcclxuICAgICAgICBhYnMgPSBNYXRoLmFicywgU1FSVDIgPSBNYXRoLlNRUlQyLFxyXG4gICAgICAgIG5vZGUsIG5laWdoYm9ycywgbmVpZ2hib3IsIGksIGwsIHgsIHksIG5nO1xyXG5cclxuICAgIC8vIHNldCB0aGUgYGdgIGFuZCBgZmAgdmFsdWUgb2YgdGhlIHN0YXJ0IG5vZGUgdG8gYmUgMFxyXG4gICAgc3RhcnROb2RlLmcgPSAwO1xyXG4gICAgc3RhcnROb2RlLmYgPSAwO1xyXG5cclxuICAgIC8vIHB1c2ggdGhlIHN0YXJ0IG5vZGUgaW50byB0aGUgb3BlbiBsaXN0XHJcbiAgICBvcGVuTGlzdC5wdXNoKHN0YXJ0Tm9kZSk7XHJcbiAgICBzdGFydE5vZGUub3BlbmVkID0gdHJ1ZTtcclxuXHJcbiAgICAvLyB3aGlsZSB0aGUgb3BlbiBsaXN0IGlzIG5vdCBlbXB0eVxyXG4gICAgd2hpbGUgKCFvcGVuTGlzdC5lbXB0eSgpKSB7XHJcbiAgICAgICAgLy8gcG9wIHRoZSBwb3NpdGlvbiBvZiBub2RlIHdoaWNoIGhhcyB0aGUgbWluaW11bSBgZmAgdmFsdWUuXHJcbiAgICAgICAgbm9kZSA9IG9wZW5MaXN0LnBvcCgpO1xyXG4gICAgICAgIG5vZGUuY2xvc2VkID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgLy8gaWYgcmVhY2hlZCB0aGUgZW5kIHBvc2l0aW9uLCBjb25zdHJ1Y3QgdGhlIHBhdGggYW5kIHJldHVybiBpdFxyXG4gICAgICAgIGlmIChub2RlID09PSBlbmROb2RlKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBVdGlsLmJhY2t0cmFjZShlbmROb2RlKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIGdldCBuZWlnYm91cnMgb2YgdGhlIGN1cnJlbnQgbm9kZVxyXG4gICAgICAgIG5laWdoYm9ycyA9IGdyaWQuZ2V0TmVpZ2hib3JzKG5vZGUsIGRpYWdvbmFsTW92ZW1lbnQpO1xyXG4gICAgICAgIGZvciAoaSA9IDAsIGwgPSBuZWlnaGJvcnMubGVuZ3RoOyBpIDwgbDsgKytpKSB7XHJcbiAgICAgICAgICAgIG5laWdoYm9yID0gbmVpZ2hib3JzW2ldO1xyXG5cclxuICAgICAgICAgICAgaWYgKG5laWdoYm9yLmNsb3NlZCkge1xyXG4gICAgICAgICAgICAgICAgY29udGludWU7XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIHggPSBuZWlnaGJvci54O1xyXG4gICAgICAgICAgICB5ID0gbmVpZ2hib3IueTtcclxuXHJcbiAgICAgICAgICAgIC8vIGdldCB0aGUgZGlzdGFuY2UgYmV0d2VlbiBjdXJyZW50IG5vZGUgYW5kIHRoZSBuZWlnaGJvclxyXG4gICAgICAgICAgICAvLyBhbmQgY2FsY3VsYXRlIHRoZSBuZXh0IGcgc2NvcmVcclxuICAgICAgICAgICAgbmcgPSBub2RlLmcgKyAoKHggLSBub2RlLnggPT09IDAgfHwgeSAtIG5vZGUueSA9PT0gMCkgPyAxIDogU1FSVDIpO1xyXG5cclxuICAgICAgICAgICAgLy8gY2hlY2sgaWYgdGhlIG5laWdoYm9yIGhhcyBub3QgYmVlbiBpbnNwZWN0ZWQgeWV0LCBvclxyXG4gICAgICAgICAgICAvLyBjYW4gYmUgcmVhY2hlZCB3aXRoIHNtYWxsZXIgY29zdCBmcm9tIHRoZSBjdXJyZW50IG5vZGVcclxuICAgICAgICAgICAgaWYgKCFuZWlnaGJvci5vcGVuZWQgfHwgbmcgPCBuZWlnaGJvci5nKSB7XHJcbiAgICAgICAgICAgICAgICBuZWlnaGJvci5nID0gbmc7XHJcbiAgICAgICAgICAgICAgICBuZWlnaGJvci5oID0gbmVpZ2hib3IuaCB8fCB3ZWlnaHQgKiBoZXVyaXN0aWMoYWJzKHggLSBlbmRYKSwgYWJzKHkgLSBlbmRZKSk7XHJcbiAgICAgICAgICAgICAgICBuZWlnaGJvci5mID0gbmVpZ2hib3IuZyArIG5laWdoYm9yLmg7XHJcbiAgICAgICAgICAgICAgICBuZWlnaGJvci5wYXJlbnQgPSBub2RlO1xyXG5cclxuICAgICAgICAgICAgICAgIGlmICghbmVpZ2hib3Iub3BlbmVkKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgb3Blbkxpc3QucHVzaChuZWlnaGJvcik7XHJcbiAgICAgICAgICAgICAgICAgICAgbmVpZ2hib3Iub3BlbmVkID0gdHJ1ZTtcclxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgLy8gdGhlIG5laWdoYm9yIGNhbiBiZSByZWFjaGVkIHdpdGggc21hbGxlciBjb3N0LlxyXG4gICAgICAgICAgICAgICAgICAgIC8vIFNpbmNlIGl0cyBmIHZhbHVlIGhhcyBiZWVuIHVwZGF0ZWQsIHdlIGhhdmUgdG9cclxuICAgICAgICAgICAgICAgICAgICAvLyB1cGRhdGUgaXRzIHBvc2l0aW9uIGluIHRoZSBvcGVuIGxpc3RcclxuICAgICAgICAgICAgICAgICAgICBvcGVuTGlzdC51cGRhdGVJdGVtKG5laWdoYm9yKTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0gLy8gZW5kIGZvciBlYWNoIG5laWdoYm9yXHJcbiAgICB9IC8vIGVuZCB3aGlsZSBub3Qgb3BlbiBsaXN0IGVtcHR5XHJcblxyXG4gICAgLy8gZmFpbCB0byBmaW5kIHRoZSBwYXRoXHJcbiAgICByZXR1cm4gW107XHJcbn07XHJcblxyXG5tb2R1bGUuZXhwb3J0cyA9IEFTdGFyRmluZGVyO1xyXG4iLCAidmFyIEFTdGFyRmluZGVyID0gcmVxdWlyZSgnLi9BU3RhckZpbmRlcicpO1xyXG5cclxuLyoqXHJcbiAqIEJlc3QtRmlyc3QtU2VhcmNoIHBhdGgtZmluZGVyLlxyXG4gKiBAY29uc3RydWN0b3JcclxuICogQGV4dGVuZHMgQVN0YXJGaW5kZXJcclxuICogQHBhcmFtIHtPYmplY3R9IG9wdFxyXG4gKiBAcGFyYW0ge2Jvb2xlYW59IG9wdC5hbGxvd0RpYWdvbmFsIFdoZXRoZXIgZGlhZ29uYWwgbW92ZW1lbnQgaXMgYWxsb3dlZC5cclxuICogICAgIERlcHJlY2F0ZWQsIHVzZSBkaWFnb25hbE1vdmVtZW50IGluc3RlYWQuXHJcbiAqIEBwYXJhbSB7Ym9vbGVhbn0gb3B0LmRvbnRDcm9zc0Nvcm5lcnMgRGlzYWxsb3cgZGlhZ29uYWwgbW92ZW1lbnQgdG91Y2hpbmdcclxuICogICAgIGJsb2NrIGNvcm5lcnMuIERlcHJlY2F0ZWQsIHVzZSBkaWFnb25hbE1vdmVtZW50IGluc3RlYWQuXHJcbiAqIEBwYXJhbSB7RGlhZ29uYWxNb3ZlbWVudH0gb3B0LmRpYWdvbmFsTW92ZW1lbnQgQWxsb3dlZCBkaWFnb25hbCBtb3ZlbWVudC5cclxuICogQHBhcmFtIHtmdW5jdGlvbn0gb3B0LmhldXJpc3RpYyBIZXVyaXN0aWMgZnVuY3Rpb24gdG8gZXN0aW1hdGUgdGhlIGRpc3RhbmNlXHJcbiAqICAgICAoZGVmYXVsdHMgdG8gbWFuaGF0dGFuKS5cclxuICovXHJcbmZ1bmN0aW9uIEJlc3RGaXJzdEZpbmRlcihvcHQpIHtcclxuICAgIEFTdGFyRmluZGVyLmNhbGwodGhpcywgb3B0KTtcclxuXHJcbiAgICB2YXIgb3JpZyA9IHRoaXMuaGV1cmlzdGljO1xyXG4gICAgdGhpcy5oZXVyaXN0aWMgPSBmdW5jdGlvbihkeCwgZHkpIHtcclxuICAgICAgICByZXR1cm4gb3JpZyhkeCwgZHkpICogMTAwMDAwMDtcclxuICAgIH07XHJcbn1cclxuXHJcbkJlc3RGaXJzdEZpbmRlci5wcm90b3R5cGUgPSBuZXcgQVN0YXJGaW5kZXIoKTtcclxuQmVzdEZpcnN0RmluZGVyLnByb3RvdHlwZS5jb25zdHJ1Y3RvciA9IEJlc3RGaXJzdEZpbmRlcjtcclxuXHJcbm1vZHVsZS5leHBvcnRzID0gQmVzdEZpcnN0RmluZGVyO1xyXG4iLCAidmFyIFV0aWwgPSByZXF1aXJlKCcuLi9jb3JlL1V0aWwnKTtcclxudmFyIERpYWdvbmFsTW92ZW1lbnQgPSByZXF1aXJlKCcuLi9jb3JlL0RpYWdvbmFsTW92ZW1lbnQnKTtcclxuXHJcbi8qKlxyXG4gKiBCcmVhZHRoLUZpcnN0LVNlYXJjaCBwYXRoIGZpbmRlci5cclxuICogQGNvbnN0cnVjdG9yXHJcbiAqIEBwYXJhbSB7T2JqZWN0fSBvcHRcclxuICogQHBhcmFtIHtib29sZWFufSBvcHQuYWxsb3dEaWFnb25hbCBXaGV0aGVyIGRpYWdvbmFsIG1vdmVtZW50IGlzIGFsbG93ZWQuXHJcbiAqICAgICBEZXByZWNhdGVkLCB1c2UgZGlhZ29uYWxNb3ZlbWVudCBpbnN0ZWFkLlxyXG4gKiBAcGFyYW0ge2Jvb2xlYW59IG9wdC5kb250Q3Jvc3NDb3JuZXJzIERpc2FsbG93IGRpYWdvbmFsIG1vdmVtZW50IHRvdWNoaW5nXHJcbiAqICAgICBibG9jayBjb3JuZXJzLiBEZXByZWNhdGVkLCB1c2UgZGlhZ29uYWxNb3ZlbWVudCBpbnN0ZWFkLlxyXG4gKiBAcGFyYW0ge0RpYWdvbmFsTW92ZW1lbnR9IG9wdC5kaWFnb25hbE1vdmVtZW50IEFsbG93ZWQgZGlhZ29uYWwgbW92ZW1lbnQuXHJcbiAqL1xyXG5mdW5jdGlvbiBCcmVhZHRoRmlyc3RGaW5kZXIob3B0KSB7XHJcbiAgICBvcHQgPSBvcHQgfHwge307XHJcbiAgICB0aGlzLmFsbG93RGlhZ29uYWwgPSBvcHQuYWxsb3dEaWFnb25hbDtcclxuICAgIHRoaXMuZG9udENyb3NzQ29ybmVycyA9IG9wdC5kb250Q3Jvc3NDb3JuZXJzO1xyXG4gICAgdGhpcy5kaWFnb25hbE1vdmVtZW50ID0gb3B0LmRpYWdvbmFsTW92ZW1lbnQ7XHJcblxyXG4gICAgaWYgKCF0aGlzLmRpYWdvbmFsTW92ZW1lbnQpIHtcclxuICAgICAgICBpZiAoIXRoaXMuYWxsb3dEaWFnb25hbCkge1xyXG4gICAgICAgICAgICB0aGlzLmRpYWdvbmFsTW92ZW1lbnQgPSBEaWFnb25hbE1vdmVtZW50Lk5ldmVyO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIGlmICh0aGlzLmRvbnRDcm9zc0Nvcm5lcnMpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuZGlhZ29uYWxNb3ZlbWVudCA9IERpYWdvbmFsTW92ZW1lbnQuT25seVdoZW5Ob09ic3RhY2xlcztcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuZGlhZ29uYWxNb3ZlbWVudCA9IERpYWdvbmFsTW92ZW1lbnQuSWZBdE1vc3RPbmVPYnN0YWNsZTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgIH1cclxufVxyXG5cclxuLyoqXHJcbiAqIEZpbmQgYW5kIHJldHVybiB0aGUgdGhlIHBhdGguXHJcbiAqIEByZXR1cm4ge0FycmF5PEFycmF5PG51bWJlcj4+fSBUaGUgcGF0aCwgaW5jbHVkaW5nIGJvdGggc3RhcnQgYW5kXHJcbiAqICAgICBlbmQgcG9zaXRpb25zLlxyXG4gKi9cclxuQnJlYWR0aEZpcnN0RmluZGVyLnByb3RvdHlwZS5maW5kUGF0aCA9IGZ1bmN0aW9uKHN0YXJ0WCwgc3RhcnRZLCBlbmRYLCBlbmRZLCBncmlkKSB7XHJcbiAgICB2YXIgb3Blbkxpc3QgPSBbXSxcclxuICAgICAgICBkaWFnb25hbE1vdmVtZW50ID0gdGhpcy5kaWFnb25hbE1vdmVtZW50LFxyXG4gICAgICAgIHN0YXJ0Tm9kZSA9IGdyaWQuZ2V0Tm9kZUF0KHN0YXJ0WCwgc3RhcnRZKSxcclxuICAgICAgICBlbmROb2RlID0gZ3JpZC5nZXROb2RlQXQoZW5kWCwgZW5kWSksXHJcbiAgICAgICAgbmVpZ2hib3JzLCBuZWlnaGJvciwgbm9kZSwgaSwgbDtcclxuXHJcbiAgICAvLyBwdXNoIHRoZSBzdGFydCBwb3MgaW50byB0aGUgcXVldWVcclxuICAgIG9wZW5MaXN0LnB1c2goc3RhcnROb2RlKTtcclxuICAgIHN0YXJ0Tm9kZS5vcGVuZWQgPSB0cnVlO1xyXG5cclxuICAgIC8vIHdoaWxlIHRoZSBxdWV1ZSBpcyBub3QgZW1wdHlcclxuICAgIHdoaWxlIChvcGVuTGlzdC5sZW5ndGgpIHtcclxuICAgICAgICAvLyB0YWtlIHRoZSBmcm9udCBub2RlIGZyb20gdGhlIHF1ZXVlXHJcbiAgICAgICAgbm9kZSA9IG9wZW5MaXN0LnNoaWZ0KCk7XHJcbiAgICAgICAgbm9kZS5jbG9zZWQgPSB0cnVlO1xyXG5cclxuICAgICAgICAvLyByZWFjaGVkIHRoZSBlbmQgcG9zaXRpb25cclxuICAgICAgICBpZiAobm9kZSA9PT0gZW5kTm9kZSkge1xyXG4gICAgICAgICAgICByZXR1cm4gVXRpbC5iYWNrdHJhY2UoZW5kTm9kZSk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBuZWlnaGJvcnMgPSBncmlkLmdldE5laWdoYm9ycyhub2RlLCBkaWFnb25hbE1vdmVtZW50KTtcclxuICAgICAgICBmb3IgKGkgPSAwLCBsID0gbmVpZ2hib3JzLmxlbmd0aDsgaSA8IGw7ICsraSkge1xyXG4gICAgICAgICAgICBuZWlnaGJvciA9IG5laWdoYm9yc1tpXTtcclxuXHJcbiAgICAgICAgICAgIC8vIHNraXAgdGhpcyBuZWlnaGJvciBpZiBpdCBoYXMgYmVlbiBpbnNwZWN0ZWQgYmVmb3JlXHJcbiAgICAgICAgICAgIGlmIChuZWlnaGJvci5jbG9zZWQgfHwgbmVpZ2hib3Iub3BlbmVkKSB7XHJcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgb3Blbkxpc3QucHVzaChuZWlnaGJvcik7XHJcbiAgICAgICAgICAgIG5laWdoYm9yLm9wZW5lZCA9IHRydWU7XHJcbiAgICAgICAgICAgIG5laWdoYm9yLnBhcmVudCA9IG5vZGU7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG4gICAgXHJcbiAgICAvLyBmYWlsIHRvIGZpbmQgdGhlIHBhdGhcclxuICAgIHJldHVybiBbXTtcclxufTtcclxuXHJcbm1vZHVsZS5leHBvcnRzID0gQnJlYWR0aEZpcnN0RmluZGVyO1xyXG4iLCAidmFyIEFTdGFyRmluZGVyID0gcmVxdWlyZSgnLi9BU3RhckZpbmRlcicpO1xyXG5cclxuLyoqXHJcbiAqIERpamtzdHJhIHBhdGgtZmluZGVyLlxyXG4gKiBAY29uc3RydWN0b3JcclxuICogQGV4dGVuZHMgQVN0YXJGaW5kZXJcclxuICogQHBhcmFtIHtPYmplY3R9IG9wdFxyXG4gKiBAcGFyYW0ge2Jvb2xlYW59IG9wdC5hbGxvd0RpYWdvbmFsIFdoZXRoZXIgZGlhZ29uYWwgbW92ZW1lbnQgaXMgYWxsb3dlZC5cclxuICogICAgIERlcHJlY2F0ZWQsIHVzZSBkaWFnb25hbE1vdmVtZW50IGluc3RlYWQuXHJcbiAqIEBwYXJhbSB7Ym9vbGVhbn0gb3B0LmRvbnRDcm9zc0Nvcm5lcnMgRGlzYWxsb3cgZGlhZ29uYWwgbW92ZW1lbnQgdG91Y2hpbmdcclxuICogICAgIGJsb2NrIGNvcm5lcnMuIERlcHJlY2F0ZWQsIHVzZSBkaWFnb25hbE1vdmVtZW50IGluc3RlYWQuXHJcbiAqIEBwYXJhbSB7RGlhZ29uYWxNb3ZlbWVudH0gb3B0LmRpYWdvbmFsTW92ZW1lbnQgQWxsb3dlZCBkaWFnb25hbCBtb3ZlbWVudC5cclxuICovXHJcbmZ1bmN0aW9uIERpamtzdHJhRmluZGVyKG9wdCkge1xyXG4gICAgQVN0YXJGaW5kZXIuY2FsbCh0aGlzLCBvcHQpO1xyXG4gICAgdGhpcy5oZXVyaXN0aWMgPSBmdW5jdGlvbihkeCwgZHkpIHtcclxuICAgICAgICByZXR1cm4gMDtcclxuICAgIH07XHJcbn1cclxuXHJcbkRpamtzdHJhRmluZGVyLnByb3RvdHlwZSA9IG5ldyBBU3RhckZpbmRlcigpO1xyXG5EaWprc3RyYUZpbmRlci5wcm90b3R5cGUuY29uc3RydWN0b3IgPSBEaWprc3RyYUZpbmRlcjtcclxuXHJcbm1vZHVsZS5leHBvcnRzID0gRGlqa3N0cmFGaW5kZXI7XHJcbiIsICJ2YXIgSGVhcCAgICAgICA9IHJlcXVpcmUoJ2hlYXAnKTtcclxudmFyIFV0aWwgICAgICAgPSByZXF1aXJlKCcuLi9jb3JlL1V0aWwnKTtcclxudmFyIEhldXJpc3RpYyAgPSByZXF1aXJlKCcuLi9jb3JlL0hldXJpc3RpYycpO1xyXG52YXIgRGlhZ29uYWxNb3ZlbWVudCA9IHJlcXVpcmUoJy4uL2NvcmUvRGlhZ29uYWxNb3ZlbWVudCcpO1xyXG5cclxuLyoqXHJcbiAqIEEqIHBhdGgtZmluZGVyLlxyXG4gKiBiYXNlZCB1cG9uIGh0dHBzOi8vZ2l0aHViLmNvbS9iZ3JpbnMvamF2YXNjcmlwdC1hc3RhclxyXG4gKiBAY29uc3RydWN0b3JcclxuICogQHBhcmFtIHtPYmplY3R9IG9wdFxyXG4gKiBAcGFyYW0ge2Jvb2xlYW59IG9wdC5hbGxvd0RpYWdvbmFsIFdoZXRoZXIgZGlhZ29uYWwgbW92ZW1lbnQgaXMgYWxsb3dlZC5cclxuICogICAgIERlcHJlY2F0ZWQsIHVzZSBkaWFnb25hbE1vdmVtZW50IGluc3RlYWQuXHJcbiAqIEBwYXJhbSB7Ym9vbGVhbn0gb3B0LmRvbnRDcm9zc0Nvcm5lcnMgRGlzYWxsb3cgZGlhZ29uYWwgbW92ZW1lbnQgdG91Y2hpbmdcclxuICogICAgIGJsb2NrIGNvcm5lcnMuIERlcHJlY2F0ZWQsIHVzZSBkaWFnb25hbE1vdmVtZW50IGluc3RlYWQuXHJcbiAqIEBwYXJhbSB7RGlhZ29uYWxNb3ZlbWVudH0gb3B0LmRpYWdvbmFsTW92ZW1lbnQgQWxsb3dlZCBkaWFnb25hbCBtb3ZlbWVudC5cclxuICogQHBhcmFtIHtmdW5jdGlvbn0gb3B0LmhldXJpc3RpYyBIZXVyaXN0aWMgZnVuY3Rpb24gdG8gZXN0aW1hdGUgdGhlIGRpc3RhbmNlXHJcbiAqICAgICAoZGVmYXVsdHMgdG8gbWFuaGF0dGFuKS5cclxuICogQHBhcmFtIHtudW1iZXJ9IG9wdC53ZWlnaHQgV2VpZ2h0IHRvIGFwcGx5IHRvIHRoZSBoZXVyaXN0aWMgdG8gYWxsb3cgZm9yXHJcbiAqICAgICBzdWJvcHRpbWFsIHBhdGhzLCBpbiBvcmRlciB0byBzcGVlZCB1cCB0aGUgc2VhcmNoLlxyXG4gKi9cclxuZnVuY3Rpb24gQmlBU3RhckZpbmRlcihvcHQpIHtcclxuICAgIG9wdCA9IG9wdCB8fCB7fTtcclxuICAgIHRoaXMuYWxsb3dEaWFnb25hbCA9IG9wdC5hbGxvd0RpYWdvbmFsO1xyXG4gICAgdGhpcy5kb250Q3Jvc3NDb3JuZXJzID0gb3B0LmRvbnRDcm9zc0Nvcm5lcnM7XHJcbiAgICB0aGlzLmRpYWdvbmFsTW92ZW1lbnQgPSBvcHQuZGlhZ29uYWxNb3ZlbWVudDtcclxuICAgIHRoaXMuaGV1cmlzdGljID0gb3B0LmhldXJpc3RpYyB8fCBIZXVyaXN0aWMubWFuaGF0dGFuO1xyXG4gICAgdGhpcy53ZWlnaHQgPSBvcHQud2VpZ2h0IHx8IDE7XHJcblxyXG4gICAgaWYgKCF0aGlzLmRpYWdvbmFsTW92ZW1lbnQpIHtcclxuICAgICAgICBpZiAoIXRoaXMuYWxsb3dEaWFnb25hbCkge1xyXG4gICAgICAgICAgICB0aGlzLmRpYWdvbmFsTW92ZW1lbnQgPSBEaWFnb25hbE1vdmVtZW50Lk5ldmVyO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIGlmICh0aGlzLmRvbnRDcm9zc0Nvcm5lcnMpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuZGlhZ29uYWxNb3ZlbWVudCA9IERpYWdvbmFsTW92ZW1lbnQuT25seVdoZW5Ob09ic3RhY2xlcztcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuZGlhZ29uYWxNb3ZlbWVudCA9IERpYWdvbmFsTW92ZW1lbnQuSWZBdE1vc3RPbmVPYnN0YWNsZTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvL1doZW4gZGlhZ29uYWwgbW92ZW1lbnQgaXMgYWxsb3dlZCB0aGUgbWFuaGF0dGFuIGhldXJpc3RpYyBpcyBub3QgYWRtaXNzaWJsZVxyXG4gICAgLy9JdCBzaG91bGQgYmUgb2N0aWxlIGluc3RlYWRcclxuICAgIGlmICh0aGlzLmRpYWdvbmFsTW92ZW1lbnQgPT09IERpYWdvbmFsTW92ZW1lbnQuTmV2ZXIpIHtcclxuICAgICAgICB0aGlzLmhldXJpc3RpYyA9IG9wdC5oZXVyaXN0aWMgfHwgSGV1cmlzdGljLm1hbmhhdHRhbjtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgICAgdGhpcy5oZXVyaXN0aWMgPSBvcHQuaGV1cmlzdGljIHx8IEhldXJpc3RpYy5vY3RpbGU7XHJcbiAgICB9XHJcbn1cclxuXHJcbi8qKlxyXG4gKiBGaW5kIGFuZCByZXR1cm4gdGhlIHRoZSBwYXRoLlxyXG4gKiBAcmV0dXJuIHtBcnJheTxBcnJheTxudW1iZXI+Pn0gVGhlIHBhdGgsIGluY2x1ZGluZyBib3RoIHN0YXJ0IGFuZFxyXG4gKiAgICAgZW5kIHBvc2l0aW9ucy5cclxuICovXHJcbkJpQVN0YXJGaW5kZXIucHJvdG90eXBlLmZpbmRQYXRoID0gZnVuY3Rpb24oc3RhcnRYLCBzdGFydFksIGVuZFgsIGVuZFksIGdyaWQpIHtcclxuICAgIHZhciBjbXAgPSBmdW5jdGlvbihub2RlQSwgbm9kZUIpIHtcclxuICAgICAgICAgICAgcmV0dXJuIG5vZGVBLmYgLSBub2RlQi5mO1xyXG4gICAgICAgIH0sXHJcbiAgICAgICAgc3RhcnRPcGVuTGlzdCA9IG5ldyBIZWFwKGNtcCksXHJcbiAgICAgICAgZW5kT3Blbkxpc3QgPSBuZXcgSGVhcChjbXApLFxyXG4gICAgICAgIHN0YXJ0Tm9kZSA9IGdyaWQuZ2V0Tm9kZUF0KHN0YXJ0WCwgc3RhcnRZKSxcclxuICAgICAgICBlbmROb2RlID0gZ3JpZC5nZXROb2RlQXQoZW5kWCwgZW5kWSksXHJcbiAgICAgICAgaGV1cmlzdGljID0gdGhpcy5oZXVyaXN0aWMsXHJcbiAgICAgICAgZGlhZ29uYWxNb3ZlbWVudCA9IHRoaXMuZGlhZ29uYWxNb3ZlbWVudCxcclxuICAgICAgICB3ZWlnaHQgPSB0aGlzLndlaWdodCxcclxuICAgICAgICBhYnMgPSBNYXRoLmFicywgU1FSVDIgPSBNYXRoLlNRUlQyLFxyXG4gICAgICAgIG5vZGUsIG5laWdoYm9ycywgbmVpZ2hib3IsIGksIGwsIHgsIHksIG5nLFxyXG4gICAgICAgIEJZX1NUQVJUID0gMSwgQllfRU5EID0gMjtcclxuXHJcbiAgICAvLyBzZXQgdGhlIGBnYCBhbmQgYGZgIHZhbHVlIG9mIHRoZSBzdGFydCBub2RlIHRvIGJlIDBcclxuICAgIC8vIGFuZCBwdXNoIGl0IGludG8gdGhlIHN0YXJ0IG9wZW4gbGlzdFxyXG4gICAgc3RhcnROb2RlLmcgPSAwO1xyXG4gICAgc3RhcnROb2RlLmYgPSAwO1xyXG4gICAgc3RhcnRPcGVuTGlzdC5wdXNoKHN0YXJ0Tm9kZSk7XHJcbiAgICBzdGFydE5vZGUub3BlbmVkID0gQllfU1RBUlQ7XHJcblxyXG4gICAgLy8gc2V0IHRoZSBgZ2AgYW5kIGBmYCB2YWx1ZSBvZiB0aGUgZW5kIG5vZGUgdG8gYmUgMFxyXG4gICAgLy8gYW5kIHB1c2ggaXQgaW50byB0aGUgb3BlbiBvcGVuIGxpc3RcclxuICAgIGVuZE5vZGUuZyA9IDA7XHJcbiAgICBlbmROb2RlLmYgPSAwO1xyXG4gICAgZW5kT3Blbkxpc3QucHVzaChlbmROb2RlKTtcclxuICAgIGVuZE5vZGUub3BlbmVkID0gQllfRU5EO1xyXG5cclxuICAgIC8vIHdoaWxlIGJvdGggdGhlIG9wZW4gbGlzdHMgYXJlIG5vdCBlbXB0eVxyXG4gICAgd2hpbGUgKCFzdGFydE9wZW5MaXN0LmVtcHR5KCkgJiYgIWVuZE9wZW5MaXN0LmVtcHR5KCkpIHtcclxuXHJcbiAgICAgICAgLy8gcG9wIHRoZSBwb3NpdGlvbiBvZiBzdGFydCBub2RlIHdoaWNoIGhhcyB0aGUgbWluaW11bSBgZmAgdmFsdWUuXHJcbiAgICAgICAgbm9kZSA9IHN0YXJ0T3Blbkxpc3QucG9wKCk7XHJcbiAgICAgICAgbm9kZS5jbG9zZWQgPSB0cnVlO1xyXG5cclxuICAgICAgICAvLyBnZXQgbmVpZ2JvdXJzIG9mIHRoZSBjdXJyZW50IG5vZGVcclxuICAgICAgICBuZWlnaGJvcnMgPSBncmlkLmdldE5laWdoYm9ycyhub2RlLCBkaWFnb25hbE1vdmVtZW50KTtcclxuICAgICAgICBmb3IgKGkgPSAwLCBsID0gbmVpZ2hib3JzLmxlbmd0aDsgaSA8IGw7ICsraSkge1xyXG4gICAgICAgICAgICBuZWlnaGJvciA9IG5laWdoYm9yc1tpXTtcclxuXHJcbiAgICAgICAgICAgIGlmIChuZWlnaGJvci5jbG9zZWQpIHtcclxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGlmIChuZWlnaGJvci5vcGVuZWQgPT09IEJZX0VORCkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIFV0aWwuYmlCYWNrdHJhY2Uobm9kZSwgbmVpZ2hib3IpO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICB4ID0gbmVpZ2hib3IueDtcclxuICAgICAgICAgICAgeSA9IG5laWdoYm9yLnk7XHJcblxyXG4gICAgICAgICAgICAvLyBnZXQgdGhlIGRpc3RhbmNlIGJldHdlZW4gY3VycmVudCBub2RlIGFuZCB0aGUgbmVpZ2hib3JcclxuICAgICAgICAgICAgLy8gYW5kIGNhbGN1bGF0ZSB0aGUgbmV4dCBnIHNjb3JlXHJcbiAgICAgICAgICAgIG5nID0gbm9kZS5nICsgKCh4IC0gbm9kZS54ID09PSAwIHx8IHkgLSBub2RlLnkgPT09IDApID8gMSA6IFNRUlQyKTtcclxuXHJcbiAgICAgICAgICAgIC8vIGNoZWNrIGlmIHRoZSBuZWlnaGJvciBoYXMgbm90IGJlZW4gaW5zcGVjdGVkIHlldCwgb3JcclxuICAgICAgICAgICAgLy8gY2FuIGJlIHJlYWNoZWQgd2l0aCBzbWFsbGVyIGNvc3QgZnJvbSB0aGUgY3VycmVudCBub2RlXHJcbiAgICAgICAgICAgIGlmICghbmVpZ2hib3Iub3BlbmVkIHx8IG5nIDwgbmVpZ2hib3IuZykge1xyXG4gICAgICAgICAgICAgICAgbmVpZ2hib3IuZyA9IG5nO1xyXG4gICAgICAgICAgICAgICAgbmVpZ2hib3IuaCA9IG5laWdoYm9yLmggfHxcclxuICAgICAgICAgICAgICAgICAgICB3ZWlnaHQgKiBoZXVyaXN0aWMoYWJzKHggLSBlbmRYKSwgYWJzKHkgLSBlbmRZKSk7XHJcbiAgICAgICAgICAgICAgICBuZWlnaGJvci5mID0gbmVpZ2hib3IuZyArIG5laWdoYm9yLmg7XHJcbiAgICAgICAgICAgICAgICBuZWlnaGJvci5wYXJlbnQgPSBub2RlO1xyXG5cclxuICAgICAgICAgICAgICAgIGlmICghbmVpZ2hib3Iub3BlbmVkKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgc3RhcnRPcGVuTGlzdC5wdXNoKG5laWdoYm9yKTtcclxuICAgICAgICAgICAgICAgICAgICBuZWlnaGJvci5vcGVuZWQgPSBCWV9TVEFSVDtcclxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgLy8gdGhlIG5laWdoYm9yIGNhbiBiZSByZWFjaGVkIHdpdGggc21hbGxlciBjb3N0LlxyXG4gICAgICAgICAgICAgICAgICAgIC8vIFNpbmNlIGl0cyBmIHZhbHVlIGhhcyBiZWVuIHVwZGF0ZWQsIHdlIGhhdmUgdG9cclxuICAgICAgICAgICAgICAgICAgICAvLyB1cGRhdGUgaXRzIHBvc2l0aW9uIGluIHRoZSBvcGVuIGxpc3RcclxuICAgICAgICAgICAgICAgICAgICBzdGFydE9wZW5MaXN0LnVwZGF0ZUl0ZW0obmVpZ2hib3IpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSAvLyBlbmQgZm9yIGVhY2ggbmVpZ2hib3JcclxuXHJcblxyXG4gICAgICAgIC8vIHBvcCB0aGUgcG9zaXRpb24gb2YgZW5kIG5vZGUgd2hpY2ggaGFzIHRoZSBtaW5pbXVtIGBmYCB2YWx1ZS5cclxuICAgICAgICBub2RlID0gZW5kT3Blbkxpc3QucG9wKCk7XHJcbiAgICAgICAgbm9kZS5jbG9zZWQgPSB0cnVlO1xyXG5cclxuICAgICAgICAvLyBnZXQgbmVpZ2JvdXJzIG9mIHRoZSBjdXJyZW50IG5vZGVcclxuICAgICAgICBuZWlnaGJvcnMgPSBncmlkLmdldE5laWdoYm9ycyhub2RlLCBkaWFnb25hbE1vdmVtZW50KTtcclxuICAgICAgICBmb3IgKGkgPSAwLCBsID0gbmVpZ2hib3JzLmxlbmd0aDsgaSA8IGw7ICsraSkge1xyXG4gICAgICAgICAgICBuZWlnaGJvciA9IG5laWdoYm9yc1tpXTtcclxuXHJcbiAgICAgICAgICAgIGlmIChuZWlnaGJvci5jbG9zZWQpIHtcclxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGlmIChuZWlnaGJvci5vcGVuZWQgPT09IEJZX1NUQVJUKSB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gVXRpbC5iaUJhY2t0cmFjZShuZWlnaGJvciwgbm9kZSk7XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIHggPSBuZWlnaGJvci54O1xyXG4gICAgICAgICAgICB5ID0gbmVpZ2hib3IueTtcclxuXHJcbiAgICAgICAgICAgIC8vIGdldCB0aGUgZGlzdGFuY2UgYmV0d2VlbiBjdXJyZW50IG5vZGUgYW5kIHRoZSBuZWlnaGJvclxyXG4gICAgICAgICAgICAvLyBhbmQgY2FsY3VsYXRlIHRoZSBuZXh0IGcgc2NvcmVcclxuICAgICAgICAgICAgbmcgPSBub2RlLmcgKyAoKHggLSBub2RlLnggPT09IDAgfHwgeSAtIG5vZGUueSA9PT0gMCkgPyAxIDogU1FSVDIpO1xyXG5cclxuICAgICAgICAgICAgLy8gY2hlY2sgaWYgdGhlIG5laWdoYm9yIGhhcyBub3QgYmVlbiBpbnNwZWN0ZWQgeWV0LCBvclxyXG4gICAgICAgICAgICAvLyBjYW4gYmUgcmVhY2hlZCB3aXRoIHNtYWxsZXIgY29zdCBmcm9tIHRoZSBjdXJyZW50IG5vZGVcclxuICAgICAgICAgICAgaWYgKCFuZWlnaGJvci5vcGVuZWQgfHwgbmcgPCBuZWlnaGJvci5nKSB7XHJcbiAgICAgICAgICAgICAgICBuZWlnaGJvci5nID0gbmc7XHJcbiAgICAgICAgICAgICAgICBuZWlnaGJvci5oID0gbmVpZ2hib3IuaCB8fFxyXG4gICAgICAgICAgICAgICAgICAgIHdlaWdodCAqIGhldXJpc3RpYyhhYnMoeCAtIHN0YXJ0WCksIGFicyh5IC0gc3RhcnRZKSk7XHJcbiAgICAgICAgICAgICAgICBuZWlnaGJvci5mID0gbmVpZ2hib3IuZyArIG5laWdoYm9yLmg7XHJcbiAgICAgICAgICAgICAgICBuZWlnaGJvci5wYXJlbnQgPSBub2RlO1xyXG5cclxuICAgICAgICAgICAgICAgIGlmICghbmVpZ2hib3Iub3BlbmVkKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgZW5kT3Blbkxpc3QucHVzaChuZWlnaGJvcik7XHJcbiAgICAgICAgICAgICAgICAgICAgbmVpZ2hib3Iub3BlbmVkID0gQllfRU5EO1xyXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAvLyB0aGUgbmVpZ2hib3IgY2FuIGJlIHJlYWNoZWQgd2l0aCBzbWFsbGVyIGNvc3QuXHJcbiAgICAgICAgICAgICAgICAgICAgLy8gU2luY2UgaXRzIGYgdmFsdWUgaGFzIGJlZW4gdXBkYXRlZCwgd2UgaGF2ZSB0b1xyXG4gICAgICAgICAgICAgICAgICAgIC8vIHVwZGF0ZSBpdHMgcG9zaXRpb24gaW4gdGhlIG9wZW4gbGlzdFxyXG4gICAgICAgICAgICAgICAgICAgIGVuZE9wZW5MaXN0LnVwZGF0ZUl0ZW0obmVpZ2hib3IpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSAvLyBlbmQgZm9yIGVhY2ggbmVpZ2hib3JcclxuICAgIH0gLy8gZW5kIHdoaWxlIG5vdCBvcGVuIGxpc3QgZW1wdHlcclxuXHJcbiAgICAvLyBmYWlsIHRvIGZpbmQgdGhlIHBhdGhcclxuICAgIHJldHVybiBbXTtcclxufTtcclxuXHJcbm1vZHVsZS5leHBvcnRzID0gQmlBU3RhckZpbmRlcjtcclxuIiwgInZhciBCaUFTdGFyRmluZGVyID0gcmVxdWlyZSgnLi9CaUFTdGFyRmluZGVyJyk7XHJcblxyXG4vKipcclxuICogQmktZGlyZWNpdGlvbmFsIEJlc3QtRmlyc3QtU2VhcmNoIHBhdGgtZmluZGVyLlxyXG4gKiBAY29uc3RydWN0b3JcclxuICogQGV4dGVuZHMgQmlBU3RhckZpbmRlclxyXG4gKiBAcGFyYW0ge09iamVjdH0gb3B0XHJcbiAqIEBwYXJhbSB7Ym9vbGVhbn0gb3B0LmFsbG93RGlhZ29uYWwgV2hldGhlciBkaWFnb25hbCBtb3ZlbWVudCBpcyBhbGxvd2VkLlxyXG4gKiAgICAgRGVwcmVjYXRlZCwgdXNlIGRpYWdvbmFsTW92ZW1lbnQgaW5zdGVhZC5cclxuICogQHBhcmFtIHtib29sZWFufSBvcHQuZG9udENyb3NzQ29ybmVycyBEaXNhbGxvdyBkaWFnb25hbCBtb3ZlbWVudCB0b3VjaGluZ1xyXG4gKiAgICAgYmxvY2sgY29ybmVycy4gRGVwcmVjYXRlZCwgdXNlIGRpYWdvbmFsTW92ZW1lbnQgaW5zdGVhZC5cclxuICogQHBhcmFtIHtEaWFnb25hbE1vdmVtZW50fSBvcHQuZGlhZ29uYWxNb3ZlbWVudCBBbGxvd2VkIGRpYWdvbmFsIG1vdmVtZW50LlxyXG4gKiBAcGFyYW0ge2Z1bmN0aW9ufSBvcHQuaGV1cmlzdGljIEhldXJpc3RpYyBmdW5jdGlvbiB0byBlc3RpbWF0ZSB0aGUgZGlzdGFuY2VcclxuICogICAgIChkZWZhdWx0cyB0byBtYW5oYXR0YW4pLlxyXG4gKi9cclxuZnVuY3Rpb24gQmlCZXN0Rmlyc3RGaW5kZXIob3B0KSB7XHJcbiAgICBCaUFTdGFyRmluZGVyLmNhbGwodGhpcywgb3B0KTtcclxuXHJcbiAgICB2YXIgb3JpZyA9IHRoaXMuaGV1cmlzdGljO1xyXG4gICAgdGhpcy5oZXVyaXN0aWMgPSBmdW5jdGlvbihkeCwgZHkpIHtcclxuICAgICAgICByZXR1cm4gb3JpZyhkeCwgZHkpICogMTAwMDAwMDtcclxuICAgIH07XHJcbn1cclxuXHJcbkJpQmVzdEZpcnN0RmluZGVyLnByb3RvdHlwZSA9IG5ldyBCaUFTdGFyRmluZGVyKCk7XHJcbkJpQmVzdEZpcnN0RmluZGVyLnByb3RvdHlwZS5jb25zdHJ1Y3RvciA9IEJpQmVzdEZpcnN0RmluZGVyO1xyXG5cclxubW9kdWxlLmV4cG9ydHMgPSBCaUJlc3RGaXJzdEZpbmRlcjtcclxuIiwgInZhciBVdGlsID0gcmVxdWlyZSgnLi4vY29yZS9VdGlsJyk7XHJcbnZhciBEaWFnb25hbE1vdmVtZW50ID0gcmVxdWlyZSgnLi4vY29yZS9EaWFnb25hbE1vdmVtZW50Jyk7XHJcblxyXG4vKipcclxuICogQmktZGlyZWN0aW9uYWwgQnJlYWR0aC1GaXJzdC1TZWFyY2ggcGF0aCBmaW5kZXIuXHJcbiAqIEBjb25zdHJ1Y3RvclxyXG4gKiBAcGFyYW0ge29iamVjdH0gb3B0XHJcbiAqIEBwYXJhbSB7Ym9vbGVhbn0gb3B0LmFsbG93RGlhZ29uYWwgV2hldGhlciBkaWFnb25hbCBtb3ZlbWVudCBpcyBhbGxvd2VkLlxyXG4gKiAgICAgRGVwcmVjYXRlZCwgdXNlIGRpYWdvbmFsTW92ZW1lbnQgaW5zdGVhZC5cclxuICogQHBhcmFtIHtib29sZWFufSBvcHQuZG9udENyb3NzQ29ybmVycyBEaXNhbGxvdyBkaWFnb25hbCBtb3ZlbWVudCB0b3VjaGluZ1xyXG4gKiAgICAgYmxvY2sgY29ybmVycy4gRGVwcmVjYXRlZCwgdXNlIGRpYWdvbmFsTW92ZW1lbnQgaW5zdGVhZC5cclxuICogQHBhcmFtIHtEaWFnb25hbE1vdmVtZW50fSBvcHQuZGlhZ29uYWxNb3ZlbWVudCBBbGxvd2VkIGRpYWdvbmFsIG1vdmVtZW50LlxyXG4gKi9cclxuZnVuY3Rpb24gQmlCcmVhZHRoRmlyc3RGaW5kZXIob3B0KSB7XHJcbiAgICBvcHQgPSBvcHQgfHwge307XHJcbiAgICB0aGlzLmFsbG93RGlhZ29uYWwgPSBvcHQuYWxsb3dEaWFnb25hbDtcclxuICAgIHRoaXMuZG9udENyb3NzQ29ybmVycyA9IG9wdC5kb250Q3Jvc3NDb3JuZXJzO1xyXG4gICAgdGhpcy5kaWFnb25hbE1vdmVtZW50ID0gb3B0LmRpYWdvbmFsTW92ZW1lbnQ7XHJcblxyXG4gICAgaWYgKCF0aGlzLmRpYWdvbmFsTW92ZW1lbnQpIHtcclxuICAgICAgICBpZiAoIXRoaXMuYWxsb3dEaWFnb25hbCkge1xyXG4gICAgICAgICAgICB0aGlzLmRpYWdvbmFsTW92ZW1lbnQgPSBEaWFnb25hbE1vdmVtZW50Lk5ldmVyO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIGlmICh0aGlzLmRvbnRDcm9zc0Nvcm5lcnMpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuZGlhZ29uYWxNb3ZlbWVudCA9IERpYWdvbmFsTW92ZW1lbnQuT25seVdoZW5Ob09ic3RhY2xlcztcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuZGlhZ29uYWxNb3ZlbWVudCA9IERpYWdvbmFsTW92ZW1lbnQuSWZBdE1vc3RPbmVPYnN0YWNsZTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgIH1cclxufVxyXG5cclxuXHJcbi8qKlxyXG4gKiBGaW5kIGFuZCByZXR1cm4gdGhlIHRoZSBwYXRoLlxyXG4gKiBAcmV0dXJuIHtBcnJheTxBcnJheTxudW1iZXI+Pn0gVGhlIHBhdGgsIGluY2x1ZGluZyBib3RoIHN0YXJ0IGFuZFxyXG4gKiAgICAgZW5kIHBvc2l0aW9ucy5cclxuICovXHJcbkJpQnJlYWR0aEZpcnN0RmluZGVyLnByb3RvdHlwZS5maW5kUGF0aCA9IGZ1bmN0aW9uKHN0YXJ0WCwgc3RhcnRZLCBlbmRYLCBlbmRZLCBncmlkKSB7XHJcbiAgICB2YXIgc3RhcnROb2RlID0gZ3JpZC5nZXROb2RlQXQoc3RhcnRYLCBzdGFydFkpLFxyXG4gICAgICAgIGVuZE5vZGUgPSBncmlkLmdldE5vZGVBdChlbmRYLCBlbmRZKSxcclxuICAgICAgICBzdGFydE9wZW5MaXN0ID0gW10sIGVuZE9wZW5MaXN0ID0gW10sXHJcbiAgICAgICAgbmVpZ2hib3JzLCBuZWlnaGJvciwgbm9kZSxcclxuICAgICAgICBkaWFnb25hbE1vdmVtZW50ID0gdGhpcy5kaWFnb25hbE1vdmVtZW50LFxyXG4gICAgICAgIEJZX1NUQVJUID0gMCwgQllfRU5EID0gMSxcclxuICAgICAgICBpLCBsO1xyXG5cclxuICAgIC8vIHB1c2ggdGhlIHN0YXJ0IGFuZCBlbmQgbm9kZXMgaW50byB0aGUgcXVldWVzXHJcbiAgICBzdGFydE9wZW5MaXN0LnB1c2goc3RhcnROb2RlKTtcclxuICAgIHN0YXJ0Tm9kZS5vcGVuZWQgPSB0cnVlO1xyXG4gICAgc3RhcnROb2RlLmJ5ID0gQllfU1RBUlQ7XHJcblxyXG4gICAgZW5kT3Blbkxpc3QucHVzaChlbmROb2RlKTtcclxuICAgIGVuZE5vZGUub3BlbmVkID0gdHJ1ZTtcclxuICAgIGVuZE5vZGUuYnkgPSBCWV9FTkQ7XHJcblxyXG4gICAgLy8gd2hpbGUgYm90aCB0aGUgcXVldWVzIGFyZSBub3QgZW1wdHlcclxuICAgIHdoaWxlIChzdGFydE9wZW5MaXN0Lmxlbmd0aCAmJiBlbmRPcGVuTGlzdC5sZW5ndGgpIHtcclxuXHJcbiAgICAgICAgLy8gZXhwYW5kIHN0YXJ0IG9wZW4gbGlzdFxyXG5cclxuICAgICAgICBub2RlID0gc3RhcnRPcGVuTGlzdC5zaGlmdCgpO1xyXG4gICAgICAgIG5vZGUuY2xvc2VkID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgbmVpZ2hib3JzID0gZ3JpZC5nZXROZWlnaGJvcnMobm9kZSwgZGlhZ29uYWxNb3ZlbWVudCk7XHJcbiAgICAgICAgZm9yIChpID0gMCwgbCA9IG5laWdoYm9ycy5sZW5ndGg7IGkgPCBsOyArK2kpIHtcclxuICAgICAgICAgICAgbmVpZ2hib3IgPSBuZWlnaGJvcnNbaV07XHJcblxyXG4gICAgICAgICAgICBpZiAobmVpZ2hib3IuY2xvc2VkKSB7XHJcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBpZiAobmVpZ2hib3Iub3BlbmVkKSB7XHJcbiAgICAgICAgICAgICAgICAvLyBpZiB0aGlzIG5vZGUgaGFzIGJlZW4gaW5zcGVjdGVkIGJ5IHRoZSByZXZlcnNlZCBzZWFyY2gsXHJcbiAgICAgICAgICAgICAgICAvLyB0aGVuIGEgcGF0aCBpcyBmb3VuZC5cclxuICAgICAgICAgICAgICAgIGlmIChuZWlnaGJvci5ieSA9PT0gQllfRU5EKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIFV0aWwuYmlCYWNrdHJhY2Uobm9kZSwgbmVpZ2hib3IpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgY29udGludWU7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgc3RhcnRPcGVuTGlzdC5wdXNoKG5laWdoYm9yKTtcclxuICAgICAgICAgICAgbmVpZ2hib3IucGFyZW50ID0gbm9kZTtcclxuICAgICAgICAgICAgbmVpZ2hib3Iub3BlbmVkID0gdHJ1ZTtcclxuICAgICAgICAgICAgbmVpZ2hib3IuYnkgPSBCWV9TVEFSVDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIGV4cGFuZCBlbmQgb3BlbiBsaXN0XHJcblxyXG4gICAgICAgIG5vZGUgPSBlbmRPcGVuTGlzdC5zaGlmdCgpO1xyXG4gICAgICAgIG5vZGUuY2xvc2VkID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgbmVpZ2hib3JzID0gZ3JpZC5nZXROZWlnaGJvcnMobm9kZSwgZGlhZ29uYWxNb3ZlbWVudCk7XHJcbiAgICAgICAgZm9yIChpID0gMCwgbCA9IG5laWdoYm9ycy5sZW5ndGg7IGkgPCBsOyArK2kpIHtcclxuICAgICAgICAgICAgbmVpZ2hib3IgPSBuZWlnaGJvcnNbaV07XHJcblxyXG4gICAgICAgICAgICBpZiAobmVpZ2hib3IuY2xvc2VkKSB7XHJcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBpZiAobmVpZ2hib3Iub3BlbmVkKSB7XHJcbiAgICAgICAgICAgICAgICBpZiAobmVpZ2hib3IuYnkgPT09IEJZX1NUQVJUKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIFV0aWwuYmlCYWNrdHJhY2UobmVpZ2hib3IsIG5vZGUpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgY29udGludWU7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgZW5kT3Blbkxpc3QucHVzaChuZWlnaGJvcik7XHJcbiAgICAgICAgICAgIG5laWdoYm9yLnBhcmVudCA9IG5vZGU7XHJcbiAgICAgICAgICAgIG5laWdoYm9yLm9wZW5lZCA9IHRydWU7XHJcbiAgICAgICAgICAgIG5laWdoYm9yLmJ5ID0gQllfRU5EO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvLyBmYWlsIHRvIGZpbmQgdGhlIHBhdGhcclxuICAgIHJldHVybiBbXTtcclxufTtcclxuXHJcbm1vZHVsZS5leHBvcnRzID0gQmlCcmVhZHRoRmlyc3RGaW5kZXI7XHJcbiIsICJ2YXIgQmlBU3RhckZpbmRlciA9IHJlcXVpcmUoJy4vQmlBU3RhckZpbmRlcicpO1xyXG5cclxuLyoqXHJcbiAqIEJpLWRpcmVjdGlvbmFsIERpamtzdHJhIHBhdGgtZmluZGVyLlxyXG4gKiBAY29uc3RydWN0b3JcclxuICogQGV4dGVuZHMgQmlBU3RhckZpbmRlclxyXG4gKiBAcGFyYW0ge09iamVjdH0gb3B0XHJcbiAqIEBwYXJhbSB7Ym9vbGVhbn0gb3B0LmFsbG93RGlhZ29uYWwgV2hldGhlciBkaWFnb25hbCBtb3ZlbWVudCBpcyBhbGxvd2VkLlxyXG4gKiAgICAgRGVwcmVjYXRlZCwgdXNlIGRpYWdvbmFsTW92ZW1lbnQgaW5zdGVhZC5cclxuICogQHBhcmFtIHtib29sZWFufSBvcHQuZG9udENyb3NzQ29ybmVycyBEaXNhbGxvdyBkaWFnb25hbCBtb3ZlbWVudCB0b3VjaGluZ1xyXG4gKiAgICAgYmxvY2sgY29ybmVycy4gRGVwcmVjYXRlZCwgdXNlIGRpYWdvbmFsTW92ZW1lbnQgaW5zdGVhZC5cclxuICogQHBhcmFtIHtEaWFnb25hbE1vdmVtZW50fSBvcHQuZGlhZ29uYWxNb3ZlbWVudCBBbGxvd2VkIGRpYWdvbmFsIG1vdmVtZW50LlxyXG4gKi9cclxuZnVuY3Rpb24gQmlEaWprc3RyYUZpbmRlcihvcHQpIHtcclxuICAgIEJpQVN0YXJGaW5kZXIuY2FsbCh0aGlzLCBvcHQpO1xyXG4gICAgdGhpcy5oZXVyaXN0aWMgPSBmdW5jdGlvbihkeCwgZHkpIHtcclxuICAgICAgICByZXR1cm4gMDtcclxuICAgIH07XHJcbn1cclxuXHJcbkJpRGlqa3N0cmFGaW5kZXIucHJvdG90eXBlID0gbmV3IEJpQVN0YXJGaW5kZXIoKTtcclxuQmlEaWprc3RyYUZpbmRlci5wcm90b3R5cGUuY29uc3RydWN0b3IgPSBCaURpamtzdHJhRmluZGVyO1xyXG5cclxubW9kdWxlLmV4cG9ydHMgPSBCaURpamtzdHJhRmluZGVyO1xyXG4iLCAidmFyIFV0aWwgICAgICAgPSByZXF1aXJlKCcuLi9jb3JlL1V0aWwnKTtcclxudmFyIEhldXJpc3RpYyAgPSByZXF1aXJlKCcuLi9jb3JlL0hldXJpc3RpYycpO1xyXG52YXIgTm9kZSAgICAgICA9IHJlcXVpcmUoJy4uL2NvcmUvTm9kZScpO1xyXG52YXIgRGlhZ29uYWxNb3ZlbWVudCA9IHJlcXVpcmUoJy4uL2NvcmUvRGlhZ29uYWxNb3ZlbWVudCcpO1xyXG5cclxuLyoqXHJcbiAqIEl0ZXJhdGl2ZSBEZWVwaW5nIEEgU3RhciAoSURBKikgcGF0aC1maW5kZXIuXHJcbiAqXHJcbiAqIFJlY3Vyc2lvbiBiYXNlZCBvbjpcclxuICogICBodHRwOi8vd3d3LmFwbC5qaHUuZWR1L35oYWxsL0FJLVByb2dyYW1taW5nL0lEQS1TdGFyLmh0bWxcclxuICpcclxuICogUGF0aCByZXRyYWNpbmcgYmFzZWQgb246XHJcbiAqICBWLiBOYWdlc2h3YXJhIFJhbywgVmlwaW4gS3VtYXIgYW5kIEsuIFJhbWVzaFxyXG4gKiAgXCJBIFBhcmFsbGVsIEltcGxlbWVudGF0aW9uIG9mIEl0ZXJhdGl2ZS1EZWVwaW5nLUEqXCIsIEphbnVhcnkgMTk4Ny5cclxuICogIGZ0cDovL2Z0cC5jcy51dGV4YXMuZWR1Ly5zbmFwc2hvdC9ob3VybHkuMS9wdWIvQUktTGFiL3RlY2gtcmVwb3J0cy9VVC1BSS1UUi04Ny00Ni5wZGZcclxuICpcclxuICogQGF1dGhvciBHZXJhcmQgTWVpZXIgKHd3dy5nZXJhcmRtZWllci5jb20pXHJcbiAqXHJcbiAqIEBjb25zdHJ1Y3RvclxyXG4gKiBAcGFyYW0ge09iamVjdH0gb3B0XHJcbiAqIEBwYXJhbSB7Ym9vbGVhbn0gb3B0LmFsbG93RGlhZ29uYWwgV2hldGhlciBkaWFnb25hbCBtb3ZlbWVudCBpcyBhbGxvd2VkLlxyXG4gKiAgICAgRGVwcmVjYXRlZCwgdXNlIGRpYWdvbmFsTW92ZW1lbnQgaW5zdGVhZC5cclxuICogQHBhcmFtIHtib29sZWFufSBvcHQuZG9udENyb3NzQ29ybmVycyBEaXNhbGxvdyBkaWFnb25hbCBtb3ZlbWVudCB0b3VjaGluZ1xyXG4gKiAgICAgYmxvY2sgY29ybmVycy4gRGVwcmVjYXRlZCwgdXNlIGRpYWdvbmFsTW92ZW1lbnQgaW5zdGVhZC5cclxuICogQHBhcmFtIHtEaWFnb25hbE1vdmVtZW50fSBvcHQuZGlhZ29uYWxNb3ZlbWVudCBBbGxvd2VkIGRpYWdvbmFsIG1vdmVtZW50LlxyXG4gKiBAcGFyYW0ge2Z1bmN0aW9ufSBvcHQuaGV1cmlzdGljIEhldXJpc3RpYyBmdW5jdGlvbiB0byBlc3RpbWF0ZSB0aGUgZGlzdGFuY2VcclxuICogICAgIChkZWZhdWx0cyB0byBtYW5oYXR0YW4pLlxyXG4gKiBAcGFyYW0ge251bWJlcn0gb3B0LndlaWdodCBXZWlnaHQgdG8gYXBwbHkgdG8gdGhlIGhldXJpc3RpYyB0byBhbGxvdyBmb3JcclxuICogICAgIHN1Ym9wdGltYWwgcGF0aHMsIGluIG9yZGVyIHRvIHNwZWVkIHVwIHRoZSBzZWFyY2guXHJcbiAqIEBwYXJhbSB7Ym9vbGVhbn0gb3B0LnRyYWNrUmVjdXJzaW9uIFdoZXRoZXIgdG8gdHJhY2sgcmVjdXJzaW9uIGZvclxyXG4gKiAgICAgc3RhdGlzdGljYWwgcHVycG9zZXMuXHJcbiAqIEBwYXJhbSB7bnVtYmVyfSBvcHQudGltZUxpbWl0IE1heGltdW0gZXhlY3V0aW9uIHRpbWUuIFVzZSA8PSAwIGZvciBpbmZpbml0ZS5cclxuICovXHJcbmZ1bmN0aW9uIElEQVN0YXJGaW5kZXIob3B0KSB7XHJcbiAgICBvcHQgPSBvcHQgfHwge307XHJcbiAgICB0aGlzLmFsbG93RGlhZ29uYWwgPSBvcHQuYWxsb3dEaWFnb25hbDtcclxuICAgIHRoaXMuZG9udENyb3NzQ29ybmVycyA9IG9wdC5kb250Q3Jvc3NDb3JuZXJzO1xyXG4gICAgdGhpcy5kaWFnb25hbE1vdmVtZW50ID0gb3B0LmRpYWdvbmFsTW92ZW1lbnQ7XHJcbiAgICB0aGlzLmhldXJpc3RpYyA9IG9wdC5oZXVyaXN0aWMgfHwgSGV1cmlzdGljLm1hbmhhdHRhbjtcclxuICAgIHRoaXMud2VpZ2h0ID0gb3B0LndlaWdodCB8fCAxO1xyXG4gICAgdGhpcy50cmFja1JlY3Vyc2lvbiA9IG9wdC50cmFja1JlY3Vyc2lvbiB8fCBmYWxzZTtcclxuICAgIHRoaXMudGltZUxpbWl0ID0gb3B0LnRpbWVMaW1pdCB8fCBJbmZpbml0eTsgLy8gRGVmYXVsdDogbm8gdGltZSBsaW1pdC5cclxuXHJcbiAgICBpZiAoIXRoaXMuZGlhZ29uYWxNb3ZlbWVudCkge1xyXG4gICAgICAgIGlmICghdGhpcy5hbGxvd0RpYWdvbmFsKSB7XHJcbiAgICAgICAgICAgIHRoaXMuZGlhZ29uYWxNb3ZlbWVudCA9IERpYWdvbmFsTW92ZW1lbnQuTmV2ZXI7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgaWYgKHRoaXMuZG9udENyb3NzQ29ybmVycykge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5kaWFnb25hbE1vdmVtZW50ID0gRGlhZ29uYWxNb3ZlbWVudC5Pbmx5V2hlbk5vT2JzdGFjbGVzO1xyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5kaWFnb25hbE1vdmVtZW50ID0gRGlhZ29uYWxNb3ZlbWVudC5JZkF0TW9zdE9uZU9ic3RhY2xlO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIC8vIFdoZW4gZGlhZ29uYWwgbW92ZW1lbnQgaXMgYWxsb3dlZCB0aGUgbWFuaGF0dGFuIGhldXJpc3RpYyBpcyBub3RcclxuICAgIC8vIGFkbWlzc2libGUsIGl0IHNob3VsZCBiZSBvY3RpbGUgaW5zdGVhZFxyXG4gICAgaWYgKHRoaXMuZGlhZ29uYWxNb3ZlbWVudCA9PT0gRGlhZ29uYWxNb3ZlbWVudC5OZXZlcikge1xyXG4gICAgICAgIHRoaXMuaGV1cmlzdGljID0gb3B0LmhldXJpc3RpYyB8fCBIZXVyaXN0aWMubWFuaGF0dGFuO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgICB0aGlzLmhldXJpc3RpYyA9IG9wdC5oZXVyaXN0aWMgfHwgSGV1cmlzdGljLm9jdGlsZTtcclxuICAgIH1cclxufVxyXG5cclxuLyoqXHJcbiAqIEZpbmQgYW5kIHJldHVybiB0aGUgdGhlIHBhdGguIFdoZW4gYW4gZW1wdHkgYXJyYXkgaXMgcmV0dXJuZWQsIGVpdGhlclxyXG4gKiBubyBwYXRoIGlzIHBvc3NpYmxlLCBvciB0aGUgbWF4aW11bSBleGVjdXRpb24gdGltZSBpcyByZWFjaGVkLlxyXG4gKlxyXG4gKiBAcmV0dXJuIHtBcnJheTxBcnJheTxudW1iZXI+Pn0gVGhlIHBhdGgsIGluY2x1ZGluZyBib3RoIHN0YXJ0IGFuZFxyXG4gKiAgICAgZW5kIHBvc2l0aW9ucy5cclxuICovXHJcbklEQVN0YXJGaW5kZXIucHJvdG90eXBlLmZpbmRQYXRoID0gZnVuY3Rpb24oc3RhcnRYLCBzdGFydFksIGVuZFgsIGVuZFksIGdyaWQpIHtcclxuICAgIC8vIFVzZWQgZm9yIHN0YXRpc3RpY3M6XHJcbiAgICB2YXIgbm9kZXNWaXNpdGVkID0gMDtcclxuXHJcbiAgICAvLyBFeGVjdXRpb24gdGltZSBsaW1pdGF0aW9uOlxyXG4gICAgdmFyIHN0YXJ0VGltZSA9IG5ldyBEYXRlKCkuZ2V0VGltZSgpO1xyXG5cclxuICAgIC8vIEhldXJpc3RpYyBoZWxwZXI6XHJcbiAgICB2YXIgaCA9IGZ1bmN0aW9uKGEsIGIpIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5oZXVyaXN0aWMoTWF0aC5hYnMoYi54IC0gYS54KSwgTWF0aC5hYnMoYi55IC0gYS55KSk7XHJcbiAgICB9LmJpbmQodGhpcyk7XHJcblxyXG4gICAgLy8gU3RlcCBjb3N0IGZyb20gYSB0byBiOlxyXG4gICAgdmFyIGNvc3QgPSBmdW5jdGlvbihhLCBiKSB7XHJcbiAgICAgICAgcmV0dXJuIChhLnggPT09IGIueCB8fCBhLnkgPT09IGIueSkgPyAxIDogTWF0aC5TUVJUMjtcclxuICAgIH07XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBJREEqIHNlYXJjaCBpbXBsZW1lbnRhdGlvbi5cclxuICAgICAqXHJcbiAgICAgKiBAcGFyYW0ge05vZGV9IFRoZSBub2RlIGN1cnJlbnRseSBleHBhbmRpbmcgZnJvbS5cclxuICAgICAqIEBwYXJhbSB7bnVtYmVyfSBDb3N0IHRvIHJlYWNoIHRoZSBnaXZlbiBub2RlLlxyXG4gICAgICogQHBhcmFtIHtudW1iZXJ9IE1heGltdW0gc2VhcmNoIGRlcHRoIChjdXQtb2ZmIHZhbHVlKS5cclxuICAgICAqIEBwYXJhbSB7QXJyYXk8QXJyYXk8bnVtYmVyPj59IFRoZSBmb3VuZCByb3V0ZS5cclxuICAgICAqIEBwYXJhbSB7bnVtYmVyfSBSZWN1cnNpb24gZGVwdGguXHJcbiAgICAgKlxyXG4gICAgICogQHJldHVybiB7T2JqZWN0fSBlaXRoZXIgYSBudW1iZXIgd2l0aCB0aGUgbmV3IG9wdGltYWwgY3V0LW9mZiBkZXB0aCxcclxuICAgICAqIG9yIGEgdmFsaWQgbm9kZSBpbnN0YW5jZSwgaW4gd2hpY2ggY2FzZSBhIHBhdGggd2FzIGZvdW5kLlxyXG4gICAgICovXHJcbiAgICB2YXIgc2VhcmNoID0gZnVuY3Rpb24obm9kZSwgZywgY3V0b2ZmLCByb3V0ZSwgZGVwdGgpIHtcclxuICAgICAgICBub2Rlc1Zpc2l0ZWQrKztcclxuXHJcbiAgICAgICAgLy8gRW5mb3JjZSB0aW1lbGltaXQ6XHJcbiAgICAgICAgaWYgKHRoaXMudGltZUxpbWl0ID4gMCAmJlxyXG4gICAgICAgICAgICBuZXcgRGF0ZSgpLmdldFRpbWUoKSAtIHN0YXJ0VGltZSA+IHRoaXMudGltZUxpbWl0ICogMTAwMCkge1xyXG4gICAgICAgICAgICAvLyBFbmZvcmNlZCBhcyBcInBhdGgtbm90LWZvdW5kXCIuXHJcbiAgICAgICAgICAgIHJldHVybiBJbmZpbml0eTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHZhciBmID0gZyArIGgobm9kZSwgZW5kKSAqIHRoaXMud2VpZ2h0O1xyXG5cclxuICAgICAgICAvLyBXZSd2ZSBzZWFyY2hlZCB0b28gZGVlcCBmb3IgdGhpcyBpdGVyYXRpb24uXHJcbiAgICAgICAgaWYgKGYgPiBjdXRvZmYpIHtcclxuICAgICAgICAgICAgcmV0dXJuIGY7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAobm9kZSA9PSBlbmQpIHtcclxuICAgICAgICAgICAgcm91dGVbZGVwdGhdID0gW25vZGUueCwgbm9kZS55XTtcclxuICAgICAgICAgICAgcmV0dXJuIG5vZGU7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB2YXIgbWluLCB0LCBrLCBuZWlnaGJvdXI7XHJcblxyXG4gICAgICAgIHZhciBuZWlnaGJvdXJzID0gZ3JpZC5nZXROZWlnaGJvcnMobm9kZSwgdGhpcy5kaWFnb25hbE1vdmVtZW50KTtcclxuXHJcbiAgICAgICAgLy8gU29ydCB0aGUgbmVpZ2hib3VycywgZ2l2ZXMgbmljZXIgcGF0aHMuIEJ1dCwgdGhpcyBkZXZpYXRlc1xyXG4gICAgICAgIC8vIGZyb20gdGhlIG9yaWdpbmFsIGFsZ29yaXRobSAtIHNvIEkgbGVmdCBpdCBvdXQuXHJcbiAgICAgICAgLy9uZWlnaGJvdXJzLnNvcnQoZnVuY3Rpb24oYSwgYil7XHJcbiAgICAgICAgLy8gICAgcmV0dXJuIGgoYSwgZW5kKSAtIGgoYiwgZW5kKTtcclxuICAgICAgICAvL30pO1xyXG5cclxuICAgICAgICBcclxuICAgICAgICAvKmpzaGludCAtVzA4NCAqLy8vRGlzYWJsZSB3YXJuaW5nOiBFeHBlY3RlZCBhIGNvbmRpdGlvbmFsIGV4cHJlc3Npb24gYW5kIGluc3RlYWQgc2F3IGFuIGFzc2lnbm1lbnRcclxuICAgICAgICBmb3IgKGsgPSAwLCBtaW4gPSBJbmZpbml0eTsgbmVpZ2hib3VyID0gbmVpZ2hib3Vyc1trXTsgKytrKSB7XHJcbiAgICAgICAgLypqc2hpbnQgK1cwODQgKi8vL0VuYWJsZSB3YXJuaW5nOiBFeHBlY3RlZCBhIGNvbmRpdGlvbmFsIGV4cHJlc3Npb24gYW5kIGluc3RlYWQgc2F3IGFuIGFzc2lnbm1lbnRcclxuICAgICAgICAgICAgaWYgKHRoaXMudHJhY2tSZWN1cnNpb24pIHtcclxuICAgICAgICAgICAgICAgIC8vIFJldGFpbiBhIGNvcHkgZm9yIHZpc3VhbGlzYXRpb24uIER1ZSB0byByZWN1cnNpb24sIHRoaXNcclxuICAgICAgICAgICAgICAgIC8vIG5vZGUgbWF5IGJlIHBhcnQgb2Ygb3RoZXIgcGF0aHMgdG9vLlxyXG4gICAgICAgICAgICAgICAgbmVpZ2hib3VyLnJldGFpbkNvdW50ID0gbmVpZ2hib3VyLnJldGFpbkNvdW50ICsgMSB8fCAxO1xyXG5cclxuICAgICAgICAgICAgICAgIGlmKG5laWdoYm91ci50ZXN0ZWQgIT09IHRydWUpIHtcclxuICAgICAgICAgICAgICAgICAgICBuZWlnaGJvdXIudGVzdGVkID0gdHJ1ZTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgdCA9IHNlYXJjaChuZWlnaGJvdXIsIGcgKyBjb3N0KG5vZGUsIG5laWdoYm91ciksIGN1dG9mZiwgcm91dGUsIGRlcHRoICsgMSk7XHJcblxyXG4gICAgICAgICAgICBpZiAodCBpbnN0YW5jZW9mIE5vZGUpIHtcclxuICAgICAgICAgICAgICAgIHJvdXRlW2RlcHRoXSA9IFtub2RlLngsIG5vZGUueV07XHJcblxyXG4gICAgICAgICAgICAgICAgLy8gRm9yIGEgdHlwaWNhbCBBKiBsaW5rZWQgbGlzdCwgdGhpcyB3b3VsZCB3b3JrOlxyXG4gICAgICAgICAgICAgICAgLy8gbmVpZ2hib3VyLnBhcmVudCA9IG5vZGU7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gdDtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgLy8gRGVjcmVtZW50IGNvdW50LCB0aGVuIGRldGVybWluZSB3aGV0aGVyIGl0J3MgYWN0dWFsbHkgY2xvc2VkLlxyXG4gICAgICAgICAgICBpZiAodGhpcy50cmFja1JlY3Vyc2lvbiAmJiAoLS1uZWlnaGJvdXIucmV0YWluQ291bnQpID09PSAwKSB7XHJcbiAgICAgICAgICAgICAgICBuZWlnaGJvdXIudGVzdGVkID0gZmFsc2U7XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGlmICh0IDwgbWluKSB7XHJcbiAgICAgICAgICAgICAgICBtaW4gPSB0O1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICByZXR1cm4gbWluO1xyXG5cclxuICAgIH0uYmluZCh0aGlzKTtcclxuXHJcbiAgICAvLyBOb2RlIGluc3RhbmNlIGxvb2t1cHM6XHJcbiAgICB2YXIgc3RhcnQgPSBncmlkLmdldE5vZGVBdChzdGFydFgsIHN0YXJ0WSk7XHJcbiAgICB2YXIgZW5kICAgPSBncmlkLmdldE5vZGVBdChlbmRYLCBlbmRZKTtcclxuXHJcbiAgICAvLyBJbml0aWFsIHNlYXJjaCBkZXB0aCwgZ2l2ZW4gdGhlIHR5cGljYWwgaGV1cmlzdGljIGNvbnRyYWludHMsXHJcbiAgICAvLyB0aGVyZSBzaG91bGQgYmUgbm8gY2hlYXBlciByb3V0ZSBwb3NzaWJsZS5cclxuICAgIHZhciBjdXRPZmYgPSBoKHN0YXJ0LCBlbmQpO1xyXG5cclxuICAgIHZhciBqLCByb3V0ZSwgdDtcclxuXHJcbiAgICAvLyBXaXRoIGFuIG92ZXJmbG93IHByb3RlY3Rpb24uXHJcbiAgICBmb3IgKGogPSAwOyB0cnVlOyArK2opIHtcclxuXHJcbiAgICAgICAgcm91dGUgPSBbXTtcclxuXHJcbiAgICAgICAgLy8gU2VhcmNoIHRpbGwgY3V0LW9mZiBkZXB0aDpcclxuICAgICAgICB0ID0gc2VhcmNoKHN0YXJ0LCAwLCBjdXRPZmYsIHJvdXRlLCAwKTtcclxuXHJcbiAgICAgICAgLy8gUm91dGUgbm90IHBvc3NpYmxlLCBvciBub3QgZm91bmQgaW4gdGltZSBsaW1pdC5cclxuICAgICAgICBpZiAodCA9PT0gSW5maW5pdHkpIHtcclxuICAgICAgICAgICAgcmV0dXJuIFtdO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8gSWYgdCBpcyBhIG5vZGUsIGl0J3MgYWxzbyB0aGUgZW5kIG5vZGUuIFJvdXRlIGlzIG5vd1xyXG4gICAgICAgIC8vIHBvcHVsYXRlZCB3aXRoIGEgdmFsaWQgcGF0aCB0byB0aGUgZW5kIG5vZGUuXHJcbiAgICAgICAgaWYgKHQgaW5zdGFuY2VvZiBOb2RlKSB7XHJcbiAgICAgICAgICAgIHJldHVybiByb3V0ZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIFRyeSBhZ2FpbiwgdGhpcyB0aW1lIHdpdGggYSBkZWVwZXIgY3V0LW9mZi4gVGhlIHQgc2NvcmVcclxuICAgICAgICAvLyBpcyB0aGUgY2xvc2VzdCB3ZSBnb3QgdG8gdGhlIGVuZCBub2RlLlxyXG4gICAgICAgIGN1dE9mZiA9IHQ7XHJcbiAgICB9XHJcblxyXG4gICAgLy8gVGhpcyBfc2hvdWxkXyBuZXZlciB0byBiZSByZWFjaGVkLlxyXG4gICAgcmV0dXJuIFtdO1xyXG59O1xyXG5cclxubW9kdWxlLmV4cG9ydHMgPSBJREFTdGFyRmluZGVyO1xyXG4iLCAiLyoqXHJcbiAqIEBhdXRob3IgaW1vciAvIGh0dHBzOi8vZ2l0aHViLmNvbS9pbW9yXHJcbiAqL1xyXG52YXIgSGVhcCAgICAgICA9IHJlcXVpcmUoJ2hlYXAnKTtcclxudmFyIFV0aWwgICAgICAgPSByZXF1aXJlKCcuLi9jb3JlL1V0aWwnKTtcclxudmFyIEhldXJpc3RpYyAgPSByZXF1aXJlKCcuLi9jb3JlL0hldXJpc3RpYycpO1xyXG52YXIgRGlhZ29uYWxNb3ZlbWVudCA9IHJlcXVpcmUoJy4uL2NvcmUvRGlhZ29uYWxNb3ZlbWVudCcpO1xyXG5cclxuLyoqXHJcbiAqIEJhc2UgY2xhc3MgZm9yIHRoZSBKdW1wIFBvaW50IFNlYXJjaCBhbGdvcml0aG1cclxuICogQHBhcmFtIHtvYmplY3R9IG9wdFxyXG4gKiBAcGFyYW0ge2Z1bmN0aW9ufSBvcHQuaGV1cmlzdGljIEhldXJpc3RpYyBmdW5jdGlvbiB0byBlc3RpbWF0ZSB0aGUgZGlzdGFuY2VcclxuICogICAgIChkZWZhdWx0cyB0byBtYW5oYXR0YW4pLlxyXG4gKi9cclxuZnVuY3Rpb24gSnVtcFBvaW50RmluZGVyQmFzZShvcHQpIHtcclxuICAgIG9wdCA9IG9wdCB8fCB7fTtcclxuICAgIHRoaXMuaGV1cmlzdGljID0gb3B0LmhldXJpc3RpYyB8fCBIZXVyaXN0aWMubWFuaGF0dGFuO1xyXG4gICAgdGhpcy50cmFja0p1bXBSZWN1cnNpb24gPSBvcHQudHJhY2tKdW1wUmVjdXJzaW9uIHx8IGZhbHNlO1xyXG59XHJcblxyXG4vKipcclxuICogRmluZCBhbmQgcmV0dXJuIHRoZSBwYXRoLlxyXG4gKiBAcmV0dXJuIHtBcnJheTxBcnJheTxudW1iZXI+Pn0gVGhlIHBhdGgsIGluY2x1ZGluZyBib3RoIHN0YXJ0IGFuZFxyXG4gKiAgICAgZW5kIHBvc2l0aW9ucy5cclxuICovXHJcbkp1bXBQb2ludEZpbmRlckJhc2UucHJvdG90eXBlLmZpbmRQYXRoID0gZnVuY3Rpb24oc3RhcnRYLCBzdGFydFksIGVuZFgsIGVuZFksIGdyaWQpIHtcclxuICAgIHZhciBvcGVuTGlzdCA9IHRoaXMub3Blbkxpc3QgPSBuZXcgSGVhcChmdW5jdGlvbihub2RlQSwgbm9kZUIpIHtcclxuICAgICAgICAgICAgcmV0dXJuIG5vZGVBLmYgLSBub2RlQi5mO1xyXG4gICAgICAgIH0pLFxyXG4gICAgICAgIHN0YXJ0Tm9kZSA9IHRoaXMuc3RhcnROb2RlID0gZ3JpZC5nZXROb2RlQXQoc3RhcnRYLCBzdGFydFkpLFxyXG4gICAgICAgIGVuZE5vZGUgPSB0aGlzLmVuZE5vZGUgPSBncmlkLmdldE5vZGVBdChlbmRYLCBlbmRZKSwgbm9kZTtcclxuXHJcbiAgICB0aGlzLmdyaWQgPSBncmlkO1xyXG5cclxuXHJcbiAgICAvLyBzZXQgdGhlIGBnYCBhbmQgYGZgIHZhbHVlIG9mIHRoZSBzdGFydCBub2RlIHRvIGJlIDBcclxuICAgIHN0YXJ0Tm9kZS5nID0gMDtcclxuICAgIHN0YXJ0Tm9kZS5mID0gMDtcclxuXHJcbiAgICAvLyBwdXNoIHRoZSBzdGFydCBub2RlIGludG8gdGhlIG9wZW4gbGlzdFxyXG4gICAgb3Blbkxpc3QucHVzaChzdGFydE5vZGUpO1xyXG4gICAgc3RhcnROb2RlLm9wZW5lZCA9IHRydWU7XHJcblxyXG4gICAgLy8gd2hpbGUgdGhlIG9wZW4gbGlzdCBpcyBub3QgZW1wdHlcclxuICAgIHdoaWxlICghb3Blbkxpc3QuZW1wdHkoKSkge1xyXG4gICAgICAgIC8vIHBvcCB0aGUgcG9zaXRpb24gb2Ygbm9kZSB3aGljaCBoYXMgdGhlIG1pbmltdW0gYGZgIHZhbHVlLlxyXG4gICAgICAgIG5vZGUgPSBvcGVuTGlzdC5wb3AoKTtcclxuICAgICAgICBub2RlLmNsb3NlZCA9IHRydWU7XHJcblxyXG4gICAgICAgIGlmIChub2RlID09PSBlbmROb2RlKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBVdGlsLmV4cGFuZFBhdGgoVXRpbC5iYWNrdHJhY2UoZW5kTm9kZSkpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5faWRlbnRpZnlTdWNjZXNzb3JzKG5vZGUpO1xyXG4gICAgfVxyXG5cclxuICAgIC8vIGZhaWwgdG8gZmluZCB0aGUgcGF0aFxyXG4gICAgcmV0dXJuIFtdO1xyXG59O1xyXG5cclxuLyoqXHJcbiAqIElkZW50aWZ5IHN1Y2Nlc3NvcnMgZm9yIHRoZSBnaXZlbiBub2RlLiBSdW5zIGEganVtcCBwb2ludCBzZWFyY2ggaW4gdGhlXHJcbiAqIGRpcmVjdGlvbiBvZiBlYWNoIGF2YWlsYWJsZSBuZWlnaGJvciwgYWRkaW5nIGFueSBwb2ludHMgZm91bmQgdG8gdGhlIG9wZW5cclxuICogbGlzdC5cclxuICogQHByb3RlY3RlZFxyXG4gKi9cclxuSnVtcFBvaW50RmluZGVyQmFzZS5wcm90b3R5cGUuX2lkZW50aWZ5U3VjY2Vzc29ycyA9IGZ1bmN0aW9uKG5vZGUpIHtcclxuICAgIHZhciBncmlkID0gdGhpcy5ncmlkLFxyXG4gICAgICAgIGhldXJpc3RpYyA9IHRoaXMuaGV1cmlzdGljLFxyXG4gICAgICAgIG9wZW5MaXN0ID0gdGhpcy5vcGVuTGlzdCxcclxuICAgICAgICBlbmRYID0gdGhpcy5lbmROb2RlLngsXHJcbiAgICAgICAgZW5kWSA9IHRoaXMuZW5kTm9kZS55LFxyXG4gICAgICAgIG5laWdoYm9ycywgbmVpZ2hib3IsXHJcbiAgICAgICAganVtcFBvaW50LCBpLCBsLFxyXG4gICAgICAgIHggPSBub2RlLngsIHkgPSBub2RlLnksXHJcbiAgICAgICAgangsIGp5LCBkeCwgZHksIGQsIG5nLCBqdW1wTm9kZSxcclxuICAgICAgICBhYnMgPSBNYXRoLmFicywgbWF4ID0gTWF0aC5tYXg7XHJcblxyXG4gICAgbmVpZ2hib3JzID0gdGhpcy5fZmluZE5laWdoYm9ycyhub2RlKTtcclxuICAgIGZvcihpID0gMCwgbCA9IG5laWdoYm9ycy5sZW5ndGg7IGkgPCBsOyArK2kpIHtcclxuICAgICAgICBuZWlnaGJvciA9IG5laWdoYm9yc1tpXTtcclxuICAgICAgICBqdW1wUG9pbnQgPSB0aGlzLl9qdW1wKG5laWdoYm9yWzBdLCBuZWlnaGJvclsxXSwgeCwgeSk7XHJcbiAgICAgICAgaWYgKGp1bXBQb2ludCkge1xyXG5cclxuICAgICAgICAgICAganggPSBqdW1wUG9pbnRbMF07XHJcbiAgICAgICAgICAgIGp5ID0ganVtcFBvaW50WzFdO1xyXG4gICAgICAgICAgICBqdW1wTm9kZSA9IGdyaWQuZ2V0Tm9kZUF0KGp4LCBqeSk7XHJcblxyXG4gICAgICAgICAgICBpZiAoanVtcE5vZGUuY2xvc2VkKSB7XHJcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgLy8gaW5jbHVkZSBkaXN0YW5jZSwgYXMgcGFyZW50IG1heSBub3QgYmUgaW1tZWRpYXRlbHkgYWRqYWNlbnQ6XHJcbiAgICAgICAgICAgIGQgPSBIZXVyaXN0aWMub2N0aWxlKGFicyhqeCAtIHgpLCBhYnMoankgLSB5KSk7XHJcbiAgICAgICAgICAgIG5nID0gbm9kZS5nICsgZDsgLy8gbmV4dCBgZ2AgdmFsdWVcclxuXHJcbiAgICAgICAgICAgIGlmICghanVtcE5vZGUub3BlbmVkIHx8IG5nIDwganVtcE5vZGUuZykge1xyXG4gICAgICAgICAgICAgICAganVtcE5vZGUuZyA9IG5nO1xyXG4gICAgICAgICAgICAgICAganVtcE5vZGUuaCA9IGp1bXBOb2RlLmggfHwgaGV1cmlzdGljKGFicyhqeCAtIGVuZFgpLCBhYnMoankgLSBlbmRZKSk7XHJcbiAgICAgICAgICAgICAgICBqdW1wTm9kZS5mID0ganVtcE5vZGUuZyArIGp1bXBOb2RlLmg7XHJcbiAgICAgICAgICAgICAgICBqdW1wTm9kZS5wYXJlbnQgPSBub2RlO1xyXG5cclxuICAgICAgICAgICAgICAgIGlmICghanVtcE5vZGUub3BlbmVkKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgb3Blbkxpc3QucHVzaChqdW1wTm9kZSk7XHJcbiAgICAgICAgICAgICAgICAgICAganVtcE5vZGUub3BlbmVkID0gdHJ1ZTtcclxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgb3Blbkxpc3QudXBkYXRlSXRlbShqdW1wTm9kZSk7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICB9XHJcbn07XHJcblxyXG5tb2R1bGUuZXhwb3J0cyA9IEp1bXBQb2ludEZpbmRlckJhc2U7XHJcbiIsICIvKipcclxuICogQGF1dGhvciBpbW9yIC8gaHR0cHM6Ly9naXRodWIuY29tL2ltb3JcclxuICovXHJcbnZhciBKdW1wUG9pbnRGaW5kZXJCYXNlID0gcmVxdWlyZSgnLi9KdW1wUG9pbnRGaW5kZXJCYXNlJyk7XHJcbnZhciBEaWFnb25hbE1vdmVtZW50ID0gcmVxdWlyZSgnLi4vY29yZS9EaWFnb25hbE1vdmVtZW50Jyk7XHJcblxyXG4vKipcclxuICogUGF0aCBmaW5kZXIgdXNpbmcgdGhlIEp1bXAgUG9pbnQgU2VhcmNoIGFsZ29yaXRobSBhbGxvd2luZyBvbmx5IGhvcml6b250YWxcclxuICogb3IgdmVydGljYWwgbW92ZW1lbnRzLlxyXG4gKi9cclxuZnVuY3Rpb24gSlBGTmV2ZXJNb3ZlRGlhZ29uYWxseShvcHQpIHtcclxuICAgIEp1bXBQb2ludEZpbmRlckJhc2UuY2FsbCh0aGlzLCBvcHQpO1xyXG59XHJcblxyXG5KUEZOZXZlck1vdmVEaWFnb25hbGx5LnByb3RvdHlwZSA9IG5ldyBKdW1wUG9pbnRGaW5kZXJCYXNlKCk7XHJcbkpQRk5ldmVyTW92ZURpYWdvbmFsbHkucHJvdG90eXBlLmNvbnN0cnVjdG9yID0gSlBGTmV2ZXJNb3ZlRGlhZ29uYWxseTtcclxuXHJcbi8qKlxyXG4gKiBTZWFyY2ggcmVjdXJzaXZlbHkgaW4gdGhlIGRpcmVjdGlvbiAocGFyZW50IC0+IGNoaWxkKSwgc3RvcHBpbmcgb25seSB3aGVuIGFcclxuICoganVtcCBwb2ludCBpcyBmb3VuZC5cclxuICogQHByb3RlY3RlZFxyXG4gKiBAcmV0dXJuIHtBcnJheTxBcnJheTxudW1iZXI+Pn0gVGhlIHgsIHkgY29vcmRpbmF0ZSBvZiB0aGUganVtcCBwb2ludFxyXG4gKiAgICAgZm91bmQsIG9yIG51bGwgaWYgbm90IGZvdW5kXHJcbiAqL1xyXG5KUEZOZXZlck1vdmVEaWFnb25hbGx5LnByb3RvdHlwZS5fanVtcCA9IGZ1bmN0aW9uKHgsIHksIHB4LCBweSkge1xyXG4gICAgdmFyIGdyaWQgPSB0aGlzLmdyaWQsXHJcbiAgICAgICAgZHggPSB4IC0gcHgsIGR5ID0geSAtIHB5O1xyXG5cclxuICAgIGlmICghZ3JpZC5pc1dhbGthYmxlQXQoeCwgeSkpIHtcclxuICAgICAgICByZXR1cm4gbnVsbDtcclxuICAgIH1cclxuXHJcbiAgICBpZih0aGlzLnRyYWNrSnVtcFJlY3Vyc2lvbiA9PT0gdHJ1ZSkge1xyXG4gICAgICAgIGdyaWQuZ2V0Tm9kZUF0KHgsIHkpLnRlc3RlZCA9IHRydWU7XHJcbiAgICB9XHJcblxyXG4gICAgaWYgKGdyaWQuZ2V0Tm9kZUF0KHgsIHkpID09PSB0aGlzLmVuZE5vZGUpIHtcclxuICAgICAgICByZXR1cm4gW3gsIHldO1xyXG4gICAgfVxyXG5cclxuICAgIGlmIChkeCAhPT0gMCkge1xyXG4gICAgICAgIGlmICgoZ3JpZC5pc1dhbGthYmxlQXQoeCwgeSAtIDEpICYmICFncmlkLmlzV2Fsa2FibGVBdCh4IC0gZHgsIHkgLSAxKSkgfHxcclxuICAgICAgICAgICAgKGdyaWQuaXNXYWxrYWJsZUF0KHgsIHkgKyAxKSAmJiAhZ3JpZC5pc1dhbGthYmxlQXQoeCAtIGR4LCB5ICsgMSkpKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBbeCwgeV07XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG4gICAgZWxzZSBpZiAoZHkgIT09IDApIHtcclxuICAgICAgICBpZiAoKGdyaWQuaXNXYWxrYWJsZUF0KHggLSAxLCB5KSAmJiAhZ3JpZC5pc1dhbGthYmxlQXQoeCAtIDEsIHkgLSBkeSkpIHx8XHJcbiAgICAgICAgICAgIChncmlkLmlzV2Fsa2FibGVBdCh4ICsgMSwgeSkgJiYgIWdyaWQuaXNXYWxrYWJsZUF0KHggKyAxLCB5IC0gZHkpKSkge1xyXG4gICAgICAgICAgICByZXR1cm4gW3gsIHldO1xyXG4gICAgICAgIH1cclxuICAgICAgICAvL1doZW4gbW92aW5nIHZlcnRpY2FsbHksIG11c3QgY2hlY2sgZm9yIGhvcml6b250YWwganVtcCBwb2ludHNcclxuICAgICAgICBpZiAodGhpcy5fanVtcCh4ICsgMSwgeSwgeCwgeSkgfHwgdGhpcy5fanVtcCh4IC0gMSwgeSwgeCwgeSkpIHtcclxuICAgICAgICAgICAgcmV0dXJuIFt4LCB5XTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICBlbHNlIHtcclxuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJPbmx5IGhvcml6b250YWwgYW5kIHZlcnRpY2FsIG1vdmVtZW50cyBhcmUgYWxsb3dlZFwiKTtcclxuICAgIH1cclxuXHJcbiAgICByZXR1cm4gdGhpcy5fanVtcCh4ICsgZHgsIHkgKyBkeSwgeCwgeSk7XHJcbn07XHJcblxyXG4vKipcclxuICogRmluZCB0aGUgbmVpZ2hib3JzIGZvciB0aGUgZ2l2ZW4gbm9kZS4gSWYgdGhlIG5vZGUgaGFzIGEgcGFyZW50LFxyXG4gKiBwcnVuZSB0aGUgbmVpZ2hib3JzIGJhc2VkIG9uIHRoZSBqdW1wIHBvaW50IHNlYXJjaCBhbGdvcml0aG0sIG90aGVyd2lzZVxyXG4gKiByZXR1cm4gYWxsIGF2YWlsYWJsZSBuZWlnaGJvcnMuXHJcbiAqIEByZXR1cm4ge0FycmF5PEFycmF5PG51bWJlcj4+fSBUaGUgbmVpZ2hib3JzIGZvdW5kLlxyXG4gKi9cclxuSlBGTmV2ZXJNb3ZlRGlhZ29uYWxseS5wcm90b3R5cGUuX2ZpbmROZWlnaGJvcnMgPSBmdW5jdGlvbihub2RlKSB7XHJcbiAgICB2YXIgcGFyZW50ID0gbm9kZS5wYXJlbnQsXHJcbiAgICAgICAgeCA9IG5vZGUueCwgeSA9IG5vZGUueSxcclxuICAgICAgICBncmlkID0gdGhpcy5ncmlkLFxyXG4gICAgICAgIHB4LCBweSwgbngsIG55LCBkeCwgZHksXHJcbiAgICAgICAgbmVpZ2hib3JzID0gW10sIG5laWdoYm9yTm9kZXMsIG5laWdoYm9yTm9kZSwgaSwgbDtcclxuXHJcbiAgICAvLyBkaXJlY3RlZCBwcnVuaW5nOiBjYW4gaWdub3JlIG1vc3QgbmVpZ2hib3JzLCB1bmxlc3MgZm9yY2VkLlxyXG4gICAgaWYgKHBhcmVudCkge1xyXG4gICAgICAgIHB4ID0gcGFyZW50Lng7XHJcbiAgICAgICAgcHkgPSBwYXJlbnQueTtcclxuICAgICAgICAvLyBnZXQgdGhlIG5vcm1hbGl6ZWQgZGlyZWN0aW9uIG9mIHRyYXZlbFxyXG4gICAgICAgIGR4ID0gKHggLSBweCkgLyBNYXRoLm1heChNYXRoLmFicyh4IC0gcHgpLCAxKTtcclxuICAgICAgICBkeSA9ICh5IC0gcHkpIC8gTWF0aC5tYXgoTWF0aC5hYnMoeSAtIHB5KSwgMSk7XHJcblxyXG4gICAgICAgIGlmIChkeCAhPT0gMCkge1xyXG4gICAgICAgICAgICBpZiAoZ3JpZC5pc1dhbGthYmxlQXQoeCwgeSAtIDEpKSB7XHJcbiAgICAgICAgICAgICAgICBuZWlnaGJvcnMucHVzaChbeCwgeSAtIDFdKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBpZiAoZ3JpZC5pc1dhbGthYmxlQXQoeCwgeSArIDEpKSB7XHJcbiAgICAgICAgICAgICAgICBuZWlnaGJvcnMucHVzaChbeCwgeSArIDFdKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBpZiAoZ3JpZC5pc1dhbGthYmxlQXQoeCArIGR4LCB5KSkge1xyXG4gICAgICAgICAgICAgICAgbmVpZ2hib3JzLnB1c2goW3ggKyBkeCwgeV0pO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGVsc2UgaWYgKGR5ICE9PSAwKSB7XHJcbiAgICAgICAgICAgIGlmIChncmlkLmlzV2Fsa2FibGVBdCh4IC0gMSwgeSkpIHtcclxuICAgICAgICAgICAgICAgIG5laWdoYm9ycy5wdXNoKFt4IC0gMSwgeV0pO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGlmIChncmlkLmlzV2Fsa2FibGVBdCh4ICsgMSwgeSkpIHtcclxuICAgICAgICAgICAgICAgIG5laWdoYm9ycy5wdXNoKFt4ICsgMSwgeV0pO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGlmIChncmlkLmlzV2Fsa2FibGVBdCh4LCB5ICsgZHkpKSB7XHJcbiAgICAgICAgICAgICAgICBuZWlnaGJvcnMucHVzaChbeCwgeSArIGR5XSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICAvLyByZXR1cm4gYWxsIG5laWdoYm9yc1xyXG4gICAgZWxzZSB7XHJcbiAgICAgICAgbmVpZ2hib3JOb2RlcyA9IGdyaWQuZ2V0TmVpZ2hib3JzKG5vZGUsIERpYWdvbmFsTW92ZW1lbnQuTmV2ZXIpO1xyXG4gICAgICAgIGZvciAoaSA9IDAsIGwgPSBuZWlnaGJvck5vZGVzLmxlbmd0aDsgaSA8IGw7ICsraSkge1xyXG4gICAgICAgICAgICBuZWlnaGJvck5vZGUgPSBuZWlnaGJvck5vZGVzW2ldO1xyXG4gICAgICAgICAgICBuZWlnaGJvcnMucHVzaChbbmVpZ2hib3JOb2RlLngsIG5laWdoYm9yTm9kZS55XSk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHJldHVybiBuZWlnaGJvcnM7XHJcbn07XHJcblxyXG5tb2R1bGUuZXhwb3J0cyA9IEpQRk5ldmVyTW92ZURpYWdvbmFsbHk7XHJcbiIsICIvKipcclxuICogQGF1dGhvciBpbW9yIC8gaHR0cHM6Ly9naXRodWIuY29tL2ltb3JcclxuICovXHJcbnZhciBKdW1wUG9pbnRGaW5kZXJCYXNlID0gcmVxdWlyZSgnLi9KdW1wUG9pbnRGaW5kZXJCYXNlJyk7XHJcbnZhciBEaWFnb25hbE1vdmVtZW50ID0gcmVxdWlyZSgnLi4vY29yZS9EaWFnb25hbE1vdmVtZW50Jyk7XHJcblxyXG4vKipcclxuICogUGF0aCBmaW5kZXIgdXNpbmcgdGhlIEp1bXAgUG9pbnQgU2VhcmNoIGFsZ29yaXRobSB3aGljaCBhbHdheXMgbW92ZXNcclxuICogZGlhZ29uYWxseSBpcnJlc3BlY3RpdmUgb2YgdGhlIG51bWJlciBvZiBvYnN0YWNsZXMuXHJcbiAqL1xyXG5mdW5jdGlvbiBKUEZBbHdheXNNb3ZlRGlhZ29uYWxseShvcHQpIHtcclxuICAgIEp1bXBQb2ludEZpbmRlckJhc2UuY2FsbCh0aGlzLCBvcHQpO1xyXG59XHJcblxyXG5KUEZBbHdheXNNb3ZlRGlhZ29uYWxseS5wcm90b3R5cGUgPSBuZXcgSnVtcFBvaW50RmluZGVyQmFzZSgpO1xyXG5KUEZBbHdheXNNb3ZlRGlhZ29uYWxseS5wcm90b3R5cGUuY29uc3RydWN0b3IgPSBKUEZBbHdheXNNb3ZlRGlhZ29uYWxseTtcclxuXHJcbi8qKlxyXG4gKiBTZWFyY2ggcmVjdXJzaXZlbHkgaW4gdGhlIGRpcmVjdGlvbiAocGFyZW50IC0+IGNoaWxkKSwgc3RvcHBpbmcgb25seSB3aGVuIGFcclxuICoganVtcCBwb2ludCBpcyBmb3VuZC5cclxuICogQHByb3RlY3RlZFxyXG4gKiBAcmV0dXJuIHtBcnJheTxBcnJheTxudW1iZXI+Pn0gVGhlIHgsIHkgY29vcmRpbmF0ZSBvZiB0aGUganVtcCBwb2ludFxyXG4gKiAgICAgZm91bmQsIG9yIG51bGwgaWYgbm90IGZvdW5kXHJcbiAqL1xyXG5KUEZBbHdheXNNb3ZlRGlhZ29uYWxseS5wcm90b3R5cGUuX2p1bXAgPSBmdW5jdGlvbih4LCB5LCBweCwgcHkpIHtcclxuICAgIHZhciBncmlkID0gdGhpcy5ncmlkLFxyXG4gICAgICAgIGR4ID0geCAtIHB4LCBkeSA9IHkgLSBweTtcclxuXHJcbiAgICBpZiAoIWdyaWQuaXNXYWxrYWJsZUF0KHgsIHkpKSB7XHJcbiAgICAgICAgcmV0dXJuIG51bGw7XHJcbiAgICB9XHJcblxyXG4gICAgaWYodGhpcy50cmFja0p1bXBSZWN1cnNpb24gPT09IHRydWUpIHtcclxuICAgICAgICBncmlkLmdldE5vZGVBdCh4LCB5KS50ZXN0ZWQgPSB0cnVlO1xyXG4gICAgfVxyXG5cclxuICAgIGlmIChncmlkLmdldE5vZGVBdCh4LCB5KSA9PT0gdGhpcy5lbmROb2RlKSB7XHJcbiAgICAgICAgcmV0dXJuIFt4LCB5XTtcclxuICAgIH1cclxuXHJcbiAgICAvLyBjaGVjayBmb3IgZm9yY2VkIG5laWdoYm9yc1xyXG4gICAgLy8gYWxvbmcgdGhlIGRpYWdvbmFsXHJcbiAgICBpZiAoZHggIT09IDAgJiYgZHkgIT09IDApIHtcclxuICAgICAgICBpZiAoKGdyaWQuaXNXYWxrYWJsZUF0KHggLSBkeCwgeSArIGR5KSAmJiAhZ3JpZC5pc1dhbGthYmxlQXQoeCAtIGR4LCB5KSkgfHxcclxuICAgICAgICAgICAgKGdyaWQuaXNXYWxrYWJsZUF0KHggKyBkeCwgeSAtIGR5KSAmJiAhZ3JpZC5pc1dhbGthYmxlQXQoeCwgeSAtIGR5KSkpIHtcclxuICAgICAgICAgICAgcmV0dXJuIFt4LCB5XTtcclxuICAgICAgICB9XHJcbiAgICAgICAgLy8gd2hlbiBtb3ZpbmcgZGlhZ29uYWxseSwgbXVzdCBjaGVjayBmb3IgdmVydGljYWwvaG9yaXpvbnRhbCBqdW1wIHBvaW50c1xyXG4gICAgICAgIGlmICh0aGlzLl9qdW1wKHggKyBkeCwgeSwgeCwgeSkgfHwgdGhpcy5fanVtcCh4LCB5ICsgZHksIHgsIHkpKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBbeCwgeV07XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG4gICAgLy8gaG9yaXpvbnRhbGx5L3ZlcnRpY2FsbHlcclxuICAgIGVsc2Uge1xyXG4gICAgICAgIGlmKCBkeCAhPT0gMCApIHsgLy8gbW92aW5nIGFsb25nIHhcclxuICAgICAgICAgICAgaWYoKGdyaWQuaXNXYWxrYWJsZUF0KHggKyBkeCwgeSArIDEpICYmICFncmlkLmlzV2Fsa2FibGVBdCh4LCB5ICsgMSkpIHx8XHJcbiAgICAgICAgICAgICAgIChncmlkLmlzV2Fsa2FibGVBdCh4ICsgZHgsIHkgLSAxKSAmJiAhZ3JpZC5pc1dhbGthYmxlQXQoeCwgeSAtIDEpKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIFt4LCB5XTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgICBlbHNlIHtcclxuICAgICAgICAgICAgaWYoKGdyaWQuaXNXYWxrYWJsZUF0KHggKyAxLCB5ICsgZHkpICYmICFncmlkLmlzV2Fsa2FibGVBdCh4ICsgMSwgeSkpIHx8XHJcbiAgICAgICAgICAgICAgIChncmlkLmlzV2Fsa2FibGVBdCh4IC0gMSwgeSArIGR5KSAmJiAhZ3JpZC5pc1dhbGthYmxlQXQoeCAtIDEsIHkpKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIFt4LCB5XTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICByZXR1cm4gdGhpcy5fanVtcCh4ICsgZHgsIHkgKyBkeSwgeCwgeSk7XHJcbn07XHJcblxyXG4vKipcclxuICogRmluZCB0aGUgbmVpZ2hib3JzIGZvciB0aGUgZ2l2ZW4gbm9kZS4gSWYgdGhlIG5vZGUgaGFzIGEgcGFyZW50LFxyXG4gKiBwcnVuZSB0aGUgbmVpZ2hib3JzIGJhc2VkIG9uIHRoZSBqdW1wIHBvaW50IHNlYXJjaCBhbGdvcml0aG0sIG90aGVyd2lzZVxyXG4gKiByZXR1cm4gYWxsIGF2YWlsYWJsZSBuZWlnaGJvcnMuXHJcbiAqIEByZXR1cm4ge0FycmF5PEFycmF5PG51bWJlcj4+fSBUaGUgbmVpZ2hib3JzIGZvdW5kLlxyXG4gKi9cclxuSlBGQWx3YXlzTW92ZURpYWdvbmFsbHkucHJvdG90eXBlLl9maW5kTmVpZ2hib3JzID0gZnVuY3Rpb24obm9kZSkge1xyXG4gICAgdmFyIHBhcmVudCA9IG5vZGUucGFyZW50LFxyXG4gICAgICAgIHggPSBub2RlLngsIHkgPSBub2RlLnksXHJcbiAgICAgICAgZ3JpZCA9IHRoaXMuZ3JpZCxcclxuICAgICAgICBweCwgcHksIG54LCBueSwgZHgsIGR5LFxyXG4gICAgICAgIG5laWdoYm9ycyA9IFtdLCBuZWlnaGJvck5vZGVzLCBuZWlnaGJvck5vZGUsIGksIGw7XHJcblxyXG4gICAgLy8gZGlyZWN0ZWQgcHJ1bmluZzogY2FuIGlnbm9yZSBtb3N0IG5laWdoYm9ycywgdW5sZXNzIGZvcmNlZC5cclxuICAgIGlmIChwYXJlbnQpIHtcclxuICAgICAgICBweCA9IHBhcmVudC54O1xyXG4gICAgICAgIHB5ID0gcGFyZW50Lnk7XHJcbiAgICAgICAgLy8gZ2V0IHRoZSBub3JtYWxpemVkIGRpcmVjdGlvbiBvZiB0cmF2ZWxcclxuICAgICAgICBkeCA9ICh4IC0gcHgpIC8gTWF0aC5tYXgoTWF0aC5hYnMoeCAtIHB4KSwgMSk7XHJcbiAgICAgICAgZHkgPSAoeSAtIHB5KSAvIE1hdGgubWF4KE1hdGguYWJzKHkgLSBweSksIDEpO1xyXG5cclxuICAgICAgICAvLyBzZWFyY2ggZGlhZ29uYWxseVxyXG4gICAgICAgIGlmIChkeCAhPT0gMCAmJiBkeSAhPT0gMCkge1xyXG4gICAgICAgICAgICBpZiAoZ3JpZC5pc1dhbGthYmxlQXQoeCwgeSArIGR5KSkge1xyXG4gICAgICAgICAgICAgICAgbmVpZ2hib3JzLnB1c2goW3gsIHkgKyBkeV0pO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGlmIChncmlkLmlzV2Fsa2FibGVBdCh4ICsgZHgsIHkpKSB7XHJcbiAgICAgICAgICAgICAgICBuZWlnaGJvcnMucHVzaChbeCArIGR4LCB5XSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgaWYgKGdyaWQuaXNXYWxrYWJsZUF0KHggKyBkeCwgeSArIGR5KSkge1xyXG4gICAgICAgICAgICAgICAgbmVpZ2hib3JzLnB1c2goW3ggKyBkeCwgeSArIGR5XSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgaWYgKCFncmlkLmlzV2Fsa2FibGVBdCh4IC0gZHgsIHkpKSB7XHJcbiAgICAgICAgICAgICAgICBuZWlnaGJvcnMucHVzaChbeCAtIGR4LCB5ICsgZHldKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBpZiAoIWdyaWQuaXNXYWxrYWJsZUF0KHgsIHkgLSBkeSkpIHtcclxuICAgICAgICAgICAgICAgIG5laWdoYm9ycy5wdXNoKFt4ICsgZHgsIHkgLSBkeV0pO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICAgIC8vIHNlYXJjaCBob3Jpem9udGFsbHkvdmVydGljYWxseVxyXG4gICAgICAgIGVsc2Uge1xyXG4gICAgICAgICAgICBpZihkeCA9PT0gMCkge1xyXG4gICAgICAgICAgICAgICAgaWYgKGdyaWQuaXNXYWxrYWJsZUF0KHgsIHkgKyBkeSkpIHtcclxuICAgICAgICAgICAgICAgICAgICBuZWlnaGJvcnMucHVzaChbeCwgeSArIGR5XSk7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBpZiAoIWdyaWQuaXNXYWxrYWJsZUF0KHggKyAxLCB5KSkge1xyXG4gICAgICAgICAgICAgICAgICAgIG5laWdoYm9ycy5wdXNoKFt4ICsgMSwgeSArIGR5XSk7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBpZiAoIWdyaWQuaXNXYWxrYWJsZUF0KHggLSAxLCB5KSkge1xyXG4gICAgICAgICAgICAgICAgICAgIG5laWdoYm9ycy5wdXNoKFt4IC0gMSwgeSArIGR5XSk7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgZWxzZSB7XHJcbiAgICAgICAgICAgICAgICBpZiAoZ3JpZC5pc1dhbGthYmxlQXQoeCArIGR4LCB5KSkge1xyXG4gICAgICAgICAgICAgICAgICAgIG5laWdoYm9ycy5wdXNoKFt4ICsgZHgsIHldKTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIGlmICghZ3JpZC5pc1dhbGthYmxlQXQoeCwgeSArIDEpKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgbmVpZ2hib3JzLnB1c2goW3ggKyBkeCwgeSArIDFdKTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIGlmICghZ3JpZC5pc1dhbGthYmxlQXQoeCwgeSAtIDEpKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgbmVpZ2hib3JzLnB1c2goW3ggKyBkeCwgeSAtIDFdKTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgIH1cclxuICAgIC8vIHJldHVybiBhbGwgbmVpZ2hib3JzXHJcbiAgICBlbHNlIHtcclxuICAgICAgICBuZWlnaGJvck5vZGVzID0gZ3JpZC5nZXROZWlnaGJvcnMobm9kZSwgRGlhZ29uYWxNb3ZlbWVudC5BbHdheXMpO1xyXG4gICAgICAgIGZvciAoaSA9IDAsIGwgPSBuZWlnaGJvck5vZGVzLmxlbmd0aDsgaSA8IGw7ICsraSkge1xyXG4gICAgICAgICAgICBuZWlnaGJvck5vZGUgPSBuZWlnaGJvck5vZGVzW2ldO1xyXG4gICAgICAgICAgICBuZWlnaGJvcnMucHVzaChbbmVpZ2hib3JOb2RlLngsIG5laWdoYm9yTm9kZS55XSk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHJldHVybiBuZWlnaGJvcnM7XHJcbn07XHJcblxyXG5tb2R1bGUuZXhwb3J0cyA9IEpQRkFsd2F5c01vdmVEaWFnb25hbGx5O1xyXG4iLCAiLyoqXHJcbiAqIEBhdXRob3IgaW1vciAvIGh0dHBzOi8vZ2l0aHViLmNvbS9pbW9yXHJcbiAqL1xyXG52YXIgSnVtcFBvaW50RmluZGVyQmFzZSA9IHJlcXVpcmUoJy4vSnVtcFBvaW50RmluZGVyQmFzZScpO1xyXG52YXIgRGlhZ29uYWxNb3ZlbWVudCA9IHJlcXVpcmUoJy4uL2NvcmUvRGlhZ29uYWxNb3ZlbWVudCcpO1xyXG5cclxuLyoqXHJcbiAqIFBhdGggZmluZGVyIHVzaW5nIHRoZSBKdW1wIFBvaW50IFNlYXJjaCBhbGdvcml0aG0gd2hpY2ggbW92ZXNcclxuICogZGlhZ29uYWxseSBvbmx5IHdoZW4gdGhlcmUgYXJlIG5vIG9ic3RhY2xlcy5cclxuICovXHJcbmZ1bmN0aW9uIEpQRk1vdmVEaWFnb25hbGx5SWZOb09ic3RhY2xlcyhvcHQpIHtcclxuICAgIEp1bXBQb2ludEZpbmRlckJhc2UuY2FsbCh0aGlzLCBvcHQpO1xyXG59XHJcblxyXG5KUEZNb3ZlRGlhZ29uYWxseUlmTm9PYnN0YWNsZXMucHJvdG90eXBlID0gbmV3IEp1bXBQb2ludEZpbmRlckJhc2UoKTtcclxuSlBGTW92ZURpYWdvbmFsbHlJZk5vT2JzdGFjbGVzLnByb3RvdHlwZS5jb25zdHJ1Y3RvciA9IEpQRk1vdmVEaWFnb25hbGx5SWZOb09ic3RhY2xlcztcclxuXHJcbi8qKlxyXG4gKiBTZWFyY2ggcmVjdXJzaXZlbHkgaW4gdGhlIGRpcmVjdGlvbiAocGFyZW50IC0+IGNoaWxkKSwgc3RvcHBpbmcgb25seSB3aGVuIGFcclxuICoganVtcCBwb2ludCBpcyBmb3VuZC5cclxuICogQHByb3RlY3RlZFxyXG4gKiBAcmV0dXJuIHtBcnJheTxBcnJheTxudW1iZXI+Pn0gVGhlIHgsIHkgY29vcmRpbmF0ZSBvZiB0aGUganVtcCBwb2ludFxyXG4gKiAgICAgZm91bmQsIG9yIG51bGwgaWYgbm90IGZvdW5kXHJcbiAqL1xyXG5KUEZNb3ZlRGlhZ29uYWxseUlmTm9PYnN0YWNsZXMucHJvdG90eXBlLl9qdW1wID0gZnVuY3Rpb24oeCwgeSwgcHgsIHB5KSB7XHJcbiAgICB2YXIgZ3JpZCA9IHRoaXMuZ3JpZCxcclxuICAgICAgICBkeCA9IHggLSBweCwgZHkgPSB5IC0gcHk7XHJcblxyXG4gICAgaWYgKCFncmlkLmlzV2Fsa2FibGVBdCh4LCB5KSkge1xyXG4gICAgICAgIHJldHVybiBudWxsO1xyXG4gICAgfVxyXG5cclxuICAgIGlmKHRoaXMudHJhY2tKdW1wUmVjdXJzaW9uID09PSB0cnVlKSB7XHJcbiAgICAgICAgZ3JpZC5nZXROb2RlQXQoeCwgeSkudGVzdGVkID0gdHJ1ZTtcclxuICAgIH1cclxuXHJcbiAgICBpZiAoZ3JpZC5nZXROb2RlQXQoeCwgeSkgPT09IHRoaXMuZW5kTm9kZSkge1xyXG4gICAgICAgIHJldHVybiBbeCwgeV07XHJcbiAgICB9XHJcblxyXG4gICAgLy8gY2hlY2sgZm9yIGZvcmNlZCBuZWlnaGJvcnNcclxuICAgIC8vIGFsb25nIHRoZSBkaWFnb25hbFxyXG4gICAgaWYgKGR4ICE9PSAwICYmIGR5ICE9PSAwKSB7XHJcbiAgICAgICAgLy8gaWYgKChncmlkLmlzV2Fsa2FibGVBdCh4IC0gZHgsIHkgKyBkeSkgJiYgIWdyaWQuaXNXYWxrYWJsZUF0KHggLSBkeCwgeSkpIHx8XHJcbiAgICAgICAgICAgIC8vIChncmlkLmlzV2Fsa2FibGVBdCh4ICsgZHgsIHkgLSBkeSkgJiYgIWdyaWQuaXNXYWxrYWJsZUF0KHgsIHkgLSBkeSkpKSB7XHJcbiAgICAgICAgICAgIC8vIHJldHVybiBbeCwgeV07XHJcbiAgICAgICAgLy8gfVxyXG4gICAgICAgIC8vIHdoZW4gbW92aW5nIGRpYWdvbmFsbHksIG11c3QgY2hlY2sgZm9yIHZlcnRpY2FsL2hvcml6b250YWwganVtcCBwb2ludHNcclxuICAgICAgICBpZiAodGhpcy5fanVtcCh4ICsgZHgsIHksIHgsIHkpIHx8IHRoaXMuX2p1bXAoeCwgeSArIGR5LCB4LCB5KSkge1xyXG4gICAgICAgICAgICByZXR1cm4gW3gsIHldO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuICAgIC8vIGhvcml6b250YWxseS92ZXJ0aWNhbGx5XHJcbiAgICBlbHNlIHtcclxuICAgICAgICBpZiAoZHggIT09IDApIHtcclxuICAgICAgICAgICAgaWYgKChncmlkLmlzV2Fsa2FibGVBdCh4LCB5IC0gMSkgJiYgIWdyaWQuaXNXYWxrYWJsZUF0KHggLSBkeCwgeSAtIDEpKSB8fFxyXG4gICAgICAgICAgICAgICAgKGdyaWQuaXNXYWxrYWJsZUF0KHgsIHkgKyAxKSAmJiAhZ3JpZC5pc1dhbGthYmxlQXQoeCAtIGR4LCB5ICsgMSkpKSB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gW3gsIHldO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGVsc2UgaWYgKGR5ICE9PSAwKSB7XHJcbiAgICAgICAgICAgIGlmICgoZ3JpZC5pc1dhbGthYmxlQXQoeCAtIDEsIHkpICYmICFncmlkLmlzV2Fsa2FibGVBdCh4IC0gMSwgeSAtIGR5KSkgfHxcclxuICAgICAgICAgICAgICAgIChncmlkLmlzV2Fsa2FibGVBdCh4ICsgMSwgeSkgJiYgIWdyaWQuaXNXYWxrYWJsZUF0KHggKyAxLCB5IC0gZHkpKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIFt4LCB5XTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAvLyBXaGVuIG1vdmluZyB2ZXJ0aWNhbGx5LCBtdXN0IGNoZWNrIGZvciBob3Jpem9udGFsIGp1bXAgcG9pbnRzXHJcbiAgICAgICAgICAgIC8vIGlmICh0aGlzLl9qdW1wKHggKyAxLCB5LCB4LCB5KSB8fCB0aGlzLl9qdW1wKHggLSAxLCB5LCB4LCB5KSkge1xyXG4gICAgICAgICAgICAgICAgLy8gcmV0dXJuIFt4LCB5XTtcclxuICAgICAgICAgICAgLy8gfVxyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvLyBtb3ZpbmcgZGlhZ29uYWxseSwgbXVzdCBtYWtlIHN1cmUgb25lIG9mIHRoZSB2ZXJ0aWNhbC9ob3Jpem9udGFsXHJcbiAgICAvLyBuZWlnaGJvcnMgaXMgb3BlbiB0byBhbGxvdyB0aGUgcGF0aFxyXG4gICAgaWYgKGdyaWQuaXNXYWxrYWJsZUF0KHggKyBkeCwgeSkgJiYgZ3JpZC5pc1dhbGthYmxlQXQoeCwgeSArIGR5KSkge1xyXG4gICAgICAgIHJldHVybiB0aGlzLl9qdW1wKHggKyBkeCwgeSArIGR5LCB4LCB5KTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgICAgcmV0dXJuIG51bGw7XHJcbiAgICB9XHJcbn07XHJcblxyXG4vKipcclxuICogRmluZCB0aGUgbmVpZ2hib3JzIGZvciB0aGUgZ2l2ZW4gbm9kZS4gSWYgdGhlIG5vZGUgaGFzIGEgcGFyZW50LFxyXG4gKiBwcnVuZSB0aGUgbmVpZ2hib3JzIGJhc2VkIG9uIHRoZSBqdW1wIHBvaW50IHNlYXJjaCBhbGdvcml0aG0sIG90aGVyd2lzZVxyXG4gKiByZXR1cm4gYWxsIGF2YWlsYWJsZSBuZWlnaGJvcnMuXHJcbiAqIEByZXR1cm4ge0FycmF5PEFycmF5PG51bWJlcj4+fSBUaGUgbmVpZ2hib3JzIGZvdW5kLlxyXG4gKi9cclxuSlBGTW92ZURpYWdvbmFsbHlJZk5vT2JzdGFjbGVzLnByb3RvdHlwZS5fZmluZE5laWdoYm9ycyA9IGZ1bmN0aW9uKG5vZGUpIHtcclxuICAgIHZhciBwYXJlbnQgPSBub2RlLnBhcmVudCxcclxuICAgICAgICB4ID0gbm9kZS54LCB5ID0gbm9kZS55LFxyXG4gICAgICAgIGdyaWQgPSB0aGlzLmdyaWQsXHJcbiAgICAgICAgcHgsIHB5LCBueCwgbnksIGR4LCBkeSxcclxuICAgICAgICBuZWlnaGJvcnMgPSBbXSwgbmVpZ2hib3JOb2RlcywgbmVpZ2hib3JOb2RlLCBpLCBsO1xyXG5cclxuICAgIC8vIGRpcmVjdGVkIHBydW5pbmc6IGNhbiBpZ25vcmUgbW9zdCBuZWlnaGJvcnMsIHVubGVzcyBmb3JjZWQuXHJcbiAgICBpZiAocGFyZW50KSB7XHJcbiAgICAgICAgcHggPSBwYXJlbnQueDtcclxuICAgICAgICBweSA9IHBhcmVudC55O1xyXG4gICAgICAgIC8vIGdldCB0aGUgbm9ybWFsaXplZCBkaXJlY3Rpb24gb2YgdHJhdmVsXHJcbiAgICAgICAgZHggPSAoeCAtIHB4KSAvIE1hdGgubWF4KE1hdGguYWJzKHggLSBweCksIDEpO1xyXG4gICAgICAgIGR5ID0gKHkgLSBweSkgLyBNYXRoLm1heChNYXRoLmFicyh5IC0gcHkpLCAxKTtcclxuXHJcbiAgICAgICAgLy8gc2VhcmNoIGRpYWdvbmFsbHlcclxuICAgICAgICBpZiAoZHggIT09IDAgJiYgZHkgIT09IDApIHtcclxuICAgICAgICAgICAgaWYgKGdyaWQuaXNXYWxrYWJsZUF0KHgsIHkgKyBkeSkpIHtcclxuICAgICAgICAgICAgICAgIG5laWdoYm9ycy5wdXNoKFt4LCB5ICsgZHldKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBpZiAoZ3JpZC5pc1dhbGthYmxlQXQoeCArIGR4LCB5KSkge1xyXG4gICAgICAgICAgICAgICAgbmVpZ2hib3JzLnB1c2goW3ggKyBkeCwgeV0pO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGlmIChncmlkLmlzV2Fsa2FibGVBdCh4LCB5ICsgZHkpICYmIGdyaWQuaXNXYWxrYWJsZUF0KHggKyBkeCwgeSkpIHtcclxuICAgICAgICAgICAgICAgIG5laWdoYm9ycy5wdXNoKFt4ICsgZHgsIHkgKyBkeV0pO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICAgIC8vIHNlYXJjaCBob3Jpem9udGFsbHkvdmVydGljYWxseVxyXG4gICAgICAgIGVsc2Uge1xyXG4gICAgICAgICAgICB2YXIgaXNOZXh0V2Fsa2FibGU7XHJcbiAgICAgICAgICAgIGlmIChkeCAhPT0gMCkge1xyXG4gICAgICAgICAgICAgICAgaXNOZXh0V2Fsa2FibGUgPSBncmlkLmlzV2Fsa2FibGVBdCh4ICsgZHgsIHkpO1xyXG4gICAgICAgICAgICAgICAgdmFyIGlzVG9wV2Fsa2FibGUgPSBncmlkLmlzV2Fsa2FibGVBdCh4LCB5ICsgMSk7XHJcbiAgICAgICAgICAgICAgICB2YXIgaXNCb3R0b21XYWxrYWJsZSA9IGdyaWQuaXNXYWxrYWJsZUF0KHgsIHkgLSAxKTtcclxuXHJcbiAgICAgICAgICAgICAgICBpZiAoaXNOZXh0V2Fsa2FibGUpIHtcclxuICAgICAgICAgICAgICAgICAgICBuZWlnaGJvcnMucHVzaChbeCArIGR4LCB5XSk7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKGlzVG9wV2Fsa2FibGUpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgbmVpZ2hib3JzLnB1c2goW3ggKyBkeCwgeSArIDFdKTtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKGlzQm90dG9tV2Fsa2FibGUpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgbmVpZ2hib3JzLnB1c2goW3ggKyBkeCwgeSAtIDFdKTtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBpZiAoaXNUb3BXYWxrYWJsZSkge1xyXG4gICAgICAgICAgICAgICAgICAgIG5laWdoYm9ycy5wdXNoKFt4LCB5ICsgMV0pO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgaWYgKGlzQm90dG9tV2Fsa2FibGUpIHtcclxuICAgICAgICAgICAgICAgICAgICBuZWlnaGJvcnMucHVzaChbeCwgeSAtIDFdKTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBlbHNlIGlmIChkeSAhPT0gMCkge1xyXG4gICAgICAgICAgICAgICAgaXNOZXh0V2Fsa2FibGUgPSBncmlkLmlzV2Fsa2FibGVBdCh4LCB5ICsgZHkpO1xyXG4gICAgICAgICAgICAgICAgdmFyIGlzUmlnaHRXYWxrYWJsZSA9IGdyaWQuaXNXYWxrYWJsZUF0KHggKyAxLCB5KTtcclxuICAgICAgICAgICAgICAgIHZhciBpc0xlZnRXYWxrYWJsZSA9IGdyaWQuaXNXYWxrYWJsZUF0KHggLSAxLCB5KTtcclxuXHJcbiAgICAgICAgICAgICAgICBpZiAoaXNOZXh0V2Fsa2FibGUpIHtcclxuICAgICAgICAgICAgICAgICAgICBuZWlnaGJvcnMucHVzaChbeCwgeSArIGR5XSk7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKGlzUmlnaHRXYWxrYWJsZSkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBuZWlnaGJvcnMucHVzaChbeCArIDEsIHkgKyBkeV0pO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICBpZiAoaXNMZWZ0V2Fsa2FibGUpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgbmVpZ2hib3JzLnB1c2goW3ggLSAxLCB5ICsgZHldKTtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBpZiAoaXNSaWdodFdhbGthYmxlKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgbmVpZ2hib3JzLnB1c2goW3ggKyAxLCB5XSk7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBpZiAoaXNMZWZ0V2Fsa2FibGUpIHtcclxuICAgICAgICAgICAgICAgICAgICBuZWlnaGJvcnMucHVzaChbeCAtIDEsIHldKTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgIH1cclxuICAgIC8vIHJldHVybiBhbGwgbmVpZ2hib3JzXHJcbiAgICBlbHNlIHtcclxuICAgICAgICBuZWlnaGJvck5vZGVzID0gZ3JpZC5nZXROZWlnaGJvcnMobm9kZSwgRGlhZ29uYWxNb3ZlbWVudC5Pbmx5V2hlbk5vT2JzdGFjbGVzKTtcclxuICAgICAgICBmb3IgKGkgPSAwLCBsID0gbmVpZ2hib3JOb2Rlcy5sZW5ndGg7IGkgPCBsOyArK2kpIHtcclxuICAgICAgICAgICAgbmVpZ2hib3JOb2RlID0gbmVpZ2hib3JOb2Rlc1tpXTtcclxuICAgICAgICAgICAgbmVpZ2hib3JzLnB1c2goW25laWdoYm9yTm9kZS54LCBuZWlnaGJvck5vZGUueV0pO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICByZXR1cm4gbmVpZ2hib3JzO1xyXG59O1xyXG5cclxubW9kdWxlLmV4cG9ydHMgPSBKUEZNb3ZlRGlhZ29uYWxseUlmTm9PYnN0YWNsZXM7XHJcbiIsICIvKipcclxuICogQGF1dGhvciBpbW9yIC8gaHR0cHM6Ly9naXRodWIuY29tL2ltb3JcclxuICovXHJcbnZhciBKdW1wUG9pbnRGaW5kZXJCYXNlID0gcmVxdWlyZSgnLi9KdW1wUG9pbnRGaW5kZXJCYXNlJyk7XHJcbnZhciBEaWFnb25hbE1vdmVtZW50ID0gcmVxdWlyZSgnLi4vY29yZS9EaWFnb25hbE1vdmVtZW50Jyk7XHJcblxyXG4vKipcclxuICogUGF0aCBmaW5kZXIgdXNpbmcgdGhlIEp1bXAgUG9pbnQgU2VhcmNoIGFsZ29yaXRobSB3aGljaCBtb3Zlc1xyXG4gKiBkaWFnb25hbGx5IG9ubHkgd2hlbiB0aGVyZSBpcyBhdCBtb3N0IG9uZSBvYnN0YWNsZS5cclxuICovXHJcbmZ1bmN0aW9uIEpQRk1vdmVEaWFnb25hbGx5SWZBdE1vc3RPbmVPYnN0YWNsZShvcHQpIHtcclxuICAgIEp1bXBQb2ludEZpbmRlckJhc2UuY2FsbCh0aGlzLCBvcHQpO1xyXG59XHJcblxyXG5KUEZNb3ZlRGlhZ29uYWxseUlmQXRNb3N0T25lT2JzdGFjbGUucHJvdG90eXBlID0gbmV3IEp1bXBQb2ludEZpbmRlckJhc2UoKTtcclxuSlBGTW92ZURpYWdvbmFsbHlJZkF0TW9zdE9uZU9ic3RhY2xlLnByb3RvdHlwZS5jb25zdHJ1Y3RvciA9IEpQRk1vdmVEaWFnb25hbGx5SWZBdE1vc3RPbmVPYnN0YWNsZTtcclxuXHJcbi8qKlxyXG4gKiBTZWFyY2ggcmVjdXJzaXZlbHkgaW4gdGhlIGRpcmVjdGlvbiAocGFyZW50IC0+IGNoaWxkKSwgc3RvcHBpbmcgb25seSB3aGVuIGFcclxuICoganVtcCBwb2ludCBpcyBmb3VuZC5cclxuICogQHByb3RlY3RlZFxyXG4gKiBAcmV0dXJuIHtBcnJheTxBcnJheTxudW1iZXI+Pn0gVGhlIHgsIHkgY29vcmRpbmF0ZSBvZiB0aGUganVtcCBwb2ludFxyXG4gKiAgICAgZm91bmQsIG9yIG51bGwgaWYgbm90IGZvdW5kXHJcbiAqL1xyXG5KUEZNb3ZlRGlhZ29uYWxseUlmQXRNb3N0T25lT2JzdGFjbGUucHJvdG90eXBlLl9qdW1wID0gZnVuY3Rpb24oeCwgeSwgcHgsIHB5KSB7XHJcbiAgICB2YXIgZ3JpZCA9IHRoaXMuZ3JpZCxcclxuICAgICAgICBkeCA9IHggLSBweCwgZHkgPSB5IC0gcHk7XHJcblxyXG4gICAgaWYgKCFncmlkLmlzV2Fsa2FibGVBdCh4LCB5KSkge1xyXG4gICAgICAgIHJldHVybiBudWxsO1xyXG4gICAgfVxyXG5cclxuICAgIGlmKHRoaXMudHJhY2tKdW1wUmVjdXJzaW9uID09PSB0cnVlKSB7XHJcbiAgICAgICAgZ3JpZC5nZXROb2RlQXQoeCwgeSkudGVzdGVkID0gdHJ1ZTtcclxuICAgIH1cclxuXHJcbiAgICBpZiAoZ3JpZC5nZXROb2RlQXQoeCwgeSkgPT09IHRoaXMuZW5kTm9kZSkge1xyXG4gICAgICAgIHJldHVybiBbeCwgeV07XHJcbiAgICB9XHJcblxyXG4gICAgLy8gY2hlY2sgZm9yIGZvcmNlZCBuZWlnaGJvcnNcclxuICAgIC8vIGFsb25nIHRoZSBkaWFnb25hbFxyXG4gICAgaWYgKGR4ICE9PSAwICYmIGR5ICE9PSAwKSB7XHJcbiAgICAgICAgaWYgKChncmlkLmlzV2Fsa2FibGVBdCh4IC0gZHgsIHkgKyBkeSkgJiYgIWdyaWQuaXNXYWxrYWJsZUF0KHggLSBkeCwgeSkpIHx8XHJcbiAgICAgICAgICAgIChncmlkLmlzV2Fsa2FibGVBdCh4ICsgZHgsIHkgLSBkeSkgJiYgIWdyaWQuaXNXYWxrYWJsZUF0KHgsIHkgLSBkeSkpKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBbeCwgeV07XHJcbiAgICAgICAgfVxyXG4gICAgICAgIC8vIHdoZW4gbW92aW5nIGRpYWdvbmFsbHksIG11c3QgY2hlY2sgZm9yIHZlcnRpY2FsL2hvcml6b250YWwganVtcCBwb2ludHNcclxuICAgICAgICBpZiAodGhpcy5fanVtcCh4ICsgZHgsIHksIHgsIHkpIHx8IHRoaXMuX2p1bXAoeCwgeSArIGR5LCB4LCB5KSkge1xyXG4gICAgICAgICAgICByZXR1cm4gW3gsIHldO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuICAgIC8vIGhvcml6b250YWxseS92ZXJ0aWNhbGx5XHJcbiAgICBlbHNlIHtcclxuICAgICAgICBpZiggZHggIT09IDAgKSB7IC8vIG1vdmluZyBhbG9uZyB4XHJcbiAgICAgICAgICAgIGlmKChncmlkLmlzV2Fsa2FibGVBdCh4ICsgZHgsIHkgKyAxKSAmJiAhZ3JpZC5pc1dhbGthYmxlQXQoeCwgeSArIDEpKSB8fFxyXG4gICAgICAgICAgICAgICAoZ3JpZC5pc1dhbGthYmxlQXQoeCArIGR4LCB5IC0gMSkgJiYgIWdyaWQuaXNXYWxrYWJsZUF0KHgsIHkgLSAxKSkpIHtcclxuICAgICAgICAgICAgICAgIHJldHVybiBbeCwgeV07XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICAgICAgZWxzZSB7XHJcbiAgICAgICAgICAgIGlmKChncmlkLmlzV2Fsa2FibGVBdCh4ICsgMSwgeSArIGR5KSAmJiAhZ3JpZC5pc1dhbGthYmxlQXQoeCArIDEsIHkpKSB8fFxyXG4gICAgICAgICAgICAgICAoZ3JpZC5pc1dhbGthYmxlQXQoeCAtIDEsIHkgKyBkeSkgJiYgIWdyaWQuaXNXYWxrYWJsZUF0KHggLSAxLCB5KSkpIHtcclxuICAgICAgICAgICAgICAgIHJldHVybiBbeCwgeV07XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLy8gbW92aW5nIGRpYWdvbmFsbHksIG11c3QgbWFrZSBzdXJlIG9uZSBvZiB0aGUgdmVydGljYWwvaG9yaXpvbnRhbFxyXG4gICAgLy8gbmVpZ2hib3JzIGlzIG9wZW4gdG8gYWxsb3cgdGhlIHBhdGhcclxuICAgIGlmIChncmlkLmlzV2Fsa2FibGVBdCh4ICsgZHgsIHkpIHx8IGdyaWQuaXNXYWxrYWJsZUF0KHgsIHkgKyBkeSkpIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5fanVtcCh4ICsgZHgsIHkgKyBkeSwgeCwgeSk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICAgIHJldHVybiBudWxsO1xyXG4gICAgfVxyXG59O1xyXG5cclxuLyoqXHJcbiAqIEZpbmQgdGhlIG5laWdoYm9ycyBmb3IgdGhlIGdpdmVuIG5vZGUuIElmIHRoZSBub2RlIGhhcyBhIHBhcmVudCxcclxuICogcHJ1bmUgdGhlIG5laWdoYm9ycyBiYXNlZCBvbiB0aGUganVtcCBwb2ludCBzZWFyY2ggYWxnb3JpdGhtLCBvdGhlcndpc2VcclxuICogcmV0dXJuIGFsbCBhdmFpbGFibGUgbmVpZ2hib3JzLlxyXG4gKiBAcmV0dXJuIHtBcnJheTxBcnJheTxudW1iZXI+Pn0gVGhlIG5laWdoYm9ycyBmb3VuZC5cclxuICovXHJcbkpQRk1vdmVEaWFnb25hbGx5SWZBdE1vc3RPbmVPYnN0YWNsZS5wcm90b3R5cGUuX2ZpbmROZWlnaGJvcnMgPSBmdW5jdGlvbihub2RlKSB7XHJcbiAgICB2YXIgcGFyZW50ID0gbm9kZS5wYXJlbnQsXHJcbiAgICAgICAgeCA9IG5vZGUueCwgeSA9IG5vZGUueSxcclxuICAgICAgICBncmlkID0gdGhpcy5ncmlkLFxyXG4gICAgICAgIHB4LCBweSwgbngsIG55LCBkeCwgZHksXHJcbiAgICAgICAgbmVpZ2hib3JzID0gW10sIG5laWdoYm9yTm9kZXMsIG5laWdoYm9yTm9kZSwgaSwgbDtcclxuXHJcbiAgICAvLyBkaXJlY3RlZCBwcnVuaW5nOiBjYW4gaWdub3JlIG1vc3QgbmVpZ2hib3JzLCB1bmxlc3MgZm9yY2VkLlxyXG4gICAgaWYgKHBhcmVudCkge1xyXG4gICAgICAgIHB4ID0gcGFyZW50Lng7XHJcbiAgICAgICAgcHkgPSBwYXJlbnQueTtcclxuICAgICAgICAvLyBnZXQgdGhlIG5vcm1hbGl6ZWQgZGlyZWN0aW9uIG9mIHRyYXZlbFxyXG4gICAgICAgIGR4ID0gKHggLSBweCkgLyBNYXRoLm1heChNYXRoLmFicyh4IC0gcHgpLCAxKTtcclxuICAgICAgICBkeSA9ICh5IC0gcHkpIC8gTWF0aC5tYXgoTWF0aC5hYnMoeSAtIHB5KSwgMSk7XHJcblxyXG4gICAgICAgIC8vIHNlYXJjaCBkaWFnb25hbGx5XHJcbiAgICAgICAgaWYgKGR4ICE9PSAwICYmIGR5ICE9PSAwKSB7XHJcbiAgICAgICAgICAgIGlmIChncmlkLmlzV2Fsa2FibGVBdCh4LCB5ICsgZHkpKSB7XHJcbiAgICAgICAgICAgICAgICBuZWlnaGJvcnMucHVzaChbeCwgeSArIGR5XSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgaWYgKGdyaWQuaXNXYWxrYWJsZUF0KHggKyBkeCwgeSkpIHtcclxuICAgICAgICAgICAgICAgIG5laWdoYm9ycy5wdXNoKFt4ICsgZHgsIHldKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBpZiAoZ3JpZC5pc1dhbGthYmxlQXQoeCwgeSArIGR5KSB8fCBncmlkLmlzV2Fsa2FibGVBdCh4ICsgZHgsIHkpKSB7XHJcbiAgICAgICAgICAgICAgICBuZWlnaGJvcnMucHVzaChbeCArIGR4LCB5ICsgZHldKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBpZiAoIWdyaWQuaXNXYWxrYWJsZUF0KHggLSBkeCwgeSkgJiYgZ3JpZC5pc1dhbGthYmxlQXQoeCwgeSArIGR5KSkge1xyXG4gICAgICAgICAgICAgICAgbmVpZ2hib3JzLnB1c2goW3ggLSBkeCwgeSArIGR5XSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgaWYgKCFncmlkLmlzV2Fsa2FibGVBdCh4LCB5IC0gZHkpICYmIGdyaWQuaXNXYWxrYWJsZUF0KHggKyBkeCwgeSkpIHtcclxuICAgICAgICAgICAgICAgIG5laWdoYm9ycy5wdXNoKFt4ICsgZHgsIHkgLSBkeV0pO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICAgIC8vIHNlYXJjaCBob3Jpem9udGFsbHkvdmVydGljYWxseVxyXG4gICAgICAgIGVsc2Uge1xyXG4gICAgICAgICAgICBpZihkeCA9PT0gMCkge1xyXG4gICAgICAgICAgICAgICAgaWYgKGdyaWQuaXNXYWxrYWJsZUF0KHgsIHkgKyBkeSkpIHtcclxuICAgICAgICAgICAgICAgICAgICBuZWlnaGJvcnMucHVzaChbeCwgeSArIGR5XSk7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKCFncmlkLmlzV2Fsa2FibGVBdCh4ICsgMSwgeSkpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgbmVpZ2hib3JzLnB1c2goW3ggKyAxLCB5ICsgZHldKTtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKCFncmlkLmlzV2Fsa2FibGVBdCh4IC0gMSwgeSkpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgbmVpZ2hib3JzLnB1c2goW3ggLSAxLCB5ICsgZHldKTtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgZWxzZSB7XHJcbiAgICAgICAgICAgICAgICBpZiAoZ3JpZC5pc1dhbGthYmxlQXQoeCArIGR4LCB5KSkge1xyXG4gICAgICAgICAgICAgICAgICAgIG5laWdoYm9ycy5wdXNoKFt4ICsgZHgsIHldKTtcclxuICAgICAgICAgICAgICAgICAgICBpZiAoIWdyaWQuaXNXYWxrYWJsZUF0KHgsIHkgKyAxKSkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBuZWlnaGJvcnMucHVzaChbeCArIGR4LCB5ICsgMV0pO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICBpZiAoIWdyaWQuaXNXYWxrYWJsZUF0KHgsIHkgLSAxKSkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBuZWlnaGJvcnMucHVzaChbeCArIGR4LCB5IC0gMV0pO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgIH1cclxuICAgIC8vIHJldHVybiBhbGwgbmVpZ2hib3JzXHJcbiAgICBlbHNlIHtcclxuICAgICAgICBuZWlnaGJvck5vZGVzID0gZ3JpZC5nZXROZWlnaGJvcnMobm9kZSwgRGlhZ29uYWxNb3ZlbWVudC5JZkF0TW9zdE9uZU9ic3RhY2xlKTtcclxuICAgICAgICBmb3IgKGkgPSAwLCBsID0gbmVpZ2hib3JOb2Rlcy5sZW5ndGg7IGkgPCBsOyArK2kpIHtcclxuICAgICAgICAgICAgbmVpZ2hib3JOb2RlID0gbmVpZ2hib3JOb2Rlc1tpXTtcclxuICAgICAgICAgICAgbmVpZ2hib3JzLnB1c2goW25laWdoYm9yTm9kZS54LCBuZWlnaGJvck5vZGUueV0pO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICByZXR1cm4gbmVpZ2hib3JzO1xyXG59O1xyXG5cclxubW9kdWxlLmV4cG9ydHMgPSBKUEZNb3ZlRGlhZ29uYWxseUlmQXRNb3N0T25lT2JzdGFjbGU7XHJcbiIsICIvKipcclxuICogQGF1dGhvciBhbmllcm8gLyBodHRwczovL2dpdGh1Yi5jb20vYW5pZXJvXHJcbiAqL1xyXG52YXIgRGlhZ29uYWxNb3ZlbWVudCA9IHJlcXVpcmUoJy4uL2NvcmUvRGlhZ29uYWxNb3ZlbWVudCcpO1xyXG52YXIgSlBGTmV2ZXJNb3ZlRGlhZ29uYWxseSA9IHJlcXVpcmUoJy4vSlBGTmV2ZXJNb3ZlRGlhZ29uYWxseScpO1xyXG52YXIgSlBGQWx3YXlzTW92ZURpYWdvbmFsbHkgPSByZXF1aXJlKCcuL0pQRkFsd2F5c01vdmVEaWFnb25hbGx5Jyk7XHJcbnZhciBKUEZNb3ZlRGlhZ29uYWxseUlmTm9PYnN0YWNsZXMgPSByZXF1aXJlKCcuL0pQRk1vdmVEaWFnb25hbGx5SWZOb09ic3RhY2xlcycpO1xyXG52YXIgSlBGTW92ZURpYWdvbmFsbHlJZkF0TW9zdE9uZU9ic3RhY2xlID0gcmVxdWlyZSgnLi9KUEZNb3ZlRGlhZ29uYWxseUlmQXRNb3N0T25lT2JzdGFjbGUnKTtcclxuXHJcbi8qKlxyXG4gKiBQYXRoIGZpbmRlciB1c2luZyB0aGUgSnVtcCBQb2ludCBTZWFyY2ggYWxnb3JpdGhtXHJcbiAqIEBwYXJhbSB7T2JqZWN0fSBvcHRcclxuICogQHBhcmFtIHtmdW5jdGlvbn0gb3B0LmhldXJpc3RpYyBIZXVyaXN0aWMgZnVuY3Rpb24gdG8gZXN0aW1hdGUgdGhlIGRpc3RhbmNlXHJcbiAqICAgICAoZGVmYXVsdHMgdG8gbWFuaGF0dGFuKS5cclxuICogQHBhcmFtIHtEaWFnb25hbE1vdmVtZW50fSBvcHQuZGlhZ29uYWxNb3ZlbWVudCBDb25kaXRpb24gdW5kZXIgd2hpY2ggZGlhZ29uYWxcclxuICogICAgICBtb3ZlbWVudCB3aWxsIGJlIGFsbG93ZWQuXHJcbiAqL1xyXG5mdW5jdGlvbiBKdW1wUG9pbnRGaW5kZXIob3B0KSB7XHJcbiAgICBvcHQgPSBvcHQgfHwge307XHJcbiAgICBpZiAob3B0LmRpYWdvbmFsTW92ZW1lbnQgPT09IERpYWdvbmFsTW92ZW1lbnQuTmV2ZXIpIHtcclxuICAgICAgICByZXR1cm4gbmV3IEpQRk5ldmVyTW92ZURpYWdvbmFsbHkob3B0KTtcclxuICAgIH0gZWxzZSBpZiAob3B0LmRpYWdvbmFsTW92ZW1lbnQgPT09IERpYWdvbmFsTW92ZW1lbnQuQWx3YXlzKSB7XHJcbiAgICAgICAgcmV0dXJuIG5ldyBKUEZBbHdheXNNb3ZlRGlhZ29uYWxseShvcHQpO1xyXG4gICAgfSBlbHNlIGlmIChvcHQuZGlhZ29uYWxNb3ZlbWVudCA9PT0gRGlhZ29uYWxNb3ZlbWVudC5Pbmx5V2hlbk5vT2JzdGFjbGVzKSB7XHJcbiAgICAgICAgcmV0dXJuIG5ldyBKUEZNb3ZlRGlhZ29uYWxseUlmTm9PYnN0YWNsZXMob3B0KTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgICAgcmV0dXJuIG5ldyBKUEZNb3ZlRGlhZ29uYWxseUlmQXRNb3N0T25lT2JzdGFjbGUob3B0KTtcclxuICAgIH1cclxufVxyXG5cclxubW9kdWxlLmV4cG9ydHMgPSBKdW1wUG9pbnRGaW5kZXI7XHJcbiIsICJtb2R1bGUuZXhwb3J0cyA9IHtcclxuICAgICdIZWFwJyAgICAgICAgICAgICAgICAgICAgICA6IHJlcXVpcmUoJ2hlYXAnKSxcclxuICAgICdOb2RlJyAgICAgICAgICAgICAgICAgICAgICA6IHJlcXVpcmUoJy4vY29yZS9Ob2RlJyksXHJcbiAgICAnR3JpZCcgICAgICAgICAgICAgICAgICAgICAgOiByZXF1aXJlKCcuL2NvcmUvR3JpZCcpLFxyXG4gICAgJ1V0aWwnICAgICAgICAgICAgICAgICAgICAgIDogcmVxdWlyZSgnLi9jb3JlL1V0aWwnKSxcclxuICAgICdEaWFnb25hbE1vdmVtZW50JyAgICAgICAgICA6IHJlcXVpcmUoJy4vY29yZS9EaWFnb25hbE1vdmVtZW50JyksXHJcbiAgICAnSGV1cmlzdGljJyAgICAgICAgICAgICAgICAgOiByZXF1aXJlKCcuL2NvcmUvSGV1cmlzdGljJyksXHJcbiAgICAnQVN0YXJGaW5kZXInICAgICAgICAgICAgICAgOiByZXF1aXJlKCcuL2ZpbmRlcnMvQVN0YXJGaW5kZXInKSxcclxuICAgICdCZXN0Rmlyc3RGaW5kZXInICAgICAgICAgICA6IHJlcXVpcmUoJy4vZmluZGVycy9CZXN0Rmlyc3RGaW5kZXInKSxcclxuICAgICdCcmVhZHRoRmlyc3RGaW5kZXInICAgICAgICA6IHJlcXVpcmUoJy4vZmluZGVycy9CcmVhZHRoRmlyc3RGaW5kZXInKSxcclxuICAgICdEaWprc3RyYUZpbmRlcicgICAgICAgICAgICA6IHJlcXVpcmUoJy4vZmluZGVycy9EaWprc3RyYUZpbmRlcicpLFxyXG4gICAgJ0JpQVN0YXJGaW5kZXInICAgICAgICAgICAgIDogcmVxdWlyZSgnLi9maW5kZXJzL0JpQVN0YXJGaW5kZXInKSxcclxuICAgICdCaUJlc3RGaXJzdEZpbmRlcicgICAgICAgICA6IHJlcXVpcmUoJy4vZmluZGVycy9CaUJlc3RGaXJzdEZpbmRlcicpLFxyXG4gICAgJ0JpQnJlYWR0aEZpcnN0RmluZGVyJyAgICAgIDogcmVxdWlyZSgnLi9maW5kZXJzL0JpQnJlYWR0aEZpcnN0RmluZGVyJyksXHJcbiAgICAnQmlEaWprc3RyYUZpbmRlcicgICAgICAgICAgOiByZXF1aXJlKCcuL2ZpbmRlcnMvQmlEaWprc3RyYUZpbmRlcicpLFxyXG4gICAgJ0lEQVN0YXJGaW5kZXInICAgICAgICAgICAgIDogcmVxdWlyZSgnLi9maW5kZXJzL0lEQVN0YXJGaW5kZXInKSxcclxuICAgICdKdW1wUG9pbnRGaW5kZXInICAgICAgICAgICA6IHJlcXVpcmUoJy4vZmluZGVycy9KdW1wUG9pbnRGaW5kZXInKSxcclxufTtcclxuIiwgIm1vZHVsZS5leHBvcnRzID0gcmVxdWlyZSgnLi9zcmMvUGF0aEZpbmRpbmcnKTtcclxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IFNvdW5kTWFuYWdlciB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgdCB9IGZyb20gJy4vaTE4bic7XG5pbXBvcnQge1xuICBjcmVhdGVEZWZhdWx0UHJvZmlsZSxcbiAgaXNCb290aFJlbnRhbEFjdGl2ZSxcbiAgbG9hZFBlcnNpc3RlZFN0YXRlLFxuICByZWdpc3RlckF1dG9TYXZlLFxuICBzYXZlUGVyc2lzdGVkU3RhdGUsXG4gIHRvZGF5RGF0ZVN0cixcbn0gZnJvbSAnLi9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBERU1PX0NIQVJBQ1RFUlMsIFJFTlRBTF9USUVSUywgU0VBVFMsIGdldFNlYXRCeUlkIH0gZnJvbSAnLi9yb29tRGF0YSc7XG5pbXBvcnQgeyBTdHVkeVJvb21TY2VuZSB9IGZyb20gJy4vc2NlbmVzL1N0dWR5Um9vbVNjZW5lJztcbmltcG9ydCB7IG1lcmdlUHJvZmlsZVdpdGhDbG91ZCwgU3VwYWJhc2VTeW5jQ2xpZW50IH0gZnJvbSAnLi9zdXBhYmFzZSc7XG5pbXBvcnQgeyBHZW5kZXIsIFByb2ZpbGVEYXRhLCBSb29tUGVyc2lzdGVkU3RhdGUsIFNlYXREZWYsIFN0aWNreU5vdGUgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IFVJTWFuYWdlciB9IGZyb20gJy4vdWlNYW5hZ2VyJztcblxuY29uc3QgREVGQVVMVF9GT0NVU19TRUNPTkRTID0gMzAgKiA2MDtcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICB0cnkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICB9IGNhdGNoIHtcbiAgICAvLyBQcm9jZWVkIGNsZWFubHlcbiAgfVxuXG4gIGNvbnN0IHBlcnNpc3RlZDogUm9vbVBlcnNpc3RlZFN0YXRlID0gYXdhaXQgbG9hZFBlcnNpc3RlZFN0YXRlKCk7XG4gIGNvbnN0IGNsb3VkU3luYyA9IG5ldyBTdXBhYmFzZVN5bmNDbGllbnQoKTtcbiAgYXdhaXQgY2xvdWRTeW5jLmluaXQoKTtcblxuICBjb25zdCBnZXRBY3RpdmVQcm9maWxlID0gKCk6IFByb2ZpbGVEYXRhID0+IHtcbiAgICBjb25zdCBwID0gcGVyc2lzdGVkLnByb2ZpbGVzW3BlcnNpc3RlZC5hY3RpdmVQcm9maWxlSWRdO1xuICAgIGlmIChwKSByZXR1cm4gcDtcbiAgICBjb25zdCBmaXJzdEtleSA9IE9iamVjdC5rZXlzKHBlcnNpc3RlZC5wcm9maWxlcylbMF07XG4gICAgcmV0dXJuIHBlcnNpc3RlZC5wcm9maWxlc1tmaXJzdEtleV07XG4gIH07XG5cbiAgaWYgKGNsb3VkU3luYy5pc1NpZ25lZEluKCkpIHtcbiAgICBjb25zdCByZW1vdGUgPSBhd2FpdCBjbG91ZFN5bmMucHVsbFByb2ZpbGUoKTtcbiAgICBjb25zdCBwcm9mID0gZ2V0QWN0aXZlUHJvZmlsZSgpO1xuICAgIGlmIChyZW1vdGUpIHtcbiAgICAgIGNvbnN0IG1lcmdlZCA9IG1lcmdlUHJvZmlsZVdpdGhDbG91ZChwcm9mLCByZW1vdGUpO1xuICAgICAgcGVyc2lzdGVkLnByb2ZpbGVzW3Byb2YuaWRdID0gbWVyZ2VkO1xuICAgICAgcGVyc2lzdGVkLmxhbmcgPSBtZXJnZWQubGFuZztcbiAgICAgIHBlcnNpc3RlZC5zb3VuZEVuYWJsZWQgPSBtZXJnZWQuc291bmRFbmFibGVkO1xuICAgICAgc2F2ZVBlcnNpc3RlZFN0YXRlKHBlcnNpc3RlZCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHByb2YudXBkYXRlZEF0ID0gcHJvZi51cGRhdGVkQXQgfHwgRGF0ZS5ub3coKTtcbiAgICAgIHZvaWQgY2xvdWRTeW5jLnB1c2hQcm9maWxlKHByb2YpO1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHNvdW5kID0gbmV3IFNvdW5kTWFuYWdlcigpO1xuICBzb3VuZC5zZXRFbmFibGVkKHBlcnNpc3RlZC5zb3VuZEVuYWJsZWQpO1xuXG4gIGxldCBzY3JlZW5TdGF0ZTogJ3RpdGxlJyB8ICdwbGF5aW5nJyB8ICdnYW1lb3ZlcicgPSAndGl0bGUnO1xuICBsZXQgdGltZXJTZWNvbmRzID0gREVGQVVMVF9GT0NVU19TRUNPTkRTO1xuICBsZXQgdGltZXJSdW5uaW5nID0gZmFsc2U7XG4gIGxldCB0aW1lckFjY3VtID0gMDtcbiAgbGV0IHBhdXNlZCA9IGZhbHNlO1xuXG4gIGNvbnN0IHBlcnNpc3RBbmRTeW5jID0gKGltbWVkaWF0ZSA9IGZhbHNlKTogdm9pZCA9PiB7XG4gICAgY29uc3QgcHJvZiA9IGdldEFjdGl2ZVByb2ZpbGUoKTtcbiAgICBwcm9mLnVwZGF0ZWRBdCA9IERhdGUubm93KCk7XG4gICAgc2F2ZVBlcnNpc3RlZFN0YXRlKHBlcnNpc3RlZCk7XG4gICAgaWYgKGltbWVkaWF0ZSkge1xuICAgICAgdm9pZCBjbG91ZFN5bmMucHVzaFByb2ZpbGUocHJvZik7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNsb3VkU3luYy5zY2hlZHVsZVB1c2gocHJvZik7XG4gICAgfVxuICB9O1xuXG4gIC8vIFNlZWQgaW5pdGlhbCBkZW1vIHN0aWNreSBub3RlcyBpZiBub25lIGV4aXN0IHlldCBmb3IgZGVtbyBib290aHNcbiAgY29uc3Qgc2VlZERlbW9Ob3RlcyA9ICgpID0+IHtcbiAgICBmb3IgKGNvbnN0IGRlbW8gb2YgREVNT19DSEFSQUNURVJTKSB7XG4gICAgICBpZiAoIXBlcnNpc3RlZC5ib290aE5vdGVzW2RlbW8uaG9tZVNlYXRJZF0gfHwgcGVyc2lzdGVkLmJvb3RoTm90ZXNbZGVtby5ob21lU2VhdElkXS5sZW5ndGggPT09IDApIHtcbiAgICAgICAgcGVyc2lzdGVkLmJvb3RoTm90ZXNbZGVtby5ob21lU2VhdElkXSA9IGRlbW8uaW5pdGlhbE5vdGVzLm1hcCgobiwgaWR4KSA9PiAoe1xuICAgICAgICAgIGlkOiBgc2VlZF8ke2RlbW8uaWR9XyR7aWR4fWAsXG4gICAgICAgICAgYXV0aG9yOiBwZXJzaXN0ZWQubGFuZyA9PT0gJ2tvJyA/IG4uYXV0aG9yS28gOiBuLmF1dGhvckVuLFxuICAgICAgICAgIHRleHQ6IHBlcnNpc3RlZC5sYW5nID09PSAna28nID8gbi50ZXh0S28gOiBuLnRleHRFbixcbiAgICAgICAgICBjb2xvcjogbi5jb2xvcixcbiAgICAgICAgICBjcmVhdGVkQXQ6IERhdGUubm93KCkgLSAoaWR4ICsgMSkgKiA2MDAwMCxcbiAgICAgICAgfSkpO1xuICAgICAgfVxuICAgIH1cbiAgfTtcbiAgc2VlZERlbW9Ob3RlcygpO1xuXG4gIGNvbnN0IHNjZW5lID0gbmV3IFN0dWR5Um9vbVNjZW5lKCk7XG5cbiAgY29uc3QgY2hlY2tCb290aEV4cGlyeSA9IChub3RpZnkgPSB0cnVlKTogdm9pZCA9PiB7XG4gICAgY29uc3QgcHJvZmlsZSA9IGdldEFjdGl2ZVByb2ZpbGUoKTtcbiAgICBpZiAocHJvZmlsZS5yZW50ZWRCb290aElkICYmIHByb2ZpbGUucmVudGVkVW50aWwgJiYgRGF0ZS5ub3coKSA+PSBwcm9maWxlLnJlbnRlZFVudGlsKSB7XG4gICAgICBjb25zdCBleHBpcmVkSWQgPSBwcm9maWxlLnJlbnRlZEJvb3RoSWQ7XG4gICAgICBwcm9maWxlLnJlbnRlZEJvb3RoSWQgPSBudWxsO1xuICAgICAgcHJvZmlsZS5yZW50ZWRVbnRpbCA9IG51bGw7XG4gICAgICBpZiAocHJvZmlsZS5wcmVmZXJyZWRTZWF0SWQgPT09IGV4cGlyZWRJZCkge1xuICAgICAgICBwcm9maWxlLnByZWZlcnJlZFNlYXRJZCA9ICdPMSc7XG4gICAgICB9XG4gICAgICBjb25zdCBwU3RhdGUgPSBzY2VuZS5nZXRQbGF5ZXJTdGF0ZSgpO1xuICAgICAgaWYgKHBTdGF0ZS5zZWF0SWQgPT09IGV4cGlyZWRJZCkge1xuICAgICAgICBpZiAodGltZXJSdW5uaW5nKSB0aW1lclJ1bm5pbmcgPSBmYWxzZTtcbiAgICAgICAgc2NlbmUuc2V0UGxheWVyUG9zZSgnc3RhbmRpbmcnLCBudWxsKTtcbiAgICAgIH1cbiAgICAgIHBlcnNpc3RBbmRTeW5jKHRydWUpO1xuICAgICAgc2NlbmUucmVmcmVzaFNlYXRWaXN1YWxzKCk7XG4gICAgICB1aS5zeW5jQWxsKCk7XG4gICAgICBpZiAobm90aWZ5ICYmIHNjcmVlblN0YXRlID09PSAncGxheWluZycpIHtcbiAgICAgICAgdWkuc2hvd1RvYXN0KHQocGVyc2lzdGVkLmxhbmcpLnJlbnRhbEV4cGlyZWQpO1xuICAgICAgfVxuICAgIH1cbiAgfTtcblxuICBjb25zdCB1aSA9IG5ldyBVSU1hbmFnZXIoXG4gICAge1xuICAgICAgb25TdGFydEdhbWU6IChuaWNrbmFtZSwgZ2VuZGVyKSA9PiB7XG4gICAgICAgIHNvdW5kLnVubG9jaygpO1xuICAgICAgICBzb3VuZC5wbGF5KCd1aV90YXAnLCAwLjUpO1xuICAgICAgICBjb25zdCBwcm9mID0gZ2V0QWN0aXZlUHJvZmlsZSgpO1xuICAgICAgICBwcm9mLm5pY2tuYW1lID0gbmlja25hbWU7XG4gICAgICAgIHByb2YuZ2VuZGVyID0gZ2VuZGVyO1xuICAgICAgICBwZXJzaXN0ZWQuc291bmRFbmFibGVkID0gc291bmQuaXNFbmFibGVkKCk7XG4gICAgICAgIHBlcnNpc3RBbmRTeW5jKGZhbHNlKTtcblxuICAgICAgICBzY3JlZW5TdGF0ZSA9ICdwbGF5aW5nJztcbiAgICAgICAgc2NlbmUuc3luY1BsYXllclByb2ZpbGUocHJvZi5uaWNrbmFtZSwgcHJvZi5nZW5kZXIpO1xuICAgICAgICB1aS5zaG93R2FtZXBsYXlIVUQoKTtcbiAgICAgICAgdWkuc3luY0FsbCgpO1xuICAgICAgICBjaGVja0Jvb3RoRXhwaXJ5KHRydWUpO1xuICAgICAgfSxcblxuICAgICAgb25Ub2dnbGVMYW5ndWFnZTogKCkgPT4ge1xuICAgICAgICBzb3VuZC51bmxvY2soKTtcbiAgICAgICAgc291bmQucGxheSgndWlfdGFwJywgMC40KTtcbiAgICAgICAgcGVyc2lzdGVkLmxhbmcgPSBwZXJzaXN0ZWQubGFuZyA9PT0gJ2tvJyA/ICdlbicgOiAna28nO1xuICAgICAgICBjb25zdCBwcm9mID0gZ2V0QWN0aXZlUHJvZmlsZSgpO1xuICAgICAgICBwcm9mLmxhbmcgPSBwZXJzaXN0ZWQubGFuZztcbiAgICAgICAgLy8gUmVmcmVzaCBzZWVkZWQgZGVtbyBub3RlcyBpZiB1bnRvdWNoZWRcbiAgICAgICAgZm9yIChjb25zdCBkZW1vIG9mIERFTU9fQ0hBUkFDVEVSUykge1xuICAgICAgICAgIGNvbnN0IGN1ck5vdGVzID0gcGVyc2lzdGVkLmJvb3RoTm90ZXNbZGVtby5ob21lU2VhdElkXSA/PyBbXTtcbiAgICAgICAgICBwZXJzaXN0ZWQuYm9vdGhOb3Rlc1tkZW1vLmhvbWVTZWF0SWRdID0gY3VyTm90ZXMubWFwKChub3RlKSA9PiB7XG4gICAgICAgICAgICBpZiAoIW5vdGUuaWQuc3RhcnRzV2l0aChgc2VlZF8ke2RlbW8uaWR9X2ApKSByZXR1cm4gbm90ZTtcbiAgICAgICAgICAgIGNvbnN0IGlkeCA9IE51bWJlcihub3RlLmlkLnNwbGl0KCdfJykucG9wKCkpO1xuICAgICAgICAgICAgY29uc3Qgc3JjID0gZGVtby5pbml0aWFsTm90ZXNbaWR4XTtcbiAgICAgICAgICAgIGlmICghc3JjKSByZXR1cm4gbm90ZTtcbiAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgIC4uLm5vdGUsXG4gICAgICAgICAgICAgIGF1dGhvcjogcGVyc2lzdGVkLmxhbmcgPT09ICdrbycgPyBzcmMuYXV0aG9yS28gOiBzcmMuYXV0aG9yRW4sXG4gICAgICAgICAgICAgIHRleHQ6IHBlcnNpc3RlZC5sYW5nID09PSAna28nID8gc3JjLnRleHRLbyA6IHNyYy50ZXh0RW4sXG4gICAgICAgICAgICB9O1xuICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIHBlcnNpc3RBbmRTeW5jKGZhbHNlKTtcbiAgICAgICAgc2NlbmUuc3luY0xhbmd1YWdlKCk7XG4gICAgICAgIHVpLnN5bmNBbGwoKTtcbiAgICAgICAgaWYgKHNjcmVlblN0YXRlID09PSAncGxheWluZycpIHtcbiAgICAgICAgICB1aS5zaG93VG9hc3QodChwZXJzaXN0ZWQubGFuZykudG9hc3RMYW5nU3dpdGNoZWQpO1xuICAgICAgICB9XG4gICAgICB9LFxuXG4gICAgICBvblRvZ2dsZVNvdW5kOiAoKSA9PiB7XG4gICAgICAgIHNvdW5kLnVubG9jaygpO1xuICAgICAgICBjb25zdCBuZXh0ID0gIXNvdW5kLmlzRW5hYmxlZCgpO1xuICAgICAgICBzb3VuZC5zZXRFbmFibGVkKG5leHQpO1xuICAgICAgICBwZXJzaXN0ZWQuc291bmRFbmFibGVkID0gbmV4dDtcbiAgICAgICAgZ2V0QWN0aXZlUHJvZmlsZSgpLnNvdW5kRW5hYmxlZCA9IG5leHQ7XG4gICAgICAgIHBlcnNpc3RBbmRTeW5jKGZhbHNlKTtcbiAgICAgICAgaWYgKG5leHQpIHNvdW5kLnBsYXkoJ3VpX3RhcCcsIDAuNDUpO1xuICAgICAgICB1aS5zeW5jQWxsKCk7XG4gICAgICB9LFxuXG4gICAgICBvbkNoYW5nZUdlbmRlcjogKGdlbmRlcjogR2VuZGVyKSA9PiB7XG4gICAgICAgIHNvdW5kLnVubG9jaygpO1xuICAgICAgICBzb3VuZC5wbGF5KCd1aV90YXAnLCAwLjQ1KTtcbiAgICAgICAgY29uc3QgcHJvZiA9IGdldEFjdGl2ZVByb2ZpbGUoKTtcbiAgICAgICAgcHJvZi5nZW5kZXIgPSBnZW5kZXI7XG4gICAgICAgIHBlcnNpc3RBbmRTeW5jKGZhbHNlKTtcbiAgICAgICAgc2NlbmUuc3luY1BsYXllclByb2ZpbGUocHJvZi5uaWNrbmFtZSwgcHJvZi5nZW5kZXIpO1xuICAgICAgICB1aS5zeW5jQWxsKCk7XG4gICAgICB9LFxuXG4gICAgICBvblN3aXRjaE9yQ3JlYXRlUHJvZmlsZTogKG5pY2tuYW1lOiBzdHJpbmcsIGdlbmRlcjogR2VuZGVyLCBwcm9maWxlSWQ/OiBzdHJpbmcpID0+IHtcbiAgICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICAgIHNvdW5kLnBsYXkoJ3VpX3RhcCcsIDAuNSk7XG4gICAgICAgIGlmIChwcm9maWxlSWQgJiYgcGVyc2lzdGVkLnByb2ZpbGVzW3Byb2ZpbGVJZF0pIHtcbiAgICAgICAgICBwZXJzaXN0ZWQuYWN0aXZlUHJvZmlsZUlkID0gcHJvZmlsZUlkO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGNvbnN0IG5ld0lkID0gYHByb2ZpbGVfJHtEYXRlLm5vdygpfWA7XG4gICAgICAgICAgcGVyc2lzdGVkLnByb2ZpbGVzW25ld0lkXSA9IGNyZWF0ZURlZmF1bHRQcm9maWxlKG5ld0lkLCBuaWNrbmFtZSwgZ2VuZGVyLCBwZXJzaXN0ZWQubGFuZyk7XG4gICAgICAgICAgcGVyc2lzdGVkLmFjdGl2ZVByb2ZpbGVJZCA9IG5ld0lkO1xuICAgICAgICB9XG4gICAgICAgIHBlcnNpc3RBbmRTeW5jKHRydWUpO1xuICAgICAgICBjb25zdCBhY3RpdmUgPSBnZXRBY3RpdmVQcm9maWxlKCk7XG4gICAgICAgIHNjZW5lLnN5bmNQbGF5ZXJQcm9maWxlKGFjdGl2ZS5uaWNrbmFtZSwgYWN0aXZlLmdlbmRlcik7XG4gICAgICAgIHNjZW5lLnJlZnJlc2hTZWF0VmlzdWFscygpO1xuICAgICAgICB1aS5zeW5jQWxsKCk7XG4gICAgICB9LFxuXG4gICAgICBvbkFjdGlvblN0dWR5OiAoKSA9PiB7XG4gICAgICAgIHNvdW5kLnVubG9jaygpO1xuICAgICAgICBzb3VuZC5wbGF5KCd1aV90YXAnLCAwLjQ1KTtcbiAgICAgICAgY2hlY2tCb290aEV4cGlyeSh0cnVlKTtcbiAgICAgICAgY29uc3QgcHJvZiA9IGdldEFjdGl2ZVByb2ZpbGUoKTtcbiAgICAgICAgY29uc3QgcFN0YXRlID0gc2NlbmUuZ2V0UGxheWVyU3RhdGUoKTtcbiAgICAgICAgaWYgKHBTdGF0ZS5wb3NlID09PSAnbmFwJyAmJiBwU3RhdGUuc2VhdElkKSB7XG4gICAgICAgICAgc2NlbmUuc2V0UGxheWVyUG9zZSgnc2VhdGVkJywgcFN0YXRlLnNlYXRJZCk7XG4gICAgICAgICAgdWkuc2hvd1RvYXN0KHQocGVyc2lzdGVkLmxhbmcpLnRvYXN0U2VhdGVkKTtcbiAgICAgICAgICB1aS5zeW5jQWxsKCk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgY2FuU2l0SW4gPSAoc2VhdDogU2VhdERlZiB8IHVuZGVmaW5lZCk6IHNlYXQgaXMgU2VhdERlZiA9PiB7XG4gICAgICAgICAgaWYgKCFzZWF0KSByZXR1cm4gZmFsc2U7XG4gICAgICAgICAgY29uc3Qgb2NjID0gc2NlbmUuZ2V0U2VhdE9jY3VwYW50KHNlYXQuaWQpO1xuICAgICAgICAgIGlmIChvY2MgJiYgb2NjLmlkICE9PSAncGxheWVyJykgcmV0dXJuIGZhbHNlO1xuICAgICAgICAgIGlmIChzZWF0LmtpbmQgPT09ICdib290aCcpIHtcbiAgICAgICAgICAgIHJldHVybiBpc0Jvb3RoUmVudGFsQWN0aXZlKHByb2YpICYmIHByb2YucmVudGVkQm9vdGhJZCA9PT0gc2VhdC5pZDtcbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH07XG5cbiAgICAgICAgY29uc3QgY2FuZGlkYXRlczogQXJyYXk8U2VhdERlZiB8IHVuZGVmaW5lZD4gPSBbXG4gICAgICAgICAgZ2V0U2VhdEJ5SWQocFN0YXRlLnNlYXRJZCksXG4gICAgICAgICAgaXNCb290aFJlbnRhbEFjdGl2ZShwcm9mKSA/IGdldFNlYXRCeUlkKHByb2YucmVudGVkQm9vdGhJZCkgOiB1bmRlZmluZWQsXG4gICAgICAgICAgZ2V0U2VhdEJ5SWQocHJvZi5wcmVmZXJyZWRTZWF0SWQpLFxuICAgICAgICAgIFNFQVRTLmZpbmQoKHMpID0+IHMua2luZCA9PT0gJ29wZW4nICYmIGNhblNpdEluKHMpKSxcbiAgICAgICAgXTtcbiAgICAgICAgY29uc3QgdGFyZ2V0U2VhdCA9IGNhbmRpZGF0ZXMuZmluZChjYW5TaXRJbikgPz8gZ2V0U2VhdEJ5SWQoJ08xJykhO1xuXG4gICAgICAgIGlmIChwU3RhdGUucG9zZSA9PT0gJ2F3YXknKSB7XG4gICAgICAgICAgc2NlbmUuc2V0UGxheWVyUG9zZSgnc3RhbmRpbmcnLCBudWxsKTtcbiAgICAgICAgICB1aS5zaG93VG9hc3QodChwZXJzaXN0ZWQubGFuZykudG9hc3RXYWxrQmFjayk7XG4gICAgICAgIH1cbiAgICAgICAgc2NlbmUud2Fsa1BsYXllclRvU2VhdCh0YXJnZXRTZWF0KTtcbiAgICAgICAgdWkuc3luY0FsbCgpO1xuICAgICAgfSxcblxuICAgICAgb25BY3Rpb25OYXA6ICgpID0+IHtcbiAgICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICAgIGNvbnN0IHBTdGF0ZSA9IHNjZW5lLmdldFBsYXllclN0YXRlKCk7XG4gICAgICAgIGlmICghcFN0YXRlLnNlYXRJZCB8fCBwU3RhdGUucG9zZSA9PT0gJ2F3YXknIHx8IHBTdGF0ZS5wb3NlID09PSAnd2Fsa2luZycgfHwgcFN0YXRlLnBvc2UgPT09ICdzdGFuZGluZycpIHtcbiAgICAgICAgICB1aS5zaG93VG9hc3QodChwZXJzaXN0ZWQubGFuZykudG9hc3RDYW5ub3RXaGlsZUF3YXkpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBzb3VuZC5wbGF5KCd1aV90YXAnLCAwLjQpO1xuICAgICAgICB0aW1lclJ1bm5pbmcgPSBmYWxzZTtcbiAgICAgICAgc2NlbmUuc2V0UGxheWVyUG9zZSgnbmFwJywgcFN0YXRlLnNlYXRJZCk7XG4gICAgICAgIHVpLnNob3dUb2FzdCh0KHBlcnNpc3RlZC5sYW5nKS50b2FzdE5hcFN0YXJ0KTtcbiAgICAgICAgdWkuc3luY0FsbCgpO1xuICAgICAgfSxcblxuICAgICAgb25BY3Rpb25QZW5DbGljazogKCkgPT4ge1xuICAgICAgICBzb3VuZC51bmxvY2soKTtcbiAgICAgICAgY29uc3QgcFN0YXRlID0gc2NlbmUuZ2V0UGxheWVyU3RhdGUoKTtcbiAgICAgICAgaWYgKCFwU3RhdGUuc2VhdElkIHx8IHBTdGF0ZS5wb3NlID09PSAnYXdheScgfHwgcFN0YXRlLnBvc2UgPT09ICd3YWxraW5nJyB8fCBwU3RhdGUucG9zZSA9PT0gJ3N0YW5kaW5nJykge1xuICAgICAgICAgIHVpLnNob3dUb2FzdCh0KHBlcnNpc3RlZC5sYW5nKS50b2FzdENhbm5vdFdoaWxlQXdheSk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmIChwU3RhdGUucG9zZSA9PT0gJ25hcCcpIHtcbiAgICAgICAgICB1aS5zaG93VG9hc3QodChwZXJzaXN0ZWQubGFuZykudG9hc3RDYW5ub3RXaGlsZU5hcCk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIHNvdW5kLnBsYXkoJ3Blbl9jbGljaycsIDAuNyk7XG4gICAgICAgIHVpLnNob3dUb2FzdCh0KHBlcnNpc3RlZC5sYW5nKS50b2FzdFBlbkNsaWNrKTtcbiAgICAgIH0sXG5cbiAgICAgIG9uQWN0aW9uUGFnZVR1cm46ICgpID0+IHtcbiAgICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICAgIGNvbnN0IHBTdGF0ZSA9IHNjZW5lLmdldFBsYXllclN0YXRlKCk7XG4gICAgICAgIGlmICghcFN0YXRlLnNlYXRJZCB8fCBwU3RhdGUucG9zZSA9PT0gJ2F3YXknIHx8IHBTdGF0ZS5wb3NlID09PSAnd2Fsa2luZycgfHwgcFN0YXRlLnBvc2UgPT09ICdzdGFuZGluZycpIHtcbiAgICAgICAgICB1aS5zaG93VG9hc3QodChwZXJzaXN0ZWQubGFuZykudG9hc3RDYW5ub3RXaGlsZUF3YXkpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAocFN0YXRlLnBvc2UgPT09ICduYXAnKSB7XG4gICAgICAgICAgdWkuc2hvd1RvYXN0KHQocGVyc2lzdGVkLmxhbmcpLnRvYXN0Q2Fubm90V2hpbGVOYXApO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBzb3VuZC5wbGF5KCdwYWdlX3R1cm4nLCAwLjc1KTtcbiAgICAgICAgdWkuc2hvd1RvYXN0KHQocGVyc2lzdGVkLmxhbmcpLnRvYXN0UGFnZVR1cm4pO1xuICAgICAgfSxcblxuICAgICAgb25BY3Rpb25CYXRocm9vbTogKCkgPT4ge1xuICAgICAgICBzb3VuZC51bmxvY2soKTtcbiAgICAgICAgc291bmQucGxheSgndWlfdGFwJywgMC40NSk7XG4gICAgICAgIGNvbnN0IHBTdGF0ZSA9IHNjZW5lLmdldFBsYXllclN0YXRlKCk7XG4gICAgICAgIGNvbnN0IHByb2YgPSBnZXRBY3RpdmVQcm9maWxlKCk7XG4gICAgICAgIGNvbnN0IGFjdGl2ZUJvb3RoID0gaXNCb290aFJlbnRhbEFjdGl2ZShwcm9mKSA/IHByb2YucmVudGVkQm9vdGhJZCA6IG51bGw7XG4gICAgICAgIGNvbnN0IHByZWYgPSBnZXRTZWF0QnlJZChwcm9mLnByZWZlcnJlZFNlYXRJZCk7XG4gICAgICAgIGNvbnN0IHNhZmVQcmVmSWQgPVxuICAgICAgICAgIHByZWYgJiYgKHByZWYua2luZCA9PT0gJ29wZW4nIHx8IHByZWYuaWQgPT09IGFjdGl2ZUJvb3RoKSA/IHByZWYuaWQgOiBudWxsO1xuICAgICAgICBjb25zdCBzZWF0SWQgPVxuICAgICAgICAgIHBTdGF0ZS5zZWF0SWQgfHxcbiAgICAgICAgICBhY3RpdmVCb290aCB8fFxuICAgICAgICAgIHNhZmVQcmVmSWQgfHxcbiAgICAgICAgICBTRUFUUy5maW5kKChzKSA9PiBzLmtpbmQgPT09ICdvcGVuJyAmJiAhc2NlbmUuZ2V0U2VhdE9jY3VwYW50KHMuaWQpKT8uaWQgfHxcbiAgICAgICAgICAnTzEnO1xuICAgICAgICBwcm9mLnByZWZlcnJlZFNlYXRJZCA9IHNlYXRJZDtcbiAgICAgICAgaWYgKHRpbWVyUnVubmluZykge1xuICAgICAgICAgIHRpbWVyUnVubmluZyA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIHNjZW5lLnNldFBsYXllclBvc2UoJ2F3YXknLCBzZWF0SWQpO1xuICAgICAgICB1aS5zaG93VG9hc3QodChwZXJzaXN0ZWQubGFuZykudG9hc3RCYXRocm9vbSk7XG4gICAgICAgIHVpLnN5bmNBbGwoKTtcbiAgICAgIH0sXG5cbiAgICAgIG9uVGltZXJUb2dnbGU6ICgpID0+IHtcbiAgICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICAgIHNvdW5kLnBsYXkoJ3VpX3RhcCcsIDAuNDUpO1xuICAgICAgICBjb25zdCBwU3RhdGUgPSBzY2VuZS5nZXRQbGF5ZXJTdGF0ZSgpO1xuICAgICAgICBpZiAoIXRpbWVyUnVubmluZyAmJiAocFN0YXRlLnBvc2UgIT09ICdzZWF0ZWQnIHx8ICFwU3RhdGUuc2VhdElkKSkge1xuICAgICAgICAgIHVpLnNob3dUb2FzdCh0KHBlcnNpc3RlZC5sYW5nKS50b2FzdENhbm5vdFdoaWxlQXdheSk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIHRpbWVyUnVubmluZyA9ICF0aW1lclJ1bm5pbmc7XG4gICAgICAgIHVpLnNob3dUb2FzdCh0aW1lclJ1bm5pbmcgPyB0KHBlcnNpc3RlZC5sYW5nKS50b2FzdFRpbWVyU3RhcnRlZCA6IHQocGVyc2lzdGVkLmxhbmcpLnRvYXN0VGltZXJQYXVzZWQpO1xuICAgICAgICB1aS5zeW5jQWxsKCk7XG4gICAgICB9LFxuXG4gICAgICBvblRpbWVyUmVzZXQ6ICgpID0+IHtcbiAgICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICAgIHNvdW5kLnBsYXkoJ3VpX3RhcCcsIDAuNDUpO1xuICAgICAgICB0aW1lclJ1bm5pbmcgPSBmYWxzZTtcbiAgICAgICAgdGltZXJTZWNvbmRzID0gREVGQVVMVF9GT0NVU19TRUNPTkRTO1xuICAgICAgICB0aW1lckFjY3VtID0gMDtcbiAgICAgICAgdWkuc3luY0FsbCgpO1xuICAgICAgfSxcblxuICAgICAgb25ab29tSW46ICgpID0+IHtcbiAgICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICAgIHNjZW5lLnpvb21CeSgwLjE4KTtcbiAgICAgIH0sXG5cbiAgICAgIG9uWm9vbU91dDogKCkgPT4ge1xuICAgICAgICBzb3VuZC51bmxvY2soKTtcbiAgICAgICAgc2NlbmUuem9vbUJ5KC0wLjE4KTtcbiAgICAgIH0sXG5cbiAgICAgIG9uQ2FtUmVzZXQ6ICgpID0+IHtcbiAgICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICAgIHNjZW5lLnJlc2V0Q2FtZXJhKCk7XG4gICAgICB9LFxuXG4gICAgICBvbkZ1bGxzY3JlZW46ICgpID0+IHtcbiAgICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgaWYgKCFkb2N1bWVudC5mdWxsc2NyZWVuRWxlbWVudCkge1xuICAgICAgICAgICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnJlcXVlc3RGdWxsc2NyZWVuPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGRvY3VtZW50LmV4aXRGdWxsc2NyZWVuPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBJZ25vcmUgaWYgYmxvY2tlZFxuICAgICAgICB9XG4gICAgICB9LFxuXG4gICAgICBvblJlbnRCb290aDogKHNlYXRJZCwgaG91cnMpID0+IHtcbiAgICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICAgIGNoZWNrQm9vdGhFeHBpcnkoZmFsc2UpO1xuICAgICAgICBjb25zdCBzdHJpbmdzID0gdChwZXJzaXN0ZWQubGFuZyk7XG4gICAgICAgIGNvbnN0IHByb2YgPSBnZXRBY3RpdmVQcm9maWxlKCk7XG4gICAgICAgIGlmIChpc0Jvb3RoUmVudGFsQWN0aXZlKHByb2YpICYmIHByb2YucmVudGVkQm9vdGhJZCAhPT0gc2VhdElkKSB7XG4gICAgICAgICAgdWkuc2hvd1RvYXN0KHN0cmluZ3MuYWxyZWFkeU93bkJvb3RoKTtcbiAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3Qgb2NjID0gc2NlbmUuZ2V0U2VhdE9jY3VwYW50KHNlYXRJZCk7XG4gICAgICAgIGlmIChvY2MgJiYgb2NjLmlkICE9PSAncGxheWVyJykge1xuICAgICAgICAgIHVpLnNob3dUb2FzdChzdHJpbmdzLmJvb3RoT2NjdXBpZWQpO1xuICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCB0aWVyID0gUkVOVEFMX1RJRVJTLmZpbmQoKHIpID0+IHIuaG91cnMgPT09IGhvdXJzKTtcbiAgICAgICAgaWYgKCF0aWVyKSByZXR1cm4gZmFsc2U7XG4gICAgICAgIGlmIChwcm9mLmNvaW5zIDwgdGllci5wcmljZSkge1xuICAgICAgICAgIHVpLnNob3dUb2FzdChzdHJpbmdzLm5vdEVub3VnaENvaW5zKTtcbiAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBwcm9mLmNvaW5zIC09IHRpZXIucHJpY2U7XG4gICAgICAgIGNvbnN0IGJhc2VVbnRpbCA9XG4gICAgICAgICAgaXNCb290aFJlbnRhbEFjdGl2ZShwcm9mKSAmJiBwcm9mLnJlbnRlZEJvb3RoSWQgPT09IHNlYXRJZCAmJiBwcm9mLnJlbnRlZFVudGlsXG4gICAgICAgICAgICA/IHByb2YucmVudGVkVW50aWxcbiAgICAgICAgICAgIDogRGF0ZS5ub3coKTtcbiAgICAgICAgcHJvZi5yZW50ZWRCb290aElkID0gc2VhdElkO1xuICAgICAgICBwcm9mLnJlbnRlZFVudGlsID0gYmFzZVVudGlsICsgaG91cnMgKiAzNjAwICogMTAwMDtcbiAgICAgICAgcHJvZi5wcmVmZXJyZWRTZWF0SWQgPSBzZWF0SWQ7XG4gICAgICAgIHNjZW5lLmV2aWN0RGVtb0Zyb21TZWF0KHNlYXRJZCk7XG4gICAgICAgIHBlcnNpc3RBbmRTeW5jKHRydWUpO1xuXG4gICAgICAgIHNvdW5kLnBsYXkoJ3dvb2RfY2hpbWUnLCAwLjcpO1xuICAgICAgICBjb25zdCBzZWF0ID0gZ2V0U2VhdEJ5SWQoc2VhdElkKTtcbiAgICAgICAgaWYgKHNlYXQpIHtcbiAgICAgICAgICBzY2VuZS53YWxrUGxheWVyVG9TZWF0KHNlYXQpO1xuICAgICAgICAgIHNjZW5lLmZvY3VzT25TZWF0KHNlYXRJZCk7XG4gICAgICAgIH1cbiAgICAgICAgc2NlbmUucmVmcmVzaFNlYXRWaXN1YWxzKCk7XG4gICAgICAgIHVpLnNob3dUb2FzdChzdHJpbmdzLnJlbnRTdWNjZXNzKTtcbiAgICAgICAgdWkuc3luY0FsbCgpO1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgIH0sXG5cbiAgICAgIG9uQWRkTm90ZTogKHNlYXRJZCwgdGV4dCwgY29sb3IpID0+IHtcbiAgICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICAgIGNvbnN0IHN0cmluZ3MgPSB0KHBlcnNpc3RlZC5sYW5nKTtcbiAgICAgICAgY29uc3QgY2xlYW4gPSB0ZXh0LnRyaW0oKS5zbGljZSgwLCA0MCk7XG4gICAgICAgIGlmICghY2xlYW4pIHtcbiAgICAgICAgICB1aS5zaG93VG9hc3Qoc3RyaW5ncy5ub3RlTmVlZFRleHQpO1xuICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBleGlzdGluZyA9IHBlcnNpc3RlZC5ib290aE5vdGVzW3NlYXRJZF0gPz8gW107XG4gICAgICAgIGlmIChleGlzdGluZy5sZW5ndGggPj0gOCkge1xuICAgICAgICAgIHVpLnNob3dUb2FzdChzdHJpbmdzLm5vdGVMaW1pdFJlYWNoZWQpO1xuICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBwcm9mID0gZ2V0QWN0aXZlUHJvZmlsZSgpO1xuICAgICAgICBjb25zdCBub3RlOiBTdGlja3lOb3RlID0ge1xuICAgICAgICAgIGlkOiBgbm90ZV8ke0RhdGUubm93KCl9XyR7TWF0aC5yYW5kb20oKS50b1N0cmluZygzNikuc2xpY2UoMiwgNil9YCxcbiAgICAgICAgICBhdXRob3I6IHByb2Yubmlja25hbWUsXG4gICAgICAgICAgdGV4dDogY2xlYW4sXG4gICAgICAgICAgY29sb3IsXG4gICAgICAgICAgY3JlYXRlZEF0OiBEYXRlLm5vdygpLFxuICAgICAgICB9O1xuICAgICAgICBwZXJzaXN0ZWQuYm9vdGhOb3Rlc1tzZWF0SWRdID0gWy4uLmV4aXN0aW5nLCBub3RlXTtcbiAgICAgICAgc2F2ZVBlcnNpc3RlZFN0YXRlKHBlcnNpc3RlZCk7XG4gICAgICAgIHNvdW5kLnBsYXkoJ3BhZ2VfdHVybicsIDAuNTUpO1xuICAgICAgICBzY2VuZS5yZWZyZXNoU2VhdFZpc3VhbHMoKTtcbiAgICAgICAgdWkuc2hvd1RvYXN0KHN0cmluZ3Mubm90ZUFkZGVkKTtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICB9LFxuXG4gICAgICBvbkNvbXBsZXRlQWQ6ICgpID0+IHtcbiAgICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICAgIGNvbnN0IHN0cmluZ3MgPSB0KHBlcnNpc3RlZC5sYW5nKTtcbiAgICAgICAgY29uc3QgcHJvZiA9IGdldEFjdGl2ZVByb2ZpbGUoKTtcbiAgICAgICAgY29uc3QgdG9kYXkgPSB0b2RheURhdGVTdHIoKTtcbiAgICAgICAgaWYgKHByb2YuYWREYXRlICE9PSB0b2RheSkge1xuICAgICAgICAgIHByb2YuYWREYXRlID0gdG9kYXk7XG4gICAgICAgICAgcHJvZi5hZENvdW50VG9kYXkgPSAwO1xuICAgICAgICB9XG4gICAgICAgIGlmIChwcm9mLmFkQ291bnRUb2RheSA+PSA1KSB7XG4gICAgICAgICAgdWkuc2hvd1RvYXN0KHN0cmluZ3MuYWRRdW90YUVtcHR5KTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgcHJvZi5hZENvdW50VG9kYXkgKz0gMTtcbiAgICAgICAgcHJvZi5jb2lucyArPSAxMDtcbiAgICAgICAgcGVyc2lzdEFuZFN5bmModHJ1ZSk7XG5cbiAgICAgICAgc291bmQucGxheSgnd29vZF9jaGltZScsIDAuNyk7XG4gICAgICAgIHNvdW5kLnBsYXkoJ2NvaW5fcm9sbCcsIDAuNjUpO1xuICAgICAgICB1aS5wbGF5Q29pblJvbGxBbmltYXRpb24oMTApO1xuICAgICAgICB1aS5zaG93VG9hc3Qoc3RyaW5ncy5hZFJld2FyZFN1Y2Nlc3MpO1xuICAgICAgICB1aS5zeW5jQWxsKCk7XG4gICAgICB9LFxuXG4gICAgICBvbkZvY3VzU2VhdDogKHNlYXRJZCkgPT4ge1xuICAgICAgICBzY2VuZS5mb2N1c09uU2VhdChzZWF0SWQpO1xuICAgICAgfSxcblxuICAgICAgb25Hb29nbGVTaWduSW46ICgpID0+IGNsb3VkU3luYy5zaWduSW5XaXRoR29vZ2xlKCksXG5cbiAgICAgIG9uU2VuZE1hZ2ljTGluazogKGVtYWlsOiBzdHJpbmcpID0+IGNsb3VkU3luYy5zZW5kTWFnaWNMaW5rKGVtYWlsKSxcblxuICAgICAgb25TeW5jTm93OiBhc3luYyAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHByb2YgPSBnZXRBY3RpdmVQcm9maWxlKCk7XG4gICAgICAgIGNvbnN0IHJlbW90ZSA9IGF3YWl0IGNsb3VkU3luYy5wdWxsUHJvZmlsZSgpO1xuICAgICAgICBpZiAocmVtb3RlKSB7XG4gICAgICAgICAgY29uc3QgbWVyZ2VkID0gbWVyZ2VQcm9maWxlV2l0aENsb3VkKHByb2YsIHJlbW90ZSk7XG4gICAgICAgICAgcGVyc2lzdGVkLnByb2ZpbGVzW3Byb2YuaWRdID0gbWVyZ2VkO1xuICAgICAgICAgIHBlcnNpc3RlZC5sYW5nID0gbWVyZ2VkLmxhbmc7XG4gICAgICAgICAgcGVyc2lzdGVkLnNvdW5kRW5hYmxlZCA9IG1lcmdlZC5zb3VuZEVuYWJsZWQ7XG4gICAgICAgICAgc291bmQuc2V0RW5hYmxlZChtZXJnZWQuc291bmRFbmFibGVkKTtcbiAgICAgICAgICBzYXZlUGVyc2lzdGVkU3RhdGUocGVyc2lzdGVkKTtcbiAgICAgICAgICBpZiAoKHByb2YudXBkYXRlZEF0ID8/IDApID4gKHJlbW90ZS51cGRhdGVkX2F0ID8/IDApKSB7XG4gICAgICAgICAgICBhd2FpdCBjbG91ZFN5bmMucHVzaFByb2ZpbGUobWVyZ2VkKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgc2NlbmUuc3luY1BsYXllclByb2ZpbGUobWVyZ2VkLm5pY2tuYW1lLCBtZXJnZWQuZ2VuZGVyKTtcbiAgICAgICAgICBzY2VuZS5zeW5jTGFuZ3VhZ2UoKTtcbiAgICAgICAgICBzY2VuZS5yZWZyZXNoU2VhdFZpc3VhbHMoKTtcbiAgICAgICAgICB1aS5pbml0VGl0bGVGcm9tUHJvZmlsZShtZXJnZWQpO1xuICAgICAgICB9IGVsc2UgaWYgKGNsb3VkU3luYy5pc1NpZ25lZEluKCkpIHtcbiAgICAgICAgICBhd2FpdCBjbG91ZFN5bmMucHVzaFByb2ZpbGUocHJvZik7XG4gICAgICAgIH1cbiAgICAgICAgdWkuc3luY0FsbCgpO1xuICAgICAgICBpZiAoY2xvdWRTeW5jLmdldFNuYXBzaG90KCkuc3RhdGUgPT09ICdzeW5jZWQnKSB7XG4gICAgICAgICAgdWkuc2hvd1RvYXN0KHQocGVyc2lzdGVkLmxhbmcpLnN5bmNEb25lVG9hc3QpO1xuICAgICAgICB9XG4gICAgICB9LFxuXG4gICAgICBvblNpZ25PdXQ6IGFzeW5jICgpID0+IHtcbiAgICAgICAgYXdhaXQgY2xvdWRTeW5jLnNpZ25PdXQoKTtcbiAgICAgICAgdWkuc3luY0FsbCgpO1xuICAgICAgICB1aS5zaG93VG9hc3QodChwZXJzaXN0ZWQubGFuZykuc3luY1NpZ25lZE91dFRvYXN0KTtcbiAgICAgIH0sXG4gICAgfSxcbiAgICAoKSA9PiB7XG4gICAgICBjb25zdCBwcm9mID0gZ2V0QWN0aXZlUHJvZmlsZSgpO1xuICAgICAgY29uc3QgcFN0YXRlID0gc2NlbmUuZ2V0UGxheWVyU3RhdGUoKTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHByb2ZpbGU6IHByb2YsXG4gICAgICAgIGFsbFByb2ZpbGVzOiBPYmplY3QudmFsdWVzKHBlcnNpc3RlZC5wcm9maWxlcyksXG4gICAgICAgIGxhbmc6IHBlcnNpc3RlZC5sYW5nLFxuICAgICAgICBzb3VuZEVuYWJsZWQ6IHNvdW5kLmlzRW5hYmxlZCgpLFxuICAgICAgICBwb3NlOiBwU3RhdGUucG9zZSxcbiAgICAgICAgc2VhdElkOiBwU3RhdGUuc2VhdElkLFxuICAgICAgICB0aW1lclNlY29uZHMsXG4gICAgICAgIHRpbWVyUnVubmluZyxcbiAgICAgICAgbm90ZXNCeVNlYXQ6IHBlcnNpc3RlZC5ib290aE5vdGVzLFxuICAgICAgICBhdXRoOiBjbG91ZFN5bmMuZ2V0U25hcHNob3QoKSxcbiAgICAgICAgc2VhdE9jY3VwYW50TmFtZTogKHNlYXRJZDogc3RyaW5nKSA9PiB7XG4gICAgICAgICAgY29uc3Qgb2NjID0gc2NlbmUuZ2V0U2VhdE9jY3VwYW50KHNlYXRJZCk7XG4gICAgICAgICAgaWYgKCFvY2MpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IHN0cmluZ3MgPSB0KHBlcnNpc3RlZC5sYW5nKTtcbiAgICAgICAgICBjb25zdCBzdGF0dXMgPVxuICAgICAgICAgICAgb2NjLnBvc2UgPT09ICduYXAnXG4gICAgICAgICAgICAgID8gc3RyaW5ncy5uYXBwaW5nXG4gICAgICAgICAgICAgIDogb2NjLnBvc2UgPT09ICdhd2F5J1xuICAgICAgICAgICAgICAgID8gc3RyaW5ncy5hd2F5XG4gICAgICAgICAgICAgICAgOiBzdHJpbmdzLnN0dWR5aW5nO1xuICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICBuYW1lOiBgJHtvY2MubmFtZX0gKCR7c3RhdHVzfSlgLFxuICAgICAgICAgICAgc3RhdHVzLFxuICAgICAgICAgICAgaXNEZW1vOiBvY2MuaWQgIT09ICdwbGF5ZXInLFxuICAgICAgICAgICAgaXNQbGF5ZXI6IG9jYy5pZCA9PT0gJ3BsYXllcicsXG4gICAgICAgICAgfTtcbiAgICAgICAgfSxcbiAgICAgIH07XG4gICAgfVxuICApO1xuXG4gIGNsb3VkU3luYy5zdWJzY3JpYmUoKCkgPT4ge1xuICAgIHVpLnN5bmNBbGwoKTtcbiAgfSk7XG5cbiAgc2NlbmUuc2V0Q2FsbGJhY2tzKHtcbiAgICBnZXRMYW5nOiAoKSA9PiBwZXJzaXN0ZWQubGFuZyxcbiAgICBnZXRQbGF5ZXJJbmZvOiAoKSA9PiB7XG4gICAgICBjb25zdCBwID0gZ2V0QWN0aXZlUHJvZmlsZSgpO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgbmlja25hbWU6IHAubmlja25hbWUsXG4gICAgICAgIGdlbmRlcjogcC5nZW5kZXIsXG4gICAgICAgIHJlbnRlZEJvb3RoSWQ6IHAucmVudGVkQm9vdGhJZCxcbiAgICAgICAgcmVudGVkVW50aWw6IHAucmVudGVkVW50aWwsXG4gICAgICAgIHByZWZlcnJlZFNlYXRJZDogcC5wcmVmZXJyZWRTZWF0SWQsXG4gICAgICB9O1xuICAgIH0sXG4gICAgZ2V0Tm90ZXNCeVNlYXQ6ICgpID0+IHBlcnNpc3RlZC5ib290aE5vdGVzLFxuICAgIGNhbkludGVyYWN0V29ybGQ6ICgpID0+IHNjcmVlblN0YXRlID09PSAncGxheWluZycgJiYgdWkuZ2V0QWN0aXZlTW9kYWwoKSA9PT0gbnVsbCxcbiAgICBvblNlYXRUYXBwZWQ6IChzZWF0OiBTZWF0RGVmKSA9PiB7XG4gICAgICBzb3VuZC51bmxvY2soKTtcbiAgICAgIHNvdW5kLnBsYXkoJ3VpX3RhcCcsIDAuNCk7XG4gICAgICBjb25zdCBwcm9mID0gZ2V0QWN0aXZlUHJvZmlsZSgpO1xuICAgICAgaWYgKHNlYXQua2luZCA9PT0gJ29wZW4nIHx8IChpc0Jvb3RoUmVudGFsQWN0aXZlKHByb2YpICYmIHByb2YucmVudGVkQm9vdGhJZCA9PT0gc2VhdC5pZCkpIHtcbiAgICAgICAgcHJvZi5wcmVmZXJyZWRTZWF0SWQgPSBzZWF0LmlkO1xuICAgICAgICBwZXJzaXN0QW5kU3luYyhmYWxzZSk7XG4gICAgICB9XG4gICAgfSxcbiAgICBvbkZsb29yV2Fsa1N0YXJ0ZWQ6ICgpID0+IHtcbiAgICAgIHNvdW5kLnVubG9jaygpO1xuICAgICAgaWYgKHRpbWVyUnVubmluZykge1xuICAgICAgICB0aW1lclJ1bm5pbmcgPSBmYWxzZTtcbiAgICAgICAgdWkuc2hvd1RvYXN0KHQocGVyc2lzdGVkLmxhbmcpLnRvYXN0VGltZXJQYXVzZWQpO1xuICAgICAgfVxuICAgICAgdWkuc3luY0FsbCgpO1xuICAgIH0sXG4gICAgb25QbGF5ZXJBcnJpdmVkQXRTZWF0OiAoc2VhdDogU2VhdERlZikgPT4ge1xuICAgICAgY29uc3QgcHJvZiA9IGdldEFjdGl2ZVByb2ZpbGUoKTtcbiAgICAgIGlmIChzZWF0LmtpbmQgPT09ICdvcGVuJyB8fCAoaXNCb290aFJlbnRhbEFjdGl2ZShwcm9mKSAmJiBwcm9mLnJlbnRlZEJvb3RoSWQgPT09IHNlYXQuaWQpKSB7XG4gICAgICAgIHByb2YucHJlZmVycmVkU2VhdElkID0gc2VhdC5pZDtcbiAgICAgICAgcGVyc2lzdEFuZFN5bmMoZmFsc2UpO1xuICAgICAgfVxuICAgICAgdWkuc2hvd1RvYXN0KHQocGVyc2lzdGVkLmxhbmcpLnRvYXN0U2VhdGVkKTtcbiAgICAgIHVpLnN5bmNBbGwoKTtcbiAgICB9LFxuICAgIG9uRm9vdHN0ZXA6ICgpID0+IHtcbiAgICAgIHNvdW5kLnBsYXkoJ2Zvb3RzdGVwJywgMC4zNSk7XG4gICAgfSxcbiAgICBvblNlYXRPY2N1cGllZFRhcDogKHNlYXQ6IFNlYXREZWYpID0+IHtcbiAgICAgIHNvdW5kLnVubG9jaygpO1xuICAgICAgc291bmQucGxheSgndWlfdGFwJywgMC40NSk7XG4gICAgICB1aS5zaG93VG9hc3QodChwZXJzaXN0ZWQubGFuZykudG9hc3RTZWF0VGFrZW4pO1xuICAgICAgdWkub3BlbkJvb3RoSW5zcGVjdG9yKHNlYXQuaWQpO1xuICAgIH0sXG4gICAgb25Ob3RlQ2x1c3RlclRhcDogKHNlYXQ6IFNlYXREZWYpID0+IHtcbiAgICAgIHNvdW5kLnVubG9jaygpO1xuICAgICAgc291bmQucGxheSgndWlfdGFwJywgMC40NSk7XG4gICAgICB1aS5vcGVuQm9vdGhJbnNwZWN0b3Ioc2VhdC5pZCk7XG4gICAgfSxcbiAgICBvblByaXZhdGVCb290aEJsb2NrZWQ6IChzZWF0OiBTZWF0RGVmLCByZWFzb246ICdvY2N1cGllZCcgfCAndW5yZW50ZWQnIHwgJ2FscmVhZHlfcmVudGVkX290aGVyJykgPT4ge1xuICAgICAgc291bmQudW5sb2NrKCk7XG4gICAgICBzb3VuZC5wbGF5KCd1aV90YXAnLCAwLjQpO1xuICAgICAgY29uc3Qgc3RyaW5ncyA9IHQocGVyc2lzdGVkLmxhbmcpO1xuICAgICAgaWYgKHJlYXNvbiA9PT0gJ29jY3VwaWVkJykge1xuICAgICAgICB1aS5zaG93VG9hc3Qoc3RyaW5ncy50b2FzdFByaXZhdGVCb290aE9jY3VwaWVkKTtcbiAgICAgIH0gZWxzZSBpZiAocmVhc29uID09PSAnYWxyZWFkeV9yZW50ZWRfb3RoZXInKSB7XG4gICAgICAgIHVpLnNob3dUb2FzdChzdHJpbmdzLnRvYXN0UHJpdmF0ZUJvb3RoQWxyZWFkeU90aGVyKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHVpLnNob3dUb2FzdChzdHJpbmdzLnRvYXN0UHJpdmF0ZUJvb3RoTmVlZFJlbnQpO1xuICAgICAgICB1aS5vcGVuUmVudE1vZGFsKHNlYXQuaWQpO1xuICAgICAgfVxuICAgIH0sXG4gIH0pO1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ3BoYXNlci1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMWIyMjMwJyxcbiAgICBwaXhlbEFydDogdHJ1ZSxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5DRU5URVJfQk9USCxcbiAgICB9LFxuICAgIHNjZW5lOiBbc2NlbmVdLFxuICB9KTtcblxuICAvLyBJbml0aWFsaXplIFVJIHRpdGxlIGZpZWxkcyBmcm9tIHNhdmVkIHByb2ZpbGVcbiAgdWkuaW5pdFRpdGxlRnJvbVByb2ZpbGUoZ2V0QWN0aXZlUHJvZmlsZSgpKTtcbiAgdWkuc3luY0FsbCgpO1xuXG4gIC8vIFNpbXVsYXRpb24gLyBUaW1lciB0aWNrIChkZXRlcm1pbmlzdGljIHN1cHBvcnQgZm9yIGJvdGggckFGIGFuZCB3aW5kb3cuZ2FtZS5zaW0pXG4gIGNvbnN0IHRpY2tTaW11bGF0aW9uID0gKGR0U2VjOiBudW1iZXIpID0+IHtcbiAgICBpZiAocGF1c2VkKSByZXR1cm47XG4gICAgY2hlY2tCb290aEV4cGlyeSh0cnVlKTtcblxuICAgIGlmICh0aW1lclJ1bm5pbmcgJiYgc2NyZWVuU3RhdGUgPT09ICdwbGF5aW5nJykge1xuICAgICAgY29uc3QgcFN0YXRlID0gc2NlbmUuZ2V0UGxheWVyU3RhdGUoKTtcbiAgICAgIGlmIChwU3RhdGUucG9zZSAhPT0gJ3NlYXRlZCcpIHtcbiAgICAgICAgdGltZXJSdW5uaW5nID0gZmFsc2U7XG4gICAgICAgIHVpLnN5bmNBbGwoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRpbWVyQWNjdW0gKz0gZHRTZWM7XG4gICAgICAgIHdoaWxlICh0aW1lckFjY3VtID49IDEpIHtcbiAgICAgICAgICB0aW1lckFjY3VtIC09IDE7XG4gICAgICAgICAgaWYgKHRpbWVyU2Vjb25kcyA+IDApIHtcbiAgICAgICAgICAgIHRpbWVyU2Vjb25kcyAtPSAxO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAodGltZXJTZWNvbmRzID09PSAwKSB7XG4gICAgICAgICAgICB0aW1lclJ1bm5pbmcgPSBmYWxzZTtcbiAgICAgICAgICAgIHNvdW5kLnBsYXkoJ3dvb2RfY2hpbWUnLCAwLjc1KTtcbiAgICAgICAgICAgIHVpLnNob3dUb2FzdCh0KHBlcnNpc3RlZC5sYW5nKS50b2FzdFRpbWVyRG9uZSk7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgdWkuc3luY0FsbCgpO1xuICAgICAgfVxuICAgIH1cbiAgfTtcblxuICBsZXQgbGFzdE1zID0gcGVyZm9ybWFuY2Uubm93KCk7XG4gIGNvbnN0IGxvb3AgPSAobm93OiBudW1iZXIpID0+IHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMjUsIChub3cgLSBsYXN0TXMpIC8gMTAwMCk7XG4gICAgbGFzdE1zID0gbm93O1xuICAgIHRpY2tTaW11bGF0aW9uKGR0KTtcbiAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUobG9vcCk7XG4gIH07XG4gIHJlcXVlc3RBbmltYXRpb25GcmFtZShsb29wKTtcblxuICAvLyBBdXRvLXNhdmUgb24gdGFiIGNsb3NlXG4gIHJlZ2lzdGVyQXV0b1NhdmUoKCkgPT4gcGVyc2lzdGVkKTtcblxuICAvLyBFeHBvc2Ugd2luZG93LmdhbWUgZGVidWcgJiBwbGF5dGVzdCBoYW5kbGVcbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgY29uc3QgcHJvZiA9IGdldEFjdGl2ZVByb2ZpbGUoKTtcbiAgICAgIGNvbnN0IHBTdGF0ZSA9IHNjZW5lLmdldFBsYXllclN0YXRlKCk7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBzY3JlZW46IHNjcmVlblN0YXRlLFxuICAgICAgICBzY29yZTogcHJvZi5jb2lucyxcbiAgICAgICAgbGl2ZXM6IDEsXG4gICAgICAgIHBsYXllcjoge1xuICAgICAgICAgIG5pY2tuYW1lOiBwcm9mLm5pY2tuYW1lLFxuICAgICAgICAgIGdlbmRlcjogcHJvZi5nZW5kZXIsXG4gICAgICAgICAgcG9zZTogcFN0YXRlLnBvc2UsXG4gICAgICAgICAgZ3JpZFg6IHBTdGF0ZS5ncmlkWCxcbiAgICAgICAgICBncmlkWTogcFN0YXRlLmdyaWRZLFxuICAgICAgICAgIHNlYXRJZDogcFN0YXRlLnNlYXRJZCxcbiAgICAgICAgICByZW50ZWRCb290aElkOiBpc0Jvb3RoUmVudGFsQWN0aXZlKHByb2YpID8gcHJvZi5yZW50ZWRCb290aElkIDogbnVsbCxcbiAgICAgICAgICByZW50ZWRVbnRpbDogaXNCb290aFJlbnRhbEFjdGl2ZShwcm9mKSA/IHByb2YucmVudGVkVW50aWwgOiBudWxsLFxuICAgICAgICAgIGNvaW5zOiBwcm9mLmNvaW5zLFxuICAgICAgICAgIGxhbmc6IHBlcnNpc3RlZC5sYW5nLFxuICAgICAgICB9LFxuICAgICAgICB0aW1lclNlY29uZHMsXG4gICAgICAgIHRpbWVyUnVubmluZyxcbiAgICAgICAgYWN0aXZlTW9kYWw6IHVpLmdldEFjdGl2ZU1vZGFsKCksXG4gICAgICAgIGNsb3VkU3luYzogY2xvdWRTeW5jLmdldFNuYXBzaG90KCksXG4gICAgICAgIGRlbW9DaGFyYWN0ZXJzOiBzY2VuZS5nZXREZW1vU3VtbWFyeSgpLFxuICAgICAgfTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjA1KSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzY2VuZS5zdGVwU2ltdWxhdGlvbihkdCk7XG4gICAgICAgIHRpY2tTaW11bGF0aW9uKGR0KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgcGF1c2VkID0gdHJ1ZTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHBhdXNlZCA9IGZhbHNlO1xuICAgIH0sXG4gIH07XG5cbiAgLy8gUHJldmVudCB1bnVzZWQgd2FybmluZyBvbiBnYW1lIHJlZmVyZW5jZVxuICB2b2lkIGdhbWU7XG59XG5cbmJvb3RzdHJhcCgpO1xuIiwgImV4cG9ydCB0eXBlIFNmeEtleSA9ICdwZW5fY2xpY2snIHwgJ3BhZ2VfdHVybicgfCAnd29vZF9jaGltZScgfCAnZm9vdHN0ZXAnIHwgJ3VpX3RhcCcgfCAnY29pbl9yb2xsJztcblxuZXhwb3J0IGNsYXNzIFNvdW5kTWFuYWdlciB7XG4gIHByaXZhdGUgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBidWZmZXJzID0gbmV3IE1hcDxTZnhLZXksIEF1ZGlvQnVmZmVyPigpO1xuICBwcml2YXRlIGJnbUVsOiBIVE1MQXVkaW9FbGVtZW50IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgdW5sb2NrZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBlbmFibGVkID0gdHJ1ZTtcbiAgcHJpdmF0ZSBsb2FkaW5nU3RhcnRlZCA9IGZhbHNlO1xuXG4gIHB1YmxpYyBzZXRFbmFibGVkKGVuYWJsZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmVuYWJsZWQgPSBlbmFibGVkO1xuICAgIGlmICh0aGlzLmJnbUVsKSB7XG4gICAgICB0aGlzLmJnbUVsLm11dGVkID0gIWVuYWJsZWQ7XG4gICAgICBpZiAoZW5hYmxlZCAmJiB0aGlzLnVubG9ja2VkICYmIHRoaXMuYmdtRWwucGF1c2VkKSB7XG4gICAgICAgIHRoaXMuYmdtRWwucGxheSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgaXNFbmFibGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmVuYWJsZWQ7XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy51bmxvY2tlZCkge1xuICAgICAgdGhpcy51bmxvY2tlZCA9IHRydWU7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9IHdpbmRvdy5BdWRpb0NvbnRleHQgfHwgKHdpbmRvdyBhcyB1bmtub3duIGFzIHsgd2Via2l0QXVkaW9Db250ZXh0OiB0eXBlb2YgQXVkaW9Db250ZXh0IH0pLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKEF1ZGlvQ3R4ICYmICF0aGlzLmN0eCkge1xuICAgICAgICAgIHRoaXMuY3R4ID0gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMuY3R4ICYmIHRoaXMuY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICAgIHRoaXMuY3R4LnJlc3VtZSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIElnbm9yZSBpZiBhdWRpbyB1bmF2YWlsYWJsZVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmICghdGhpcy5sb2FkaW5nU3RhcnRlZCkge1xuICAgICAgdGhpcy5sb2FkaW5nU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLnByZWxvYWRCdWZmZXJzKCk7XG4gICAgICB0aGlzLnN0YXJ0QmdtKCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmJnbUVsICYmIHRoaXMuZW5hYmxlZCAmJiB0aGlzLmJnbUVsLnBhdXNlZCkge1xuICAgICAgdGhpcy5iZ21FbC5wbGF5KCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvKCdhc3NldHMvYXVkaW8vc3R1ZHlfYmdtLm1wMycpO1xuICAgICAgYXVkaW8ubG9vcCA9IHRydWU7XG4gICAgICBhdWRpby52b2x1bWUgPSAwLjI4O1xuICAgICAgYXVkaW8ubXV0ZWQgPSAhdGhpcy5lbmFibGVkO1xuICAgICAgdGhpcy5iZ21FbCA9IGF1ZGlvO1xuICAgICAgaWYgKHRoaXMuZW5hYmxlZCkge1xuICAgICAgICBhdWRpby5wbGF5KCkuY2F0Y2goKCkgPT4ge30pO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlXG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBwcmVsb2FkQnVmZmVycygpOiB2b2lkIHtcbiAgICBjb25zdCBtYXA6IFJlY29yZDxTZnhLZXksIHN0cmluZz4gPSB7XG4gICAgICBwZW5fY2xpY2s6ICdhc3NldHMvYXVkaW8vcGVuX2NsaWNrLndhdicsXG4gICAgICBwYWdlX3R1cm46ICdhc3NldHMvYXVkaW8vcGFnZV90dXJuLndhdicsXG4gICAgICB3b29kX2NoaW1lOiAnYXNzZXRzL2F1ZGlvL3dvb2RfY2hpbWUud2F2JyxcbiAgICAgIGZvb3RzdGVwOiAnYXNzZXRzL2F1ZGlvL2Zvb3RzdGVwLndhdicsXG4gICAgICB1aV90YXA6ICdhc3NldHMvYXVkaW8vdWlfdGFwLndhdicsXG4gICAgICBjb2luX3JvbGw6ICdhc3NldHMvYXVkaW8vY29pbl9yb2xsLndhdicsXG4gICAgfTtcbiAgICBmb3IgKGNvbnN0IFtrZXksIHVybF0gb2YgT2JqZWN0LmVudHJpZXMobWFwKSBhcyBBcnJheTxbU2Z4S2V5LCBzdHJpbmddPikge1xuICAgICAgZmV0Y2godXJsKVxuICAgICAgICAudGhlbigocmVzKSA9PiByZXMuYXJyYXlCdWZmZXIoKSlcbiAgICAgICAgLnRoZW4oKGFiKSA9PiAodGhpcy5jdHggPyB0aGlzLmN0eC5kZWNvZGVBdWRpb0RhdGEoYWIpIDogUHJvbWlzZS5yZWplY3QoJ25vIGN0eCcpKSlcbiAgICAgICAgLnRoZW4oKGJ1ZikgPT4ge1xuICAgICAgICAgIHRoaXMuYnVmZmVycy5zZXQoa2V5LCBidWYpO1xuICAgICAgICB9KVxuICAgICAgICAuY2F0Y2goKCkgPT4ge1xuICAgICAgICAgIC8vIEZhbGxiYWNrIHN5bnRoIGhhbmRsZXMgcGxheWJhY2sgaWYgZGVjb2RlIGZhaWxzXG4gICAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5KGtleTogU2Z4S2V5LCB2b2x1bWUgPSAwLjYpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuZW5hYmxlZCkgcmV0dXJuO1xuICAgIGlmICghdGhpcy51bmxvY2tlZCkgcmV0dXJuO1xuXG4gICAgY29uc3QgYnVmID0gdGhpcy5idWZmZXJzLmdldChrZXkpO1xuICAgIGlmICh0aGlzLmN0eCAmJiBidWYpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGlmICh0aGlzLmN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgICB0aGlzLmN0eC5yZXN1bWUoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3Qgc3JjID0gdGhpcy5jdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNyYy5idWZmZXIgPSBidWY7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHZvbHVtZTtcbiAgICAgICAgc3JjLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdCh0aGlzLmN0eC5kZXN0aW5hdGlvbik7XG4gICAgICAgIHNyYy5zdGFydCgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gRmFsbGJhY2sgYmVsb3dcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBMaWdodHdlaWdodCBzeW50aGVzaXplZCBmYWxsYmFjayBpZiBidWZmZXIgaGFzbid0IGZpbmlzaGVkIGRlY29kaW5nXG4gICAgaWYgKHRoaXMuY3R4KSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBub3cgPSB0aGlzLmN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgY29uc3Qgb3NjID0gdGhpcy5jdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgICBjb25zdCBnYWluID0gdGhpcy5jdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBvc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgICAgIGNvbnN0IGZyZXEgPSBrZXkgPT09ICd3b29kX2NoaW1lJyA/IDU4NyA6IGtleSA9PT0gJ2NvaW5fcm9sbCcgPyA4ODAgOiBrZXkgPT09ICdwZW5fY2xpY2snID8gMTQwMCA6IDQyMDtcbiAgICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxLCBub3cpO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wOCAqIHZvbHVtZSwgbm93KTtcbiAgICAgICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMTIpO1xuICAgICAgICBvc2MuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHRoaXMuY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgICAgIG9zYy5zdG9wKG5vdyArIDAuMTMpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIElnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IExhbmcgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBJMThuU3RyaW5ncyB7XG4gIGFwcFRpdGxlOiBzdHJpbmc7XG4gIGFwcFN1YnRpdGxlOiBzdHJpbmc7XG4gIHRhZ2xpbmU6IHN0cmluZztcbiAgbmlja25hbWVMYWJlbDogc3RyaW5nO1xuICBuaWNrbmFtZVBsYWNlaG9sZGVyOiBzdHJpbmc7XG4gIGF2YXRhclBpY2tMYWJlbDogc3RyaW5nO1xuICBmZW1hbGU6IHN0cmluZztcbiAgbWFsZTogc3RyaW5nO1xuICBmZW1hbGVTaG9ydDogc3RyaW5nO1xuICBtYWxlU2hvcnQ6IHN0cmluZztcbiAgZW50ZXJSb29tOiBzdHJpbmc7XG4gIGRlZmF1bHROaWNrbmFtZTogc3RyaW5nO1xuXG4gIC8vIEFjdGlvbnNcbiAgYWN0U3R1ZHk6IHN0cmluZztcbiAgYWN0TmFwOiBzdHJpbmc7XG4gIGFjdFBlbjogc3RyaW5nO1xuICBhY3RQYWdlOiBzdHJpbmc7XG4gIGFjdEJhdGhyb29tOiBzdHJpbmc7XG5cbiAgLy8gU3RhdHVzZXNcbiAgc3R1ZHlpbmc6IHN0cmluZztcbiAgbmFwcGluZzogc3RyaW5nO1xuICBhd2F5OiBzdHJpbmc7XG4gIHdhbGtpbmc6IHN0cmluZztcbiAgb3BlblNlYXQ6IHN0cmluZztcbiAgbXlTZWF0OiBzdHJpbmc7XG4gIGZyZWVTZWF0OiBzdHJpbmc7XG4gIHByaXZhdGVCb290aDogc3RyaW5nO1xuICBzaGFyZWREZXNrOiBzdHJpbmc7XG5cbiAgLy8gTWVudVxuICBzb3VuZExhYmVsOiBzdHJpbmc7XG4gIGxhbmdMYWJlbDogc3RyaW5nO1xuICBhdmF0YXJMYWJlbDogc3RyaW5nO1xuICByZW50Qm9vdGhCdG46IHN0cmluZztcbiAgcG9zdE5vdGVCdG46IHN0cmluZztcbiAgd2F0Y2hBZEJ0bjogc3RyaW5nO1xuICBzaG9wQnRuOiBzdHJpbmc7XG4gIHNob3BTb29uOiBzdHJpbmc7XG4gIHN3aXRjaFByb2ZpbGVCdG46IHN0cmluZztcbiAgY29pbnNVbml0OiBzdHJpbmc7XG5cbiAgLy8gTW9kYWxzXG4gIHJlbnRNb2RhbFRpdGxlOiBzdHJpbmc7XG4gIHJlbnREZXNjOiBzdHJpbmc7XG4gIHNlbGVjdEJvb3RoOiBzdHJpbmc7XG4gIHNlbGVjdER1cmF0aW9uOiBzdHJpbmc7XG4gIGhvdXJVbml0OiBzdHJpbmc7XG4gIHJlbnRDb25maXJtOiBzdHJpbmc7XG4gIHJlbnRTdWNjZXNzOiBzdHJpbmc7XG4gIG5vdEVub3VnaENvaW5zOiBzdHJpbmc7XG4gIGJvb3RoT2NjdXBpZWQ6IHN0cmluZztcbiAgYWxyZWFkeU93bkJvb3RoOiBzdHJpbmc7XG4gIHJlbnRhbEV4cGlyZWQ6IHN0cmluZztcbiAgcmVtYWluaW5nUmVudGFsOiBzdHJpbmc7XG5cbiAgbm90ZU1vZGFsVGl0bGU6IHN0cmluZztcbiAgbm90ZUVtcHR5OiBzdHJpbmc7XG4gIG5vdGVQbGFjZWhvbGRlcjogc3RyaW5nO1xuICBub3RlU3VibWl0OiBzdHJpbmc7XG4gIG5vdGVMaW1pdFJlYWNoZWQ6IHN0cmluZztcbiAgbm90ZU5lZWRUZXh0OiBzdHJpbmc7XG4gIG5vdGVBZGRlZDogc3RyaW5nO1xuICBub3RlUGlja1RhcmdldDogc3RyaW5nO1xuICBub3RlQ2xvc2U6IHN0cmluZztcblxuICBhZE1vZGFsVGl0bGU6IHN0cmluZztcbiAgYWRTcG9uc29yVGl0bGU6IHN0cmluZztcbiAgYWRTcG9uc29yRGVzYzogc3RyaW5nO1xuICBhZFdhdGNoaW5nOiBzdHJpbmc7XG4gIGFkQ2FuY2VsOiBzdHJpbmc7XG4gIGFkUmV3YXJkU3VjY2Vzczogc3RyaW5nO1xuICBhZFF1b3RhRW1wdHk6IHN0cmluZztcblxuICBwcm9maWxlTW9kYWxUaXRsZTogc3RyaW5nO1xuICBwcm9maWxlQ3JlYXRlVGl0bGU6IHN0cmluZztcbiAgcHJvZmlsZVN3aXRjaExhYmVsOiBzdHJpbmc7XG4gIHByb2ZpbGVTYXZlQnRuOiBzdHJpbmc7XG5cbiAgLy8gVG9hc3RzXG4gIHRvYXN0U2VhdGVkOiBzdHJpbmc7XG4gIHRvYXN0VGltZXJQYXVzZWQ6IHN0cmluZztcbiAgdG9hc3RUaW1lclN0YXJ0ZWQ6IHN0cmluZztcbiAgdG9hc3RUaW1lckRvbmU6IHN0cmluZztcbiAgdG9hc3ROYXBTdGFydDogc3RyaW5nO1xuICB0b2FzdEJhdGhyb29tOiBzdHJpbmc7XG4gIHRvYXN0UGVuQ2xpY2s6IHN0cmluZztcbiAgdG9hc3RQYWdlVHVybjogc3RyaW5nO1xuICB0b2FzdENhbm5vdFdoaWxlQXdheTogc3RyaW5nO1xuICB0b2FzdENhbm5vdFdoaWxlTmFwOiBzdHJpbmc7XG4gIHRvYXN0U2VhdFRha2VuOiBzdHJpbmc7XG4gIHRvYXN0QmxvY2tlZDogc3RyaW5nO1xuICB0b2FzdFdhbGtCYWNrOiBzdHJpbmc7XG4gIHRvYXN0TGFuZ1N3aXRjaGVkOiBzdHJpbmc7XG4gIHRvYXN0UHJpdmF0ZUJvb3RoT2NjdXBpZWQ6IHN0cmluZztcbiAgdG9hc3RQcml2YXRlQm9vdGhOZWVkUmVudDogc3RyaW5nO1xuICB0b2FzdFByaXZhdGVCb290aEFscmVhZHlPdGhlcjogc3RyaW5nO1xuICBib290aE1pbmVCYWRnZTogc3RyaW5nO1xuXG4gIC8vIENyb3NzLWRldmljZSBBY2NvdW50IFN5bmNcbiAgc3luY0J0bkxhYmVsOiBzdHJpbmc7XG4gIHN5bmNNb2RhbFRpdGxlOiBzdHJpbmc7XG4gIHN5bmNTdGF0dXNTeW5jZWQ6IHN0cmluZztcbiAgc3luY1N0YXR1c1N5bmNpbmc6IHN0cmluZztcbiAgc3luY1N0YXR1c1NpZ25lZE91dDogc3RyaW5nO1xuICBzeW5jU3RhdHVzVW5jb25maWd1cmVkOiBzdHJpbmc7XG4gIHN5bmNTdGF0dXNFcnJvcjogc3RyaW5nO1xuICBzeW5jR29vZ2xlQnRuOiBzdHJpbmc7XG4gIHN5bmNPckVtYWlsOiBzdHJpbmc7XG4gIHN5bmNFbWFpbFBsYWNlaG9sZGVyOiBzdHJpbmc7XG4gIHN5bmNTZW5kTGlua0J0bjogc3RyaW5nO1xuICBzeW5jTGlua1NlbnQ6IHN0cmluZztcbiAgc3luY0ludmFsaWRFbWFpbDogc3RyaW5nO1xuICBzeW5jTm93QnRuOiBzdHJpbmc7XG4gIHN5bmNTaWduT3V0QnRuOiBzdHJpbmc7XG4gIHN5bmNTaWduZWRPdXRUb2FzdDogc3RyaW5nO1xuICBzeW5jRG9uZVRvYXN0OiBzdHJpbmc7XG4gIHN5bmNEZXNjOiBzdHJpbmc7XG4gIHN5bmNVbmNvbmZpZ3VyZWRIaW50OiBzdHJpbmc7XG4gIHN5bmNMYXN0VXBkYXRlZDogc3RyaW5nO1xuICBzeW5jQWNjb3VudExhYmVsOiBzdHJpbmc7XG59XG5cbmNvbnN0IEtPOiBJMThuU3RyaW5ncyA9IHtcbiAgYXBwVGl0bGU6ICdcdUM4NzBcdUM2QTlcdUQ1NUMgXHVCMDk4XHVCOUNDXHVDNzU4IFx1QUNGNVx1QkQ4MFx1QkMyOScsXG4gIGFwcFN1YnRpdGxlOiAnUXVpZXQgU3R1ZHkgUm9vbScsXG4gIHRhZ2xpbmU6ICdcdUI1MzBcdUI3M0JcdUQ1NUMgXHVCMDk4XHVCQjM0IFx1Q0M0NVx1QzBDMVx1QUNGQyBcdUM3OTRcdUM3OTRcdUQ1NUMgXHVCRDg4XHVCRTVCIFx1QzU0NFx1Qjc5OCwgXHVENTY4XHVBRUQ4IFx1Qzg3MFx1QzZBOVx1RDc4OCBcdUM5RDFcdUM5MTFcdUQ1NThcdUIyOTQgXHVBQzAwXHVDMEMxIFx1QjNDNVx1QzExQ1x1QzJFNCcsXG4gIG5pY2tuYW1lTGFiZWw6ICdcdUM1RjRcdUI3OENcdUM5OUQgXHVCMkM5XHVCMTI0XHVDNzg0JyxcbiAgbmlja25hbWVQbGFjZWhvbGRlcjogJ1x1QzYwODogXHVCMkU0XHVCNzhDXHVDOTUwLCBcdUMyMThcdUJFNDgnLFxuICBhdmF0YXJQaWNrTGFiZWw6ICdcdUM1NDRcdUJDMTRcdUQwQzAgXHVDMTIwXHVEMEREJyxcbiAgZmVtYWxlOiAnXHVDNUVDXHVENTU5XHVDMEREJyxcbiAgbWFsZTogJ1x1QjBBOFx1RDU1OVx1QzBERCcsXG4gIGZlbWFsZVNob3J0OiAnXHVDNUVDJyxcbiAgbWFsZVNob3J0OiAnXHVCMEE4JyxcbiAgZW50ZXJSb29tOiAnXHVBQ0Y1XHVCRDgwXHVCQzI5IFx1Qzc4NVx1QzdBNVx1RDU1OFx1QUUzMCcsXG4gIGRlZmF1bHROaWNrbmFtZTogJ1x1QUNGNVx1QkQ4MFx1RDU1OFx1QjI5NCBcdUIyRTRcdUI3OENcdUM5NTAnLFxuXG4gIGFjdFN0dWR5OiAnXHVBQ0Y1XHVCRDgwXHVENTU4XHVBRTMwJyxcbiAgYWN0TmFwOiAnXHVCMEFFXHVDN0EwJyxcbiAgYWN0UGVuOiAnXHVEMzlDIFx1QjUzOFx1QUU0RCcsXG4gIGFjdFBhZ2U6ICdcdUQzOThcdUM3NzRcdUM5QzAgXHVCMTE4XHVBRTMwXHVBRTMwJyxcbiAgYWN0QmF0aHJvb206ICdcdUQ2NTRcdUM3QTVcdUMyRTQnLFxuXG4gIHN0dWR5aW5nOiAnXHVBQ0Y1XHVCRDgwIFx1QzkxMScsXG4gIG5hcHBpbmc6ICdcdUIwQUVcdUM3QTAgXHVDOTExJyxcbiAgYXdheTogJ1x1Qzc5MFx1QjlBQyBcdUJFNDRcdUM2QzAnLFxuICB3YWxraW5nOiAnXHVDNzc0XHVCM0Q5IFx1QzkxMScsXG4gIG9wZW5TZWF0OiAnXHVCRTQ4IFx1Qzc5MFx1QjlBQycsXG4gIG15U2VhdDogJ1x1QjBCNCBcdUM3OTBcdUI5QUMnLFxuICBmcmVlU2VhdDogJ1x1Qzc5MFx1QzcyMFx1QzExRCcsXG4gIHByaXZhdGVCb290aDogJ1x1QUMxQ1x1Qzc3OCBcdUJEODBcdUMyQTQnLFxuICBzaGFyZWREZXNrOiAnXHVBQ0Y1XHVDNkE5IFx1Q0M0NVx1QzBDMScsXG5cbiAgc291bmRMYWJlbDogJ1x1QzBBQ1x1QzZCNFx1QjREQyAoQkdNICYgXHVENkE4XHVBQ0ZDXHVDNzRDKScsXG4gIGxhbmdMYWJlbDogJ1x1QzVCOFx1QzVCNCAvIExhbmd1YWdlJyxcbiAgYXZhdGFyTGFiZWw6ICdcdUM1NDRcdUJDMTRcdUQwQzAnLFxuICByZW50Qm9vdGhCdG46ICdcdUFDMUNcdUM3NzggXHVCRDgwXHVDMkE0IFx1QjMwMFx1QzVFQ1x1RDU1OFx1QUUzMCcsXG4gIHBvc3ROb3RlQnRuOiAnXHVEM0VDXHVDMkE0XHVEMkI4XHVDNzg3IFx1QjBBOFx1QUUzMFx1QUUzMCcsXG4gIHdhdGNoQWRCdG46ICdcdUFEMTFcdUFDRTAgXHVCQ0Y0XHVBQ0UwIFx1Q0Y1NFx1Qzc3OCBcdUM1QkJcdUFFMzAgKCsxMCknLFxuICBzaG9wQnRuOiAnXHVDMEMxXHVDODEwJyxcbiAgc2hvcFNvb246ICdcdUM5MDBcdUJFNDQgXHVDOTExJyxcbiAgc3dpdGNoUHJvZmlsZUJ0bjogJ1x1RDUwNFx1Qjg1Q1x1RDU0NCcsXG4gIGNvaW5zVW5pdDogJ1x1Q0Y1NFx1Qzc3OCcsXG5cbiAgcmVudE1vZGFsVGl0bGU6ICdcdUFDMUNcdUM3NzggXHVCRDgwXHVDMkE0IFx1QjMwMFx1QzVFQycsXG4gIHJlbnREZXNjOiAnXHVDRjU0XHVDNzc4XHVDNzQ0IFx1QzBBQ1x1QzZBOVx1RDU3NCBcdUI0QjdcdUJDQkRcdUM3NTggXHVDODcwXHVDNkE5XHVENTVDIFx1QUMxQ1x1Qzc3OCBcdUJEODBcdUMyQTRcdUI5N0MgXHVCMzAwXHVDNUVDXHVENTYwIFx1QzIxOCBcdUM3ODhcdUMyQjVcdUIyQzhcdUIyRTQuIFx1QjMwMFx1QzVFQ1x1QUMwMCBcdUIwNURcdUIwOThcdUJBNzQgXHVDNzkwXHVCM0Q5XHVDNzNDXHVCODVDIFx1QkMxOFx1QjBBOVx1QjQyOVx1QjJDOFx1QjJFNC4nLFxuICBzZWxlY3RCb290aDogJ1x1QkQ4MFx1QzJBNCBcdUMxMjBcdUQwREQnLFxuICBzZWxlY3REdXJhdGlvbjogJ1x1QjMwMFx1QzVFQyBcdUMyRENcdUFDMDQnLFxuICBob3VyVW5pdDogJ1x1QzJEQ1x1QUMwNCcsXG4gIHJlbnRDb25maXJtOiAnXHVCMzAwXHVDNUVDXHVENTU4XHVBRTMwJyxcbiAgcmVudFN1Y2Nlc3M6ICdcdUJEODBcdUMyQTQgXHVCMzAwXHVDNUVDXHVBQzAwIFx1QzY0NFx1QjhDQ1x1QjQxOFx1QzVDOFx1QzJCNVx1QjJDOFx1QjJFNCEgXHVDNzkwXHVCOUFDXHVDNUQwIFx1QzU0OVx1QzU0NCBcdUM5RDFcdUM5MTFcdUQ1NzQgXHVCQ0Y0XHVDMTM4XHVDNjk0LicsXG4gIG5vdEVub3VnaENvaW5zOiAnXHVDRjU0XHVDNzc4XHVDNzc0IFx1QkQ4MFx1Qzg3MVx1RDU2OVx1QjJDOFx1QjJFNC4gXHVBRDExXHVBQ0UwIFx1QzJEQ1x1Q0NBRFx1QzczQ1x1Qjg1QyBcdUNGNTRcdUM3NzhcdUM3NDQgXHVCQUE4XHVDNTQ0XHVCQ0Y0XHVDMTM4XHVDNjk0LicsXG4gIGJvb3RoT2NjdXBpZWQ6ICdcdUIyRTRcdUI5NzggXHVDNzc0XHVDNkE5XHVDNzkwXHVBQzAwIFx1QzBBQ1x1QzZBOSBcdUM5MTFcdUM3NzggXHVCRDgwXHVDMkE0XHVDNzg1XHVCMkM4XHVCMkU0LicsXG4gIGFscmVhZHlPd25Cb290aDogJ1x1Qzc3NFx1QkJGOCBcdUIzMDBcdUM1RUMgXHVDOTExXHVDNzc4IFx1QkQ4MFx1QzJBNFx1QUMwMCBcdUM3ODhcdUMyQjVcdUIyQzhcdUIyRTQuJyxcbiAgcmVudGFsRXhwaXJlZDogJ1x1QUMxQ1x1Qzc3OCBcdUJEODBcdUMyQTQgXHVCMzAwXHVDNUVDIFx1QzJEQ1x1QUMwNFx1Qzc3NCBcdUM4ODVcdUI4Q0NcdUI0MThcdUM1QjQgXHVCQzE4XHVCMEE5XHVCNDE4XHVDNUM4XHVDMkI1XHVCMkM4XHVCMkU0LicsXG4gIHJlbWFpbmluZ1JlbnRhbDogJ1x1QjBBOFx1Qzc0MCBcdUIzMDBcdUM1RUMgXHVDMkRDXHVBQzA0JyxcblxuICBub3RlTW9kYWxUaXRsZTogJ1x1Q0M0NVx1QzBDMSBcdUQzRUNcdUMyQTRcdUQyQjhcdUM3ODcnLFxuICBub3RlRW1wdHk6ICdcdUM1NDRcdUM5QzEgXHVCMEE4XHVBQ0E4XHVDOUM0IFx1RDNFQ1x1QzJBNFx1RDJCOFx1Qzc4N1x1Qzc3NCBcdUM1QzZcdUMyQjVcdUIyQzhcdUIyRTQuJyxcbiAgbm90ZVBsYWNlaG9sZGVyOiAnXHVDNzUxXHVDNkQwXHVDNzU4IFx1RDU1QyBcdUI5QzhcdUI1MTQgKFx1Q0Q1Q1x1QjMwMCA0MFx1Qzc5MCknLFxuICBub3RlU3VibWl0OiAnXHVCRDk5XHVDNzc0XHVBRTMwJyxcbiAgbm90ZUxpbWl0UmVhY2hlZDogJ1x1Qzc3NCBcdUJEODBcdUMyQTRcdUM1RDBcdUIyOTQgXHVDRDVDXHVCMzAwIDhcdUM3QTVcdUFFNENcdUM5QzBcdUI5Q0MgXHVCRDk5XHVDNzdDIFx1QzIxOCBcdUM3ODhcdUMyQjVcdUIyQzhcdUIyRTQuJyxcbiAgbm90ZU5lZWRUZXh0OiAnXHVCQTU0XHVCQUE4IFx1QjBCNFx1QzZBOVx1Qzc0NCBcdUM3ODVcdUI4MjVcdUQ1NzQgXHVDOEZDXHVDMTM4XHVDNjk0LicsXG4gIG5vdGVBZGRlZDogJ1x1RDNFQ1x1QzJBNFx1RDJCOFx1Qzc4N1x1Qzc0NCBcdUIwQThcdUFDQkNcdUMyQjVcdUIyQzhcdUIyRTQuJyxcbiAgbm90ZVBpY2tUYXJnZXQ6ICdcdUQzRUNcdUMyQTRcdUQyQjhcdUM3ODdcdUM3NDQgXHVCMEE4XHVBRTM4IFx1QkQ4MFx1QzJBNC9cdUNDNDVcdUMwQzFcdUM3NDQgXHVDMTIwXHVEMEREXHVENTU4XHVDMTM4XHVDNjk0JyxcbiAgbm90ZUNsb3NlOiAnXHVCMkVCXHVBRTMwJyxcblxuICBhZE1vZGFsVGl0bGU6ICdcdUQ2QzRcdUM2RDAgXHVBRDExXHVBQ0UwIFx1QzJEQ1x1Q0NBRCcsXG4gIGFkU3BvbnNvclRpdGxlOiAnXHVDODcwXHVDNkE5XHVENTVDIFx1QjNDNVx1QzExQ1x1QzJFNCBcdUQ2QzRcdUM2RDAgXHVCRTBDXHVCODA4XHVDNzc0XHVEMDZDJyxcbiAgYWRTcG9uc29yRGVzYzogJzMwXHVDRDA4IFx1QjNEOVx1QzU0OCBcdUM3QTBcdUMyREMgXHVCMjA4XHVDNzQ0IFx1QzI2Q1x1QUNFMCBcdUNGNTRcdUM3NzggKzEwXHVDNzQ0IFx1QkMxQlx1QzU0NFx1QUMwMFx1QzEzOFx1QzY5NC4gKFx1RDU1OFx1QjhFOCBcdUNENUNcdUIzMDAgNVx1RDY4QyknLFxuICBhZFdhdGNoaW5nOiAnXHVCMEE4XHVDNzQwIFx1QzJEQ1x1QUMwNCcsXG4gIGFkQ2FuY2VsOiAnXHVBREY4XHVCOUNDIFx1QkNGNFx1QUUzMCcsXG4gIGFkUmV3YXJkU3VjY2VzczogJysxMCBcdUNGNTRcdUM3NzhcdUM3NDQgXHVCQzFCXHVDNTU4XHVDMkI1XHVCMkM4XHVCMkU0IScsXG4gIGFkUXVvdGFFbXB0eTogJ1x1QzYyNFx1QjI5OFx1Qzc1OCBcdUFEMTFcdUFDRTAgXHVDMkRDXHVDQ0FEIFx1RDY5Rlx1QzIxOCg1XHVENjhDKVx1Qjk3QyBcdUJBQThcdUI0NTAgXHVDMEFDXHVDNkE5XHVENTg4XHVDMkI1XHVCMkM4XHVCMkU0LicsXG5cbiAgcHJvZmlsZU1vZGFsVGl0bGU6ICdcdUM1RjRcdUI3OENcdUM5OUQgXHVENTA0XHVCODVDXHVENTQ0IFx1QUQwMFx1QjlBQycsXG4gIHByb2ZpbGVDcmVhdGVUaXRsZTogJ1x1QzBDOCBcdUM1RjRcdUI3OENcdUM5OUQgXHVCOUNDXHVCNEU0XHVBRTMwIC8gXHVDNzc0XHVCOTg0IFx1QkNDMFx1QUNCRCcsXG4gIHByb2ZpbGVTd2l0Y2hMYWJlbDogJ1x1QzgwMFx1QzdBNVx1QjQxQyBcdUM1RjRcdUI3OENcdUM5OUQgXHVCRDg4XHVCN0VDXHVDNjI0XHVBRTMwJyxcbiAgcHJvZmlsZVNhdmVCdG46ICdcdUM4MDFcdUM2QTlcdUQ1NThcdUFFMzAnLFxuXG4gIHRvYXN0U2VhdGVkOiAnXHVDNzkwXHVCOUFDXHVDNUQwIFx1QzU0OVx1QzU1OFx1QzJCNVx1QjJDOFx1QjJFNC4gXHVDQzI4XHVCRDg0XHVENzg4IFx1QUNGNVx1QkQ4MFx1Qjk3QyBcdUMyRENcdUM3OTFcdUQ1NzQgXHVCQ0Y0XHVDMTM4XHVDNjk0LicsXG4gIHRvYXN0VGltZXJQYXVzZWQ6ICdcdUM3OTBcdUI5QUNcdUM1RDBcdUMxMUMgXHVDNzdDXHVDNUI0XHVCMDk4IFx1QzlEMVx1QzkxMSBcdUQwQzBcdUM3NzRcdUJBMzhcdUFDMDAgXHVDNzdDXHVDMkRDXHVDODE1XHVDOUMwXHVCNDE4XHVDNUM4XHVDMkI1XHVCMkM4XHVCMkU0LicsXG4gIHRvYXN0VGltZXJTdGFydGVkOiAnXHVDOUQxXHVDOTExIFx1RDBDMFx1Qzc3NFx1QkEzOFx1Qjk3QyBcdUMyRENcdUM3OTFcdUQ1ODhcdUMyQjVcdUIyQzhcdUIyRTQuJyxcbiAgdG9hc3RUaW1lckRvbmU6ICczMFx1QkQ4NCBcdUM5RDFcdUM5MTEgXHVDMTM4XHVDMTU4XHVDNzQ0IFx1QzY0NFx1QjhDQ1x1RDU4OFx1QzJCNVx1QjJDOFx1QjJFNCEgXHVDN0EwXHVBRTUwIFx1QzI2Q1x1QzVCNFx1QUMwMFx1QzEzOFx1QzY5NC4nLFxuICB0b2FzdE5hcFN0YXJ0OiAnXHVDN0EwXHVDMkRDIFx1QzVDRVx1QjREQ1x1QjgyNCBcdUQ3MzRcdUMyRERcdUM3NDQgXHVDREU4XHVENTY5XHVCMkM4XHVCMkU0Li4uJyxcbiAgdG9hc3RCYXRocm9vbTogJ1x1RDY1NFx1QzdBNVx1QzJFNFx1QzVEMCBcdUIyRTRcdUIxNDBcdUM2MzVcdUIyQzhcdUIyRTQuIChcdUM3OTBcdUI5QUMgXHVCRTQ0XHVDNkMwKScsXG4gIHRvYXN0UGVuQ2xpY2s6ICdcdUI1MzhcdUFFNERcdTIwMTQgXHVEMzlDXHVDNzQ0IFx1Qzk1MFx1QUNFMCBcdUIyRTRcdUMyREMgXHVDOUQxXHVDOTExXHVENTY5XHVCMkM4XHVCMkU0LicsXG4gIHRvYXN0UGFnZVR1cm46ICdcdUMwQUNcdUI3N0RcdTIwMTQgXHVCMkU0XHVDNzRDIFx1RDM5OFx1Qzc3NFx1QzlDMFx1Qjg1QyBcdUM4NzBcdUM2QTlcdUQ3ODggXHVCMTE4XHVDNUI0XHVBQzExXHVCMkM4XHVCMkU0LicsXG4gIHRvYXN0Q2Fubm90V2hpbGVBd2F5OiAnXHVDNzkwXHVCOUFDXHVDNUQwIFx1QzU0OVx1Qzc0MCBcdUMwQzFcdUQwRENcdUM1RDBcdUMxMUNcdUI5Q0MgXHVDMEFDXHVDNkE5XHVENTYwIFx1QzIxOCBcdUM3ODhcdUMyQjVcdUIyQzhcdUIyRTQuJyxcbiAgdG9hc3RDYW5ub3RXaGlsZU5hcDogJ1x1QjBBRVx1QzdBMCBcdUM5MTFcdUM1RDBcdUIyOTQgXHVENTYwIFx1QzIxOCBcdUM1QzZcdUMyQjVcdUIyQzhcdUIyRTQuIFx1QkEzQ1x1QzgwMCBcdUFDRjVcdUJEODBcdUQ1NThcdUFFMzBcdUI5N0MgXHVCMjBDXHVCN0VDXHVDOEZDXHVDMTM4XHVDNjk0LicsXG4gIHRvYXN0U2VhdFRha2VuOiAnXHVDNzc0XHVCQkY4IFx1QjJFNFx1Qjk3OCBcdUMwQUNcdUI3OENcdUM3NzQgXHVDNzc0XHVDNkE5IFx1QzkxMVx1Qzc3OCBcdUM3OTBcdUI5QUNcdUM3ODVcdUIyQzhcdUIyRTQuJyxcbiAgdG9hc3RCbG9ja2VkOiAnXHVBREY4XHVBQ0YzXHVDNzNDXHVCODVDXHVCMjk0IFx1Qzc3NFx1QjNEOVx1RDU2MCBcdUMyMTggXHVDNUM2XHVDMkI1XHVCMkM4XHVCMkU0LicsXG4gIHRvYXN0V2Fsa0JhY2s6ICdcdUIwQjQgXHVDNzkwXHVCOUFDXHVCODVDIFx1QUM3OFx1QzVCNFx1QUMxMVx1QjJDOFx1QjJFNC4uLicsXG4gIHRvYXN0TGFuZ1N3aXRjaGVkOiAnXHVDNUI4XHVDNUI0XHVBQzAwIFx1RDU1Q1x1QUQ2RFx1QzVCNFx1Qjg1QyBcdUJDQzBcdUFDQkRcdUI0MThcdUM1QzhcdUMyQjVcdUIyQzhcdUIyRTQuJyxcbiAgdG9hc3RQcml2YXRlQm9vdGhPY2N1cGllZDogJ1x1Qzc3NFx1QkJGOCBcdUMwQUNcdUM2QTkgXHVDOTExXHVDNzc4IFx1QUMxQ1x1Qzc3OCBcdUJEODBcdUMyQTRcdUM3ODVcdUIyQzhcdUIyRTQuJyxcbiAgdG9hc3RQcml2YXRlQm9vdGhOZWVkUmVudDogJ1x1QUMxQ1x1Qzc3OCBcdUJEODBcdUMyQTRcdUIyOTQgXHVCMzAwXHVDNUVDIFx1RDZDNCBcdUM3NzRcdUM2QTlcdUQ1NjAgXHVDMjE4IFx1Qzc4OFx1QzJCNVx1QjJDOFx1QjJFNC4nLFxuICB0b2FzdFByaXZhdGVCb290aEFscmVhZHlPdGhlcjogJ1x1Qzc3NFx1QkJGOCBcdUIzMDBcdUM1RUMgXHVDOTExXHVDNzc4IFx1QkQ4MFx1QzJBNFx1QUMwMCBcdUM3ODhcdUM1QjQgXHVCMkU0XHVCOTc4IFx1QUMxQ1x1Qzc3OCBcdUJEODBcdUMyQTRcdUM1RDBcdUIyOTQgXHVDNTQ5XHVDNzQ0IFx1QzIxOCBcdUM1QzZcdUMyQjVcdUIyQzhcdUIyRTQuJyxcbiAgYm9vdGhNaW5lQmFkZ2U6ICdcdUIwQjQgXHVCMzAwXHVDNUVDIFx1QkQ4MFx1QzJBNCcsXG5cbiAgc3luY0J0bkxhYmVsOiAnXHVBQ0M0XHVDODE1IFx1QjNEOVx1QUUzMFx1RDY1NCcsXG4gIHN5bmNNb2RhbFRpdGxlOiAnXHVBQ0M0XHVDODE1IFx1QkMwRiBcdUFFMzBcdUFFMzAgXHVBQzA0IFx1QjNEOVx1QUUzMFx1RDY1NCcsXG4gIHN5bmNTdGF0dXNTeW5jZWQ6ICdcdUQwNzRcdUI3N0NcdUM2QjBcdUI0REMgXHVCM0Q5XHVBRTMwXHVENjU0XHVCNDI4JyxcbiAgc3luY1N0YXR1c1N5bmNpbmc6ICdcdUIzRDlcdUFFMzBcdUQ2NTQgXHVDOTExLi4uJyxcbiAgc3luY1N0YXR1c1NpZ25lZE91dDogJ1x1Qjg1Q1x1Q0VFQyBcdUM4MDBcdUM3QTUgXHVDOTExIChcdUJCRjhcdUI4NUNcdUFERjhcdUM3NzgpJyxcbiAgc3luY1N0YXR1c1VuY29uZmlndXJlZDogJ1x1Qjg1Q1x1Q0VFQyBcdUJBQThcdUI0REMgKFx1RDA3NFx1Qjc3Q1x1QzZCMFx1QjREQyBcdUJCRjhcdUMxMjRcdUM4MTUpJyxcbiAgc3luY1N0YXR1c0Vycm9yOiAnXHVCM0Q5XHVBRTMwXHVENjU0IFx1QzYyNFx1Qjk1OCAoXHVCODVDXHVDRUVDIFx1QzcyMFx1QzlDMCknLFxuICBzeW5jR29vZ2xlQnRuOiAnR29vZ2xlXHVCODVDIFx1Qjg1Q1x1QURGOFx1Qzc3OFx1RDU1OFx1QzVFQyBcdUIzRDlcdUFFMzBcdUQ2NTQnLFxuICBzeW5jT3JFbWFpbDogJ1x1QjYxMFx1QjI5NCBcdUM3NzRcdUJBNTRcdUM3N0MgXHVCOUU0XHVDOUMxIFx1QjlDMVx1RDA2QycsXG4gIHN5bmNFbWFpbFBsYWNlaG9sZGVyOiAnXHVDNzc0XHVCQTU0XHVDNzdDIFx1QzhGQ1x1QzE4QyAoXHVDNjA4OiBzdHVkeUBleGFtcGxlLmNvbSknLFxuICBzeW5jU2VuZExpbmtCdG46ICdcdUI4NUNcdUFERjhcdUM3NzggXHVCOUMxXHVEMDZDIFx1QkNGNFx1QjBCNFx1QUUzMCcsXG4gIHN5bmNMaW5rU2VudDogJ1x1Qzc3NFx1QkE1NFx1Qzc3Q1x1Qjg1QyBcdUI4NUNcdUFERjhcdUM3NzggXHVCOUMxXHVEMDZDXHVCOTdDIFx1QkNGNFx1QjBDOFx1QzJCNVx1QjJDOFx1QjJFNC4gXHVCQTU0XHVDNzdDXHVENTY4XHVDNzQ0IFx1RDY1NVx1Qzc3OFx1RDU3NCBcdUM4RkNcdUMxMzhcdUM2OTQhJyxcbiAgc3luY0ludmFsaWRFbWFpbDogJ1x1QzYyQ1x1QkMxNFx1Qjk3OCBcdUM3NzRcdUJBNTRcdUM3N0MgXHVDOEZDXHVDMThDXHVCOTdDIFx1Qzc4NVx1QjgyNVx1RDU3NCBcdUM4RkNcdUMxMzhcdUM2OTQuJyxcbiAgc3luY05vd0J0bjogJ1x1QzlDMFx1QUUwOCBcdUIzRDlcdUFFMzBcdUQ2NTQnLFxuICBzeW5jU2lnbk91dEJ0bjogJ1x1Qjg1Q1x1QURGOFx1QzU0NFx1QzZDMycsXG4gIHN5bmNTaWduZWRPdXRUb2FzdDogJ1x1Qjg1Q1x1QURGOFx1QzU0NFx1QzZDM1x1QjQxOFx1QzVDOFx1QzJCNVx1QjJDOFx1QjJFNC4gXHVCODVDXHVDRUVDIFx1QzgwMFx1QzdBNSBcdUJBQThcdUI0RENcdUI4NUMgXHVDODA0XHVENjU4XHVENTY5XHVCMkM4XHVCMkU0LicsXG4gIHN5bmNEb25lVG9hc3Q6ICdcdUQwNzRcdUI3N0NcdUM2QjBcdUI0REMgXHVBQ0M0XHVDODE1XHVBQ0ZDIFx1QjNEOVx1QUUzMFx1RDY1NFx1QjQxOFx1QzVDOFx1QzJCNVx1QjJDOFx1QjJFNCEnLFxuICBzeW5jRGVzYzogJ0dvb2dsZSBcdUI2MTBcdUIyOTQgXHVDNzc0XHVCQTU0XHVDNzdDXHVCODVDIFx1Qjg1Q1x1QURGOFx1Qzc3OFx1RDU1OFx1QkE3NCBcdUIyQzlcdUIxMjRcdUM3ODQsIFx1QzU0NFx1QkMxNFx1RDBDMCwgXHVDRjU0XHVDNzc4LCBcdUIzMDBcdUM1RUMgXHVDOTExXHVDNzc4IFx1QUMxQ1x1Qzc3OCBcdUJEODBcdUMyQTRcdUFDMDAgXHVCMkU0XHVCOTc4IFx1QkUwQ1x1Qjc3Q1x1QzZCMFx1QzgwMFx1QzY0MCBcdUFFMzBcdUFFMzBcdUM1RDBcdUMxMUNcdUIzQzQgXHVDNzIwXHVDOUMwXHVCNDI5XHVCMkM4XHVCMkU0LicsXG4gIHN5bmNVbmNvbmZpZ3VyZWRIaW50OiAnXHVENjA0XHVDN0FDIFx1QkUwQ1x1Qjc3Q1x1QzZCMFx1QzgwMCBcdUI4NUNcdUNFRUMgXHVDODAwXHVDN0E1XHVDMThDXHVCODVDIFx1QjNEOVx1Qzc5MSBcdUM5MTFcdUM3ODVcdUIyQzhcdUIyRTQuIFx1QUUzMFx1QUUzMCBcdUFDMDQgXHVCM0Q5XHVBRTMwXHVENjU0XHVCOTdDIFx1QzBBQ1x1QzZBOVx1RDU1OFx1QjgyNFx1QkE3NCBWSVRFX1NVUEFCQVNFX1VSTCBcdUJDMEYgVklURV9TVVBBQkFTRV9BTk9OX0tFWSBcdUMxMjRcdUM4MTVcdUFDRkMgc3VwYWJhc2Uvc2NoZW1hLnNxbCBcdUM4MDFcdUM2QTlcdUM3NzQgXHVENTQ0XHVDNjk0XHVENTY5XHVCMkM4XHVCMkU0LicsXG4gIHN5bmNMYXN0VXBkYXRlZDogJ1x1Q0Q1Q1x1QURGQyBcdUIzRDlcdUFFMzBcdUQ2NTQnLFxuICBzeW5jQWNjb3VudExhYmVsOiAnXHVDNUYwXHVBQ0IwXHVCNDFDIFx1QUNDNFx1QzgxNScsXG59O1xuXG5jb25zdCBFTjogSTE4blN0cmluZ3MgPSB7XG4gIGFwcFRpdGxlOiAnXHVDODcwXHVDNkE5XHVENTVDIFx1QjA5OFx1QjlDQ1x1Qzc1OCBcdUFDRjVcdUJEODBcdUJDMjknLFxuICBhcHBTdWJ0aXRsZTogJ1F1aWV0IFN0dWR5IFJvb20nLFxuICB0YWdsaW5lOiAnQSB3YXJtLCBzbG93LXBhY2VkIHZpcnR1YWwgS29yZWFuIHN0dWR5IHJvb20gdG8gZm9jdXMgcXVpZXRseSBzaWRlIGJ5IHNpZGUuJyxcbiAgbmlja25hbWVMYWJlbDogJ1N0dWR5IFBhc3MgTmlja25hbWUnLFxuICBuaWNrbmFtZVBsYWNlaG9sZGVyOiAnZS5nLiBNaXNvLCBKb29uJyxcbiAgYXZhdGFyUGlja0xhYmVsOiAnQ2hvb3NlIEF2YXRhcicsXG4gIGZlbWFsZTogJ0ZlbWFsZScsXG4gIG1hbGU6ICdNYWxlJyxcbiAgZmVtYWxlU2hvcnQ6ICdGJyxcbiAgbWFsZVNob3J0OiAnTScsXG4gIGVudGVyUm9vbTogJ0VudGVyIFN0dWR5IFJvb20nLFxuICBkZWZhdWx0Tmlja25hbWU6ICdTdHVkeSBHdWVzdCcsXG5cbiAgYWN0U3R1ZHk6ICdTdHVkeScsXG4gIGFjdE5hcDogJ05hcCcsXG4gIGFjdFBlbjogJ1BlbiBDbGljaycsXG4gIGFjdFBhZ2U6ICdQYWdlIFR1cm4nLFxuICBhY3RCYXRocm9vbTogJ0JhdGhyb29tJyxcblxuICBzdHVkeWluZzogJ1N0dWR5aW5nJyxcbiAgbmFwcGluZzogJ05hcHBpbmcnLFxuICBhd2F5OiAnQXdheScsXG4gIHdhbGtpbmc6ICdXYWxraW5nJyxcbiAgb3BlblNlYXQ6ICdFbXB0eScsXG4gIG15U2VhdDogJ015IFNlYXQnLFxuICBmcmVlU2VhdDogJ09wZW4gRGVzaycsXG4gIHByaXZhdGVCb290aDogJ1ByaXZhdGUgQm9vdGgnLFxuICBzaGFyZWREZXNrOiAnU2hhcmVkIERlc2snLFxuXG4gIHNvdW5kTGFiZWw6ICdTb3VuZCAoQkdNICYgU0ZYKScsXG4gIGxhbmdMYWJlbDogJ0xhbmd1YWdlIC8gXHVDNUI4XHVDNUI0JyxcbiAgYXZhdGFyTGFiZWw6ICdBdmF0YXInLFxuICByZW50Qm9vdGhCdG46ICdSZW50IGEgUHJpdmF0ZSBCb290aCcsXG4gIHBvc3ROb3RlQnRuOiAnTGVhdmUgYSBTdGlja3kgTm90ZScsXG4gIHdhdGNoQWRCdG46ICdXYXRjaCBBZCBmb3IgQ29pbnMgKCsxMCknLFxuICBzaG9wQnRuOiAnU2hvcCcsXG4gIHNob3BTb29uOiAnQ29taW5nIHNvb24nLFxuICBzd2l0Y2hQcm9maWxlQnRuOiAnUHJvZmlsZScsXG4gIGNvaW5zVW5pdDogJ2NvaW5zJyxcblxuICByZW50TW9kYWxUaXRsZTogJ1JlbnQgYSBQcml2YXRlIEJvb3RoJyxcbiAgcmVudERlc2M6ICdSZXNlcnZlIGEgcXVpZXQgY3ViaWNsZSBhbG9uZyB0aGUgYmFjayB3YWxsIHdpdGggY29pbnMuIFdoZW4gdGltZSBleHBpcmVzLCB0aGUgYm9vdGggaXMgcmVsZWFzZWQuJyxcbiAgc2VsZWN0Qm9vdGg6ICdTZWxlY3QgQm9vdGgnLFxuICBzZWxlY3REdXJhdGlvbjogJ0R1cmF0aW9uJyxcbiAgaG91clVuaXQ6ICdoJyxcbiAgcmVudENvbmZpcm06ICdSZXNlcnZlJyxcbiAgcmVudFN1Y2Nlc3M6ICdCb290aCByZXNlcnZlZCEgV2Fsa2luZyBvdmVyIHRvIHlvdXIgcHJpdmF0ZSBkZXNrLicsXG4gIG5vdEVub3VnaENvaW5zOiAnTm90IGVub3VnaCBjb2lucy4gV2F0Y2ggYSBzaG9ydCBhZCB0byBlYXJuIG1vcmUuJyxcbiAgYm9vdGhPY2N1cGllZDogJ1RoaXMgYm9vdGggaXMgY3VycmVudGx5IG9jY3VwaWVkLicsXG4gIGFscmVhZHlPd25Cb290aDogJ1lvdSBhbHJlYWR5IGhhdmUgYW4gYWN0aXZlIGJvb3RoIHJlbnRhbC4nLFxuICByZW50YWxFeHBpcmVkOiAnWW91ciBib290aCByZW50YWwgZW5kZWQgYW5kIHRoZSBkZXNrIHdhcyByZWxlYXNlZC4nLFxuICByZW1haW5pbmdSZW50YWw6ICdSZW1haW5pbmcgdGltZScsXG5cbiAgbm90ZU1vZGFsVGl0bGU6ICdEZXNrIFN0aWNreSBOb3RlcycsXG4gIG5vdGVFbXB0eTogJ05vIHN0aWNreSBub3RlcyBoZXJlIHlldC4nLFxuICBub3RlUGxhY2Vob2xkZXI6ICdLaW5kIHN0dWR5IG5vdGUgKG1heCA0MCBjaGFycyknLFxuICBub3RlU3VibWl0OiAnU3RpY2sgTm90ZScsXG4gIG5vdGVMaW1pdFJlYWNoZWQ6ICdNYXhpbXVtIDggbm90ZXMgcGVyIGJvb3RoIHJlYWNoZWQuJyxcbiAgbm90ZU5lZWRUZXh0OiAnUGxlYXNlIHdyaXRlIGEgc2hvcnQgbm90ZSBmaXJzdC4nLFxuICBub3RlQWRkZWQ6ICdTdGlja3kgbm90ZSBwbGFjZWQgb24gdGhlIGRlc2shJyxcbiAgbm90ZVBpY2tUYXJnZXQ6ICdDaG9vc2UgYSBib290aCBvciBkZXNrIHRvIGxlYXZlIGEgbm90ZScsXG4gIG5vdGVDbG9zZTogJ0Nsb3NlJyxcblxuICBhZE1vZGFsVGl0bGU6ICdTcG9uc29yIEJyZWFrJyxcbiAgYWRTcG9uc29yVGl0bGU6ICdRdWlldCBTdHVkeSBSb29tIFNwb25zb3IgQnJlYWsnLFxuICBhZFNwb25zb3JEZXNjOiAnUmVzdCB5b3VyIGV5ZXMgZm9yIDMwIHNlY29uZHMgdG8gZWFybiArMTAgY29pbnMuIChVcCB0byA1L2RheSknLFxuICBhZFdhdGNoaW5nOiAnVGltZSBsZWZ0JyxcbiAgYWRDYW5jZWw6ICdDYW5jZWwnLFxuICBhZFJld2FyZFN1Y2Nlc3M6ICdFYXJuZWQgKzEwIGNvaW5zIScsXG4gIGFkUXVvdGFFbXB0eTogJ0RhaWx5IGxpbWl0ICg1IGFkcy9kYXkpIHJlYWNoZWQuIENvbWUgYmFjayB0b21vcnJvdyEnLFxuXG4gIHByb2ZpbGVNb2RhbFRpdGxlOiAnU3R1ZHkgUGFzcyBQcm9maWxlcycsXG4gIHByb2ZpbGVDcmVhdGVUaXRsZTogJ0NyZWF0ZSAvIFJlbmFtZSBTdHVkeSBQYXNzJyxcbiAgcHJvZmlsZVN3aXRjaExhYmVsOiAnU2F2ZWQgU3R1ZHkgUGFzc2VzJyxcbiAgcHJvZmlsZVNhdmVCdG46ICdBcHBseScsXG5cbiAgdG9hc3RTZWF0ZWQ6ICdTZWF0ZWQgYXQgeW91ciBkZXNrLiBUaW1lIGZvciBjYWxtIGZvY3VzLicsXG4gIHRvYXN0VGltZXJQYXVzZWQ6ICdMZWZ0IHlvdXIgc2VhdCBcdTIwMTQgZm9jdXMgdGltZXIgcGF1c2VkLicsXG4gIHRvYXN0VGltZXJTdGFydGVkOiAnRm9jdXMgdGltZXIgc3RhcnRlZC4nLFxuICB0b2FzdFRpbWVyRG9uZTogJzMwLW1pbnV0ZSBmb2N1cyBzZXNzaW9uIGNvbXBsZXRlISBUYWtlIGEgZ2VudGxlIGJyZWF0aC4nLFxuICB0b2FzdE5hcFN0YXJ0OiAnUmVzdGluZyB5b3VyIGhlYWQgZm9yIGEgc2hvcnQgbmFwLi4uJyxcbiAgdG9hc3RCYXRocm9vbTogJ1N0ZXBwZWQgYXdheSBmb3IgYSBxdWljayBicmVhay4gKEF3YXkpJyxcbiAgdG9hc3RQZW5DbGljazogJ0NsaWNrXHUyMDE0IHNldHRsaW5nIGJhY2sgaW50byBmb2N1cy4nLFxuICB0b2FzdFBhZ2VUdXJuOiAnUnVzdGxlXHUyMDE0IHR1cm5pbmcgc21vb3RobHkgdG8gdGhlIG5leHQgcGFnZS4nLFxuICB0b2FzdENhbm5vdFdoaWxlQXdheTogJ1BsZWFzZSBzaXQgYXQgeW91ciBkZXNrIGZpcnN0LicsXG4gIHRvYXN0Q2Fubm90V2hpbGVOYXA6ICdXYWtlIHVwIGJ5IHRhcHBpbmcgU3R1ZHkgYmVmb3JlIGRvaW5nIHRoYXQuJyxcbiAgdG9hc3RTZWF0VGFrZW46ICdTb21lb25lIGVsc2UgaXMgY3VycmVudGx5IHVzaW5nIHRoYXQgc2VhdC4nLFxuICB0b2FzdEJsb2NrZWQ6ICdDYW5ub3Qgd2FsayB0aGVyZS4nLFxuICB0b2FzdFdhbGtCYWNrOiAnV2Fsa2luZyBiYWNrIHRvIHlvdXIgc2VhdC4uLicsXG4gIHRvYXN0TGFuZ1N3aXRjaGVkOiAnU3dpdGNoZWQgbGFuZ3VhZ2UgdG8gRW5nbGlzaC4nLFxuICB0b2FzdFByaXZhdGVCb290aE9jY3VwaWVkOiAnVGhpcyBwcml2YXRlIGJvb3RoIGlzIG9jY3VwaWVkLicsXG4gIHRvYXN0UHJpdmF0ZUJvb3RoTmVlZFJlbnQ6ICdQbGVhc2UgcmVudCB0aGlzIHByaXZhdGUgYm9vdGggZmlyc3QgdG8gc2l0IGhlcmUuJyxcbiAgdG9hc3RQcml2YXRlQm9vdGhBbHJlYWR5T3RoZXI6ICdZb3UgYWxyZWFkeSByZW50IGEgYm9vdGguIFJldHVybiB0byB5b3VyIGJvb3RoIG9yIHBpY2sgYW4gb3BlbiBkZXNrLicsXG4gIGJvb3RoTWluZUJhZGdlOiAnTXkgUmVudGVkIEJvb3RoJyxcblxuICBzeW5jQnRuTGFiZWw6ICdBY2NvdW50IFN5bmMnLFxuICBzeW5jTW9kYWxUaXRsZTogJ0FjY291bnQgJiBDcm9zcy1EZXZpY2UgU3luYycsXG4gIHN5bmNTdGF0dXNTeW5jZWQ6ICdDbG91ZCBTeW5jZWQnLFxuICBzeW5jU3RhdHVzU3luY2luZzogJ1N5bmNpbmcuLi4nLFxuICBzeW5jU3RhdHVzU2lnbmVkT3V0OiAnTG9jYWwgU2F2ZSAoTm90IFNpZ25lZCBJbiknLFxuICBzeW5jU3RhdHVzVW5jb25maWd1cmVkOiAnTG9jYWwgTW9kZSAoQ2xvdWQgTm90IFNldCknLFxuICBzeW5jU3RhdHVzRXJyb3I6ICdTeW5jIEVycm9yIChTYXZlZCBMb2NhbGx5KScsXG4gIHN5bmNHb29nbGVCdG46ICdTaWduIGluIHdpdGggR29vZ2xlIHRvIFN5bmMnLFxuICBzeW5jT3JFbWFpbDogJ29yIEVtYWlsIE1hZ2ljIExpbmsnLFxuICBzeW5jRW1haWxQbGFjZWhvbGRlcjogJ0VudGVyIGVtYWlsIChlLmcuIHN0dWR5QGV4YW1wbGUuY29tKScsXG4gIHN5bmNTZW5kTGlua0J0bjogJ1NlbmQgTWFnaWMgTGluaycsXG4gIHN5bmNMaW5rU2VudDogJ01hZ2ljIGxpbmsgc2VudCEgUGxlYXNlIGNoZWNrIHlvdXIgaW5ib3ggdG8gc2lnbiBpbi4nLFxuICBzeW5jSW52YWxpZEVtYWlsOiAnUGxlYXNlIGVudGVyIGEgdmFsaWQgZW1haWwgYWRkcmVzcy4nLFxuICBzeW5jTm93QnRuOiAnU3luYyBOb3cnLFxuICBzeW5jU2lnbk91dEJ0bjogJ1NpZ24gT3V0JyxcbiAgc3luY1NpZ25lZE91dFRvYXN0OiAnU2lnbmVkIG91dC4gU3dpdGNoZWQgdG8gbG9jYWwgc3RvcmFnZSBtb2RlLicsXG4gIHN5bmNEb25lVG9hc3Q6ICdTeW5jZWQgd2l0aCB5b3VyIGNsb3VkIGFjY291bnQhJyxcbiAgc3luY0Rlc2M6ICdTaWduIGluIHdpdGggR29vZ2xlIG9yIGVtYWlsIHRvIHBlcnNpc3QgeW91ciBuaWNrbmFtZSwgYXZhdGFyLCBjb2lucywgYW5kIGFjdGl2ZSBib290aCByZW50YWwgYWNyb3NzIGJyb3dzZXJzIGFuZCBkZXZpY2VzLicsXG4gIHN5bmNVbmNvbmZpZ3VyZWRIaW50OiAnU2F2aW5nIGxvY2FsbHkgb24gdGhpcyBicm93c2VyLiBUbyBlbmFibGUgbGl2ZSBjcm9zcy1kZXZpY2Ugc3luYywgY29uZmlndXJlIFZJVEVfU1VQQUJBU0VfVVJMICYgVklURV9TVVBBQkFTRV9BTk9OX0tFWSBhbmQgYXBwbHkgc3VwYWJhc2Uvc2NoZW1hLnNxbC4nLFxuICBzeW5jTGFzdFVwZGF0ZWQ6ICdMYXN0IHN5bmNlZCcsXG4gIHN5bmNBY2NvdW50TGFiZWw6ICdDb25uZWN0ZWQgYWNjb3VudCcsXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gdChsYW5nOiBMYW5nKTogSTE4blN0cmluZ3Mge1xuICByZXR1cm4gbGFuZyA9PT0gJ2tvJyA/IEtPIDogRU47XG59XG4iLCAiaW1wb3J0IHsgUm9vbVBlcnNpc3RlZFN0YXRlLCBQcm9maWxlRGF0YSwgTGFuZyB9IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBTVE9SQUdFX0tFWSA9ICdxdWlldF9zdHVkeV9yb29tX3YxJztcbmNvbnN0IG1lbW9yeUZhbGxiYWNrID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcblxuZXhwb3J0IGZ1bmN0aW9uIHRvZGF5RGF0ZVN0cigpOiBzdHJpbmcge1xuICBjb25zdCBub3cgPSBuZXcgRGF0ZSgpO1xuICBjb25zdCB5ID0gbm93LmdldEZ1bGxZZWFyKCk7XG4gIGNvbnN0IG0gPSBTdHJpbmcobm93LmdldE1vbnRoKCkgKyAxKS5wYWRTdGFydCgyLCAnMCcpO1xuICBjb25zdCBkID0gU3RyaW5nKG5vdy5nZXREYXRlKCkpLnBhZFN0YXJ0KDIsICcwJyk7XG4gIHJldHVybiBgJHt5fS0ke219LSR7ZH1gO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlRGVmYXVsdFByb2ZpbGUoXG4gIGlkOiBzdHJpbmcsXG4gIG5pY2tuYW1lOiBzdHJpbmcsXG4gIGdlbmRlcjogJ2ZlbWFsZScgfCAnbWFsZScgPSAnZmVtYWxlJyxcbiAgbGFuZzogTGFuZyA9ICdrbydcbik6IFByb2ZpbGVEYXRhIHtcbiAgcmV0dXJuIHtcbiAgICBpZCxcbiAgICBuaWNrbmFtZSxcbiAgICBnZW5kZXIsXG4gICAgY29pbnM6IDEwLFxuICAgIGFkRGF0ZTogdG9kYXlEYXRlU3RyKCksXG4gICAgYWRDb3VudFRvZGF5OiAwLFxuICAgIHNvdW5kRW5hYmxlZDogdHJ1ZSxcbiAgICBsYW5nLFxuICAgIHJlbnRlZEJvb3RoSWQ6IG51bGwsXG4gICAgcmVudGVkVW50aWw6IG51bGwsXG4gICAgcHJlZmVycmVkU2VhdElkOiAnTzEnLFxuICAgIHVwZGF0ZWRBdDogMCxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzQm9vdGhSZW50YWxBY3RpdmUocHJvZmlsZTogUHJvZmlsZURhdGEsIG5vdyA9IERhdGUubm93KCkpOiBib29sZWFuIHtcbiAgcmV0dXJuIEJvb2xlYW4ocHJvZmlsZS5yZW50ZWRCb290aElkICYmIHByb2ZpbGUucmVudGVkVW50aWwgJiYgcHJvZmlsZS5yZW50ZWRVbnRpbCA+IG5vdyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVEZWZhdWx0U3RhdGUoKTogUm9vbVBlcnNpc3RlZFN0YXRlIHtcbiAgY29uc3QgZGVmYXVsdElkID0gJ3Byb2ZpbGVfZGVmYXVsdCc7XG4gIHJldHVybiB7XG4gICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICBhY3RpdmVQcm9maWxlSWQ6IGRlZmF1bHRJZCxcbiAgICBwcm9maWxlczoge1xuICAgICAgW2RlZmF1bHRJZF06IGNyZWF0ZURlZmF1bHRQcm9maWxlKGRlZmF1bHRJZCwgJ1x1QUNGNVx1QkQ4MFx1RDU1OFx1QjI5NCBcdUIyRTRcdUI3OENcdUM5NTAnLCAnZmVtYWxlJywgJ2tvJyksXG4gICAgfSxcbiAgICBib290aE5vdGVzOiB7fSxcbiAgICBsYW5nOiAna28nLFxuICAgIHNvdW5kRW5hYmxlZDogdHJ1ZSxcbiAgfTtcbn1cblxuZnVuY3Rpb24gc2FmZUxvY2FsUmVhZChrZXk6IHN0cmluZyk6IHN0cmluZyB8IG51bGwge1xuICB0cnkge1xuICAgIGlmICh0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJyAmJiB3aW5kb3cubG9jYWxTdG9yYWdlKSB7XG4gICAgICByZXR1cm4gd2luZG93LmxvY2FsU3RvcmFnZS5nZXRJdGVtKGtleSk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBTYW5kYm94ZWQgaWZyYW1lIGZhbGxiYWNrXG4gIH1cbiAgcmV0dXJuIG1lbW9yeUZhbGxiYWNrLmdldChrZXkpID8/IG51bGw7XG59XG5cbmZ1bmN0aW9uIHNhZmVMb2NhbFdyaXRlKGtleTogc3RyaW5nLCB2YWx1ZTogc3RyaW5nKTogdm9pZCB7XG4gIG1lbW9yeUZhbGxiYWNrLnNldChrZXksIHZhbHVlKTtcbiAgdHJ5IHtcbiAgICBpZiAodHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcgJiYgd2luZG93LmxvY2FsU3RvcmFnZSkge1xuICAgICAgd2luZG93LmxvY2FsU3RvcmFnZS5zZXRJdGVtKGtleSwgdmFsdWUpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gU2FuZGJveGVkIGlmcmFtZSBmYWxsYmFja1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBoeWRyYXRlU3RhdGUocmF3OiB1bmtub3duKTogUm9vbVBlcnNpc3RlZFN0YXRlIHtcbiAgY29uc3QgZGVmID0gY3JlYXRlRGVmYXVsdFN0YXRlKCk7XG4gIGlmICghcmF3IHx8IHR5cGVvZiByYXcgIT09ICdvYmplY3QnKSByZXR1cm4gZGVmO1xuICBjb25zdCBvYmogPSByYXcgYXMgUGFydGlhbDxSb29tUGVyc2lzdGVkU3RhdGU+O1xuXG4gIGNvbnN0IGxhbmc6IExhbmcgPSBvYmoubGFuZyA9PT0gJ2VuJyA/ICdlbicgOiAna28nO1xuICBjb25zdCBzb3VuZEVuYWJsZWQgPSB0eXBlb2Ygb2JqLnNvdW5kRW5hYmxlZCA9PT0gJ2Jvb2xlYW4nID8gb2JqLnNvdW5kRW5hYmxlZCA6IHRydWU7XG4gIGNvbnN0IHByb2ZpbGVzOiBSZWNvcmQ8c3RyaW5nLCBQcm9maWxlRGF0YT4gPSB7fTtcblxuICBpZiAob2JqLnByb2ZpbGVzICYmIHR5cGVvZiBvYmoucHJvZmlsZXMgPT09ICdvYmplY3QnKSB7XG4gICAgZm9yIChjb25zdCBbaWQsIHBdIG9mIE9iamVjdC5lbnRyaWVzKG9iai5wcm9maWxlcykpIHtcbiAgICAgIGlmICghcCB8fCB0eXBlb2YgcCAhPT0gJ29iamVjdCcpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgYmFzZSA9IGNyZWF0ZURlZmF1bHRQcm9maWxlKGlkLCB0eXBlb2YgcC5uaWNrbmFtZSA9PT0gJ3N0cmluZycgJiYgcC5uaWNrbmFtZS50cmltKCkgPyBwLm5pY2tuYW1lIDogJ0d1ZXN0Jyk7XG4gICAgICBjb25zdCByZW50ZWRVbnRpbCA9XG4gICAgICAgIHR5cGVvZiBwLnJlbnRlZFVudGlsID09PSAnbnVtYmVyJyAmJiBOdW1iZXIuaXNGaW5pdGUocC5yZW50ZWRVbnRpbCkgPyBwLnJlbnRlZFVudGlsIDogbnVsbDtcbiAgICAgIGNvbnN0IHJlbnRlZEJvb3RoSWQgPSB0eXBlb2YgcC5yZW50ZWRCb290aElkID09PSAnc3RyaW5nJyA/IHAucmVudGVkQm9vdGhJZCA6IG51bGw7XG4gICAgICBjb25zdCByZW50YWxWYWxpZCA9IEJvb2xlYW4ocmVudGVkQm9vdGhJZCAmJiByZW50ZWRVbnRpbCAmJiByZW50ZWRVbnRpbCA+IERhdGUubm93KCkpO1xuICAgICAgY29uc3QgcmF3UHJlZiA9IHR5cGVvZiBwLnByZWZlcnJlZFNlYXRJZCA9PT0gJ3N0cmluZycgPyBwLnByZWZlcnJlZFNlYXRJZCA6ICdPMSc7XG4gICAgICAvLyBEbyBub3QgZGVmYXVsdCBwcmVmZXJyZWRTZWF0SWQgdG8gYW4gdW5yZW50ZWQgcHJpdmF0ZSBib290aFxuICAgICAgY29uc3Qgc2FmZVByZWYgPSByYXdQcmVmLnN0YXJ0c1dpdGgoJ0InKSAmJiAoIXJlbnRhbFZhbGlkIHx8IHJhd1ByZWYgIT09IHJlbnRlZEJvb3RoSWQpID8gJ08xJyA6IHJhd1ByZWY7XG5cbiAgICAgIHByb2ZpbGVzW2lkXSA9IHtcbiAgICAgICAgLi4uYmFzZSxcbiAgICAgICAgLi4ucCxcbiAgICAgICAgaWQsXG4gICAgICAgIGdlbmRlcjogcC5nZW5kZXIgPT09ICdtYWxlJyA/ICdtYWxlJyA6ICdmZW1hbGUnLFxuICAgICAgICBjb2luczogTnVtYmVyLmlzRmluaXRlKHAuY29pbnMpICYmIHAuY29pbnMgPj0gMCA/IE1hdGguZmxvb3IocC5jb2lucykgOiAxMCxcbiAgICAgICAgYWRDb3VudFRvZGF5OlxuICAgICAgICAgIHAuYWREYXRlID09PSB0b2RheURhdGVTdHIoKSAmJiBOdW1iZXIuaXNGaW5pdGUocC5hZENvdW50VG9kYXkpXG4gICAgICAgICAgICA/IE1hdGgubWF4KDAsIE1hdGgubWluKDUsIE1hdGguZmxvb3IocC5hZENvdW50VG9kYXkpKSlcbiAgICAgICAgICAgIDogMCxcbiAgICAgICAgYWREYXRlOiB0b2RheURhdGVTdHIoKSxcbiAgICAgICAgc291bmRFbmFibGVkOiB0eXBlb2YgcC5zb3VuZEVuYWJsZWQgPT09ICdib29sZWFuJyA/IHAuc291bmRFbmFibGVkIDogc291bmRFbmFibGVkLFxuICAgICAgICBsYW5nOiBwLmxhbmcgPT09ICdlbicgPyAnZW4nIDogJ2tvJyxcbiAgICAgICAgcmVudGVkQm9vdGhJZDogcmVudGFsVmFsaWQgPyByZW50ZWRCb290aElkIDogbnVsbCxcbiAgICAgICAgcmVudGVkVW50aWw6IHJlbnRhbFZhbGlkID8gcmVudGVkVW50aWwgOiBudWxsLFxuICAgICAgICBwcmVmZXJyZWRTZWF0SWQ6IHNhZmVQcmVmLFxuICAgICAgICB1cGRhdGVkQXQ6IHR5cGVvZiBwLnVwZGF0ZWRBdCA9PT0gJ251bWJlcicgJiYgTnVtYmVyLmlzRmluaXRlKHAudXBkYXRlZEF0KSA/IHAudXBkYXRlZEF0IDogMCxcbiAgICAgIH07XG4gICAgfVxuICB9XG5cbiAgaWYgKE9iamVjdC5rZXlzKHByb2ZpbGVzKS5sZW5ndGggPT09IDApIHtcbiAgICBwcm9maWxlc1tkZWYuYWN0aXZlUHJvZmlsZUlkXSA9IGRlZi5wcm9maWxlc1tkZWYuYWN0aXZlUHJvZmlsZUlkXTtcbiAgfVxuXG4gIGNvbnN0IGFjdGl2ZVByb2ZpbGVJZCA9XG4gICAgdHlwZW9mIG9iai5hY3RpdmVQcm9maWxlSWQgPT09ICdzdHJpbmcnICYmIHByb2ZpbGVzW29iai5hY3RpdmVQcm9maWxlSWRdXG4gICAgICA/IG9iai5hY3RpdmVQcm9maWxlSWRcbiAgICAgIDogT2JqZWN0LmtleXMocHJvZmlsZXMpWzBdO1xuXG4gIGNvbnN0IGJvb3RoTm90ZXM6IFJvb21QZXJzaXN0ZWRTdGF0ZVsnYm9vdGhOb3RlcyddID0ge307XG4gIGlmIChvYmouYm9vdGhOb3RlcyAmJiB0eXBlb2Ygb2JqLmJvb3RoTm90ZXMgPT09ICdvYmplY3QnKSB7XG4gICAgZm9yIChjb25zdCBbc2VhdElkLCBhcnJdIG9mIE9iamVjdC5lbnRyaWVzKG9iai5ib290aE5vdGVzKSkge1xuICAgICAgaWYgKCFBcnJheS5pc0FycmF5KGFycikpIGNvbnRpbnVlO1xuICAgICAgYm9vdGhOb3Rlc1tzZWF0SWRdID0gYXJyXG4gICAgICAgIC5maWx0ZXIoKG4pID0+IG4gJiYgdHlwZW9mIG4udGV4dCA9PT0gJ3N0cmluZycgJiYgdHlwZW9mIG4uYXV0aG9yID09PSAnc3RyaW5nJylcbiAgICAgICAgLnNsaWNlKDAsIDgpO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiB7XG4gICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICBhY3RpdmVQcm9maWxlSWQsXG4gICAgcHJvZmlsZXMsXG4gICAgYm9vdGhOb3RlcyxcbiAgICBsYW5nLFxuICAgIHNvdW5kRW5hYmxlZCxcbiAgfTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRQZXJzaXN0ZWRTdGF0ZSgpOiBQcm9taXNlPFJvb21QZXJzaXN0ZWRTdGF0ZT4ge1xuICB0cnkge1xuICAgIGNvbnN0IHBmID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gICAgaWYgKHBmKSB7XG4gICAgICBjb25zdCBmcm9tUGYgPSBhd2FpdCBQcm9taXNlLnJhY2UoW1xuICAgICAgICBwZi5nZXQ8Um9vbVBlcnNpc3RlZFN0YXRlPihTVE9SQUdFX0tFWSwgdW5kZWZpbmVkKSxcbiAgICAgICAgbmV3IFByb21pc2U8bnVsbD4oKHJlc29sdmUpID0+IHNldFRpbWVvdXQoKCkgPT4gcmVzb2x2ZShudWxsKSwgNTAwKSksXG4gICAgICBdKTtcbiAgICAgIGlmIChmcm9tUGYpIHJldHVybiBoeWRyYXRlU3RhdGUoZnJvbVBmKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIEZhbGxiYWNrIHRvIGxvY2FsU3RvcmFnZVxuICB9XG5cbiAgY29uc3QgcmF3U3RyID0gc2FmZUxvY2FsUmVhZChTVE9SQUdFX0tFWSk7XG4gIGlmIChyYXdTdHIpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGh5ZHJhdGVTdGF0ZShKU09OLnBhcnNlKHJhd1N0cikpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIGNyZWF0ZURlZmF1bHRTdGF0ZSgpO1xuICAgIH1cbiAgfVxuICByZXR1cm4gY3JlYXRlRGVmYXVsdFN0YXRlKCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzYXZlUGVyc2lzdGVkU3RhdGUoc3RhdGU6IFJvb21QZXJzaXN0ZWRTdGF0ZSk6IHZvaWQge1xuICBjb25zdCBqc29uID0gSlNPTi5zdHJpbmdpZnkoc3RhdGUpO1xuICBzYWZlTG9jYWxXcml0ZShTVE9SQUdFX0tFWSwganNvbik7XG4gIHRyeSB7XG4gICAgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U/LnNldChTVE9SQUdFX0tFWSwgc3RhdGUpLmNhdGNoKCgpID0+IHt9KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGFzeW5jIGVycm9yXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoZ2V0U3RhdGU6ICgpID0+IFJvb21QZXJzaXN0ZWRTdGF0ZSk6ICgpID0+IHZvaWQge1xuICB0cnkge1xuICAgIGNvbnN0IG9uQXV0b1NhdmUgPSB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZT8ub25BdXRvU2F2ZTtcbiAgICBpZiAob25BdXRvU2F2ZSkge1xuICAgICAgcmV0dXJuIG9uQXV0b1NhdmUoKCkgPT4gKHsgW1NUT1JBR0VfS0VZXTogZ2V0U3RhdGUoKSB9KSwgeyBpbnRlcnZhbE1zOiAxMDAwMCB9KTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZVxuICB9XG4gIHJldHVybiAoKSA9PiB7fTtcbn1cbiIsICJpbXBvcnQgeyBEZW1vQ2hhcmFjdGVyQ29uZmlnLCBTZWF0RGVmIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBHUklEX1NJWkUgPSAxNDtcbmV4cG9ydCBjb25zdCBUSUxFX1cgPSA5NjtcbmV4cG9ydCBjb25zdCBUSUxFX0ggPSA0ODtcblxuZXhwb3J0IGNvbnN0IFJFTlRBTF9USUVSUzogQXJyYXk8eyBob3VyczogMSB8IDMgfCAxMiB8IDI0OyBwcmljZTogbnVtYmVyIH0+ID0gW1xuICB7IGhvdXJzOiAxLCBwcmljZTogMTAgfSxcbiAgeyBob3VyczogMywgcHJpY2U6IDI1IH0sXG4gIHsgaG91cnM6IDEyLCBwcmljZTogNDAgfSxcbiAgeyBob3VyczogMjQsIHByaWNlOiA2MCB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFNFQVRTOiBTZWF0RGVmW10gPSBbXG4gIC8vIDUgUHJpdmF0ZSBCb290aHMgYWxvbmcgYmFjay1yaWdodCB3YWxsIChmYWNpbmcgc291dGgtd2VzdClcbiAgeyBpZDogJ0IxJywga2luZDogJ2Jvb3RoJywgbGFiZWxLbzogJ1x1QUMxQ1x1Qzc3OCBcdUJEODBcdUMyQTQgMScsIGxhYmVsRW46ICdCb290aCAxJywgZGVza0dyaWRYOiAzLCBkZXNrR3JpZFk6IDEsIHNlYXRHcmlkWDogMywgc2VhdEdyaWRZOiAyLCBmYWNpbmc6ICdzdycgfSxcbiAgeyBpZDogJ0IyJywga2luZDogJ2Jvb3RoJywgbGFiZWxLbzogJ1x1QUMxQ1x1Qzc3OCBcdUJEODBcdUMyQTQgMicsIGxhYmVsRW46ICdCb290aCAyJywgZGVza0dyaWRYOiA1LCBkZXNrR3JpZFk6IDEsIHNlYXRHcmlkWDogNSwgc2VhdEdyaWRZOiAyLCBmYWNpbmc6ICdzdycgfSxcbiAgeyBpZDogJ0IzJywga2luZDogJ2Jvb3RoJywgbGFiZWxLbzogJ1x1QUMxQ1x1Qzc3OCBcdUJEODBcdUMyQTQgMycsIGxhYmVsRW46ICdCb290aCAzJywgZGVza0dyaWRYOiA3LCBkZXNrR3JpZFk6IDEsIHNlYXRHcmlkWDogNywgc2VhdEdyaWRZOiAyLCBmYWNpbmc6ICdzdycgfSxcbiAgeyBpZDogJ0I0Jywga2luZDogJ2Jvb3RoJywgbGFiZWxLbzogJ1x1QUMxQ1x1Qzc3OCBcdUJEODBcdUMyQTQgNCcsIGxhYmVsRW46ICdCb290aCA0JywgZGVza0dyaWRYOiA5LCBkZXNrR3JpZFk6IDEsIHNlYXRHcmlkWDogOSwgc2VhdEdyaWRZOiAyLCBmYWNpbmc6ICdzdycgfSxcbiAgeyBpZDogJ0I1Jywga2luZDogJ2Jvb3RoJywgbGFiZWxLbzogJ1x1QUMxQ1x1Qzc3OCBcdUJEODBcdUMyQTQgNScsIGxhYmVsRW46ICdCb290aCA1JywgZGVza0dyaWRYOiAxMSwgZGVza0dyaWRZOiAxLCBzZWF0R3JpZFg6IDExLCBzZWF0R3JpZFk6IDIsIGZhY2luZzogJ3N3JyB9LFxuXG4gIC8vIDUgUHJpdmF0ZSBCb290aHMgYWxvbmcgYmFjay1sZWZ0IHdhbGwgKGZhY2luZyBzb3V0aC1lYXN0KVxuICB7IGlkOiAnQjYnLCBraW5kOiAnYm9vdGgnLCBsYWJlbEtvOiAnXHVBQzFDXHVDNzc4IFx1QkQ4MFx1QzJBNCA2JywgbGFiZWxFbjogJ0Jvb3RoIDYnLCBkZXNrR3JpZFg6IDEsIGRlc2tHcmlkWTogMywgc2VhdEdyaWRYOiAyLCBzZWF0R3JpZFk6IDMsIGZhY2luZzogJ3NlJyB9LFxuICB7IGlkOiAnQjcnLCBraW5kOiAnYm9vdGgnLCBsYWJlbEtvOiAnXHVBQzFDXHVDNzc4IFx1QkQ4MFx1QzJBNCA3JywgbGFiZWxFbjogJ0Jvb3RoIDcnLCBkZXNrR3JpZFg6IDEsIGRlc2tHcmlkWTogNSwgc2VhdEdyaWRYOiAyLCBzZWF0R3JpZFk6IDUsIGZhY2luZzogJ3NlJyB9LFxuICB7IGlkOiAnQjgnLCBraW5kOiAnYm9vdGgnLCBsYWJlbEtvOiAnXHVBQzFDXHVDNzc4IFx1QkQ4MFx1QzJBNCA4JywgbGFiZWxFbjogJ0Jvb3RoIDgnLCBkZXNrR3JpZFg6IDEsIGRlc2tHcmlkWTogNywgc2VhdEdyaWRYOiAyLCBzZWF0R3JpZFk6IDcsIGZhY2luZzogJ3NlJyB9LFxuICB7IGlkOiAnQjknLCBraW5kOiAnYm9vdGgnLCBsYWJlbEtvOiAnXHVBQzFDXHVDNzc4IFx1QkQ4MFx1QzJBNCA5JywgbGFiZWxFbjogJ0Jvb3RoIDknLCBkZXNrR3JpZFg6IDEsIGRlc2tHcmlkWTogOSwgc2VhdEdyaWRYOiAyLCBzZWF0R3JpZFk6IDksIGZhY2luZzogJ3NlJyB9LFxuICB7IGlkOiAnQjEwJywga2luZDogJ2Jvb3RoJywgbGFiZWxLbzogJ1x1QUMxQ1x1Qzc3OCBcdUJEODBcdUMyQTQgMTAnLCBsYWJlbEVuOiAnQm9vdGggMTAnLCBkZXNrR3JpZFg6IDEsIGRlc2tHcmlkWTogMTEsIHNlYXRHcmlkWDogMiwgc2VhdEdyaWRZOiAxMSwgZmFjaW5nOiAnc2UnIH0sXG5cbiAgLy8gNiBTaGFyZWQgT3BlbiBEZXNrcyBpbiB0aGUgY2VudGVyIG9mIHRoZSByb29tXG4gIHsgaWQ6ICdPMScsIGtpbmQ6ICdvcGVuJywgbGFiZWxLbzogJ1x1Qzc5MFx1QzcyMFx1QzExRCBBMScsIGxhYmVsRW46ICdPcGVuIERlc2sgQTEnLCBkZXNrR3JpZFg6IDYsIGRlc2tHcmlkWTogNSwgc2VhdEdyaWRYOiA2LCBzZWF0R3JpZFk6IDYsIGZhY2luZzogJ3N3JyB9LFxuICB7IGlkOiAnTzInLCBraW5kOiAnb3BlbicsIGxhYmVsS286ICdcdUM3OTBcdUM3MjBcdUMxMUQgQTInLCBsYWJlbEVuOiAnT3BlbiBEZXNrIEEyJywgZGVza0dyaWRYOiA4LCBkZXNrR3JpZFk6IDUsIHNlYXRHcmlkWDogOCwgc2VhdEdyaWRZOiA2LCBmYWNpbmc6ICdzdycgfSxcbiAgeyBpZDogJ08zJywga2luZDogJ29wZW4nLCBsYWJlbEtvOiAnXHVDNzkwXHVDNzIwXHVDMTFEIEEzJywgbGFiZWxFbjogJ09wZW4gRGVzayBBMycsIGRlc2tHcmlkWDogMTAsIGRlc2tHcmlkWTogNSwgc2VhdEdyaWRYOiAxMCwgc2VhdEdyaWRZOiA2LCBmYWNpbmc6ICdzdycgfSxcbiAgeyBpZDogJ080Jywga2luZDogJ29wZW4nLCBsYWJlbEtvOiAnXHVDNzkwXHVDNzIwXHVDMTFEIEIxJywgbGFiZWxFbjogJ09wZW4gRGVzayBCMScsIGRlc2tHcmlkWDogNiwgZGVza0dyaWRZOiA5LCBzZWF0R3JpZFg6IDYsIHNlYXRHcmlkWTogMTAsIGZhY2luZzogJ3N3JyB9LFxuICB7IGlkOiAnTzUnLCBraW5kOiAnb3BlbicsIGxhYmVsS286ICdcdUM3OTBcdUM3MjBcdUMxMUQgQjInLCBsYWJlbEVuOiAnT3BlbiBEZXNrIEIyJywgZGVza0dyaWRYOiA4LCBkZXNrR3JpZFk6IDksIHNlYXRHcmlkWDogOCwgc2VhdEdyaWRZOiAxMCwgZmFjaW5nOiAnc3cnIH0sXG4gIHsgaWQ6ICdPNicsIGtpbmQ6ICdvcGVuJywgbGFiZWxLbzogJ1x1Qzc5MFx1QzcyMFx1QzExRCBCMycsIGxhYmVsRW46ICdPcGVuIERlc2sgQjMnLCBkZXNrR3JpZFg6IDEwLCBkZXNrR3JpZFk6IDksIHNlYXRHcmlkWDogMTAsIHNlYXRHcmlkWTogMTAsIGZhY2luZzogJ3N3JyB9LFxuXTtcblxuZXhwb3J0IGludGVyZmFjZSBEZWNvckl0ZW0ge1xuICBpZDogc3RyaW5nO1xuICBrZXk6ICd3YXRlcl9jb29sZXInIHwgJ3BvdHRlZF9wbGFudCc7XG4gIGdyaWRYOiBudW1iZXI7XG4gIGdyaWRZOiBudW1iZXI7XG4gIHNjYWxlOiBudW1iZXI7XG4gIGZsaXBYPzogYm9vbGVhbjtcbn1cblxuZXhwb3J0IGNvbnN0IEZMT09SX0RFQ09SUzogRGVjb3JJdGVtW10gPSBbXG4gIHsgaWQ6ICdwbGFudF9jb3JuZXInLCBrZXk6ICdwb3R0ZWRfcGxhbnQnLCBncmlkWDogMSwgZ3JpZFk6IDEsIHNjYWxlOiAwLjM2IH0sXG4gIHsgaWQ6ICd3YXRlcl9jb29sZXInLCBrZXk6ICd3YXRlcl9jb29sZXInLCBncmlkWDogMTIsIGdyaWRZOiAzLCBzY2FsZTogMC40MiwgZmxpcFg6IHRydWUgfSxcbiAgeyBpZDogJ3BsYW50X3JpZ2h0Jywga2V5OiAncG90dGVkX3BsYW50JywgZ3JpZFg6IDEyLCBncmlkWTogMTEsIHNjYWxlOiAwLjM2IH0sXG4gIHsgaWQ6ICdwbGFudF9ib3R0b20nLCBrZXk6ICdwb3R0ZWRfcGxhbnQnLCBncmlkWDogNCwgZ3JpZFk6IDEyLCBzY2FsZTogMC4zNCB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IERFTU9fQ0hBUkFDVEVSUzogRGVtb0NoYXJhY3RlckNvbmZpZ1tdID0gW1xuICB7XG4gICAgaWQ6ICdkZW1vX2ppd29vJyxcbiAgICBuYW1lS286ICdcdUM5QzBcdUM2QjAnLFxuICAgIG5hbWVFbjogJ0ppd29vJyxcbiAgICBnZW5kZXI6ICdmZW1hbGUnLFxuICAgIGhvbWVTZWF0SWQ6ICdCMicsXG4gICAgaW5pdGlhbFBvc2U6ICdzZWF0ZWQnLFxuICAgIGluaXRpYWxOb3RlczogW1xuICAgICAge1xuICAgICAgICBhdXRob3JLbzogJ1x1QzlDMFx1QzZCMCcsXG4gICAgICAgIGF1dGhvckVuOiAnSml3b28nLFxuICAgICAgICB0ZXh0S286ICdcdUM2MjRcdUIyOThcdUIzQzQgMzBcdUJEODRcdUM1MjkgXHVDQzlDXHVDQzlDXHVENzg4IFx1RDY1NFx1Qzc3NFx1RDMwNSEnLFxuICAgICAgICB0ZXh0RW46ICdUYWtpbmcgaXQgc2xvdywgMzAgbWlucyBhdCBhIHRpbWUhJyxcbiAgICAgICAgY29sb3I6ICcjZmZmMTljJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGF1dGhvcktvOiAnXHVDNzc1XHVCQTg1JyxcbiAgICAgICAgYXV0aG9yRW46ICdBbm9uJyxcbiAgICAgICAgdGV4dEtvOiAnXHVCNTMwXHVCNzNCXHVENTVDIFx1QkIzQyBcdUI5QzhcdUMyRENcdUFDRTAgXHVBQ0Y1XHVCRDgwXHVENTU4XHVDMTM4XHVDNjk0IDopJyxcbiAgICAgICAgdGV4dEVuOiAnU3RheSBoeWRyYXRlZCB3aGlsZSBzdHVkeWluZyA6KScsXG4gICAgICAgIGNvbG9yOiAnI2M4ZjBkNCcsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2RlbW9faHl1bndvbycsXG4gICAgbmFtZUtvOiAnXHVENjA0XHVDNkIwJyxcbiAgICBuYW1lRW46ICdIeXVud29vJyxcbiAgICBnZW5kZXI6ICdtYWxlJyxcbiAgICBob21lU2VhdElkOiAnQjQnLFxuICAgIGluaXRpYWxQb3NlOiAnc2VhdGVkJyxcbiAgICBpbml0aWFsTm90ZXM6IFtcbiAgICAgIHtcbiAgICAgICAgYXV0aG9yS286ICdcdUQ2MDRcdUM2QjAnLFxuICAgICAgICBhdXRob3JFbjogJ0h5dW53b28nLFxuICAgICAgICB0ZXh0S286ICdcdUM3OTBcdUFDQTlcdUM5OUQgXHVDMkRDXHVENUQ4IEQtMTQsIFx1Qzg3MFx1QzZBOVx1RDc4OCBcdUM5RDFcdUM5MTEhJyxcbiAgICAgICAgdGV4dEVuOiAnRXhhbSBpbiAxNCBkYXlzLiBRdWlldCBmb2N1cyEnLFxuICAgICAgICBjb2xvcjogJyNjZGU4ZmYnLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkZW1vX3Nlb3llb24nLFxuICAgIG5hbWVLbzogJ1x1QzExQ1x1QzVGMCcsXG4gICAgbmFtZUVuOiAnU2VveWVvbicsXG4gICAgZ2VuZGVyOiAnZmVtYWxlJyxcbiAgICBob21lU2VhdElkOiAnTzInLFxuICAgIGluaXRpYWxQb3NlOiAnbmFwJyxcbiAgICBpbml0aWFsTm90ZXM6IFtcbiAgICAgIHtcbiAgICAgICAgYXV0aG9yS286ICdcdUMxMUNcdUM1RjAnLFxuICAgICAgICBhdXRob3JFbjogJ1Nlb3llb24nLFxuICAgICAgICB0ZXh0S286ICdcdUM3QTBcdUFFNTAgXHVCMjA4IFx1QkQ5OVx1Qzc3NFx1QUNFMCBcdUIyRTRcdUMyREMgXHVDMkRDXHVDNzkxXHVENTYwXHVBQzhDXHVDNjk0ficsXG4gICAgICAgIHRleHRFbjogJ1F1aWNrIHBvd2VyIG5hcCwgYmFjayBzb29uficsXG4gICAgICAgIGNvbG9yOiAnI2ZmZDFjNycsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gZ3JpZFRvSXNvKGd4OiBudW1iZXIsIGd5OiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICByZXR1cm4ge1xuICAgIHg6IChneCAtIGd5KSAqIChUSUxFX1cgKiAwLjUpLFxuICAgIHk6IChneCArIGd5KSAqIChUSUxFX0ggKiAwLjUpLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNvVG9HcmlkKHd4OiBudW1iZXIsIHd5OiBudW1iZXIpOiB7IGd4OiBudW1iZXI7IGd5OiBudW1iZXIgfSB7XG4gIGNvbnN0IGhhbGZXID0gVElMRV9XICogMC41O1xuICBjb25zdCBoYWxmSCA9IFRJTEVfSCAqIDAuNTtcbiAgY29uc3QgZ3ggPSAod3ggLyBoYWxmVyArIHd5IC8gaGFsZkgpICogMC41O1xuICBjb25zdCBneSA9ICh3eSAvIGhhbGZIIC0gd3ggLyBoYWxmVykgKiAwLjU7XG4gIHJldHVybiB7IGd4OiBNYXRoLnJvdW5kKGd4KSwgZ3k6IE1hdGgucm91bmQoZ3kpIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRTZWF0QnlJZChpZDogc3RyaW5nIHwgbnVsbCB8IHVuZGVmaW5lZCk6IFNlYXREZWYgfCB1bmRlZmluZWQge1xuICBpZiAoIWlkKSByZXR1cm4gdW5kZWZpbmVkO1xuICByZXR1cm4gU0VBVFMuZmluZCgocykgPT4gcy5pZCA9PT0gaWQpO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IHQgfSBmcm9tICcuLi9pMThuJztcbmltcG9ydCB7IEdyaWRQb2ludCwgUm9vbVBhdGhmaW5kZXIgfSBmcm9tICcuLi9wYXRoZmluZGluZyc7XG5pbXBvcnQge1xuICBERU1PX0NIQVJBQ1RFUlMsXG4gIEZMT09SX0RFQ09SUyxcbiAgR1JJRF9TSVpFLFxuICBTRUFUUyxcbiAgVElMRV9ILFxuICBUSUxFX1csXG4gIGdldFNlYXRCeUlkLFxuICBncmlkVG9Jc28sXG4gIGlzb1RvR3JpZCxcbn0gZnJvbSAnLi4vcm9vbURhdGEnO1xuaW1wb3J0IHsgQXZhdGFyUG9zZSwgR2VuZGVyLCBMYW5nLCBTZWF0RGVmLCBTdGlja3lOb3RlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNjZW5lQ2FsbGJhY2tzIHtcbiAgZ2V0TGFuZzogKCkgPT4gTGFuZztcbiAgZ2V0UGxheWVySW5mbzogKCkgPT4ge1xuICAgIG5pY2tuYW1lOiBzdHJpbmc7XG4gICAgZ2VuZGVyOiBHZW5kZXI7XG4gICAgcmVudGVkQm9vdGhJZDogc3RyaW5nIHwgbnVsbDtcbiAgICByZW50ZWRVbnRpbDogbnVtYmVyIHwgbnVsbDtcbiAgICBwcmVmZXJyZWRTZWF0SWQ6IHN0cmluZyB8IG51bGw7XG4gIH07XG4gIGdldE5vdGVzQnlTZWF0OiAoKSA9PiBSZWNvcmQ8c3RyaW5nLCBTdGlja3lOb3RlW10+O1xuICBjYW5JbnRlcmFjdFdvcmxkOiAoKSA9PiBib29sZWFuO1xuICBvblNlYXRUYXBwZWQ6IChzZWF0OiBTZWF0RGVmKSA9PiB2b2lkO1xuICBvbkZsb29yV2Fsa1N0YXJ0ZWQ6ICgpID0+IHZvaWQ7XG4gIG9uUGxheWVyQXJyaXZlZEF0U2VhdDogKHNlYXQ6IFNlYXREZWYpID0+IHZvaWQ7XG4gIG9uRm9vdHN0ZXA6ICgpID0+IHZvaWQ7XG4gIG9uU2VhdE9jY3VwaWVkVGFwOiAoc2VhdDogU2VhdERlZikgPT4gdm9pZDtcbiAgb25Ob3RlQ2x1c3RlclRhcD86IChzZWF0OiBTZWF0RGVmKSA9PiB2b2lkO1xuICBvblByaXZhdGVCb290aEJsb2NrZWQ/OiAoc2VhdDogU2VhdERlZiwgcmVhc29uOiAnb2NjdXBpZWQnIHwgJ3VucmVudGVkJyB8ICdhbHJlYWR5X3JlbnRlZF9vdGhlcicpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBBY3RvckVudGl0eSB7XG4gIGlkOiBzdHJpbmc7XG4gIG5hbWU6IHN0cmluZztcbiAgZ2VuZGVyOiBHZW5kZXI7XG4gIHBvc2U6IEF2YXRhclBvc2U7XG4gIGdyaWRYOiBudW1iZXI7XG4gIGdyaWRZOiBudW1iZXI7XG4gIHdvcmxkWDogbnVtYmVyO1xuICB3b3JsZFk6IG51bWJlcjtcbiAgZmFjaW5nOiAnc3cnIHwgJ3NlJztcbiAgc2VhdElkOiBzdHJpbmcgfCBudWxsO1xuICBwYXRoOiBHcmlkUG9pbnRbXTtcbiAgdGFyZ2V0U2VhdDogU2VhdERlZiB8IG51bGw7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgbmFtZUJnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIG5hbWVUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgbmFwVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGZvb3RzdGVwQWNjdW06IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIERlbW9SdW50aW1lIGV4dGVuZHMgQWN0b3JFbnRpdHkge1xuICBob21lU2VhdElkOiBzdHJpbmc7XG4gIHN0YXRlVGltZXI6IG51bWJlcjtcbiAgYXdheUdvaW5nVG9TZWF0OiBib29sZWFuO1xufVxuXG5pbnRlcmZhY2UgU2VhdFZpc3VhbCB7XG4gIHNlYXQ6IFNlYXREZWY7XG4gIGRlc2tTcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgY2hhaXJTcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgbm90ZUNsdXN0ZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgYXdheVRhZ0JnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIGF3YXlUYWdUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgb3duZXJSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG59XG5cbmNvbnN0IEFWQVRBUl9CQVNFX1NDQUxFID0gMC4zODtcblxuZXhwb3J0IGNsYXNzIFN0dWR5Um9vbVNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBjYWxsYmFja3MhOiBTY2VuZUNhbGxiYWNrcztcbiAgcHJpdmF0ZSBwYXRoZmluZGVyID0gbmV3IFJvb21QYXRoZmluZGVyKCk7XG5cbiAgcHJpdmF0ZSBwbGF5ZXJBY3RvciE6IEFjdG9yRW50aXR5O1xuICBwcml2YXRlIGRlbW9BY3RvcnM6IERlbW9SdW50aW1lW10gPSBbXTtcbiAgcHJpdmF0ZSBzZWF0VmlzdWFscyA9IG5ldyBNYXA8c3RyaW5nLCBTZWF0VmlzdWFsPigpO1xuICBwcml2YXRlIGhvdmVyRGlhbW9uZCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBwYXRoRG90czogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzW10gPSBbXTtcblxuICAvLyBDYW1lcmEgcGFuL3pvb20gc3RhdGVcbiAgcHJpdmF0ZSBpc0RyYWdnaW5nID0gZmFsc2U7XG4gIHByaXZhdGUgZHJhZ1N0YXJ0WCA9IDA7XG4gIHByaXZhdGUgZHJhZ1N0YXJ0WSA9IDA7XG4gIHByaXZhdGUgY2FtU3RhcnRTY3JvbGxYID0gMDtcbiAgcHJpdmF0ZSBjYW1TdGFydFNjcm9sbFkgPSAwO1xuICBwcml2YXRlIGRyYWdNb3ZlZERpc3QgPSAwO1xuICBwcml2YXRlIHBpbmNoUHJldkRpc3QgPSAwO1xuICBwcml2YXRlIGRlZmF1bHRab29tID0gMTtcbiAgcHJpdmF0ZSByb29tQ2VudGVyWCA9IDA7XG4gIHByaXZhdGUgcm9vbUNlbnRlclkgPSAwO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdTdHVkeVJvb21TY2VuZScpO1xuICB9XG5cbiAgcHVibGljIHNldENhbGxiYWNrcyhjYjogU2NlbmVDYWxsYmFja3MpOiB2b2lkIHtcbiAgICB0aGlzLmNhbGxiYWNrcyA9IGNiO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdhdmF0YXJfZmVtYWxlJywgJ2Fzc2V0cy9zcHJpdGVzL2F2YXRhcl9mZW1hbGUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdhdmF0YXJfZmVtYWxlX3NlYXRlZCcsICdhc3NldHMvc3ByaXRlcy9hdmF0YXJfZmVtYWxlX3NlYXRlZC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2F2YXRhcl9mZW1hbGVfbmFwJywgJ2Fzc2V0cy9zcHJpdGVzL2F2YXRhcl9mZW1hbGVfbmFwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYXZhdGFyX21hbGUnLCAnYXNzZXRzL3Nwcml0ZXMvYXZhdGFyX21hbGUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdhdmF0YXJfbWFsZV9zZWF0ZWQnLCAnYXNzZXRzL3Nwcml0ZXMvYXZhdGFyX21hbGVfc2VhdGVkLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYXZhdGFyX21hbGVfbmFwJywgJ2Fzc2V0cy9zcHJpdGVzL2F2YXRhcl9tYWxlX25hcC5wbmcnKTtcblxuICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgnYXZhdGFyX2ZlbWFsZV93YWxrJywgJ2Fzc2V0cy9zcHJpdGVzL2F2YXRhcl9mZW1hbGVfd2Fsa184eDQucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogMjU2LFxuICAgICAgZnJhbWVIZWlnaHQ6IDI1NixcbiAgICB9KTtcbiAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ2F2YXRhcl9tYWxlX3dhbGsnLCAnYXNzZXRzL3Nwcml0ZXMvYXZhdGFyX21hbGVfd2Fsa184eDQucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogMjU2LFxuICAgICAgZnJhbWVIZWlnaHQ6IDI1NixcbiAgICB9KTtcblxuICAgIHRoaXMubG9hZC5pbWFnZSgnYm9vdGhfY3ViaWNsZScsICdhc3NldHMvc3ByaXRlcy9ib290aF9jdWJpY2xlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnb3Blbl9kZXNrJywgJ2Fzc2V0cy9zcHJpdGVzL29wZW5fZGVzay5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dvb2Rlbl9jaGFpcicsICdhc3NldHMvc3ByaXRlcy93b29kZW5fY2hhaXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd3YXRlcl9jb29sZXInLCAnYXNzZXRzL3Nwcml0ZXMvd2F0ZXJfY29vbGVyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncG90dGVkX3BsYW50JywgJ2Fzc2V0cy9zcHJpdGVzL3BvdHRlZF9wbGFudC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dhbGxfY2xvY2snLCAnYXNzZXRzL3Nwcml0ZXMvd2FsbF9jbG9jay5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dvb2RfZmxvb3JfdGlsZScsICdhc3NldHMvc3ByaXRlcy93b29kX2Zsb29yX3RpbGUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzdGlja3lfbm90ZXNfY2x1c3RlcicsICdhc3NldHMvc3ByaXRlcy9zdGlja3lfbm90ZXNfY2x1c3Rlci5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5zZWF0VmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMuZGVtb0FjdG9ycyA9IFtdO1xuICAgIHRoaXMucGF0aERvdHMgPSBbXTtcblxuICAgIHRoaXMuaW5wdXQuYWRkUG9pbnRlcigxKTsgLy8gRW5hYmxlIDJuZCBwb2ludGVyIGZvciBwaW5jaC10by16b29tXG5cbiAgICB0aGlzLmNyZWF0ZUFuaW1hdGlvbnMoKTtcbiAgICB0aGlzLmNyZWF0ZUxhbXBHbG93VGV4dHVyZSgpO1xuICAgIHRoaXMuYnVpbGRJc29Sb29tKCk7XG4gICAgdGhpcy5idWlsZEZ1cm5pdHVyZUFuZFNlYXRzKCk7XG4gICAgdGhpcy5idWlsZEhvdmVySW5kaWNhdG9yKCk7XG4gICAgdGhpcy5zcGF3bkRlbW9DaGFyYWN0ZXJzKCk7XG4gICAgdGhpcy5zcGF3blBsYXllcigpO1xuXG4gICAgdGhpcy5zZXR1cENhbWVyYUFuZElucHV0KCk7XG4gICAgdGhpcy5yZWZyZXNoU2VhdFZpc3VhbHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlQW5pbWF0aW9ucygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYW5pbXMuZXhpc3RzKCdmZW1hbGVfd2FsaycpKSB7XG4gICAgICB0aGlzLmFuaW1zLmNyZWF0ZSh7XG4gICAgICAgIGtleTogJ2ZlbWFsZV93YWxrJyxcbiAgICAgICAgZnJhbWVzOiB0aGlzLmFuaW1zLmdlbmVyYXRlRnJhbWVOdW1iZXJzKCdhdmF0YXJfZmVtYWxlX3dhbGsnLCB7IHN0YXJ0OiAzLCBlbmQ6IDIyIH0pLFxuICAgICAgICBmcmFtZVJhdGU6IDEwLFxuICAgICAgICByZXBlYXQ6IC0xLFxuICAgICAgfSk7XG4gICAgfVxuICAgIGlmICghdGhpcy5hbmltcy5leGlzdHMoJ21hbGVfd2FsaycpKSB7XG4gICAgICB0aGlzLmFuaW1zLmNyZWF0ZSh7XG4gICAgICAgIGtleTogJ21hbGVfd2FsaycsXG4gICAgICAgIGZyYW1lczogdGhpcy5hbmltcy5nZW5lcmF0ZUZyYW1lTnVtYmVycygnYXZhdGFyX21hbGVfd2FsaycsIHsgc3RhcnQ6IDQsIGVuZDogMjUgfSksXG4gICAgICAgIGZyYW1lUmF0ZTogMTAsXG4gICAgICAgIHJlcGVhdDogLTEsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUxhbXBHbG93VGV4dHVyZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy50ZXh0dXJlcy5leGlzdHMoJ2xhbXBfZ2xvdycpKSByZXR1cm47XG4gICAgY29uc3Qgc2l6ZSA9IDEyODtcbiAgICBjb25zdCBjYW52YXNUZXggPSB0aGlzLnRleHR1cmVzLmNyZWF0ZUNhbnZhcygnbGFtcF9nbG93Jywgc2l6ZSwgc2l6ZSk7XG4gICAgaWYgKCFjYW52YXNUZXgpIHJldHVybjtcbiAgICBjb25zdCBjdHggPSBjYW52YXNUZXguZ2V0Q29udGV4dCgpO1xuICAgIGNvbnN0IGdyYWQgPSBjdHguY3JlYXRlUmFkaWFsR3JhZGllbnQoc2l6ZSAvIDIsIHNpemUgLyAyLCA0LCBzaXplIC8gMiwgc2l6ZSAvIDIsIHNpemUgLyAyKTtcbiAgICBncmFkLmFkZENvbG9yU3RvcCgwLCAncmdiYSgyNTUsIDIwNywgMTEyLCAwLjM4KScpO1xuICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAuNSwgJ3JnYmEoMjU1LCAxNzgsIDcwLCAwLjE0KScpO1xuICAgIGdyYWQuYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDI1NSwgMTc4LCA3MCwgMCknKTtcbiAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICBjdHguZmlsbFJlY3QoMCwgMCwgc2l6ZSwgc2l6ZSk7XG4gICAgY2FudmFzVGV4LnJlZnJlc2goKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRJc29Sb29tKCk6IHZvaWQge1xuICAgIC8vIERhcmsgYmx1ZS1ncmV5IGNvenkgZXZlbmluZyBzdHVkeSBiYWNrZHJvcFxuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJhY2tncm91bmRDb2xvcignIzFiMjIzMCcpO1xuXG4gICAgLy8gQmFrZSBpc29tZXRyaWMgd29vZGVuIGZsb29yIHRleHR1cmUgZnJvbSB3b29kX2Zsb29yX3RpbGUucG5nIGlmIG5vdCBjYWNoZWRcbiAgICBjb25zdCBtaW5YID0gLShHUklEX1NJWkUpICogKFRJTEVfVyAqIDAuNSkgLSA0MDtcbiAgICBjb25zdCBtYXhYID0gR1JJRF9TSVpFICogKFRJTEVfVyAqIDAuNSkgKyA0MDtcbiAgICBjb25zdCBtaW5ZID0gLTQwO1xuICAgIGNvbnN0IG1heFkgPSBHUklEX1NJWkUgKiBUSUxFX0ggKyA4MDtcbiAgICBjb25zdCB0ZXhXID0gTWF0aC5jZWlsKG1heFggLSBtaW5YKTtcbiAgICBjb25zdCB0ZXhIID0gTWF0aC5jZWlsKG1heFkgLSBtaW5ZKTtcblxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ2lzb19mbG9vcl9iYWtlZCcpKSB7XG4gICAgICBjb25zdCBmbG9vclRleCA9IHRoaXMudGV4dHVyZXMuY3JlYXRlQ2FudmFzKCdpc29fZmxvb3JfYmFrZWQnLCB0ZXhXLCB0ZXhIKTtcbiAgICAgIGlmIChmbG9vclRleCkge1xuICAgICAgICBjb25zdCBjdHggPSBmbG9vclRleC5nZXRDb250ZXh0KCk7XG4gICAgICAgIGNvbnN0IHdvb2RJbWcgPSB0aGlzLnRleHR1cmVzLmdldCgnd29vZF9mbG9vcl90aWxlJykuZ2V0U291cmNlSW1hZ2UoKSBhcyBIVE1MSW1hZ2VFbGVtZW50O1xuXG4gICAgICAgIGNvbnN0IGNUb3AgPSBncmlkVG9Jc28oMC41LCAwLjUpO1xuICAgICAgICBjb25zdCBjUmlnaHQgPSBncmlkVG9Jc28oR1JJRF9TSVpFIC0gMS41LCAwLjUpO1xuICAgICAgICBjb25zdCBjQm90dG9tID0gZ3JpZFRvSXNvKEdSSURfU0laRSAtIDEuNSwgR1JJRF9TSVpFIC0gMS41KTtcbiAgICAgICAgY29uc3QgY0xlZnQgPSBncmlkVG9Jc28oMC41LCBHUklEX1NJWkUgLSAxLjUpO1xuXG4gICAgICAgIGNvbnN0IG94ID0gLW1pblg7XG4gICAgICAgIGNvbnN0IG95ID0gLW1pblk7XG5cbiAgICAgICAgY3R4LnNhdmUoKTtcbiAgICAgICAgLy8gT3V0ZXIgZHJvcCBzaGFkb3cgdW5kZXIgZmxvb3Igc2xhYlxuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5tb3ZlVG8oY1RvcC54ICsgb3gsIGNUb3AueSArIG95KTtcbiAgICAgICAgY3R4LmxpbmVUbyhjUmlnaHQueCArIG94LCBjUmlnaHQueSArIG95KTtcbiAgICAgICAgY3R4LmxpbmVUbyhjQm90dG9tLnggKyBveCwgY0JvdHRvbS55ICsgb3kgKyAxNCk7XG4gICAgICAgIGN0eC5saW5lVG8oY0xlZnQueCArIG94LCBjTGVmdC55ICsgb3kgKyAxNCk7XG4gICAgICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjMTIxNjIwJztcbiAgICAgICAgY3R4LmZpbGwoKTtcblxuICAgICAgICAvLyBDbGlwIGRpYW1vbmQgZmxvb3IgcG9seWdvblxuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5tb3ZlVG8oY1RvcC54ICsgb3gsIGNUb3AueSArIG95KTtcbiAgICAgICAgY3R4LmxpbmVUbyhjUmlnaHQueCArIG94LCBjUmlnaHQueSArIG95KTtcbiAgICAgICAgY3R4LmxpbmVUbyhjQm90dG9tLnggKyBveCwgY0JvdHRvbS55ICsgb3kpO1xuICAgICAgICBjdHgubGluZVRvKGNMZWZ0LnggKyBveCwgY0xlZnQueSArIG95KTtcbiAgICAgICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgICAgICBjdHguY2xpcCgpO1xuXG4gICAgICAgIC8vIEZpbGwgdGlsZWQgd29vZCBwbGFua3Mgd2FycGVkIHNsaWdodGx5IGFsb25nIGlzbyBheGlzXG4gICAgICAgIGlmICh3b29kSW1nKSB7XG4gICAgICAgICAgY29uc3QgcGF0dGVybiA9IGN0eC5jcmVhdGVQYXR0ZXJuKHdvb2RJbWcsICdyZXBlYXQnKTtcbiAgICAgICAgICBpZiAocGF0dGVybikge1xuICAgICAgICAgICAgY3R4LnNhdmUoKTtcbiAgICAgICAgICAgIGN0eC50cmFuc2xhdGUob3gsIG95KTtcbiAgICAgICAgICAgIGN0eC50cmFuc2Zvcm0oMC41LCAwLjI1LCAtMC41LCAwLjI1LCAwLCAwKTtcbiAgICAgICAgICAgIGN0eC5maWxsU3R5bGUgPSBwYXR0ZXJuO1xuICAgICAgICAgICAgY3R4LmZpbGxSZWN0KC0xNjAwLCAtMTYwMCwgMzIwMCwgMzIwMCk7XG4gICAgICAgICAgICBjdHgucmVzdG9yZSgpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFdhcm0gYW1iaWVudCB2aWduZXR0ZSBvdmVyIHdvb2RcbiAgICAgICAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudChcbiAgICAgICAgICAoY1RvcC54ICsgY0JvdHRvbS54KSAqIDAuNSArIG94LFxuICAgICAgICAgIChjVG9wLnkgKyBjQm90dG9tLnkpICogMC41ICsgb3ksXG4gICAgICAgICAgNjAsXG4gICAgICAgICAgKGNUb3AueCArIGNCb3R0b20ueCkgKiAwLjUgKyBveCxcbiAgICAgICAgICAoY1RvcC55ICsgY0JvdHRvbS55KSAqIDAuNSArIG95LFxuICAgICAgICAgIDU2MFxuICAgICAgICApO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLCAncmdiYSgyNTUsIDIwMCwgMTIwLCAwLjA4KScpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgyMCwgMjQsIDM2LCAwLjM2KScpO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICAgICAgY3R4LmZpbGxSZWN0KDAsIDAsIHRleFcsIHRleEgpO1xuICAgICAgICBjdHgucmVzdG9yZSgpO1xuXG4gICAgICAgIC8vIFN1YnRsZSBpc28gZmxvb3IgdGlsZSBsaW5lc1xuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgzMCwgMTgsIDEwLCAwLjE0KSc7XG4gICAgICAgIGN0eC5saW5lV2lkdGggPSAxO1xuICAgICAgICBmb3IgKGxldCBpID0gMTsgaSA8PSBHUklEX1NJWkUgLSAyOyBpKyspIHtcbiAgICAgICAgICBjb25zdCBhID0gZ3JpZFRvSXNvKGkgLSAwLjUsIDAuNSk7XG4gICAgICAgICAgY29uc3QgYiA9IGdyaWRUb0lzbyhpIC0gMC41LCBHUklEX1NJWkUgLSAxLjUpO1xuICAgICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgICBjdHgubW92ZVRvKGEueCArIG94LCBhLnkgKyBveSk7XG4gICAgICAgICAgY3R4LmxpbmVUbyhiLnggKyBveCwgYi55ICsgb3kpO1xuICAgICAgICAgIGN0eC5zdHJva2UoKTtcblxuICAgICAgICAgIGNvbnN0IGMgPSBncmlkVG9Jc28oMC41LCBpIC0gMC41KTtcbiAgICAgICAgICBjb25zdCBkID0gZ3JpZFRvSXNvKEdSSURfU0laRSAtIDEuNSwgaSAtIDAuNSk7XG4gICAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICAgIGN0eC5tb3ZlVG8oYy54ICsgb3gsIGMueSArIG95KTtcbiAgICAgICAgICBjdHgubGluZVRvKGQueCArIG94LCBkLnkgKyBveSk7XG4gICAgICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gV29vZCBmbG9vciBlZGdlIHRoaWNrbmVzcyAobGVmdCAmIHJpZ2h0IGZyb250IGZhY2VzKVxuICAgICAgICBjdHguZmlsbFN0eWxlID0gJyM1YzNjMjYnO1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5tb3ZlVG8oY0xlZnQueCArIG94LCBjTGVmdC55ICsgb3kpO1xuICAgICAgICBjdHgubGluZVRvKGNCb3R0b20ueCArIG94LCBjQm90dG9tLnkgKyBveSk7XG4gICAgICAgIGN0eC5saW5lVG8oY0JvdHRvbS54ICsgb3gsIGNCb3R0b20ueSArIG95ICsgMTQpO1xuICAgICAgICBjdHgubGluZVRvKGNMZWZ0LnggKyBveCwgY0xlZnQueSArIG95ICsgMTQpO1xuICAgICAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgICAgIGN0eC5maWxsKCk7XG4gICAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjMWQxMzBkJztcbiAgICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSAnIzQ3MmQxYyc7XG4gICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgY3R4Lm1vdmVUbyhjQm90dG9tLnggKyBveCwgY0JvdHRvbS55ICsgb3kpO1xuICAgICAgICBjdHgubGluZVRvKGNSaWdodC54ICsgb3gsIGNSaWdodC55ICsgb3kpO1xuICAgICAgICBjdHgubGluZVRvKGNSaWdodC54ICsgb3gsIGNSaWdodC55ICsgb3kgKyAxNCk7XG4gICAgICAgIGN0eC5saW5lVG8oY0JvdHRvbS54ICsgb3gsIGNCb3R0b20ueSArIG95ICsgMTQpO1xuICAgICAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgICAgIGN0eC5maWxsKCk7XG4gICAgICAgIGN0eC5zdHJva2UoKTtcblxuICAgICAgICBmbG9vclRleC5yZWZyZXNoKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgZmxvb3JJbWcgPSB0aGlzLmFkZC5pbWFnZShtaW5YICsgdGV4VyAqIDAuNSwgbWluWSArIHRleEggKiAwLjUsICdpc29fZmxvb3JfYmFrZWQnKTtcbiAgICBmbG9vckltZy5zZXREZXB0aCgxKTtcblxuICAgIC8vIEJhY2sgd2FsbHMgKE5vcnRoLVdlc3QgJiBOb3J0aC1FYXN0KVxuICAgIGNvbnN0IHdhbGxHID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg1KTtcbiAgICBjb25zdCB3YWxsSCA9IDEyODtcbiAgICBjb25zdCB3YWluc2NvdEggPSA0NDtcblxuICAgIGNvbnN0IHRvcENvcm5lciA9IGdyaWRUb0lzbygwLjUsIDAuNSk7XG4gICAgY29uc3QgbGVmdENvcm5lciA9IGdyaWRUb0lzbygwLjUsIEdSSURfU0laRSAtIDEuNSk7XG4gICAgY29uc3QgcmlnaHRDb3JuZXIgPSBncmlkVG9Jc28oR1JJRF9TSVpFIC0gMS41LCAwLjUpO1xuXG4gICAgLy8gTGVmdCBCYWNrIFdhbGwgKGRhcmsgYmx1ZS1ncmV5IGFjb3VzdGljIHVwcGVyICsgd2FybSB3b29kIGxvd2VyKVxuICAgIHdhbGxHLmZpbGxTdHlsZSgweDMyM2Q1MiwgMSk7XG4gICAgd2FsbEcuYmVnaW5QYXRoKCk7XG4gICAgd2FsbEcubW92ZVRvKGxlZnRDb3JuZXIueCwgbGVmdENvcm5lci55KTtcbiAgICB3YWxsRy5saW5lVG8odG9wQ29ybmVyLngsIHRvcENvcm5lci55KTtcbiAgICB3YWxsRy5saW5lVG8odG9wQ29ybmVyLngsIHRvcENvcm5lci55IC0gd2FsbEgpO1xuICAgIHdhbGxHLmxpbmVUbyhsZWZ0Q29ybmVyLngsIGxlZnRDb3JuZXIueSAtIHdhbGxIKTtcbiAgICB3YWxsRy5jbG9zZVBhdGgoKTtcbiAgICB3YWxsRy5maWxsUGF0aCgpO1xuXG4gICAgd2FsbEcuZmlsbFN0eWxlKDB4NzQ0YjJlLCAxKTtcbiAgICB3YWxsRy5iZWdpblBhdGgoKTtcbiAgICB3YWxsRy5tb3ZlVG8obGVmdENvcm5lci54LCBsZWZ0Q29ybmVyLnkpO1xuICAgIHdhbGxHLmxpbmVUbyh0b3BDb3JuZXIueCwgdG9wQ29ybmVyLnkpO1xuICAgIHdhbGxHLmxpbmVUbyh0b3BDb3JuZXIueCwgdG9wQ29ybmVyLnkgLSB3YWluc2NvdEgpO1xuICAgIHdhbGxHLmxpbmVUbyhsZWZ0Q29ybmVyLngsIGxlZnRDb3JuZXIueSAtIHdhaW5zY290SCk7XG4gICAgd2FsbEcuY2xvc2VQYXRoKCk7XG4gICAgd2FsbEcuZmlsbFBhdGgoKTtcblxuICAgIC8vIFJpZ2h0IEJhY2sgV2FsbFxuICAgIHdhbGxHLmZpbGxTdHlsZSgweDJhMzM0NiwgMSk7XG4gICAgd2FsbEcuYmVnaW5QYXRoKCk7XG4gICAgd2FsbEcubW92ZVRvKHRvcENvcm5lci54LCB0b3BDb3JuZXIueSk7XG4gICAgd2FsbEcubGluZVRvKHJpZ2h0Q29ybmVyLngsIHJpZ2h0Q29ybmVyLnkpO1xuICAgIHdhbGxHLmxpbmVUbyhyaWdodENvcm5lci54LCByaWdodENvcm5lci55IC0gd2FsbEgpO1xuICAgIHdhbGxHLmxpbmVUbyh0b3BDb3JuZXIueCwgdG9wQ29ybmVyLnkgLSB3YWxsSCk7XG4gICAgd2FsbEcuY2xvc2VQYXRoKCk7XG4gICAgd2FsbEcuZmlsbFBhdGgoKTtcblxuICAgIHdhbGxHLmZpbGxTdHlsZSgweDVkM2IyNCwgMSk7XG4gICAgd2FsbEcuYmVnaW5QYXRoKCk7XG4gICAgd2FsbEcubW92ZVRvKHRvcENvcm5lci54LCB0b3BDb3JuZXIueSk7XG4gICAgd2FsbEcubGluZVRvKHJpZ2h0Q29ybmVyLngsIHJpZ2h0Q29ybmVyLnkpO1xuICAgIHdhbGxHLmxpbmVUbyhyaWdodENvcm5lci54LCByaWdodENvcm5lci55IC0gd2FpbnNjb3RIKTtcbiAgICB3YWxsRy5saW5lVG8odG9wQ29ybmVyLngsIHRvcENvcm5lci55IC0gd2FpbnNjb3RIKTtcbiAgICB3YWxsRy5jbG9zZVBhdGgoKTtcbiAgICB3YWxsRy5maWxsUGF0aCgpO1xuXG4gICAgLy8gQ3Jpc3AgMXB4IGRhcmsgb3V0bGluZXMgJiB3YXJtIHRvcCBjb3JuaWNlIHRyaW0gb24gd2FsbHNcbiAgICB3YWxsRy5saW5lU3R5bGUoNCwgMHg1YzNjMjQsIDEpO1xuICAgIHdhbGxHLmxpbmVCZXR3ZWVuKGxlZnRDb3JuZXIueCwgbGVmdENvcm5lci55IC0gd2FsbEggKyAyLCB0b3BDb3JuZXIueCwgdG9wQ29ybmVyLnkgLSB3YWxsSCArIDIpO1xuICAgIHdhbGxHLmxpbmVCZXR3ZWVuKHRvcENvcm5lci54LCB0b3BDb3JuZXIueSAtIHdhbGxIICsgMiwgcmlnaHRDb3JuZXIueCwgcmlnaHRDb3JuZXIueSAtIHdhbGxIICsgMik7XG5cbiAgICB3YWxsRy5saW5lU3R5bGUoMiwgMHgxYjE0MTAsIDEpO1xuICAgIHdhbGxHLmJlZ2luUGF0aCgpO1xuICAgIHdhbGxHLm1vdmVUbyhsZWZ0Q29ybmVyLngsIGxlZnRDb3JuZXIueSk7XG4gICAgd2FsbEcubGluZVRvKGxlZnRDb3JuZXIueCwgbGVmdENvcm5lci55IC0gd2FsbEgpO1xuICAgIHdhbGxHLmxpbmVUbyh0b3BDb3JuZXIueCwgdG9wQ29ybmVyLnkgLSB3YWxsSCk7XG4gICAgd2FsbEcubGluZVRvKHJpZ2h0Q29ybmVyLngsIHJpZ2h0Q29ybmVyLnkgLSB3YWxsSCk7XG4gICAgd2FsbEcubGluZVRvKHJpZ2h0Q29ybmVyLngsIHJpZ2h0Q29ybmVyLnkpO1xuICAgIHdhbGxHLnN0cm9rZVBhdGgoKTtcbiAgICB3YWxsRy5saW5lQmV0d2Vlbih0b3BDb3JuZXIueCwgdG9wQ29ybmVyLnksIHRvcENvcm5lci54LCB0b3BDb3JuZXIueSAtIHdhbGxIKTtcbiAgICB3YWxsRy5saW5lU3R5bGUoMiwgMHgzYTI0MTUsIDEpO1xuICAgIHdhbGxHLmxpbmVCZXR3ZWVuKGxlZnRDb3JuZXIueCwgbGVmdENvcm5lci55IC0gd2FpbnNjb3RILCB0b3BDb3JuZXIueCwgdG9wQ29ybmVyLnkgLSB3YWluc2NvdEgpO1xuICAgIHdhbGxHLmxpbmVCZXR3ZWVuKHRvcENvcm5lci54LCB0b3BDb3JuZXIueSAtIHdhaW5zY290SCwgcmlnaHRDb3JuZXIueCwgcmlnaHRDb3JuZXIueSAtIHdhaW5zY290SCk7XG5cbiAgICAvLyBXYWxsIENsb2NrIG1vdW50ZWQgb24gYmFjay1yaWdodCB3YWxsIGFib3ZlIGJvb3RoIEIzLCBmYWNpbmcgaW53YXJkIHRvd2FyZCByb29tIGNlbnRlclxuICAgIGNvbnN0IGNsb2NrQmFzZSA9IGdyaWRUb0lzbyg3LCAwLjUpO1xuICAgIGNvbnN0IGNsb2NrID0gdGhpcy5hZGQuaW1hZ2UoY2xvY2tCYXNlLngsIGNsb2NrQmFzZS55IC0gNzgsICd3YWxsX2Nsb2NrJyk7XG4gICAgY2xvY2suc2V0U2NhbGUoMC4yMykuc2V0RGVwdGgoOCkuc2V0RmxpcFgodHJ1ZSk7XG5cbiAgICAvLyBDb21wdXRlIHJvb20gY2VudGVyIGZvciBjYW1lcmEgZnJhbWluZ1xuICAgIGNvbnN0IGNlbnRlciA9IGdyaWRUb0lzbyg2LjUsIDYuNSk7XG4gICAgdGhpcy5yb29tQ2VudGVyWCA9IGNlbnRlci54O1xuICAgIHRoaXMucm9vbUNlbnRlclkgPSBjZW50ZXIueSAtIDI0O1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEZ1cm5pdHVyZUFuZFNlYXRzKCk6IHZvaWQge1xuICAgIC8vIEZsb29yIERlY29yIChwbGFudHMsIHdhdGVyIGNvb2xlcilcbiAgICBmb3IgKGNvbnN0IGQgb2YgRkxPT1JfREVDT1JTKSB7XG4gICAgICBjb25zdCBwb3MgPSBncmlkVG9Jc28oZC5ncmlkWCwgZC5ncmlkWSk7XG4gICAgICBjb25zdCBzcCA9IHRoaXMuYWRkLmltYWdlKHBvcy54LCBwb3MueSArIDgsIGQua2V5KTtcbiAgICAgIHNwLnNldE9yaWdpbigwLjUsIDAuODUpO1xuICAgICAgc3Auc2V0U2NhbGUoZC5zY2FsZSk7XG4gICAgICBpZiAoZC5mbGlwWCkgc3Auc2V0RmxpcFgodHJ1ZSk7XG4gICAgICBzcC5zZXREZXB0aCgoZC5ncmlkWCArIGQuZ3JpZFkpICogMTAgKyA0KTtcbiAgICB9XG5cbiAgICAvLyBTZWF0cyAmIERlc2tzXG4gICAgZm9yIChjb25zdCBzZWF0IG9mIFNFQVRTKSB7XG4gICAgICBjb25zdCBkZXNrUG9zID0gZ3JpZFRvSXNvKHNlYXQuZGVza0dyaWRYLCBzZWF0LmRlc2tHcmlkWSk7XG4gICAgICBjb25zdCBzZWF0UG9zID0gZ3JpZFRvSXNvKHNlYXQuc2VhdEdyaWRYLCBzZWF0LnNlYXRHcmlkWSk7XG4gICAgICBjb25zdCBmbGlwID0gc2VhdC5mYWNpbmcgPT09ICdzZSc7XG5cbiAgICAgIC8vIFdhcm0gYW1iZXIgZGVzayBsYW1wIGdsb3dcbiAgICAgIGNvbnN0IGdsb3cgPSB0aGlzLmFkZC5pbWFnZShkZXNrUG9zLngsIGRlc2tQb3MueSAtIDI4LCAnbGFtcF9nbG93Jyk7XG4gICAgICBnbG93LnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpO1xuICAgICAgZ2xvdy5zZXRTY2FsZShzZWF0LmtpbmQgPT09ICdib290aCcgPyAxLjE1IDogMC45NSk7XG4gICAgICBnbG93LnNldERlcHRoKChzZWF0LmRlc2tHcmlkWCArIHNlYXQuZGVza0dyaWRZKSAqIDEwICsgMSk7XG5cbiAgICAgIC8vIERlc2sgLyBCb290aCBzcHJpdGVcbiAgICAgIGNvbnN0IHRleEtleSA9IHNlYXQua2luZCA9PT0gJ2Jvb3RoJyA/ICdib290aF9jdWJpY2xlJyA6ICdvcGVuX2Rlc2snO1xuICAgICAgY29uc3QgZGVza1Nwcml0ZSA9IHRoaXMuYWRkLmltYWdlKGRlc2tQb3MueCwgZGVza1Bvcy55ICsgMTIsIHRleEtleSk7XG4gICAgICBkZXNrU3ByaXRlLnNldE9yaWdpbigwLjUsIDAuODIpO1xuICAgICAgZGVza1Nwcml0ZS5zZXRTY2FsZShzZWF0LmtpbmQgPT09ICdib290aCcgPyAwLjQ1IDogMC4zOSk7XG4gICAgICBkZXNrU3ByaXRlLnNldEZsaXBYKHNlYXQua2luZCA9PT0gJ29wZW4nID8gIWZsaXAgOiBmbGlwKTtcbiAgICAgIGRlc2tTcHJpdGUuc2V0RGVwdGgoKHNlYXQuZGVza0dyaWRYICsgc2VhdC5kZXNrR3JpZFkpICogMTAgKyAyKTtcbiAgICAgIGRlc2tTcHJpdGUuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgICAvLyBDaGFpciBzcHJpdGUgdHVja2VkIG5lYXRseSBpbiBmcm9udCBvZiBkZXNrLCBmYWNpbmcgaW53YXJkIHRvd2FyZCBkZXNrXG4gICAgICBjb25zdCB0dWNrWCA9IGZsaXAgPyAtMTQgOiAxNDtcbiAgICAgIGNvbnN0IHR1Y2tZID0gLTY7XG4gICAgICBjb25zdCBjaGFpclNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKHNlYXRQb3MueCArIHR1Y2tYLCBzZWF0UG9zLnkgKyB0dWNrWSwgJ3dvb2Rlbl9jaGFpcicpO1xuICAgICAgY2hhaXJTcHJpdGUuc2V0T3JpZ2luKDAuNSwgMC44Mik7XG4gICAgICBjaGFpclNwcml0ZS5zZXRTY2FsZSgwLjI2KTtcbiAgICAgIGNoYWlyU3ByaXRlLnNldEZsaXBYKGZsaXApO1xuICAgICAgY2hhaXJTcHJpdGUuc2V0RGVwdGgoKHNlYXQuc2VhdEdyaWRYICsgc2VhdC5zZWF0R3JpZFkpICogMTAgKyA2KTtcbiAgICAgIGNoYWlyU3ByaXRlLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgICAgLy8gU3RpY2t5IG5vdGVzIGNsdXN0ZXIgb24gZGVzayBzdXJmYWNlXG4gICAgICBjb25zdCBub3RlQ2x1c3RlciA9IHRoaXMuYWRkLmltYWdlKFxuICAgICAgICBkZXNrUG9zLnggKyAoc2VhdC5raW5kID09PSAnYm9vdGgnID8gKGZsaXAgPyA0IDogLTQpIDogKGZsaXAgPyAtMTYgOiAxNikpLFxuICAgICAgICBkZXNrUG9zLnkgLSAoc2VhdC5raW5kID09PSAnYm9vdGgnID8gMzQgOiAyNiksXG4gICAgICAgICdzdGlja3lfbm90ZXNfY2x1c3RlcidcbiAgICAgICk7XG4gICAgICBub3RlQ2x1c3Rlci5zZXRTY2FsZSgwLjEwNSk7XG4gICAgICBub3RlQ2x1c3Rlci5zZXREZXB0aCgoc2VhdC5kZXNrR3JpZFggKyBzZWF0LmRlc2tHcmlkWSkgKiAxMCArIDYpO1xuICAgICAgbm90ZUNsdXN0ZXIuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgICAvLyBPd25lciBoaWdobGlnaHQgcmluZyBvbiBmbG9vclxuICAgICAgY29uc3Qgb3duZXJSaW5nID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIG93bmVyUmluZy5zZXREZXB0aCg0KTtcblxuICAgICAgLy8gXCJBd2F5XCIgZmxvYXRpbmcgdGFnIG9uIGVtcHR5IGNoYWlyXG4gICAgICBjb25zdCBhd2F5VGFnQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDkwMCk7XG4gICAgICBjb25zdCBhd2F5VGFnVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KHNlYXRQb3MueCArIHR1Y2tYLCBzZWF0UG9zLnkgLSA0OCwgJycsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBBcHBsZSBTRCBHb3RoaWMgTmVvLCBNYWxndW4gR290aGljLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZmY2Y3MCcsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgICAuc2V0RGVwdGgoOTAxKTtcblxuICAgICAgY29uc3QgaGFuZGxlVGFwID0gKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5kcmFnTW92ZWREaXN0ID4gOCkgcmV0dXJuO1xuICAgICAgICBpZiAoIXRoaXMuY2FsbGJhY2tzLmNhbkludGVyYWN0V29ybGQoKSkgcmV0dXJuO1xuICAgICAgICB0aGlzLmhhbmRsZVNlYXRPckJvb3RoQ2xpY2soc2VhdCk7XG4gICAgICB9O1xuICAgICAgZGVza1Nwcml0ZS5vbigncG9pbnRlcnVwJywgaGFuZGxlVGFwKTtcbiAgICAgIGNoYWlyU3ByaXRlLm9uKCdwb2ludGVydXAnLCBoYW5kbGVUYXApO1xuICAgICAgbm90ZUNsdXN0ZXIub24oJ3BvaW50ZXJ1cCcsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuZHJhZ01vdmVkRGlzdCA+IDgpIHJldHVybjtcbiAgICAgICAgaWYgKCF0aGlzLmNhbGxiYWNrcy5jYW5JbnRlcmFjdFdvcmxkKCkpIHJldHVybjtcbiAgICAgICAgaWYgKHRoaXMuY2FsbGJhY2tzLm9uTm90ZUNsdXN0ZXJUYXApIHtcbiAgICAgICAgICB0aGlzLmNhbGxiYWNrcy5vbk5vdGVDbHVzdGVyVGFwKHNlYXQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU2VhdE9jY3VwaWVkVGFwKHNlYXQpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5zZWF0VmlzdWFscy5zZXQoc2VhdC5pZCwge1xuICAgICAgICBzZWF0LFxuICAgICAgICBkZXNrU3ByaXRlLFxuICAgICAgICBjaGFpclNwcml0ZSxcbiAgICAgICAgbm90ZUNsdXN0ZXIsXG4gICAgICAgIGF3YXlUYWdCZyxcbiAgICAgICAgYXdheVRhZ1RleHQsXG4gICAgICAgIG93bmVyUmluZyxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRIb3ZlckluZGljYXRvcigpOiB2b2lkIHtcbiAgICB0aGlzLmhvdmVyRGlhbW9uZCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMyk7XG4gIH1cblxuICBwcml2YXRlIGdldEFjdGl2ZVBsYXllclJlbnRlZEJvb3RoSWQoKTogc3RyaW5nIHwgbnVsbCB7XG4gICAgY29uc3QgcEluZm8gPSB0aGlzLmNhbGxiYWNrcy5nZXRQbGF5ZXJJbmZvKCk7XG4gICAgaWYgKHBJbmZvLnJlbnRlZEJvb3RoSWQgJiYgcEluZm8ucmVudGVkVW50aWwgJiYgcEluZm8ucmVudGVkVW50aWwgPiBEYXRlLm5vdygpKSB7XG4gICAgICByZXR1cm4gcEluZm8ucmVudGVkQm9vdGhJZDtcbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBwcml2YXRlIGlzUGxheWVyQm9vdGhPd25lcihzZWF0SWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmdldEFjdGl2ZVBsYXllclJlbnRlZEJvb3RoSWQoKSA9PT0gc2VhdElkO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5kQXZhaWxhYmxlRGVtb1NlYXQoZXhjbHVkZVNlYXRJZD86IHN0cmluZyk6IFNlYXREZWYgfCB1bmRlZmluZWQge1xuICAgIGNvbnN0IGFjdGl2ZVBsYXllckJvb3RoID0gdGhpcy5nZXRBY3RpdmVQbGF5ZXJSZW50ZWRCb290aElkKCk7XG4gICAgY29uc3QgdGFrZW5CeU90aGVyRGVtbyA9IG5ldyBTZXQodGhpcy5kZW1vQWN0b3JzLm1hcCgoZCkgPT4gZC5ob21lU2VhdElkKSk7XG4gICAgcmV0dXJuIFNFQVRTLmZpbmQoXG4gICAgICAocykgPT5cbiAgICAgICAgcy5pZCAhPT0gZXhjbHVkZVNlYXRJZCAmJlxuICAgICAgICBzLmlkICE9PSBhY3RpdmVQbGF5ZXJCb290aCAmJlxuICAgICAgICB0aGlzLnBsYXllckFjdG9yPy5zZWF0SWQgIT09IHMuaWQgJiZcbiAgICAgICAgIXRha2VuQnlPdGhlckRlbW8uaGFzKHMuaWQpXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25EZW1vQ2hhcmFjdGVycygpOiB2b2lkIHtcbiAgICBjb25zdCBhY3RpdmVQbGF5ZXJCb290aCA9IHRoaXMuZ2V0QWN0aXZlUGxheWVyUmVudGVkQm9vdGhJZCgpO1xuICAgIGZvciAoY29uc3QgY2ZnIG9mIERFTU9fQ0hBUkFDVEVSUykge1xuICAgICAgbGV0IHNlYXQgPSBnZXRTZWF0QnlJZChjZmcuaG9tZVNlYXRJZCk7XG4gICAgICBpZiAoc2VhdCAmJiBzZWF0LmlkID09PSBhY3RpdmVQbGF5ZXJCb290aCkge1xuICAgICAgICBzZWF0ID0gdGhpcy5maW5kQXZhaWxhYmxlRGVtb1NlYXQoc2VhdC5pZCk7XG4gICAgICB9XG4gICAgICBpZiAoIXNlYXQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcG9zID0gZ3JpZFRvSXNvKHNlYXQuc2VhdEdyaWRYLCBzZWF0LnNlYXRHcmlkWSk7XG4gICAgICBjb25zdCBhY3RvciA9IHRoaXMuY3JlYXRlQWN0b3JFbnRpdHkoXG4gICAgICAgIGNmZy5pZCxcbiAgICAgICAgdGhpcy5jYWxsYmFja3MuZ2V0TGFuZygpID09PSAna28nID8gY2ZnLm5hbWVLbyA6IGNmZy5uYW1lRW4sXG4gICAgICAgIGNmZy5nZW5kZXIsXG4gICAgICAgIGNmZy5pbml0aWFsUG9zZSxcbiAgICAgICAgc2VhdC5zZWF0R3JpZFgsXG4gICAgICAgIHNlYXQuc2VhdEdyaWRZLFxuICAgICAgICBzZWF0LmZhY2luZyxcbiAgICAgICAgc2VhdC5pZFxuICAgICAgKTtcbiAgICAgIGFjdG9yLndvcmxkWCA9IHBvcy54O1xuICAgICAgYWN0b3Iud29ybGRZID0gcG9zLnk7XG4gICAgICB0aGlzLmFwcGx5QWN0b3JWaXN1YWxzKGFjdG9yKTtcblxuICAgICAgdGhpcy5kZW1vQWN0b3JzLnB1c2goe1xuICAgICAgICAuLi5hY3RvcixcbiAgICAgICAgaG9tZVNlYXRJZDogc2VhdC5pZCxcbiAgICAgICAgc3RhdGVUaW1lcjogMTIgKyBNYXRoLnJhbmRvbSgpICogMTQsXG4gICAgICAgIGF3YXlHb2luZ1RvU2VhdDogZmFsc2UsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduUGxheWVyKCk6IHZvaWQge1xuICAgIGNvbnN0IHBJbmZvID0gdGhpcy5jYWxsYmFja3MuZ2V0UGxheWVySW5mbygpO1xuICAgIGNvbnN0IGFjdGl2ZUJvb3RoSWQgPSB0aGlzLmdldEFjdGl2ZVBsYXllclJlbnRlZEJvb3RoSWQoKTtcbiAgICBjb25zdCByZW50ZWRTZWF0ID0gYWN0aXZlQm9vdGhJZCA/IGdldFNlYXRCeUlkKGFjdGl2ZUJvb3RoSWQpIDogdW5kZWZpbmVkO1xuICAgIGNvbnN0IHByZWZTZWF0ID0gcEluZm8ucHJlZmVycmVkU2VhdElkID8gZ2V0U2VhdEJ5SWQocEluZm8ucHJlZmVycmVkU2VhdElkKSA6IHVuZGVmaW5lZDtcbiAgICBjb25zdCBwcmVmQWxsb3dlZCA9XG4gICAgICBwcmVmU2VhdCAmJlxuICAgICAgIXRoaXMuZ2V0U2VhdE9jY3VwYW50KHByZWZTZWF0LmlkKSAmJlxuICAgICAgKHByZWZTZWF0LmtpbmQgPT09ICdvcGVuJyB8fCBwcmVmU2VhdC5pZCA9PT0gYWN0aXZlQm9vdGhJZCk7XG5cbiAgICBjb25zdCBmYWxsYmFja09wZW4gPSBTRUFUUy5maW5kKChzKSA9PiBzLmtpbmQgPT09ICdvcGVuJyAmJiAhdGhpcy5nZXRTZWF0T2NjdXBhbnQocy5pZCkpO1xuICAgIGNvbnN0IHN0YXJ0U2VhdCA9XG4gICAgICAocmVudGVkU2VhdCAmJiAhdGhpcy5nZXRTZWF0T2NjdXBhbnQocmVudGVkU2VhdC5pZCkgPyByZW50ZWRTZWF0IDogdW5kZWZpbmVkKSA/P1xuICAgICAgKHByZWZBbGxvd2VkID8gcHJlZlNlYXQgOiB1bmRlZmluZWQpID8/XG4gICAgICBmYWxsYmFja09wZW4gPz9cbiAgICAgIGdldFNlYXRCeUlkKCdPMScpITtcbiAgICBjb25zdCBwb3MgPSBncmlkVG9Jc28oc3RhcnRTZWF0LnNlYXRHcmlkWCwgc3RhcnRTZWF0LnNlYXRHcmlkWSk7XG5cbiAgICB0aGlzLnBsYXllckFjdG9yID0gdGhpcy5jcmVhdGVBY3RvckVudGl0eShcbiAgICAgICdwbGF5ZXInLFxuICAgICAgcEluZm8ubmlja25hbWUsXG4gICAgICBwSW5mby5nZW5kZXIsXG4gICAgICAnc2VhdGVkJyxcbiAgICAgIHN0YXJ0U2VhdC5zZWF0R3JpZFgsXG4gICAgICBzdGFydFNlYXQuc2VhdEdyaWRZLFxuICAgICAgc3RhcnRTZWF0LmZhY2luZyxcbiAgICAgIHN0YXJ0U2VhdC5pZFxuICAgICk7XG4gICAgdGhpcy5wbGF5ZXJBY3Rvci53b3JsZFggPSBwb3MueDtcbiAgICB0aGlzLnBsYXllckFjdG9yLndvcmxkWSA9IHBvcy55O1xuICAgIHRoaXMuYXBwbHlBY3RvclZpc3VhbHModGhpcy5wbGF5ZXJBY3Rvcik7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUFjdG9yRW50aXR5KFxuICAgIGlkOiBzdHJpbmcsXG4gICAgbmFtZTogc3RyaW5nLFxuICAgIGdlbmRlcjogR2VuZGVyLFxuICAgIHBvc2U6IEF2YXRhclBvc2UsXG4gICAgZ3JpZFg6IG51bWJlcixcbiAgICBncmlkWTogbnVtYmVyLFxuICAgIGZhY2luZzogJ3N3JyB8ICdzZScsXG4gICAgc2VhdElkOiBzdHJpbmcgfCBudWxsXG4gICk6IEFjdG9yRW50aXR5IHtcbiAgICBjb25zdCBwb3MgPSBncmlkVG9Jc28oZ3JpZFgsIGdyaWRZKTtcbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5zcHJpdGUocG9zLngsIHBvcy55ICsgNCwgYGF2YXRhcl8ke2dlbmRlcn1gKTtcbiAgICBzcHJpdGUuc2V0T3JpZ2luKDAuNSwgMC45NCk7XG4gICAgc3ByaXRlLnNldFNjYWxlKEFWQVRBUl9CQVNFX1NDQUxFKTtcblxuICAgIGNvbnN0IG5hbWVCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoOTIwKTtcbiAgICBjb25zdCBuYW1lVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChwb3MueCwgcG9zLnkgLSA5NCwgbmFtZSwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBBcHBsZSBTRCBHb3RoaWMgTmVvLCBNYWxndW4gR290aGljLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2Y3ZWVkYycsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoOTIxKTtcblxuICAgIGNvbnN0IG5hcFRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQocG9zLnggKyAxNCwgcG9zLnkgLSA3OCwgJ3paeicsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmNmNzAnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDkyMilcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIHJldHVybiB7XG4gICAgICBpZCxcbiAgICAgIG5hbWUsXG4gICAgICBnZW5kZXIsXG4gICAgICBwb3NlLFxuICAgICAgZ3JpZFgsXG4gICAgICBncmlkWSxcbiAgICAgIHdvcmxkWDogcG9zLngsXG4gICAgICB3b3JsZFk6IHBvcy55LFxuICAgICAgZmFjaW5nLFxuICAgICAgc2VhdElkLFxuICAgICAgcGF0aDogW10sXG4gICAgICB0YXJnZXRTZWF0OiBudWxsLFxuICAgICAgc3ByaXRlLFxuICAgICAgbmFtZUJnLFxuICAgICAgbmFtZVRleHQsXG4gICAgICBuYXBUZXh0LFxuICAgICAgZm9vdHN0ZXBBY2N1bTogMCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBhcHBseUFjdG9yVmlzdWFscyhhY3RvcjogQWN0b3JFbnRpdHkpOiB2b2lkIHtcbiAgICBjb25zdCBmbGlwID0gYWN0b3IuZmFjaW5nID09PSAnc2UnO1xuICAgIGFjdG9yLnNwcml0ZS5zZXRGbGlwWChmbGlwKTtcblxuICAgIGlmIChhY3Rvci5wb3NlID09PSAnYXdheScpIHtcbiAgICAgIGFjdG9yLnNwcml0ZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIGFjdG9yLm5hbWVCZy5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIGFjdG9yLm5hbWVUZXh0LnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgYWN0b3IubmFwVGV4dC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBhY3Rvci5zcHJpdGUuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICBhY3Rvci5uYW1lQmcuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICBhY3Rvci5uYW1lVGV4dC5zZXRWaXNpYmxlKHRydWUpO1xuXG4gICAgaWYgKGFjdG9yLnBvc2UgPT09ICd3YWxraW5nJykge1xuICAgICAgY29uc3QgYW5pbUtleSA9IGFjdG9yLmdlbmRlciA9PT0gJ2ZlbWFsZScgPyAnZmVtYWxlX3dhbGsnIDogJ21hbGVfd2Fsayc7XG4gICAgICBpZiAoYWN0b3Iuc3ByaXRlLmFuaW1zLmN1cnJlbnRBbmltPy5rZXkgIT09IGFuaW1LZXkgfHwgIWFjdG9yLnNwcml0ZS5hbmltcy5pc1BsYXlpbmcpIHtcbiAgICAgICAgYWN0b3Iuc3ByaXRlLnBsYXkoYW5pbUtleSk7XG4gICAgICB9XG4gICAgICBhY3Rvci5uYXBUZXh0LnNldFZpc2libGUoZmFsc2UpO1xuICAgIH0gZWxzZSB7XG4gICAgICBhY3Rvci5zcHJpdGUuc3RvcCgpO1xuICAgICAgaWYgKGFjdG9yLnBvc2UgPT09ICdzZWF0ZWQnKSB7XG4gICAgICAgIGFjdG9yLnNwcml0ZS5zZXRUZXh0dXJlKGBhdmF0YXJfJHthY3Rvci5nZW5kZXJ9X3NlYXRlZGApO1xuICAgICAgICBhY3Rvci5uYXBUZXh0LnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfSBlbHNlIGlmIChhY3Rvci5wb3NlID09PSAnbmFwJykge1xuICAgICAgICBhY3Rvci5zcHJpdGUuc2V0VGV4dHVyZShgYXZhdGFyXyR7YWN0b3IuZ2VuZGVyfV9uYXBgKTtcbiAgICAgICAgYWN0b3IubmFwVGV4dC5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0b3Iuc3ByaXRlLnNldFRleHR1cmUoYGF2YXRhcl8ke2FjdG9yLmdlbmRlcn1gKTtcbiAgICAgICAgYWN0b3IubmFwVGV4dC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBPZmZzZXQgc2xpZ2h0bHkgaW53YXJkIHRvd2FyZCBkZXNrIHdoZW4gc2VhdGVkL25hcHBpbmdcbiAgICBsZXQgc2VhdE9mZnNldFggPSAwO1xuICAgIGxldCBzZWF0T2Zmc2V0WSA9IDI7XG4gICAgaWYgKChhY3Rvci5wb3NlID09PSAnc2VhdGVkJyB8fCBhY3Rvci5wb3NlID09PSAnbmFwJykgJiYgYWN0b3Iuc2VhdElkKSB7XG4gICAgICBzZWF0T2Zmc2V0WSA9IC0xMjtcbiAgICAgIHNlYXRPZmZzZXRYID0gYWN0b3IuZmFjaW5nID09PSAnc2UnID8gLTE0IDogMTQ7XG4gICAgfVxuXG4gICAgYWN0b3Iuc3ByaXRlLnNldFBvc2l0aW9uKGFjdG9yLndvcmxkWCArIHNlYXRPZmZzZXRYLCBhY3Rvci53b3JsZFkgKyBzZWF0T2Zmc2V0WSk7XG4gICAgY29uc3QgaXNBdFNlYXQgPSAoYWN0b3IucG9zZSA9PT0gJ3NlYXRlZCcgfHwgYWN0b3IucG9zZSA9PT0gJ25hcCcpICYmIEJvb2xlYW4oYWN0b3Iuc2VhdElkKTtcbiAgICBjb25zdCBkZXB0aCA9IChhY3Rvci5ncmlkWCArIGFjdG9yLmdyaWRZKSAqIDEwICsgKGlzQXRTZWF0ID8gNCA6IDUpO1xuICAgIGFjdG9yLnNwcml0ZS5zZXREZXB0aChkZXB0aCk7XG5cbiAgICBjb25zdCBsYWJlbFkgPVxuICAgICAgYWN0b3Iud29ybGRZIC0gKGFjdG9yLnBvc2UgPT09ICduYXAnID8gODYgOiBhY3Rvci5wb3NlID09PSAnc2VhdGVkJyA/IDk2IDogOTgpO1xuICAgIGFjdG9yLm5hbWVUZXh0LnNldFRleHQoYWN0b3IubmFtZSk7XG4gICAgYWN0b3IubmFtZVRleHQuc2V0UG9zaXRpb24oYWN0b3Iud29ybGRYICsgc2VhdE9mZnNldFgsIGxhYmVsWSk7XG5cbiAgICBjb25zdCBwYWRYID0gNztcbiAgICBjb25zdCB3ID0gTWF0aC5tYXgoMzYsIGFjdG9yLm5hbWVUZXh0LndpZHRoICsgcGFkWCAqIDIpO1xuICAgIGNvbnN0IGggPSAxODtcbiAgICBhY3Rvci5uYW1lQmcuY2xlYXIoKTtcbiAgICBhY3Rvci5uYW1lQmcuZmlsbFN0eWxlKGFjdG9yLmlkID09PSAncGxheWVyJyA/IDB4NGIzMTIxIDogMHgyMjJhMzgsIDAuOSk7XG4gICAgYWN0b3IubmFtZUJnLmxpbmVTdHlsZSgxLjUsIGFjdG9yLmlkID09PSAncGxheWVyJyA/IDB4ZmZjZjcwIDogMHgxYjE0MTAsIDEpO1xuICAgIGFjdG9yLm5hbWVCZy5maWxsUm91bmRlZFJlY3QoYWN0b3Iud29ybGRYICsgc2VhdE9mZnNldFggLSB3IC8gMiwgbGFiZWxZIC0gaCAvIDIsIHcsIGgsIDUpO1xuICAgIGFjdG9yLm5hbWVCZy5zdHJva2VSb3VuZGVkUmVjdChhY3Rvci53b3JsZFggKyBzZWF0T2Zmc2V0WCAtIHcgLyAyLCBsYWJlbFkgLSBoIC8gMiwgdywgaCwgNSk7XG5cbiAgICBpZiAoYWN0b3IucG9zZSA9PT0gJ25hcCcpIHtcbiAgICAgIGFjdG9yLm5hcFRleHQuc2V0UG9zaXRpb24oYWN0b3Iud29ybGRYICsgc2VhdE9mZnNldFggKyAxOCwgbGFiZWxZICsgMTQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2V0dXBDYW1lcmFBbmRJbnB1dCgpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICB0aGlzLmZpdENhbWVyYVRvVmlld3BvcnQodHJ1ZSk7XG5cbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCAoKSA9PiB7XG4gICAgICB0aGlzLmZpdENhbWVyYVRvVmlld3BvcnQoZmFsc2UpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbignd2hlZWwnLCAoX3A6IFBoYXNlci5JbnB1dC5Qb2ludGVyLCBfZ286IHVua25vd24sIF9keDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB7XG4gICAgICBjb25zdCBuZXh0ID0gUGhhc2VyLk1hdGguQ2xhbXAoY2FtLnpvb20gLSBkeSAqIDAuMDAxLCAwLjU1LCAyLjIpO1xuICAgICAgY2FtLnNldFpvb20obmV4dCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgY29uc3QgcDEgPSB0aGlzLmlucHV0LnBvaW50ZXIxO1xuICAgICAgY29uc3QgcDIgPSB0aGlzLmlucHV0LnBvaW50ZXIyO1xuICAgICAgaWYgKHAxLmlzRG93biAmJiBwMi5pc0Rvd24pIHtcbiAgICAgICAgdGhpcy5waW5jaFByZXZEaXN0ID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2VlbihwMS54LCBwMS55LCBwMi54LCBwMi55KTtcbiAgICAgICAgdGhpcy5pc0RyYWdnaW5nID0gZmFsc2U7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgdGhpcy5pc0RyYWdnaW5nID0gdHJ1ZTtcbiAgICAgIHRoaXMuZHJhZ01vdmVkRGlzdCA9IDA7XG4gICAgICB0aGlzLmRyYWdTdGFydFggPSBwb2ludGVyLng7XG4gICAgICB0aGlzLmRyYWdTdGFydFkgPSBwb2ludGVyLnk7XG4gICAgICB0aGlzLmNhbVN0YXJ0U2Nyb2xsWCA9IGNhbS5zY3JvbGxYO1xuICAgICAgdGhpcy5jYW1TdGFydFNjcm9sbFkgPSBjYW0uc2Nyb2xsWTtcbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJtb3ZlJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBjb25zdCBwMSA9IHRoaXMuaW5wdXQucG9pbnRlcjE7XG4gICAgICBjb25zdCBwMiA9IHRoaXMuaW5wdXQucG9pbnRlcjI7XG4gICAgICBpZiAocDEuaXNEb3duICYmIHAyLmlzRG93bikge1xuICAgICAgICBjb25zdCBkaXN0ID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2VlbihwMS54LCBwMS55LCBwMi54LCBwMi55KTtcbiAgICAgICAgaWYgKHRoaXMucGluY2hQcmV2RGlzdCA+IDApIHtcbiAgICAgICAgICBjb25zdCBkZWx0YSA9IChkaXN0IC0gdGhpcy5waW5jaFByZXZEaXN0KSAqIDAuMDA0O1xuICAgICAgICAgIGNhbS5zZXRab29tKFBoYXNlci5NYXRoLkNsYW1wKGNhbS56b29tICsgZGVsdGEsIDAuNTUsIDIuMikpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMucGluY2hQcmV2RGlzdCA9IGRpc3Q7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgaWYgKHRoaXMuaXNEcmFnZ2luZyAmJiBwb2ludGVyLmlzRG93bikge1xuICAgICAgICBjb25zdCBkeCA9IHBvaW50ZXIueCAtIHRoaXMuZHJhZ1N0YXJ0WDtcbiAgICAgICAgY29uc3QgZHkgPSBwb2ludGVyLnkgLSB0aGlzLmRyYWdTdGFydFk7XG4gICAgICAgIHRoaXMuZHJhZ01vdmVkRGlzdCA9IE1hdGgubWF4KHRoaXMuZHJhZ01vdmVkRGlzdCwgTWF0aC5oeXBvdChkeCwgZHkpKTtcbiAgICAgICAgaWYgKHRoaXMuZHJhZ01vdmVkRGlzdCA+IDYpIHtcbiAgICAgICAgICBjYW0ucGFuRWZmZWN0Py5yZXNldD8uKCk7XG4gICAgICAgICAgY2FtLnNjcm9sbFggPSB0aGlzLmNhbVN0YXJ0U2Nyb2xsWCAtIGR4IC8gY2FtLnpvb207XG4gICAgICAgICAgY2FtLnNjcm9sbFkgPSB0aGlzLmNhbVN0YXJ0U2Nyb2xsWSAtIGR5IC8gY2FtLnpvb207XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gSG92ZXIgdGlsZSBwcmV2aWV3XG4gICAgICBjb25zdCB3b3JsZFB0ID0gY2FtLmdldFdvcmxkUG9pbnQocG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgY29uc3QgZyA9IGlzb1RvR3JpZCh3b3JsZFB0LngsIHdvcmxkUHQueSk7XG4gICAgICB0aGlzLmRyYXdIb3ZlclRpbGUoZy5neCwgZy5neSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVydXAnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIsIGN1cnJlbnRseU92ZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5HYW1lT2JqZWN0W10pID0+IHtcbiAgICAgIHRoaXMucGluY2hQcmV2RGlzdCA9IDA7XG4gICAgICBjb25zdCB3YXNUYXAgPSB0aGlzLmlzRHJhZ2dpbmcgJiYgdGhpcy5kcmFnTW92ZWREaXN0IDw9IDg7XG4gICAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcblxuICAgICAgaWYgKCF3YXNUYXApIHJldHVybjtcbiAgICAgIGlmICghdGhpcy5jYWxsYmFja3MuY2FuSW50ZXJhY3RXb3JsZCgpKSByZXR1cm47XG4gICAgICAvLyBJZiBwb2ludGVyIHdhcyBvdmVyIGFuIGludGVyYWN0aXZlIHNlYXQvZGVzay9ub3RlLCBpdHMgb3duIGhhbmRsZXIgcnVuc1xuICAgICAgaWYgKGN1cnJlbnRseU92ZXIgJiYgY3VycmVudGx5T3Zlci5sZW5ndGggPiAwKSByZXR1cm47XG5cbiAgICAgIGNvbnN0IHdvcmxkUHQgPSBjYW0uZ2V0V29ybGRQb2ludChwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICBjb25zdCB7IGd4LCBneSB9ID0gaXNvVG9HcmlkKHdvcmxkUHQueCwgd29ybGRQdC55KTtcbiAgICAgIHRoaXMuaGFuZGxlRmxvb3JDbGljayhneCwgZ3kpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3SG92ZXJUaWxlKGd4OiBudW1iZXIsIGd5OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmhvdmVyRGlhbW9uZC5jbGVhcigpO1xuICAgIGlmICghdGhpcy5wYXRoZmluZGVyLmlzRmxvb3JXYWxrYWJsZShneCwgZ3kpKSByZXR1cm47XG4gICAgY29uc3QgYyA9IGdyaWRUb0lzbyhneCwgZ3kpO1xuICAgIHRoaXMuaG92ZXJEaWFtb25kLmxpbmVTdHlsZSgxLjUsIDB4ZmZjZjcwLCAwLjQ1KTtcbiAgICB0aGlzLmhvdmVyRGlhbW9uZC5maWxsU3R5bGUoMHhmZmNmNzAsIDAuMTIpO1xuICAgIHRoaXMuaG92ZXJEaWFtb25kLmJlZ2luUGF0aCgpO1xuICAgIHRoaXMuaG92ZXJEaWFtb25kLm1vdmVUbyhjLngsIGMueSAtIFRJTEVfSCAqIDAuNSk7XG4gICAgdGhpcy5ob3ZlckRpYW1vbmQubGluZVRvKGMueCArIFRJTEVfVyAqIDAuNSwgYy55KTtcbiAgICB0aGlzLmhvdmVyRGlhbW9uZC5saW5lVG8oYy54LCBjLnkgKyBUSUxFX0ggKiAwLjUpO1xuICAgIHRoaXMuaG92ZXJEaWFtb25kLmxpbmVUbyhjLnggLSBUSUxFX1cgKiAwLjUsIGMueSk7XG4gICAgdGhpcy5ob3ZlckRpYW1vbmQuY2xvc2VQYXRoKCk7XG4gICAgdGhpcy5ob3ZlckRpYW1vbmQuZmlsbFBhdGgoKTtcbiAgICB0aGlzLmhvdmVyRGlhbW9uZC5zdHJva2VQYXRoKCk7XG4gIH1cblxuICBwcml2YXRlIGZpdENhbWVyYVRvVmlld3BvcnQocmVzZXRQb3NpdGlvbjogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICBjb25zdCByb29tVyA9IEdSSURfU0laRSAqIFRJTEVfVztcbiAgICBjb25zdCByb29tSCA9IEdSSURfU0laRSAqIFRJTEVfSCArIDE0MDtcbiAgICBjb25zdCBmaXQgPSBNYXRoLm1pbih3IC8gcm9vbVcsIGggLyByb29tSCkgKiAxLjE4O1xuICAgIHRoaXMuZGVmYXVsdFpvb20gPSBQaGFzZXIuTWF0aC5DbGFtcChmaXQsIDAuNjUsIDEuNDUpO1xuICAgIGlmIChyZXNldFBvc2l0aW9uKSB7XG4gICAgICBjYW0uc2V0Wm9vbSh0aGlzLmRlZmF1bHRab29tKTtcbiAgICAgIGNhbS5jZW50ZXJPbih0aGlzLnJvb21DZW50ZXJYLCB0aGlzLnJvb21DZW50ZXJZKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgem9vbUJ5KGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBjYW0uc2V0Wm9vbShQaGFzZXIuTWF0aC5DbGFtcChjYW0uem9vbSArIGRlbHRhLCAwLjU1LCAyLjIpKTtcbiAgfVxuXG4gIHB1YmxpYyByZXNldENhbWVyYSgpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBjYW0ucGFuRWZmZWN0Py5yZXNldD8uKCk7XG4gICAgdGhpcy5maXRDYW1lcmFUb1ZpZXdwb3J0KHRydWUpO1xuICAgIGNhbS5jZW50ZXJPbih0aGlzLnJvb21DZW50ZXJYLCB0aGlzLnJvb21DZW50ZXJZKTtcbiAgfVxuXG4gIHB1YmxpYyBmb2N1c09uU2VhdChzZWF0SWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHNlYXQgPSBnZXRTZWF0QnlJZChzZWF0SWQpO1xuICAgIGlmICghc2VhdCkgcmV0dXJuO1xuICAgIGNvbnN0IHBvcyA9IGdyaWRUb0lzbyhzZWF0LmRlc2tHcmlkWCwgc2VhdC5kZXNrR3JpZFkpO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnBhbihwb3MueCwgcG9zLnkgLSAyMCwgMzIwLCAnU2luZS5lYXNlT3V0Jyk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUZsb29yQ2xpY2soZ3g6IG51bWJlciwgZ3k6IG51bWJlcik6IHZvaWQge1xuICAgIC8vIENoZWNrIGlmIHVzZXIgdGFwcGVkIGEgc2VhdCB0aWxlIGRpcmVjdGx5XG4gICAgY29uc3Qgc2VhdEF0VGlsZSA9IFNFQVRTLmZpbmQoKHMpID0+IHMuc2VhdEdyaWRYID09PSBneCAmJiBzLnNlYXRHcmlkWSA9PT0gZ3kpO1xuICAgIGlmIChzZWF0QXRUaWxlKSB7XG4gICAgICB0aGlzLmhhbmRsZVNlYXRPckJvb3RoQ2xpY2soc2VhdEF0VGlsZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLnBhdGhmaW5kZXIuaXNGbG9vcldhbGthYmxlKGd4LCBneSkpIHJldHVybjtcblxuICAgIGNvbnN0IHBhdGggPSB0aGlzLnBhdGhmaW5kZXIuZmluZFBhdGgoXG4gICAgICB7IGd4OiBNYXRoLnJvdW5kKHRoaXMucGxheWVyQWN0b3IuZ3JpZFgpLCBneTogTWF0aC5yb3VuZCh0aGlzLnBsYXllckFjdG9yLmdyaWRZKSB9LFxuICAgICAgeyBneCwgZ3kgfSxcbiAgICAgIHRydWUsXG4gICAgICBmYWxzZVxuICAgICk7XG4gICAgaWYgKHBhdGgubGVuZ3RoID09PSAwKSByZXR1cm47XG5cbiAgICB0aGlzLnBsYXllckFjdG9yLnNlYXRJZCA9IG51bGw7XG4gICAgdGhpcy5wbGF5ZXJBY3Rvci50YXJnZXRTZWF0ID0gbnVsbDtcbiAgICB0aGlzLnBsYXllckFjdG9yLnBhdGggPSBwYXRoO1xuICAgIHRoaXMucGxheWVyQWN0b3IucG9zZSA9ICd3YWxraW5nJztcbiAgICB0aGlzLmRyYXdQYXRoRG90cyhwYXRoKTtcbiAgICB0aGlzLmFwcGx5QWN0b3JWaXN1YWxzKHRoaXMucGxheWVyQWN0b3IpO1xuICAgIHRoaXMuY2FsbGJhY2tzLm9uRmxvb3JXYWxrU3RhcnRlZCgpO1xuICAgIHRoaXMucmVmcmVzaFNlYXRWaXN1YWxzKCk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVNlYXRPckJvb3RoQ2xpY2soc2VhdDogU2VhdERlZik6IHZvaWQge1xuICAgIGNvbnN0IG9jY3VwYW50ID0gdGhpcy5nZXRTZWF0T2NjdXBhbnQoc2VhdC5pZCk7XG5cbiAgICBpZiAoc2VhdC5raW5kID09PSAnYm9vdGgnKSB7XG4gICAgICBpZiAob2NjdXBhbnQgJiYgb2NjdXBhbnQuaWQgIT09ICdwbGF5ZXInKSB7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uUHJpdmF0ZUJvb3RoQmxvY2tlZD8uKHNlYXQsICdvY2N1cGllZCcpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoIXRoaXMuaXNQbGF5ZXJCb290aE93bmVyKHNlYXQuaWQpKSB7XG4gICAgICAgIGNvbnN0IGhhc093bkJvb3RoID0gQm9vbGVhbih0aGlzLmdldEFjdGl2ZVBsYXllclJlbnRlZEJvb3RoSWQoKSk7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uUHJpdmF0ZUJvb3RoQmxvY2tlZD8uKFxuICAgICAgICAgIHNlYXQsXG4gICAgICAgICAgaGFzT3duQm9vdGggPyAnYWxyZWFkeV9yZW50ZWRfb3RoZXInIDogJ3VucmVudGVkJ1xuICAgICAgICApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICAvLyBQbGF5ZXIgaGFzIGFuIGFjdGl2ZSByZW50YWwgb24gdGhpcyBib290aCAtPiBjYW4gbGVhdmUgYW5kIHJldHVybiBhbnl0aW1lIVxuICAgICAgdGhpcy53YWxrUGxheWVyVG9TZWF0KHNlYXQpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TZWF0VGFwcGVkKHNlYXQpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFNoYXJlZCBvcGVuIGRlc2tzIHJlbWFpbiBmcmVlIGZvciBhbnlvbmUgdG8gc2l0IGluXG4gICAgaWYgKG9jY3VwYW50ICYmIG9jY3VwYW50LmlkICE9PSAncGxheWVyJykge1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TZWF0T2NjdXBpZWRUYXAoc2VhdCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy53YWxrUGxheWVyVG9TZWF0KHNlYXQpO1xuICAgIHRoaXMuY2FsbGJhY2tzLm9uU2VhdFRhcHBlZChzZWF0KTtcbiAgfVxuXG4gIHB1YmxpYyB3YWxrUGxheWVyVG9TZWF0KHNlYXQ6IFNlYXREZWYpOiB2b2lkIHtcbiAgICAvLyBEZWZlbnNlLWluLWRlcHRoIGd1YXJkOiBuZXZlciBzaXQgaW4gYW5vdGhlciB1c2VyJ3Mgc2VhdCBvciBhbiB1bnJlbnRlZCBwcml2YXRlIGJvb3RoXG4gICAgY29uc3Qgb2NjID0gdGhpcy5nZXRTZWF0T2NjdXBhbnQoc2VhdC5pZCk7XG4gICAgaWYgKG9jYyAmJiBvY2MuaWQgIT09ICdwbGF5ZXInKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChzZWF0LmtpbmQgPT09ICdib290aCcgJiYgIXRoaXMuaXNQbGF5ZXJCb290aE93bmVyKHNlYXQuaWQpKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgc3RhcnRYID0gTWF0aC5yb3VuZCh0aGlzLnBsYXllckFjdG9yLmdyaWRYKTtcbiAgICBjb25zdCBzdGFydFkgPSBNYXRoLnJvdW5kKHRoaXMucGxheWVyQWN0b3IuZ3JpZFkpO1xuXG4gICAgLy8gQWxyZWFkeSBhdCB0aGlzIHNlYXRcbiAgICBpZiAoc3RhcnRYID09PSBzZWF0LnNlYXRHcmlkWCAmJiBzdGFydFkgPT09IHNlYXQuc2VhdEdyaWRZICYmIHRoaXMucGxheWVyQWN0b3IucG9zZSAhPT0gJ3dhbGtpbmcnKSB7XG4gICAgICB0aGlzLnBsYXllckFjdG9yLnNlYXRJZCA9IHNlYXQuaWQ7XG4gICAgICB0aGlzLnBsYXllckFjdG9yLmZhY2luZyA9IHNlYXQuZmFjaW5nO1xuICAgICAgdGhpcy5wbGF5ZXJBY3Rvci5wb3NlID0gJ3NlYXRlZCc7XG4gICAgICB0aGlzLnBsYXllckFjdG9yLnRhcmdldFNlYXQgPSBudWxsO1xuICAgICAgdGhpcy5wbGF5ZXJBY3Rvci5wYXRoID0gW107XG4gICAgICB0aGlzLmNsZWFyUGF0aERvdHMoKTtcbiAgICAgIHRoaXMuYXBwbHlBY3RvclZpc3VhbHModGhpcy5wbGF5ZXJBY3Rvcik7XG4gICAgICB0aGlzLnJlZnJlc2hTZWF0VmlzdWFscygpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25QbGF5ZXJBcnJpdmVkQXRTZWF0KHNlYXQpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHBhdGggPSB0aGlzLnBhdGhmaW5kZXIuZmluZFBhdGgoXG4gICAgICB7IGd4OiBzdGFydFgsIGd5OiBzdGFydFkgfSxcbiAgICAgIHsgZ3g6IHNlYXQuc2VhdEdyaWRYLCBneTogc2VhdC5zZWF0R3JpZFkgfSxcbiAgICAgIHRydWUsXG4gICAgICB0cnVlXG4gICAgKTtcblxuICAgIGlmIChwYXRoLmxlbmd0aCA9PT0gMCkge1xuICAgICAgLy8gRmFsbGJhY2s6IHNuYXAgaWYgYWRqYWNlbnQvYmxvY2tlZCBlZGdlXG4gICAgICBjb25zdCBwb3MgPSBncmlkVG9Jc28oc2VhdC5zZWF0R3JpZFgsIHNlYXQuc2VhdEdyaWRZKTtcbiAgICAgIHRoaXMucGxheWVyQWN0b3IuZ3JpZFggPSBzZWF0LnNlYXRHcmlkWDtcbiAgICAgIHRoaXMucGxheWVyQWN0b3IuZ3JpZFkgPSBzZWF0LnNlYXRHcmlkWTtcbiAgICAgIHRoaXMucGxheWVyQWN0b3Iud29ybGRYID0gcG9zLng7XG4gICAgICB0aGlzLnBsYXllckFjdG9yLndvcmxkWSA9IHBvcy55O1xuICAgICAgdGhpcy5wbGF5ZXJBY3Rvci5zZWF0SWQgPSBzZWF0LmlkO1xuICAgICAgdGhpcy5wbGF5ZXJBY3Rvci5mYWNpbmcgPSBzZWF0LmZhY2luZztcbiAgICAgIHRoaXMucGxheWVyQWN0b3IucG9zZSA9ICdzZWF0ZWQnO1xuICAgICAgdGhpcy5hcHBseUFjdG9yVmlzdWFscyh0aGlzLnBsYXllckFjdG9yKTtcbiAgICAgIHRoaXMucmVmcmVzaFNlYXRWaXN1YWxzKCk7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblBsYXllckFycml2ZWRBdFNlYXQoc2VhdCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMucGxheWVyQWN0b3Iuc2VhdElkICYmIHRoaXMucGxheWVyQWN0b3Iuc2VhdElkICE9PSBzZWF0LmlkKSB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vbkZsb29yV2Fsa1N0YXJ0ZWQoKTtcbiAgICB9XG5cbiAgICB0aGlzLnBsYXllckFjdG9yLnNlYXRJZCA9IG51bGw7XG4gICAgdGhpcy5wbGF5ZXJBY3Rvci50YXJnZXRTZWF0ID0gc2VhdDtcbiAgICB0aGlzLnBsYXllckFjdG9yLnBhdGggPSBwYXRoO1xuICAgIHRoaXMucGxheWVyQWN0b3IucG9zZSA9ICd3YWxraW5nJztcbiAgICB0aGlzLmRyYXdQYXRoRG90cyhwYXRoKTtcbiAgICB0aGlzLmFwcGx5QWN0b3JWaXN1YWxzKHRoaXMucGxheWVyQWN0b3IpO1xuICAgIHRoaXMucmVmcmVzaFNlYXRWaXN1YWxzKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0UGxheWVyUG9zZShwb3NlOiBBdmF0YXJQb3NlLCBzZWF0SWQ6IHN0cmluZyB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLnBsYXllckFjdG9yLnBvc2UgPSBwb3NlO1xuICAgIHRoaXMucGxheWVyQWN0b3Iuc2VhdElkID0gc2VhdElkO1xuICAgIGlmIChzZWF0SWQpIHtcbiAgICAgIGNvbnN0IHNlYXQgPSBnZXRTZWF0QnlJZChzZWF0SWQpO1xuICAgICAgaWYgKHNlYXQpIHtcbiAgICAgICAgY29uc3QgcG9zID0gZ3JpZFRvSXNvKHNlYXQuc2VhdEdyaWRYLCBzZWF0LnNlYXRHcmlkWSk7XG4gICAgICAgIHRoaXMucGxheWVyQWN0b3IuZ3JpZFggPSBzZWF0LnNlYXRHcmlkWDtcbiAgICAgICAgdGhpcy5wbGF5ZXJBY3Rvci5ncmlkWSA9IHNlYXQuc2VhdEdyaWRZO1xuICAgICAgICB0aGlzLnBsYXllckFjdG9yLndvcmxkWCA9IHBvcy54O1xuICAgICAgICB0aGlzLnBsYXllckFjdG9yLndvcmxkWSA9IHBvcy55O1xuICAgICAgICB0aGlzLnBsYXllckFjdG9yLmZhY2luZyA9IHNlYXQuZmFjaW5nO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLnBsYXllckFjdG9yLnBhdGggPSBbXTtcbiAgICB0aGlzLnBsYXllckFjdG9yLnRhcmdldFNlYXQgPSBudWxsO1xuICAgIHRoaXMuY2xlYXJQYXRoRG90cygpO1xuICAgIHRoaXMuYXBwbHlBY3RvclZpc3VhbHModGhpcy5wbGF5ZXJBY3Rvcik7XG4gICAgdGhpcy5yZWZyZXNoU2VhdFZpc3VhbHMoKTtcbiAgfVxuXG4gIHB1YmxpYyBzeW5jUGxheWVyUHJvZmlsZShuaWNrbmFtZTogc3RyaW5nLCBnZW5kZXI6IEdlbmRlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5wbGF5ZXJBY3RvcikgcmV0dXJuO1xuICAgIHRoaXMucGxheWVyQWN0b3IubmFtZSA9IG5pY2tuYW1lO1xuICAgIHRoaXMucGxheWVyQWN0b3IuZ2VuZGVyID0gZ2VuZGVyO1xuICAgIHRoaXMuYXBwbHlBY3RvclZpc3VhbHModGhpcy5wbGF5ZXJBY3Rvcik7XG4gIH1cblxuICBwdWJsaWMgc3luY0xhbmd1YWdlKCk6IHZvaWQge1xuICAgIGNvbnN0IGxhbmcgPSB0aGlzLmNhbGxiYWNrcy5nZXRMYW5nKCk7XG4gICAgZm9yIChjb25zdCBkZW1vIG9mIHRoaXMuZGVtb0FjdG9ycykge1xuICAgICAgY29uc3QgY2ZnID0gREVNT19DSEFSQUNURVJTLmZpbmQoKGMpID0+IGMuaWQgPT09IGRlbW8uaWQpO1xuICAgICAgaWYgKGNmZykge1xuICAgICAgICBkZW1vLm5hbWUgPSBsYW5nID09PSAna28nID8gY2ZnLm5hbWVLbyA6IGNmZy5uYW1lRW47XG4gICAgICAgIHRoaXMuYXBwbHlBY3RvclZpc3VhbHMoZGVtbyk7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMucmVmcmVzaFNlYXRWaXN1YWxzKCk7XG4gIH1cblxuICBwdWJsaWMgZXZpY3REZW1vRnJvbVNlYXQoc2VhdElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGRlbW8gb2YgdGhpcy5kZW1vQWN0b3JzKSB7XG4gICAgICBpZiAoZGVtby5ob21lU2VhdElkID09PSBzZWF0SWQpIHtcbiAgICAgICAgY29uc3QgZmFsbGJhY2sgPSB0aGlzLmZpbmRBdmFpbGFibGVEZW1vU2VhdChzZWF0SWQpO1xuICAgICAgICBpZiAoZmFsbGJhY2spIHtcbiAgICAgICAgICBkZW1vLmhvbWVTZWF0SWQgPSBmYWxsYmFjay5pZDtcbiAgICAgICAgICBpZiAoZGVtby5zZWF0SWQgPT09IHNlYXRJZCkge1xuICAgICAgICAgICAgY29uc3QgcG9zID0gZ3JpZFRvSXNvKGZhbGxiYWNrLnNlYXRHcmlkWCwgZmFsbGJhY2suc2VhdEdyaWRZKTtcbiAgICAgICAgICAgIGRlbW8uc2VhdElkID0gZmFsbGJhY2suaWQ7XG4gICAgICAgICAgICBkZW1vLmdyaWRYID0gZmFsbGJhY2suc2VhdEdyaWRYO1xuICAgICAgICAgICAgZGVtby5ncmlkWSA9IGZhbGxiYWNrLnNlYXRHcmlkWTtcbiAgICAgICAgICAgIGRlbW8ud29ybGRYID0gcG9zLng7XG4gICAgICAgICAgICBkZW1vLndvcmxkWSA9IHBvcy55O1xuICAgICAgICAgICAgZGVtby5mYWNpbmcgPSBmYWxsYmFjay5mYWNpbmc7XG4gICAgICAgICAgICBkZW1vLnBhdGggPSBbXTtcbiAgICAgICAgICAgIGRlbW8udGFyZ2V0U2VhdCA9IG51bGw7XG4gICAgICAgICAgICB0aGlzLmFwcGx5QWN0b3JWaXN1YWxzKGRlbW8pO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLnJlZnJlc2hTZWF0VmlzdWFscygpO1xuICB9XG5cbiAgcHVibGljIGdldFBsYXllclN0YXRlKCk6IHsgcG9zZTogQXZhdGFyUG9zZTsgZ3JpZFg6IG51bWJlcjsgZ3JpZFk6IG51bWJlcjsgc2VhdElkOiBzdHJpbmcgfCBudWxsIH0ge1xuICAgIGlmICghdGhpcy5wbGF5ZXJBY3Rvcikge1xuICAgICAgcmV0dXJuIHsgcG9zZTogJ3NlYXRlZCcsIGdyaWRYOiA2LCBncmlkWTogNiwgc2VhdElkOiAnTzEnIH07XG4gICAgfVxuICAgIHJldHVybiB7XG4gICAgICBwb3NlOiB0aGlzLnBsYXllckFjdG9yLnBvc2UsXG4gICAgICBncmlkWDogTnVtYmVyKHRoaXMucGxheWVyQWN0b3IuZ3JpZFgudG9GaXhlZCgyKSksXG4gICAgICBncmlkWTogTnVtYmVyKHRoaXMucGxheWVyQWN0b3IuZ3JpZFkudG9GaXhlZCgyKSksXG4gICAgICBzZWF0SWQ6IHRoaXMucGxheWVyQWN0b3Iuc2VhdElkLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgZ2V0RGVtb1N1bW1hcnkoKTogQXJyYXk8eyBpZDogc3RyaW5nOyBuYW1lOiBzdHJpbmc7IHBvc2U6IEF2YXRhclBvc2U7IHNlYXRJZDogc3RyaW5nIH0+IHtcbiAgICByZXR1cm4gdGhpcy5kZW1vQWN0b3JzLm1hcCgoZCkgPT4gKHtcbiAgICAgIGlkOiBkLmlkLFxuICAgICAgbmFtZTogZC5uYW1lLFxuICAgICAgcG9zZTogZC5wb3NlLFxuICAgICAgc2VhdElkOiBkLmhvbWVTZWF0SWQsXG4gICAgfSkpO1xuICB9XG5cbiAgcHVibGljIGdldFNlYXRPY2N1cGFudChzZWF0SWQ6IHN0cmluZyk6IHsgaWQ6IHN0cmluZzsgbmFtZTogc3RyaW5nOyBwb3NlOiBBdmF0YXJQb3NlIH0gfCBudWxsIHtcbiAgICBpZiAodGhpcy5wbGF5ZXJBY3RvciAmJiB0aGlzLnBsYXllckFjdG9yLnNlYXRJZCA9PT0gc2VhdElkKSB7XG4gICAgICByZXR1cm4geyBpZDogJ3BsYXllcicsIG5hbWU6IHRoaXMucGxheWVyQWN0b3IubmFtZSwgcG9zZTogdGhpcy5wbGF5ZXJBY3Rvci5wb3NlIH07XG4gICAgfVxuICAgIGNvbnN0IGRlbW8gPSB0aGlzLmRlbW9BY3RvcnMuZmluZCgoZCkgPT4gZC5ob21lU2VhdElkID09PSBzZWF0SWQpO1xuICAgIGlmIChkZW1vKSB7XG4gICAgICByZXR1cm4geyBpZDogZGVtby5pZCwgbmFtZTogZGVtby5uYW1lLCBwb3NlOiBkZW1vLnBvc2UgfTtcbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBwdWJsaWMgcmVmcmVzaFNlYXRWaXN1YWxzKCk6IHZvaWQge1xuICAgIGNvbnN0IGxhbmcgPSB0aGlzLmNhbGxiYWNrcy5nZXRMYW5nKCk7XG4gICAgY29uc3Qgc3RyaW5ncyA9IHQobGFuZyk7XG4gICAgY29uc3Qgbm90ZXNCeVNlYXQgPSB0aGlzLmNhbGxiYWNrcy5nZXROb3Rlc0J5U2VhdCgpO1xuICAgIGNvbnN0IGFjdGl2ZU93bmVkQm9vdGggPSB0aGlzLmdldEFjdGl2ZVBsYXllclJlbnRlZEJvb3RoSWQoKTtcblxuICAgIGZvciAoY29uc3QgW3NlYXRJZCwgdmlzXSBvZiB0aGlzLnNlYXRWaXN1YWxzLmVudHJpZXMoKSkge1xuICAgICAgY29uc3Qgbm90ZXMgPSBub3Rlc0J5U2VhdFtzZWF0SWRdID8/IFtdO1xuICAgICAgdmlzLm5vdGVDbHVzdGVyLnNldFZpc2libGUobm90ZXMubGVuZ3RoID4gMCk7XG5cbiAgICAgIC8vIFNob3cgXCJcdUM3OTBcdUI5QUMgXHVCRTQ0XHVDNkMwXCIgLyBcIkF3YXlcIiBpZiBvY2N1cGFudCBpcyBhd2F5XG4gICAgICBjb25zdCBvY2MgPSB0aGlzLmdldFNlYXRPY2N1cGFudChzZWF0SWQpO1xuICAgICAgY29uc3QgaXNBd2F5ID0gQm9vbGVhbihvY2MgJiYgb2NjLnBvc2UgPT09ICdhd2F5Jyk7XG4gICAgICB2aXMuYXdheVRhZ0JnLmNsZWFyKCk7XG4gICAgICB2aXMuYXdheVRhZ1RleHQuc2V0VmlzaWJsZShpc0F3YXkpO1xuICAgICAgaWYgKGlzQXdheSkge1xuICAgICAgICB2aXMuYXdheVRhZ1RleHQuc2V0VGV4dChzdHJpbmdzLmF3YXkpO1xuICAgICAgICBjb25zdCBzZWF0UG9zID0gZ3JpZFRvSXNvKHZpcy5zZWF0LnNlYXRHcmlkWCwgdmlzLnNlYXQuc2VhdEdyaWRZKTtcbiAgICAgICAgY29uc3QgdyA9IHZpcy5hd2F5VGFnVGV4dC53aWR0aCArIDE0O1xuICAgICAgICBjb25zdCBoID0gMjA7XG4gICAgICAgIGNvbnN0IHR4ID0gc2VhdFBvcy54O1xuICAgICAgICBjb25zdCB0eSA9IHNlYXRQb3MueSAtIDQ4O1xuICAgICAgICB2aXMuYXdheVRhZ1RleHQuc2V0UG9zaXRpb24odHgsIHR5KTtcbiAgICAgICAgdmlzLmF3YXlUYWdCZy5maWxsU3R5bGUoMHgxZjE3MTIsIDAuOTIpO1xuICAgICAgICB2aXMuYXdheVRhZ0JnLmxpbmVTdHlsZSgxLjUsIDB4ZmZjZjcwLCAwLjkpO1xuICAgICAgICB2aXMuYXdheVRhZ0JnLmZpbGxSb3VuZGVkUmVjdCh0eCAtIHcgLyAyLCB0eSAtIGggLyAyLCB3LCBoLCA1KTtcbiAgICAgICAgdmlzLmF3YXlUYWdCZy5zdHJva2VSb3VuZGVkUmVjdCh0eCAtIHcgLyAyLCB0eSAtIGggLyAyLCB3LCBoLCA1KTtcbiAgICAgIH1cblxuICAgICAgLy8gSGlnaGxpZ2h0IHBsYXllcidzIGFjdGl2ZWx5IHJlbnRlZCBib290aFxuICAgICAgdmlzLm93bmVyUmluZy5jbGVhcigpO1xuICAgICAgaWYgKGFjdGl2ZU93bmVkQm9vdGggPT09IHNlYXRJZCkge1xuICAgICAgICBjb25zdCBjID0gZ3JpZFRvSXNvKHZpcy5zZWF0LnNlYXRHcmlkWCwgdmlzLnNlYXQuc2VhdEdyaWRZKTtcbiAgICAgICAgdmlzLm93bmVyUmluZy5saW5lU3R5bGUoMiwgMHhmZmNmNzAsIDAuODUpO1xuICAgICAgICB2aXMub3duZXJSaW5nLmJlZ2luUGF0aCgpO1xuICAgICAgICB2aXMub3duZXJSaW5nLm1vdmVUbyhjLngsIGMueSAtIFRJTEVfSCAqIDAuNDUpO1xuICAgICAgICB2aXMub3duZXJSaW5nLmxpbmVUbyhjLnggKyBUSUxFX1cgKiAwLjQ1LCBjLnkpO1xuICAgICAgICB2aXMub3duZXJSaW5nLmxpbmVUbyhjLngsIGMueSArIFRJTEVfSCAqIDAuNDUpO1xuICAgICAgICB2aXMub3duZXJSaW5nLmxpbmVUbyhjLnggLSBUSUxFX1cgKiAwLjQ1LCBjLnkpO1xuICAgICAgICB2aXMub3duZXJSaW5nLmNsb3NlUGF0aCgpO1xuICAgICAgICB2aXMub3duZXJSaW5nLnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdQYXRoRG90cyhwYXRoOiBHcmlkUG9pbnRbXSk6IHZvaWQge1xuICAgIHRoaXMuY2xlYXJQYXRoRG90cygpO1xuICAgIGZvciAoY29uc3QgcHQgb2YgcGF0aCkge1xuICAgICAgY29uc3QgYyA9IGdyaWRUb0lzbyhwdC5neCwgcHQuZ3kpO1xuICAgICAgY29uc3QgZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNCk7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmY2Y3MCwgMC42NSk7XG4gICAgICBnLmZpbGxDaXJjbGUoYy54LCBjLnksIDMuNSk7XG4gICAgICB0aGlzLnBhdGhEb3RzLnB1c2goZyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjbGVhclBhdGhEb3RzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgZCBvZiB0aGlzLnBhdGhEb3RzKSBkLmRlc3Ryb3koKTtcbiAgICB0aGlzLnBhdGhEb3RzID0gW107XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGRlbHRhIC8gMTAwMCk7XG4gIH1cblxuICBwdWJsaWMgc3RlcFNpbXVsYXRpb24oZHRTZWM6IG51bWJlcik6IHZvaWQge1xuICAgIGlmIChkdFNlYyA8PSAwKSByZXR1cm47XG5cbiAgICAvLyBTdGVwIHBsYXllciB3YWxraW5nXG4gICAgdGhpcy5zdGVwQWN0b3JXYWxrKHRoaXMucGxheWVyQWN0b3IsIGR0U2VjLCB0cnVlKTtcblxuICAgIC8vIFN0ZXAgZGVtbyBjaGFyYWN0ZXJzXG4gICAgZm9yIChjb25zdCBkZW1vIG9mIHRoaXMuZGVtb0FjdG9ycykge1xuICAgICAgaWYgKGRlbW8ucG9zZSA9PT0gJ3dhbGtpbmcnKSB7XG4gICAgICAgIHRoaXMuc3RlcEFjdG9yV2FsayhkZW1vLCBkdFNlYywgZmFsc2UpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgZGVtby5zdGF0ZVRpbWVyIC09IGR0U2VjO1xuICAgICAgaWYgKGRlbW8uc3RhdGVUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuYWR2YW5jZURlbW9CZWhhdmlvcihkZW1vKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN0ZXBBY3RvcldhbGsoYWN0b3I6IEFjdG9yRW50aXR5LCBkdFNlYzogbnVtYmVyLCBpc1BsYXllcjogYm9vbGVhbik6IHZvaWQge1xuICAgIGlmIChhY3Rvci5wb3NlICE9PSAnd2Fsa2luZycgfHwgYWN0b3IucGF0aC5sZW5ndGggPT09IDApIHJldHVybjtcblxuICAgIGNvbnN0IG5leHRUaWxlID0gYWN0b3IucGF0aFswXTtcbiAgICBjb25zdCB0YXJnZXRJc28gPSBncmlkVG9Jc28obmV4dFRpbGUuZ3gsIG5leHRUaWxlLmd5KTtcbiAgICBjb25zdCBkeCA9IHRhcmdldElzby54IC0gYWN0b3Iud29ybGRYO1xuICAgIGNvbnN0IGR5ID0gdGFyZ2V0SXNvLnkgLSBhY3Rvci53b3JsZFk7XG4gICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICBjb25zdCBzcGVlZFB4ID0gMTE1O1xuICAgIGNvbnN0IHN0ZXAgPSBzcGVlZFB4ICogZHRTZWM7XG5cbiAgICBpZiAoTWF0aC5hYnMoZHgpID4gMSkge1xuICAgICAgYWN0b3IuZmFjaW5nID0gZHggPiAwID8gJ3NlJyA6ICdzdyc7XG4gICAgfVxuXG4gICAgaWYgKGlzUGxheWVyKSB7XG4gICAgICBhY3Rvci5mb290c3RlcEFjY3VtICs9IGR0U2VjO1xuICAgICAgaWYgKGFjdG9yLmZvb3RzdGVwQWNjdW0gPj0gMC4zNikge1xuICAgICAgICBhY3Rvci5mb290c3RlcEFjY3VtID0gMDtcbiAgICAgICAgdGhpcy5jYWxsYmFja3Mub25Gb290c3RlcCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChkaXN0IDw9IHN0ZXApIHtcbiAgICAgIGFjdG9yLndvcmxkWCA9IHRhcmdldElzby54O1xuICAgICAgYWN0b3Iud29ybGRZID0gdGFyZ2V0SXNvLnk7XG4gICAgICBhY3Rvci5ncmlkWCA9IG5leHRUaWxlLmd4O1xuICAgICAgYWN0b3IuZ3JpZFkgPSBuZXh0VGlsZS5neTtcbiAgICAgIGFjdG9yLnBhdGguc2hpZnQoKTtcbiAgICAgIGlmIChpc1BsYXllciAmJiB0aGlzLnBhdGhEb3RzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgY29uc3QgZG90ID0gdGhpcy5wYXRoRG90cy5zaGlmdCgpO1xuICAgICAgICBkb3Q/LmRlc3Ryb3koKTtcbiAgICAgIH1cblxuICAgICAgaWYgKGFjdG9yLnBhdGgubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIGlmIChhY3Rvci50YXJnZXRTZWF0KSB7XG4gICAgICAgICAgY29uc3Qgc2VhdCA9IGFjdG9yLnRhcmdldFNlYXQ7XG4gICAgICAgICAgYWN0b3IudGFyZ2V0U2VhdCA9IG51bGw7XG4gICAgICAgICAgYWN0b3Iuc2VhdElkID0gc2VhdC5pZDtcbiAgICAgICAgICBhY3Rvci5mYWNpbmcgPSBzZWF0LmZhY2luZztcbiAgICAgICAgICBhY3Rvci5wb3NlID0gJ3NlYXRlZCc7XG4gICAgICAgICAgdGhpcy5hcHBseUFjdG9yVmlzdWFscyhhY3Rvcik7XG4gICAgICAgICAgaWYgKGlzUGxheWVyKSB7XG4gICAgICAgICAgICB0aGlzLmNsZWFyUGF0aERvdHMoKTtcbiAgICAgICAgICAgIHRoaXMucmVmcmVzaFNlYXRWaXN1YWxzKCk7XG4gICAgICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblBsYXllckFycml2ZWRBdFNlYXQoc2VhdCk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKCFpc1BsYXllciAmJiAoYWN0b3IgYXMgRGVtb1J1bnRpbWUpLmF3YXlHb2luZ1RvU2VhdCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAvLyBEZW1vIHJlYWNoZWQgZG9vci9jb29sZXIgLT4gdHJhbnNpdGlvbiB0byBhd2F5XG4gICAgICAgICAgYWN0b3IucG9zZSA9ICdhd2F5JztcbiAgICAgICAgICB0aGlzLmFwcGx5QWN0b3JWaXN1YWxzKGFjdG9yKTtcbiAgICAgICAgICB0aGlzLnJlZnJlc2hTZWF0VmlzdWFscygpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGFjdG9yLnBvc2UgPSAnc3RhbmRpbmcnO1xuICAgICAgICAgIHRoaXMuYXBwbHlBY3RvclZpc3VhbHMoYWN0b3IpO1xuICAgICAgICAgIGlmIChpc1BsYXllcikgdGhpcy5jbGVhclBhdGhEb3RzKCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBhY3Rvci53b3JsZFggKz0gKGR4IC8gZGlzdCkgKiBzdGVwO1xuICAgICAgYWN0b3Iud29ybGRZICs9IChkeSAvIGRpc3QpICogc3RlcDtcbiAgICAgIGNvbnN0IGcgPSBpc29Ub0dyaWQoYWN0b3Iud29ybGRYLCBhY3Rvci53b3JsZFkpO1xuICAgICAgYWN0b3IuZ3JpZFggPSBnLmd4O1xuICAgICAgYWN0b3IuZ3JpZFkgPSBnLmd5O1xuICAgIH1cblxuICAgIHRoaXMuYXBwbHlBY3RvclZpc3VhbHMoYWN0b3IpO1xuICB9XG5cbiAgcHJpdmF0ZSBhZHZhbmNlRGVtb0JlaGF2aW9yKGRlbW86IERlbW9SdW50aW1lKTogdm9pZCB7XG4gICAgY29uc3QgaG9tZVNlYXQgPSBnZXRTZWF0QnlJZChkZW1vLmhvbWVTZWF0SWQpO1xuICAgIGlmICghaG9tZVNlYXQpIHJldHVybjtcblxuICAgIGlmIChkZW1vLnBvc2UgPT09ICdzZWF0ZWQnKSB7XG4gICAgICBjb25zdCByb2xsID0gTWF0aC5yYW5kb20oKTtcbiAgICAgIGlmIChyb2xsIDwgMC40NSkge1xuICAgICAgICBkZW1vLnBvc2UgPSAnbmFwJztcbiAgICAgICAgZGVtby5zdGF0ZVRpbWVyID0gMTYgKyBNYXRoLnJhbmRvbSgpICogMTQ7XG4gICAgICAgIHRoaXMuYXBwbHlBY3RvclZpc3VhbHMoZGVtbyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBXYWxrIHRvd2FyZCB3YXRlciBjb29sZXIvZG9vciB0aGVuIG1hcmsgYXdheVxuICAgICAgICBjb25zdCBwYXRoID0gdGhpcy5wYXRoZmluZGVyLmZpbmRQYXRoKFxuICAgICAgICAgIHsgZ3g6IE1hdGgucm91bmQoZGVtby5ncmlkWCksIGd5OiBNYXRoLnJvdW5kKGRlbW8uZ3JpZFkpIH0sXG4gICAgICAgICAgeyBneDogMTEsIGd5OiA0IH0sXG4gICAgICAgICAgdHJ1ZSxcbiAgICAgICAgICBmYWxzZVxuICAgICAgICApO1xuICAgICAgICBpZiAocGF0aC5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgZGVtby5hd2F5R29pbmdUb1NlYXQgPSBmYWxzZTtcbiAgICAgICAgICBkZW1vLnBhdGggPSBwYXRoO1xuICAgICAgICAgIGRlbW8udGFyZ2V0U2VhdCA9IG51bGw7XG4gICAgICAgICAgZGVtby5wb3NlID0gJ3dhbGtpbmcnO1xuICAgICAgICAgIGRlbW8uc3RhdGVUaW1lciA9IDE0ICsgTWF0aC5yYW5kb20oKSAqIDEyO1xuICAgICAgICAgIHRoaXMuYXBwbHlBY3RvclZpc3VhbHMoZGVtbyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgZGVtby5wb3NlID0gJ2F3YXknO1xuICAgICAgICAgIGRlbW8uc3RhdGVUaW1lciA9IDE0ICsgTWF0aC5yYW5kb20oKSAqIDEyO1xuICAgICAgICAgIHRoaXMuYXBwbHlBY3RvclZpc3VhbHMoZGVtbyk7XG4gICAgICAgICAgdGhpcy5yZWZyZXNoU2VhdFZpc3VhbHMoKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoZGVtby5wb3NlID09PSAnbmFwJykge1xuICAgICAgZGVtby5wb3NlID0gJ3NlYXRlZCc7XG4gICAgICBkZW1vLnN0YXRlVGltZXIgPSAyMiArIE1hdGgucmFuZG9tKCkgKiAxODtcbiAgICAgIHRoaXMuYXBwbHlBY3RvclZpc3VhbHMoZGVtbyk7XG4gICAgfSBlbHNlIGlmIChkZW1vLnBvc2UgPT09ICdhd2F5Jykge1xuICAgICAgLy8gTmV2ZXIgcmV0dXJuIHRvIGEgc2VhdC9ib290aCBjdXJyZW50bHkgcmVudGVkIG9yIG9jY3VwaWVkIGJ5IHRoZSBwbGF5ZXJcbiAgICAgIGxldCB0YXJnZXRTZWF0ID0gaG9tZVNlYXQ7XG4gICAgICBpZiAodGhpcy5pc1BsYXllckJvb3RoT3duZXIodGFyZ2V0U2VhdC5pZCkgfHwgdGhpcy5wbGF5ZXJBY3Rvcj8uc2VhdElkID09PSB0YXJnZXRTZWF0LmlkKSB7XG4gICAgICAgIGNvbnN0IGZhbGxiYWNrID0gdGhpcy5maW5kQXZhaWxhYmxlRGVtb1NlYXQodGFyZ2V0U2VhdC5pZCk7XG4gICAgICAgIGlmICghZmFsbGJhY2spIHtcbiAgICAgICAgICBkZW1vLnN0YXRlVGltZXIgPSAxMDtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgZGVtby5ob21lU2VhdElkID0gZmFsbGJhY2suaWQ7XG4gICAgICAgIHRhcmdldFNlYXQgPSBmYWxsYmFjaztcbiAgICAgIH1cblxuICAgICAgLy8gUmVhcHBlYXIgbmVhciBhaXNsZSBhbmQgd2FsayBiYWNrIHRvIGhvbWUgc2VhdFxuICAgICAgY29uc3QgZW50cnkgPSBncmlkVG9Jc28oMTEsIDQpO1xuICAgICAgZGVtby5ncmlkWCA9IDExO1xuICAgICAgZGVtby5ncmlkWSA9IDQ7XG4gICAgICBkZW1vLndvcmxkWCA9IGVudHJ5Lng7XG4gICAgICBkZW1vLndvcmxkWSA9IGVudHJ5Lnk7XG4gICAgICBjb25zdCBwYXRoID0gdGhpcy5wYXRoZmluZGVyLmZpbmRQYXRoKFxuICAgICAgICB7IGd4OiAxMSwgZ3k6IDQgfSxcbiAgICAgICAgeyBneDogdGFyZ2V0U2VhdC5zZWF0R3JpZFgsIGd5OiB0YXJnZXRTZWF0LnNlYXRHcmlkWSB9LFxuICAgICAgICB0cnVlLFxuICAgICAgICB0cnVlXG4gICAgICApO1xuICAgICAgaWYgKHBhdGgubGVuZ3RoID4gMCkge1xuICAgICAgICBkZW1vLmF3YXlHb2luZ1RvU2VhdCA9IHRydWU7XG4gICAgICAgIGRlbW8udGFyZ2V0U2VhdCA9IHRhcmdldFNlYXQ7XG4gICAgICAgIGRlbW8ucGF0aCA9IHBhdGg7XG4gICAgICAgIGRlbW8ucG9zZSA9ICd3YWxraW5nJztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IHBvcyA9IGdyaWRUb0lzbyh0YXJnZXRTZWF0LnNlYXRHcmlkWCwgdGFyZ2V0U2VhdC5zZWF0R3JpZFkpO1xuICAgICAgICBkZW1vLmdyaWRYID0gdGFyZ2V0U2VhdC5zZWF0R3JpZFg7XG4gICAgICAgIGRlbW8uZ3JpZFkgPSB0YXJnZXRTZWF0LnNlYXRHcmlkWTtcbiAgICAgICAgZGVtby53b3JsZFggPSBwb3MueDtcbiAgICAgICAgZGVtby53b3JsZFkgPSBwb3MueTtcbiAgICAgICAgZGVtby5zZWF0SWQgPSB0YXJnZXRTZWF0LmlkO1xuICAgICAgICBkZW1vLnBvc2UgPSAnc2VhdGVkJztcbiAgICAgIH1cbiAgICAgIGRlbW8uc3RhdGVUaW1lciA9IDI0ICsgTWF0aC5yYW5kb20oKSAqIDE4O1xuICAgICAgdGhpcy5hcHBseUFjdG9yVmlzdWFscyhkZW1vKTtcbiAgICAgIHRoaXMucmVmcmVzaFNlYXRWaXN1YWxzKCk7XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0ICogYXMgUEYgZnJvbSAncGF0aGZpbmRpbmcnO1xuaW1wb3J0IHsgRkxPT1JfREVDT1JTLCBHUklEX1NJWkUsIFNFQVRTIH0gZnJvbSAnLi9yb29tRGF0YSc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgR3JpZFBvaW50IHtcbiAgZ3g6IG51bWJlcjtcbiAgZ3k6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIFJvb21QYXRoZmluZGVyIHtcbiAgcHJpdmF0ZSBiYXNlV2Fsa2FibGU6IG51bWJlcltdW107XG4gIHByaXZhdGUgZmluZGVyOiBQRi5BU3RhckZpbmRlcjtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICAvLyAwID0gd2Fsa2FibGUsIDEgPSBibG9ja2VkXG4gICAgdGhpcy5iYXNlV2Fsa2FibGUgPSBbXTtcbiAgICBmb3IgKGxldCB5ID0gMDsgeSA8IEdSSURfU0laRTsgeSsrKSB7XG4gICAgICBjb25zdCByb3c6IG51bWJlcltdID0gW107XG4gICAgICBmb3IgKGxldCB4ID0gMDsgeCA8IEdSSURfU0laRTsgeCsrKSB7XG4gICAgICAgIC8vIE91dGVyIHJpbSAoMCBvciBHUklEX1NJWkUtMSkgaXMgd2FsbC9ib3VuZGFyeVxuICAgICAgICBjb25zdCBpblJvb20gPSB4ID49IDEgJiYgeCA8PSBHUklEX1NJWkUgLSAyICYmIHkgPj0gMSAmJiB5IDw9IEdSSURfU0laRSAtIDI7XG4gICAgICAgIHJvdy5wdXNoKGluUm9vbSA/IDAgOiAxKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuYmFzZVdhbGthYmxlLnB1c2gocm93KTtcbiAgICB9XG5cbiAgICAvLyBCbG9jayBkZXNrIHRpbGVzIGFuZCBzZWF0IHRpbGVzIGJ5IGRlZmF1bHRcbiAgICBmb3IgKGNvbnN0IHNlYXQgb2YgU0VBVFMpIHtcbiAgICAgIHRoaXMuYmFzZVdhbGthYmxlW3NlYXQuZGVza0dyaWRZXVtzZWF0LmRlc2tHcmlkWF0gPSAxO1xuICAgICAgdGhpcy5iYXNlV2Fsa2FibGVbc2VhdC5zZWF0R3JpZFldW3NlYXQuc2VhdEdyaWRYXSA9IDE7XG4gICAgfVxuXG4gICAgLy8gQmxvY2sgZGVjb3IgdGlsZXNcbiAgICBmb3IgKGNvbnN0IGQgb2YgRkxPT1JfREVDT1JTKSB7XG4gICAgICB0aGlzLmJhc2VXYWxrYWJsZVtkLmdyaWRZXVtkLmdyaWRYXSA9IDE7XG4gICAgfVxuXG4gICAgdGhpcy5maW5kZXIgPSBuZXcgUEYuQVN0YXJGaW5kZXIoe1xuICAgICAgYWxsb3dEaWFnb25hbDogZmFsc2UsXG4gICAgICBkb250Q3Jvc3NDb3JuZXJzOiB0cnVlLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGlzRmxvb3JXYWxrYWJsZShneDogbnVtYmVyLCBneTogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgaWYgKGd4IDwgMSB8fCBneCA+IEdSSURfU0laRSAtIDIgfHwgZ3kgPCAxIHx8IGd5ID4gR1JJRF9TSVpFIC0gMikgcmV0dXJuIGZhbHNlO1xuICAgIHJldHVybiB0aGlzLmJhc2VXYWxrYWJsZVtneV1bZ3hdID09PSAwO1xuICB9XG5cbiAgcHVibGljIGZpbmRQYXRoKFxuICAgIHN0YXJ0OiBHcmlkUG9pbnQsXG4gICAgZ29hbDogR3JpZFBvaW50LFxuICAgIGFsbG93U3RhcnRTZWF0ID0gdHJ1ZSxcbiAgICBhbGxvd0dvYWxTZWF0ID0gdHJ1ZVxuICApOiBHcmlkUG9pbnRbXSB7XG4gICAgaWYgKFxuICAgICAgc3RhcnQuZ3ggPCAwIHx8XG4gICAgICBzdGFydC5neCA+PSBHUklEX1NJWkUgfHxcbiAgICAgIHN0YXJ0Lmd5IDwgMCB8fFxuICAgICAgc3RhcnQuZ3kgPj0gR1JJRF9TSVpFIHx8XG4gICAgICBnb2FsLmd4IDwgMCB8fFxuICAgICAgZ29hbC5neCA+PSBHUklEX1NJWkUgfHxcbiAgICAgIGdvYWwuZ3kgPCAwIHx8XG4gICAgICBnb2FsLmd5ID49IEdSSURfU0laRVxuICAgICkge1xuICAgICAgcmV0dXJuIFtdO1xuICAgIH1cblxuICAgIGNvbnN0IG1hdHJpeCA9IHRoaXMuYmFzZVdhbGthYmxlLm1hcCgocikgPT4gWy4uLnJdKTtcbiAgICBpZiAoYWxsb3dTdGFydFNlYXQpIHtcbiAgICAgIG1hdHJpeFtzdGFydC5neV1bc3RhcnQuZ3hdID0gMDtcbiAgICB9XG4gICAgaWYgKGFsbG93R29hbFNlYXQpIHtcbiAgICAgIG1hdHJpeFtnb2FsLmd5XVtnb2FsLmd4XSA9IDA7XG4gICAgfVxuXG4gICAgY29uc3QgZ3JpZCA9IG5ldyBQRi5HcmlkKG1hdHJpeCk7XG4gICAgY29uc3QgcmF3UGF0aCA9IHRoaXMuZmluZGVyLmZpbmRQYXRoKHN0YXJ0Lmd4LCBzdGFydC5neSwgZ29hbC5neCwgZ29hbC5neSwgZ3JpZCk7XG4gICAgaWYgKCFyYXdQYXRoIHx8IHJhd1BhdGgubGVuZ3RoIDw9IDEpIHJldHVybiBbXTtcblxuICAgIHJldHVybiByYXdQYXRoLnNsaWNlKDEpLm1hcCgoW2d4LCBneV0pID0+ICh7IGd4LCBneSB9KSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBHZW5kZXIsIExhbmcsIFByb2ZpbGVEYXRhLCBBdXRoU25hcHNob3QsIENsb3VkU3luY1N0YXRlIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyB0b2RheURhdGVTdHIgfSBmcm9tICcuL3BsYXRmb3JtJztcblxuY29uc3QgU0VTU0lPTl9LRVkgPSAncXNyX3N1cGFiYXNlX3Nlc3Npb25fdjEnO1xuY29uc3QgUEtDRV9LRVkgPSAncXNyX3N1cGFiYXNlX3BrY2VfdmVyaWZpZXJfdjEnO1xuXG5pbnRlcmZhY2UgU3VwYWJhc2VDb25maWcge1xuICB1cmw6IHN0cmluZztcbiAgYW5vbktleTogc3RyaW5nO1xufVxuXG5pbnRlcmZhY2UgU3RvcmVkU2Vzc2lvbiB7XG4gIGFjY2Vzc190b2tlbjogc3RyaW5nO1xuICByZWZyZXNoX3Rva2VuOiBzdHJpbmc7XG4gIGV4cGlyZXNfYXQ6IG51bWJlcjsgLy8gZXBvY2ggc2Vjb25kc1xuICB1c2VyOiB7XG4gICAgaWQ6IHN0cmluZztcbiAgICBlbWFpbD86IHN0cmluZztcbiAgICBhcHBfbWV0YWRhdGE/OiB7IHByb3ZpZGVyPzogc3RyaW5nIH07XG4gIH07XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgQ2xvdWRQcm9maWxlUm93IHtcbiAgdXNlcl9pZDogc3RyaW5nO1xuICBuaWNrbmFtZTogc3RyaW5nO1xuICBnZW5kZXI6IEdlbmRlcjtcbiAgY29pbnM6IG51bWJlcjtcbiAgYWRfZGF0ZTogc3RyaW5nO1xuICBhZF9jb3VudF90b2RheTogbnVtYmVyO1xuICBzb3VuZF9lbmFibGVkOiBib29sZWFuO1xuICBsYW5nOiBMYW5nO1xuICByZW50ZWRfYm9vdGhfaWQ6IHN0cmluZyB8IG51bGw7XG4gIHJlbnRlZF91bnRpbDogbnVtYmVyIHwgbnVsbDtcbiAgcHJlZmVycmVkX3NlYXRfaWQ6IHN0cmluZyB8IG51bGw7XG4gIHVwZGF0ZWRfYXQ6IG51bWJlcjtcbn1cblxuY29uc3QgbWVtb3J5TWFwID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcblxuZnVuY3Rpb24gcmVhZFN0b3JhZ2Uoa2V5OiBzdHJpbmcpOiBzdHJpbmcgfCBudWxsIHtcbiAgdHJ5IHtcbiAgICBpZiAodHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcgJiYgd2luZG93LmxvY2FsU3RvcmFnZSkge1xuICAgICAgcmV0dXJuIHdpbmRvdy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbShrZXkpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gU2FuZGJveGVkIGlmcmFtZVxuICB9XG4gIHJldHVybiBtZW1vcnlNYXAuZ2V0KGtleSkgPz8gbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTdG9yYWdlKGtleTogc3RyaW5nLCB2YWw6IHN0cmluZyB8IG51bGwpOiB2b2lkIHtcbiAgaWYgKHZhbCA9PT0gbnVsbCkge1xuICAgIG1lbW9yeU1hcC5kZWxldGUoa2V5KTtcbiAgfSBlbHNlIHtcbiAgICBtZW1vcnlNYXAuc2V0KGtleSwgdmFsKTtcbiAgfVxuICB0cnkge1xuICAgIGlmICh0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJyAmJiB3aW5kb3cubG9jYWxTdG9yYWdlKSB7XG4gICAgICBpZiAodmFsID09PSBudWxsKSB3aW5kb3cubG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIGVsc2Ugd2luZG93LmxvY2FsU3RvcmFnZS5zZXRJdGVtKGtleSwgdmFsKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIFNhbmRib3hlZCBpZnJhbWVcbiAgfVxufVxuXG5mdW5jdGlvbiByZWFkU2Vzc2lvblN0b3JhZ2Uoa2V5OiBzdHJpbmcpOiBzdHJpbmcgfCBudWxsIHtcbiAgdHJ5IHtcbiAgICBpZiAodHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcgJiYgd2luZG93LnNlc3Npb25TdG9yYWdlKSB7XG4gICAgICByZXR1cm4gd2luZG93LnNlc3Npb25TdG9yYWdlLmdldEl0ZW0oa2V5KTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZVxuICB9XG4gIHJldHVybiByZWFkU3RvcmFnZShrZXkpO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNlc3Npb25TdG9yYWdlKGtleTogc3RyaW5nLCB2YWw6IHN0cmluZyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcgJiYgd2luZG93LnNlc3Npb25TdG9yYWdlKSB7XG4gICAgICBpZiAodmFsID09PSBudWxsKSB3aW5kb3cuc2Vzc2lvblN0b3JhZ2UucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgZWxzZSB3aW5kb3cuc2Vzc2lvblN0b3JhZ2Uuc2V0SXRlbShrZXksIHZhbCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmVcbiAgfVxuICB3cml0ZVN0b3JhZ2Uoa2V5LCB2YWwpO1xufVxuXG5mdW5jdGlvbiBnZXRNZXRhQ29udGVudChuYW1lOiBzdHJpbmcpOiBzdHJpbmcgfCB1bmRlZmluZWQge1xuICBpZiAodHlwZW9mIGRvY3VtZW50ID09PSAndW5kZWZpbmVkJykgcmV0dXJuIHVuZGVmaW5lZDtcbiAgY29uc3QgZWwgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKGBtZXRhW25hbWU9XCIke25hbWV9XCJdYCk7XG4gIGNvbnN0IGNvbnRlbnQgPSBlbD8uZ2V0QXR0cmlidXRlKCdjb250ZW50Jyk/LnRyaW0oKTtcbiAgcmV0dXJuIGNvbnRlbnQgfHwgdW5kZWZpbmVkO1xufVxuXG5mdW5jdGlvbiBnZXRQcm9jZXNzRW52KG5hbWU6IHN0cmluZyk6IHN0cmluZyB8IHVuZGVmaW5lZCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcCA9IChnbG9iYWxUaGlzIGFzIHsgcHJvY2Vzcz86IHsgZW52PzogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgdW5kZWZpbmVkPiB9IH0pLnByb2Nlc3M7XG4gICAgcmV0dXJuIHA/LmVudj8uW25hbWVdPy50cmltKCkgfHwgdW5kZWZpbmVkO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRTdXBhYmFzZUNvbmZpZygpOiBTdXBhYmFzZUNvbmZpZyB8IG51bGwge1xuICBjb25zdCB3aW4gPSB0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJyA/IHdpbmRvdyA6IHVuZGVmaW5lZDtcbiAgY29uc3QgdXJsID1cbiAgICB3aW4/Ll9fU1VQQUJBU0VfQ09ORklHX18/LnVybD8udHJpbSgpIHx8XG4gICAgd2luPy5fX0VOVl9fPy5WSVRFX1NVUEFCQVNFX1VSTD8udHJpbSgpIHx8XG4gICAgd2luPy5fX0VOVl9fPy5TVVBBQkFTRV9VUkw/LnRyaW0oKSB8fFxuICAgIGdldE1ldGFDb250ZW50KCdzdXBhYmFzZS11cmwnKSB8fFxuICAgIGdldFByb2Nlc3NFbnYoJ1ZJVEVfU1VQQUJBU0VfVVJMJykgfHxcbiAgICBnZXRQcm9jZXNzRW52KCdTVVBBQkFTRV9VUkwnKTtcblxuICBjb25zdCBhbm9uS2V5ID1cbiAgICB3aW4/Ll9fU1VQQUJBU0VfQ09ORklHX18/LmFub25LZXk/LnRyaW0oKSB8fFxuICAgIHdpbj8uX19FTlZfXz8uVklURV9TVVBBQkFTRV9BTk9OX0tFWT8udHJpbSgpIHx8XG4gICAgd2luPy5fX0VOVl9fPy5TVVBBQkFTRV9BTk9OX0tFWT8udHJpbSgpIHx8XG4gICAgZ2V0TWV0YUNvbnRlbnQoJ3N1cGFiYXNlLWFub24ta2V5JykgfHxcbiAgICBnZXRQcm9jZXNzRW52KCdWSVRFX1NVUEFCQVNFX0FOT05fS0VZJykgfHxcbiAgICBnZXRQcm9jZXNzRW52KCdTVVBBQkFTRV9BTk9OX0tFWScpO1xuXG4gIGlmICghdXJsIHx8ICFhbm9uS2V5KSByZXR1cm4gbnVsbDtcbiAgaWYgKHVybC5pbmNsdWRlcygneW91ci1wcm9qZWN0JykgfHwgYW5vbktleS5pbmNsdWRlcygneW91ci1hbm9uLWtleScpKSByZXR1cm4gbnVsbDtcblxuICByZXR1cm4ge1xuICAgIHVybDogdXJsLnJlcGxhY2UoL1xcLyskLywgJycpLFxuICAgIGFub25LZXksXG4gIH07XG59XG5cbmZ1bmN0aW9uIGJhc2U2NFVybEVuY29kZShieXRlczogVWludDhBcnJheSk6IHN0cmluZyB7XG4gIGxldCBiaW5hcnkgPSAnJztcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBieXRlcy5sZW5ndGg7IGkrKykge1xuICAgIGJpbmFyeSArPSBTdHJpbmcuZnJvbUNoYXJDb2RlKGJ5dGVzW2ldKTtcbiAgfVxuICByZXR1cm4gYnRvYShiaW5hcnkpLnJlcGxhY2UoL1xcKy9nLCAnLScpLnJlcGxhY2UoL1xcLy9nLCAnXycpLnJlcGxhY2UoLz0rJC8sICcnKTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gY3JlYXRlUGtjZVBhaXIoKTogUHJvbWlzZTx7IHZlcmlmaWVyOiBzdHJpbmc7IGNoYWxsZW5nZTogc3RyaW5nIH0gfCBudWxsPiB7XG4gIHRyeSB7XG4gICAgaWYgKHR5cGVvZiB3aW5kb3cgPT09ICd1bmRlZmluZWQnIHx8ICF3aW5kb3cuY3J5cHRvPy5nZXRSYW5kb21WYWx1ZXMgfHwgIXdpbmRvdy5jcnlwdG8/LnN1YnRsZSkge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICAgIGNvbnN0IHJhdyA9IG5ldyBVaW50OEFycmF5KDQ4KTtcbiAgICB3aW5kb3cuY3J5cHRvLmdldFJhbmRvbVZhbHVlcyhyYXcpO1xuICAgIGNvbnN0IHZlcmlmaWVyID0gYmFzZTY0VXJsRW5jb2RlKHJhdyk7XG4gICAgY29uc3QgZGlnZXN0ID0gYXdhaXQgd2luZG93LmNyeXB0by5zdWJ0bGUuZGlnZXN0KCdTSEEtMjU2JywgbmV3IFRleHRFbmNvZGVyKCkuZW5jb2RlKHZlcmlmaWVyKSk7XG4gICAgY29uc3QgY2hhbGxlbmdlID0gYmFzZTY0VXJsRW5jb2RlKG5ldyBVaW50OEFycmF5KGRpZ2VzdCkpO1xuICAgIHJldHVybiB7IHZlcmlmaWVyLCBjaGFsbGVuZ2UgfTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG1lcmdlUHJvZmlsZVdpdGhDbG91ZChsb2NhbDogUHJvZmlsZURhdGEsIHJlbW90ZTogQ2xvdWRQcm9maWxlUm93LCBub3cgPSBEYXRlLm5vdygpKTogUHJvZmlsZURhdGEge1xuICBjb25zdCByZW1vdGVSZW50YWxWYWxpZCA9IEJvb2xlYW4ocmVtb3RlLnJlbnRlZF9ib290aF9pZCAmJiByZW1vdGUucmVudGVkX3VudGlsICYmIHJlbW90ZS5yZW50ZWRfdW50aWwgPiBub3cpO1xuICBjb25zdCBsb2NhbFJlbnRhbFZhbGlkID0gQm9vbGVhbihsb2NhbC5yZW50ZWRCb290aElkICYmIGxvY2FsLnJlbnRlZFVudGlsICYmIGxvY2FsLnJlbnRlZFVudGlsID4gbm93KTtcbiAgY29uc3QgbG9jYWxVcGRhdGVkID0gbG9jYWwudXBkYXRlZEF0ID8/IDA7XG4gIGNvbnN0IHJlbW90ZVVwZGF0ZWQgPSByZW1vdGUudXBkYXRlZF9hdCA/PyAwO1xuXG4gIC8vIFRyZWF0IGZyZXNoIGd1ZXN0IGRlZmF1bHRzIGFzIGxvd2VyIHByaW9yaXR5IHRoYW4gYW4gZXhpc3RpbmcgY2xvdWQgcHJvZmlsZVxuICBjb25zdCBsb2NhbExvb2tzRnJlc2hEZWZhdWx0ID1cbiAgICBsb2NhbFVwZGF0ZWQgPT09IDAgJiYgIWxvY2FsUmVudGFsVmFsaWQgJiYgbG9jYWwuY29pbnMgPT09IDEwICYmIGxvY2FsLmFkQ291bnRUb2RheSA9PT0gMDtcblxuICBpZiAobG9jYWxMb29rc0ZyZXNoRGVmYXVsdCB8fCByZW1vdGVVcGRhdGVkID49IGxvY2FsVXBkYXRlZCkge1xuICAgIGNvbnN0IHJhd1ByZWYgPSByZW1vdGUucHJlZmVycmVkX3NlYXRfaWQgfHwgJ08xJztcbiAgICBjb25zdCBzYWZlUHJlZiA9XG4gICAgICByYXdQcmVmLnN0YXJ0c1dpdGgoJ0InKSAmJiAoIXJlbW90ZVJlbnRhbFZhbGlkIHx8IHJhd1ByZWYgIT09IHJlbW90ZS5yZW50ZWRfYm9vdGhfaWQpID8gJ08xJyA6IHJhd1ByZWY7XG4gICAgcmV0dXJuIHtcbiAgICAgIC4uLmxvY2FsLFxuICAgICAgbmlja25hbWU6IHJlbW90ZS5uaWNrbmFtZT8udHJpbSgpIHx8IGxvY2FsLm5pY2tuYW1lLFxuICAgICAgZ2VuZGVyOiByZW1vdGUuZ2VuZGVyID09PSAnbWFsZScgPyAnbWFsZScgOiAnZmVtYWxlJyxcbiAgICAgIGNvaW5zOiBOdW1iZXIuaXNGaW5pdGUocmVtb3RlLmNvaW5zKSAmJiByZW1vdGUuY29pbnMgPj0gMCA/IE1hdGguZmxvb3IocmVtb3RlLmNvaW5zKSA6IGxvY2FsLmNvaW5zLFxuICAgICAgYWREYXRlOiB0b2RheURhdGVTdHIoKSxcbiAgICAgIGFkQ291bnRUb2RheTpcbiAgICAgICAgcmVtb3RlLmFkX2RhdGUgPT09IHRvZGF5RGF0ZVN0cigpICYmIE51bWJlci5pc0Zpbml0ZShyZW1vdGUuYWRfY291bnRfdG9kYXkpXG4gICAgICAgICAgPyBNYXRoLm1heCgwLCBNYXRoLm1pbig1LCBNYXRoLmZsb29yKHJlbW90ZS5hZF9jb3VudF90b2RheSkpKVxuICAgICAgICAgIDogMCxcbiAgICAgIHNvdW5kRW5hYmxlZDogdHlwZW9mIHJlbW90ZS5zb3VuZF9lbmFibGVkID09PSAnYm9vbGVhbicgPyByZW1vdGUuc291bmRfZW5hYmxlZCA6IGxvY2FsLnNvdW5kRW5hYmxlZCxcbiAgICAgIGxhbmc6IHJlbW90ZS5sYW5nID09PSAnZW4nID8gJ2VuJyA6ICdrbycsXG4gICAgICByZW50ZWRCb290aElkOiByZW1vdGVSZW50YWxWYWxpZCA/IHJlbW90ZS5yZW50ZWRfYm9vdGhfaWQgOiBudWxsLFxuICAgICAgcmVudGVkVW50aWw6IHJlbW90ZVJlbnRhbFZhbGlkID8gcmVtb3RlLnJlbnRlZF91bnRpbCA6IG51bGwsXG4gICAgICBwcmVmZXJyZWRTZWF0SWQ6IHNhZmVQcmVmLFxuICAgICAgdXBkYXRlZEF0OiByZW1vdGVVcGRhdGVkIHx8IG5vdyxcbiAgICB9O1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICAuLi5sb2NhbCxcbiAgICByZW50ZWRCb290aElkOiBsb2NhbFJlbnRhbFZhbGlkID8gbG9jYWwucmVudGVkQm9vdGhJZCA6IG51bGwsXG4gICAgcmVudGVkVW50aWw6IGxvY2FsUmVudGFsVmFsaWQgPyBsb2NhbC5yZW50ZWRVbnRpbCA6IG51bGwsXG4gIH07XG59XG5cbmV4cG9ydCBjbGFzcyBTdXBhYmFzZVN5bmNDbGllbnQge1xuICBwcml2YXRlIGNvbmZpZzogU3VwYWJhc2VDb25maWcgfCBudWxsO1xuICBwcml2YXRlIHNlc3Npb246IFN0b3JlZFNlc3Npb24gfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzeW5jU3RhdGU6IENsb3VkU3luY1N0YXRlID0gJ3VuY29uZmlndXJlZCc7XG4gIHByaXZhdGUgbGFzdFN5bmNlZEF0OiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBlcnJvck1zZzogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcHVzaFRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBsaXN0ZW5lcnMgPSBuZXcgU2V0PCgpID0+IHZvaWQ+KCk7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5jb25maWcgPSBnZXRTdXBhYmFzZUNvbmZpZygpO1xuICAgIHRoaXMuc3luY1N0YXRlID0gdGhpcy5jb25maWcgPyAnc2lnbmVkX291dCcgOiAndW5jb25maWd1cmVkJztcbiAgfVxuXG4gIHB1YmxpYyBzdWJzY3JpYmUobGlzdGVuZXI6ICgpID0+IHZvaWQpOiAoKSA9PiB2b2lkIHtcbiAgICB0aGlzLmxpc3RlbmVycy5hZGQobGlzdGVuZXIpO1xuICAgIHJldHVybiAoKSA9PiB0aGlzLmxpc3RlbmVycy5kZWxldGUobGlzdGVuZXIpO1xuICB9XG5cbiAgcHJpdmF0ZSBlbWl0KCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgZm4gb2YgdGhpcy5saXN0ZW5lcnMpIGZuKCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U25hcHNob3QoKTogQXV0aFNuYXBzaG90IHtcbiAgICByZXR1cm4ge1xuICAgICAgY29uZmlndXJlZDogQm9vbGVhbih0aGlzLmNvbmZpZyksXG4gICAgICBzdGF0ZTogdGhpcy5zeW5jU3RhdGUsXG4gICAgICB1c2VySWQ6IHRoaXMuc2Vzc2lvbj8udXNlcj8uaWQgPz8gbnVsbCxcbiAgICAgIHByb3ZpZGVyOiB0aGlzLnNlc3Npb24/LnVzZXI/LmFwcF9tZXRhZGF0YT8ucHJvdmlkZXIgPz8gbnVsbCxcbiAgICAgIGRpc3BsYXlFbWFpbDogdGhpcy5zZXNzaW9uPy51c2VyPy5lbWFpbCA/PyBudWxsLFxuICAgICAgbGFzdFN5bmNlZEF0OiB0aGlzLmxhc3RTeW5jZWRBdCxcbiAgICAgIGVycm9yTXNnOiB0aGlzLmVycm9yTXNnLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgaXNTaWduZWRJbigpOiBib29sZWFuIHtcbiAgICByZXR1cm4gQm9vbGVhbih0aGlzLmNvbmZpZyAmJiB0aGlzLnNlc3Npb24/LmFjY2Vzc190b2tlbiAmJiB0aGlzLnNlc3Npb24/LnVzZXI/LmlkKTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBpbml0KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRoaXMuY29uZmlnID0gZ2V0U3VwYWJhc2VDb25maWcoKTtcbiAgICBpZiAoIXRoaXMuY29uZmlnKSB7XG4gICAgICB0aGlzLnN5bmNTdGF0ZSA9ICd1bmNvbmZpZ3VyZWQnO1xuICAgICAgdGhpcy5lbWl0KCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5zeW5jU3RhdGUgPSAnc2lnbmVkX291dCc7XG5cbiAgICB0cnkge1xuICAgICAgLy8gMS4gQ2hlY2sgUEtDRSA/Y29kZT0gY2FsbGJhY2sgaW4gVVJMXG4gICAgICBjb25zdCB1cmxPYmogPSBuZXcgVVJMKHdpbmRvdy5sb2NhdGlvbi5ocmVmKTtcbiAgICAgIGNvbnN0IGF1dGhDb2RlID0gdXJsT2JqLnNlYXJjaFBhcmFtcy5nZXQoJ2NvZGUnKTtcbiAgICAgIGNvbnN0IGF1dGhFcnIgPSB1cmxPYmouc2VhcmNoUGFyYW1zLmdldCgnZXJyb3JfZGVzY3JpcHRpb24nKSB8fCB1cmxPYmouc2VhcmNoUGFyYW1zLmdldCgnZXJyb3InKTtcblxuICAgICAgaWYgKGF1dGhFcnIpIHtcbiAgICAgICAgdGhpcy5lcnJvck1zZyA9IGF1dGhFcnI7XG4gICAgICAgIHRoaXMuc3luY1N0YXRlID0gJ2Vycm9yJztcbiAgICAgICAgdXJsT2JqLnNlYXJjaFBhcmFtcy5kZWxldGUoJ2Vycm9yJyk7XG4gICAgICAgIHVybE9iai5zZWFyY2hQYXJhbXMuZGVsZXRlKCdlcnJvcl9kZXNjcmlwdGlvbicpO1xuICAgICAgICB3aW5kb3cuaGlzdG9yeS5yZXBsYWNlU3RhdGUoe30sIGRvY3VtZW50LnRpdGxlLCB1cmxPYmoudG9TdHJpbmcoKSk7XG4gICAgICAgIHRoaXMuZW1pdCgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmIChhdXRoQ29kZSkge1xuICAgICAgICBjb25zdCB2ZXJpZmllciA9IHJlYWRTZXNzaW9uU3RvcmFnZShQS0NFX0tFWSk7XG4gICAgICAgIHdyaXRlU2Vzc2lvblN0b3JhZ2UoUEtDRV9LRVksIG51bGwpO1xuICAgICAgICB1cmxPYmouc2VhcmNoUGFyYW1zLmRlbGV0ZSgnY29kZScpO1xuICAgICAgICB1cmxPYmouc2VhcmNoUGFyYW1zLmRlbGV0ZSgnc3RhdGUnKTtcbiAgICAgICAgd2luZG93Lmhpc3RvcnkucmVwbGFjZVN0YXRlKHt9LCBkb2N1bWVudC50aXRsZSwgdXJsT2JqLnRvU3RyaW5nKCkpO1xuXG4gICAgICAgIGlmICh2ZXJpZmllcikge1xuICAgICAgICAgIGNvbnN0IG9rID0gYXdhaXQgdGhpcy5leGNoYW5nZVBrY2VDb2RlKGF1dGhDb2RlLCB2ZXJpZmllcik7XG4gICAgICAgICAgaWYgKG9rKSB7XG4gICAgICAgICAgICB0aGlzLnN5bmNTdGF0ZSA9ICdzeW5jZWQnO1xuICAgICAgICAgICAgdGhpcy5lbWl0KCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIDIuIENoZWNrIGltcGxpY2l0IC8gbWFnaWMgbGluayAjYWNjZXNzX3Rva2VuPSBoYXNoIGNhbGxiYWNrXG4gICAgICBpZiAod2luZG93LmxvY2F0aW9uLmhhc2ggJiYgd2luZG93LmxvY2F0aW9uLmhhc2guaW5jbHVkZXMoJ2FjY2Vzc190b2tlbj0nKSkge1xuICAgICAgICBjb25zdCBoYXNoUGFyYW1zID0gbmV3IFVSTFNlYXJjaFBhcmFtcyh3aW5kb3cubG9jYXRpb24uaGFzaC5zbGljZSgxKSk7XG4gICAgICAgIGNvbnN0IGFjY2Vzc1Rva2VuID0gaGFzaFBhcmFtcy5nZXQoJ2FjY2Vzc190b2tlbicpO1xuICAgICAgICBjb25zdCByZWZyZXNoVG9rZW4gPSBoYXNoUGFyYW1zLmdldCgncmVmcmVzaF90b2tlbicpIHx8ICcnO1xuICAgICAgICBjb25zdCBleHBpcmVzSW4gPSBOdW1iZXIoaGFzaFBhcmFtcy5nZXQoJ2V4cGlyZXNfaW4nKSB8fCAnMzYwMCcpO1xuICAgICAgICB3aW5kb3cuaGlzdG9yeS5yZXBsYWNlU3RhdGUoe30sIGRvY3VtZW50LnRpdGxlLCB3aW5kb3cubG9jYXRpb24ucGF0aG5hbWUgKyB3aW5kb3cubG9jYXRpb24uc2VhcmNoKTtcblxuICAgICAgICBpZiAoYWNjZXNzVG9rZW4pIHtcbiAgICAgICAgICBjb25zdCB1c2VyID0gYXdhaXQgdGhpcy5mZXRjaFVzZXIoYWNjZXNzVG9rZW4pO1xuICAgICAgICAgIGlmICh1c2VyKSB7XG4gICAgICAgICAgICB0aGlzLnNhdmVTZXNzaW9uKHtcbiAgICAgICAgICAgICAgYWNjZXNzX3Rva2VuOiBhY2Nlc3NUb2tlbixcbiAgICAgICAgICAgICAgcmVmcmVzaF90b2tlbjogcmVmcmVzaFRva2VuLFxuICAgICAgICAgICAgICBleHBpcmVzX2F0OiBNYXRoLmZsb29yKERhdGUubm93KCkgLyAxMDAwKSArIChOdW1iZXIuaXNGaW5pdGUoZXhwaXJlc0luKSA/IGV4cGlyZXNJbiA6IDM2MDApLFxuICAgICAgICAgICAgICB1c2VyLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB0aGlzLnN5bmNTdGF0ZSA9ICdzeW5jZWQnO1xuICAgICAgICAgICAgdGhpcy5lbWl0KCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIDMuIFJlc3RvcmUgc3RvcmVkIHNlc3Npb25cbiAgICAgIGNvbnN0IHJhdyA9IHJlYWRTdG9yYWdlKFNFU1NJT05fS0VZKTtcbiAgICAgIGlmIChyYXcpIHtcbiAgICAgICAgY29uc3QgcGFyc2VkID0gSlNPTi5wYXJzZShyYXcpIGFzIFN0b3JlZFNlc3Npb247XG4gICAgICAgIGlmIChwYXJzZWQ/LmFjY2Vzc190b2tlbiAmJiBwYXJzZWQ/LnVzZXI/LmlkKSB7XG4gICAgICAgICAgdGhpcy5zZXNzaW9uID0gcGFyc2VkO1xuICAgICAgICAgIGNvbnN0IHZhbGlkID0gYXdhaXQgdGhpcy5lbnN1cmVWYWxpZFNlc3Npb24oKTtcbiAgICAgICAgICB0aGlzLnN5bmNTdGF0ZSA9IHZhbGlkID8gJ3N5bmNlZCcgOiAnc2lnbmVkX291dCc7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHRoaXMuZXJyb3JNc2cgPSBlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5tZXNzYWdlIDogJ0F1dGggaW5pdCBmYWlsZWQnO1xuICAgICAgdGhpcy5zeW5jU3RhdGUgPSAnZXJyb3InO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoKTtcbiAgfVxuXG4gIHByaXZhdGUgc2F2ZVNlc3Npb24oc2Vzc2lvbjogU3RvcmVkU2Vzc2lvbiB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLnNlc3Npb24gPSBzZXNzaW9uO1xuICAgIHdyaXRlU3RvcmFnZShTRVNTSU9OX0tFWSwgc2Vzc2lvbiA/IEpTT04uc3RyaW5naWZ5KHNlc3Npb24pIDogbnVsbCk7XG4gIH1cblxuICBwcml2YXRlIGFzeW5jIGZldGNoVXNlcihhY2Nlc3NUb2tlbjogc3RyaW5nKTogUHJvbWlzZTxTdG9yZWRTZXNzaW9uWyd1c2VyJ10gfCBudWxsPiB7XG4gICAgaWYgKCF0aGlzLmNvbmZpZykgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goYCR7dGhpcy5jb25maWcudXJsfS9hdXRoL3YxL3VzZXJgLCB7XG4gICAgICBoZWFkZXJzOiB7XG4gICAgICAgIGFwaWtleTogdGhpcy5jb25maWcuYW5vbktleSxcbiAgICAgICAgQXV0aG9yaXphdGlvbjogYEJlYXJlciAke2FjY2Vzc1Rva2VufWAsXG4gICAgICB9LFxuICAgIH0pO1xuICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBkYXRhID0gKGF3YWl0IHJlcy5qc29uKCkpIGFzIFN0b3JlZFNlc3Npb25bJ3VzZXInXTtcbiAgICByZXR1cm4gZGF0YT8uaWQgPyBkYXRhIDogbnVsbDtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgZXhjaGFuZ2VQa2NlQ29kZShhdXRoQ29kZTogc3RyaW5nLCBjb2RlVmVyaWZpZXI6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbj4ge1xuICAgIGlmICghdGhpcy5jb25maWcpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChgJHt0aGlzLmNvbmZpZy51cmx9L2F1dGgvdjEvdG9rZW4/Z3JhbnRfdHlwZT1wa2NlYCwge1xuICAgICAgbWV0aG9kOiAnUE9TVCcsXG4gICAgICBoZWFkZXJzOiB7XG4gICAgICAgIGFwaWtleTogdGhpcy5jb25maWcuYW5vbktleSxcbiAgICAgICAgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyxcbiAgICAgIH0sXG4gICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IGF1dGhfY29kZTogYXV0aENvZGUsIGNvZGVfdmVyaWZpZXI6IGNvZGVWZXJpZmllciB9KSxcbiAgICB9KTtcbiAgICBpZiAoIXJlcy5vaykge1xuICAgICAgdGhpcy5lcnJvck1zZyA9IGBPQXV0aCBleGNoYW5nZSBmYWlsZWQgKCR7cmVzLnN0YXR1c30pYDtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgY29uc3QgZGF0YSA9IChhd2FpdCByZXMuanNvbigpKSBhcyB7XG4gICAgICBhY2Nlc3NfdG9rZW46IHN0cmluZztcbiAgICAgIHJlZnJlc2hfdG9rZW46IHN0cmluZztcbiAgICAgIGV4cGlyZXNfaW4/OiBudW1iZXI7XG4gICAgICB1c2VyPzogU3RvcmVkU2Vzc2lvblsndXNlciddO1xuICAgIH07XG4gICAgaWYgKCFkYXRhLmFjY2Vzc190b2tlbiB8fCAhZGF0YS51c2VyPy5pZCkgcmV0dXJuIGZhbHNlO1xuICAgIHRoaXMuc2F2ZVNlc3Npb24oe1xuICAgICAgYWNjZXNzX3Rva2VuOiBkYXRhLmFjY2Vzc190b2tlbixcbiAgICAgIHJlZnJlc2hfdG9rZW46IGRhdGEucmVmcmVzaF90b2tlbixcbiAgICAgIGV4cGlyZXNfYXQ6IE1hdGguZmxvb3IoRGF0ZS5ub3coKSAvIDEwMDApICsgKGRhdGEuZXhwaXJlc19pbiA/PyAzNjAwKSxcbiAgICAgIHVzZXI6IGRhdGEudXNlcixcbiAgICB9KTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgZW5zdXJlVmFsaWRTZXNzaW9uKCk6IFByb21pc2U8Ym9vbGVhbj4ge1xuICAgIGlmICghdGhpcy5jb25maWcgfHwgIXRoaXMuc2Vzc2lvbikgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IG5vd1NlYyA9IE1hdGguZmxvb3IoRGF0ZS5ub3coKSAvIDEwMDApO1xuICAgIGlmICh0aGlzLnNlc3Npb24uZXhwaXJlc19hdCA+IG5vd1NlYyArIDYwKSB7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnNlc3Npb24ucmVmcmVzaF90b2tlbikge1xuICAgICAgdGhpcy5zYXZlU2Vzc2lvbihudWxsKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKGAke3RoaXMuY29uZmlnLnVybH0vYXV0aC92MS90b2tlbj9ncmFudF90eXBlPXJlZnJlc2hfdG9rZW5gLCB7XG4gICAgICAgIG1ldGhvZDogJ1BPU1QnLFxuICAgICAgICBoZWFkZXJzOiB7XG4gICAgICAgICAgYXBpa2V5OiB0aGlzLmNvbmZpZy5hbm9uS2V5LFxuICAgICAgICAgICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24vanNvbicsXG4gICAgICAgIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgcmVmcmVzaF90b2tlbjogdGhpcy5zZXNzaW9uLnJlZnJlc2hfdG9rZW4gfSksXG4gICAgICB9KTtcbiAgICAgIGlmICghcmVzLm9rKSB7XG4gICAgICAgIHRoaXMuc2F2ZVNlc3Npb24obnVsbCk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGRhdGEgPSAoYXdhaXQgcmVzLmpzb24oKSkgYXMge1xuICAgICAgICBhY2Nlc3NfdG9rZW46IHN0cmluZztcbiAgICAgICAgcmVmcmVzaF90b2tlbjogc3RyaW5nO1xuICAgICAgICBleHBpcmVzX2luPzogbnVtYmVyO1xuICAgICAgICB1c2VyPzogU3RvcmVkU2Vzc2lvblsndXNlciddO1xuICAgICAgfTtcbiAgICAgIGlmICghZGF0YS5hY2Nlc3NfdG9rZW4pIHtcbiAgICAgICAgdGhpcy5zYXZlU2Vzc2lvbihudWxsKTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgICAgdGhpcy5zYXZlU2Vzc2lvbih7XG4gICAgICAgIGFjY2Vzc190b2tlbjogZGF0YS5hY2Nlc3NfdG9rZW4sXG4gICAgICAgIHJlZnJlc2hfdG9rZW46IGRhdGEucmVmcmVzaF90b2tlbiB8fCB0aGlzLnNlc3Npb24ucmVmcmVzaF90b2tlbixcbiAgICAgICAgZXhwaXJlc19hdDogbm93U2VjICsgKGRhdGEuZXhwaXJlc19pbiA/PyAzNjAwKSxcbiAgICAgICAgdXNlcjogZGF0YS51c2VyID8/IHRoaXMuc2Vzc2lvbi51c2VyLFxuICAgICAgfSk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgc2lnbkluV2l0aEdvb2dsZSgpOiBQcm9taXNlPHsgb2s6IGJvb2xlYW47IGVycm9yPzogc3RyaW5nIH0+IHtcbiAgICBpZiAoIXRoaXMuY29uZmlnKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIGVycm9yOiAnU3VwYWJhc2Ugbm90IGNvbmZpZ3VyZWQnIH07XG4gICAgfVxuICAgIHRoaXMuZXJyb3JNc2cgPSBudWxsO1xuICAgIGNvbnN0IHJlZGlyZWN0VG8gPSB3aW5kb3cubG9jYXRpb24ub3JpZ2luICsgd2luZG93LmxvY2F0aW9uLnBhdGhuYW1lO1xuICAgIGNvbnN0IHBrY2UgPSBhd2FpdCBjcmVhdGVQa2NlUGFpcigpO1xuICAgIGNvbnN0IHBhcmFtcyA9IG5ldyBVUkxTZWFyY2hQYXJhbXMoe1xuICAgICAgcHJvdmlkZXI6ICdnb29nbGUnLFxuICAgICAgcmVkaXJlY3RfdG86IHJlZGlyZWN0VG8sXG4gICAgfSk7XG4gICAgaWYgKHBrY2UpIHtcbiAgICAgIHdyaXRlU2Vzc2lvblN0b3JhZ2UoUEtDRV9LRVksIHBrY2UudmVyaWZpZXIpO1xuICAgICAgcGFyYW1zLnNldCgnY29kZV9jaGFsbGVuZ2UnLCBwa2NlLmNoYWxsZW5nZSk7XG4gICAgICBwYXJhbXMuc2V0KCdjb2RlX2NoYWxsZW5nZV9tZXRob2QnLCAnczI1NicpO1xuICAgIH1cbiAgICB3aW5kb3cubG9jYXRpb24uYXNzaWduKGAke3RoaXMuY29uZmlnLnVybH0vYXV0aC92MS9hdXRob3JpemU/JHtwYXJhbXMudG9TdHJpbmcoKX1gKTtcbiAgICByZXR1cm4geyBvazogdHJ1ZSB9O1xuICB9XG5cbiAgcHVibGljIGFzeW5jIHNlbmRNYWdpY0xpbmsoZW1haWw6IHN0cmluZyk6IFByb21pc2U8eyBvazogYm9vbGVhbjsgZXJyb3I/OiBzdHJpbmcgfT4ge1xuICAgIGlmICghdGhpcy5jb25maWcpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgZXJyb3I6ICdTdXBhYmFzZSBub3QgY29uZmlndXJlZCcgfTtcbiAgICB9XG4gICAgY29uc3QgY2xlYW5FbWFpbCA9IGVtYWlsLnRyaW0oKTtcbiAgICBpZiAoIWNsZWFuRW1haWwgfHwgIWNsZWFuRW1haWwuaW5jbHVkZXMoJ0AnKSkge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBlcnJvcjogJ0ludmFsaWQgZW1haWwnIH07XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICBjb25zdCByZWRpcmVjdFRvID0gd2luZG93LmxvY2F0aW9uLm9yaWdpbiArIHdpbmRvdy5sb2NhdGlvbi5wYXRobmFtZTtcbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKGAke3RoaXMuY29uZmlnLnVybH0vYXV0aC92MS9vdHBgLCB7XG4gICAgICAgIG1ldGhvZDogJ1BPU1QnLFxuICAgICAgICBoZWFkZXJzOiB7XG4gICAgICAgICAgYXBpa2V5OiB0aGlzLmNvbmZpZy5hbm9uS2V5LFxuICAgICAgICAgICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24vanNvbicsXG4gICAgICAgIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgICBlbWFpbDogY2xlYW5FbWFpbCxcbiAgICAgICAgICBjcmVhdGVfdXNlcjogdHJ1ZSxcbiAgICAgICAgICBvcHRpb25zOiB7IGVtYWlsUmVkaXJlY3RUbzogcmVkaXJlY3RUbyB9LFxuICAgICAgICB9KSxcbiAgICAgIH0pO1xuICAgICAgaWYgKCFyZXMub2spIHtcbiAgICAgICAgY29uc3QgZXJyQm9keSA9IGF3YWl0IHJlcy50ZXh0KCkuY2F0Y2goKCkgPT4gJycpO1xuICAgICAgICByZXR1cm4geyBvazogZmFsc2UsIGVycm9yOiBlcnJCb2R5IHx8IGBIVFRQICR7cmVzLnN0YXR1c31gIH07XG4gICAgICB9XG4gICAgICByZXR1cm4geyBvazogdHJ1ZSB9O1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBlcnJvcjogZXJyIGluc3RhbmNlb2YgRXJyb3IgPyBlcnIubWVzc2FnZSA6ICdOZXR3b3JrIGVycm9yJyB9O1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBzaWduT3V0KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLnB1c2hUaW1lciAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnB1c2hUaW1lcik7XG4gICAgICB0aGlzLnB1c2hUaW1lciA9IG51bGw7XG4gICAgfVxuICAgIGNvbnN0IHRva2VuID0gdGhpcy5zZXNzaW9uPy5hY2Nlc3NfdG9rZW47XG4gICAgY29uc3QgY2ZnID0gdGhpcy5jb25maWc7XG4gICAgdGhpcy5zYXZlU2Vzc2lvbihudWxsKTtcbiAgICB0aGlzLmxhc3RTeW5jZWRBdCA9IG51bGw7XG4gICAgdGhpcy5lcnJvck1zZyA9IG51bGw7XG4gICAgdGhpcy5zeW5jU3RhdGUgPSBjZmcgPyAnc2lnbmVkX291dCcgOiAndW5jb25maWd1cmVkJztcbiAgICB0aGlzLmVtaXQoKTtcblxuICAgIGlmIChjZmcgJiYgdG9rZW4pIHtcbiAgICAgIGZldGNoKGAke2NmZy51cmx9L2F1dGgvdjEvbG9nb3V0YCwge1xuICAgICAgICBtZXRob2Q6ICdQT1NUJyxcbiAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgIGFwaWtleTogY2ZnLmFub25LZXksXG4gICAgICAgICAgQXV0aG9yaXphdGlvbjogYEJlYXJlciAke3Rva2VufWAsXG4gICAgICAgIH0sXG4gICAgICB9KS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGFzeW5jIHB1bGxQcm9maWxlKCk6IFByb21pc2U8Q2xvdWRQcm9maWxlUm93IHwgbnVsbD4ge1xuICAgIGlmICghdGhpcy5jb25maWcgfHwgIXRoaXMuc2Vzc2lvbikgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgdmFsaWQgPSBhd2FpdCB0aGlzLmVuc3VyZVZhbGlkU2Vzc2lvbigpO1xuICAgIGlmICghdmFsaWQgfHwgIXRoaXMuc2Vzc2lvbikge1xuICAgICAgdGhpcy5zeW5jU3RhdGUgPSAnc2lnbmVkX291dCc7XG4gICAgICB0aGlzLmVtaXQoKTtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cblxuICAgIHRoaXMuc3luY1N0YXRlID0gJ3N5bmNpbmcnO1xuICAgIHRoaXMuZW1pdCgpO1xuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHVzZXJJZCA9IGVuY29kZVVSSUNvbXBvbmVudCh0aGlzLnNlc3Npb24udXNlci5pZCk7XG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChgJHt0aGlzLmNvbmZpZy51cmx9L3Jlc3QvdjEvc3R1ZHlfcHJvZmlsZXM/dXNlcl9pZD1lcS4ke3VzZXJJZH0mc2VsZWN0PSpgLCB7XG4gICAgICAgIGhlYWRlcnM6IHtcbiAgICAgICAgICBhcGlrZXk6IHRoaXMuY29uZmlnLmFub25LZXksXG4gICAgICAgICAgQXV0aG9yaXphdGlvbjogYEJlYXJlciAke3RoaXMuc2Vzc2lvbi5hY2Nlc3NfdG9rZW59YCxcbiAgICAgICAgfSxcbiAgICAgIH0pO1xuICAgICAgaWYgKCFyZXMub2spIHtcbiAgICAgICAgdGhpcy5lcnJvck1zZyA9IGBTeW5jIHB1bGwgZmFpbGVkICgke3Jlcy5zdGF0dXN9KWA7XG4gICAgICAgIHRoaXMuc3luY1N0YXRlID0gJ2Vycm9yJztcbiAgICAgICAgdGhpcy5lbWl0KCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfVxuICAgICAgY29uc3Qgcm93cyA9IChhd2FpdCByZXMuanNvbigpKSBhcyBDbG91ZFByb2ZpbGVSb3dbXTtcbiAgICAgIHRoaXMubGFzdFN5bmNlZEF0ID0gRGF0ZS5ub3coKTtcbiAgICAgIHRoaXMuZXJyb3JNc2cgPSBudWxsO1xuICAgICAgdGhpcy5zeW5jU3RhdGUgPSAnc3luY2VkJztcbiAgICAgIHRoaXMuZW1pdCgpO1xuICAgICAgcmV0dXJuIHJvd3NbMF0gPz8gbnVsbDtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHRoaXMuZXJyb3JNc2cgPSBlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5tZXNzYWdlIDogJ1N5bmMgcHVsbCBmYWlsZWQnO1xuICAgICAgdGhpcy5zeW5jU3RhdGUgPSAnZXJyb3InO1xuICAgICAgdGhpcy5lbWl0KCk7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHVzaFByb2ZpbGUocHJvZmlsZTogUHJvZmlsZURhdGEpOiBQcm9taXNlPGJvb2xlYW4+IHtcbiAgICBpZiAoIXRoaXMuY29uZmlnIHx8ICF0aGlzLnNlc3Npb24pIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCB2YWxpZCA9IGF3YWl0IHRoaXMuZW5zdXJlVmFsaWRTZXNzaW9uKCk7XG4gICAgaWYgKCF2YWxpZCB8fCAhdGhpcy5zZXNzaW9uKSB7XG4gICAgICB0aGlzLnN5bmNTdGF0ZSA9ICdzaWduZWRfb3V0JztcbiAgICAgIHRoaXMuZW1pdCgpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIHRoaXMuc3luY1N0YXRlID0gJ3N5bmNpbmcnO1xuICAgIHRoaXMuZW1pdCgpO1xuXG4gICAgY29uc3QgcGF5bG9hZDogQ2xvdWRQcm9maWxlUm93ID0ge1xuICAgICAgdXNlcl9pZDogdGhpcy5zZXNzaW9uLnVzZXIuaWQsXG4gICAgICBuaWNrbmFtZTogcHJvZmlsZS5uaWNrbmFtZSxcbiAgICAgIGdlbmRlcjogcHJvZmlsZS5nZW5kZXIsXG4gICAgICBjb2luczogcHJvZmlsZS5jb2lucyxcbiAgICAgIGFkX2RhdGU6IHByb2ZpbGUuYWREYXRlLFxuICAgICAgYWRfY291bnRfdG9kYXk6IHByb2ZpbGUuYWRDb3VudFRvZGF5LFxuICAgICAgc291bmRfZW5hYmxlZDogcHJvZmlsZS5zb3VuZEVuYWJsZWQsXG4gICAgICBsYW5nOiBwcm9maWxlLmxhbmcsXG4gICAgICByZW50ZWRfYm9vdGhfaWQ6IHByb2ZpbGUucmVudGVkQm9vdGhJZCxcbiAgICAgIHJlbnRlZF91bnRpbDogcHJvZmlsZS5yZW50ZWRVbnRpbCxcbiAgICAgIHByZWZlcnJlZF9zZWF0X2lkOiBwcm9maWxlLnByZWZlcnJlZFNlYXRJZCxcbiAgICAgIHVwZGF0ZWRfYXQ6IHByb2ZpbGUudXBkYXRlZEF0IHx8IERhdGUubm93KCksXG4gICAgfTtcblxuICAgIHRyeSB7XG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChgJHt0aGlzLmNvbmZpZy51cmx9L3Jlc3QvdjEvc3R1ZHlfcHJvZmlsZXM/b25fY29uZmxpY3Q9dXNlcl9pZGAsIHtcbiAgICAgICAgbWV0aG9kOiAnUE9TVCcsXG4gICAgICAgIGhlYWRlcnM6IHtcbiAgICAgICAgICBhcGlrZXk6IHRoaXMuY29uZmlnLmFub25LZXksXG4gICAgICAgICAgQXV0aG9yaXphdGlvbjogYEJlYXJlciAke3RoaXMuc2Vzc2lvbi5hY2Nlc3NfdG9rZW59YCxcbiAgICAgICAgICAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nLFxuICAgICAgICAgIFByZWZlcjogJ3Jlc29sdXRpb249bWVyZ2UtZHVwbGljYXRlcyxyZXR1cm49bWluaW1hbCcsXG4gICAgICAgIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHBheWxvYWQpLFxuICAgICAgfSk7XG4gICAgICBpZiAoIXJlcy5vaykge1xuICAgICAgICB0aGlzLmVycm9yTXNnID0gYFN5bmMgcHVzaCBmYWlsZWQgKCR7cmVzLnN0YXR1c30pYDtcbiAgICAgICAgdGhpcy5zeW5jU3RhdGUgPSAnZXJyb3InO1xuICAgICAgICB0aGlzLmVtaXQoKTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgICAgdGhpcy5sYXN0U3luY2VkQXQgPSBEYXRlLm5vdygpO1xuICAgICAgdGhpcy5lcnJvck1zZyA9IG51bGw7XG4gICAgICB0aGlzLnN5bmNTdGF0ZSA9ICdzeW5jZWQnO1xuICAgICAgdGhpcy5lbWl0KCk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHRoaXMuZXJyb3JNc2cgPSBlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5tZXNzYWdlIDogJ1N5bmMgcHVzaCBmYWlsZWQnO1xuICAgICAgdGhpcy5zeW5jU3RhdGUgPSAnZXJyb3InO1xuICAgICAgdGhpcy5lbWl0KCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNjaGVkdWxlUHVzaChwcm9maWxlOiBQcm9maWxlRGF0YSwgZGVsYXlNcyA9IDYwMCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5pc1NpZ25lZEluKCkpIHJldHVybjtcbiAgICBpZiAodGhpcy5wdXNoVGltZXIgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy5wdXNoVGltZXIpO1xuICAgIH1cbiAgICB0aGlzLnB1c2hUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMucHVzaFRpbWVyID0gbnVsbDtcbiAgICAgIHZvaWQgdGhpcy5wdXNoUHJvZmlsZShwcm9maWxlKTtcbiAgICB9LCBkZWxheU1zKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IHQgfSBmcm9tICcuL2kxOG4nO1xuaW1wb3J0IHsgaXNCb290aFJlbnRhbEFjdGl2ZSB9IGZyb20gJy4vcGxhdGZvcm0nO1xuaW1wb3J0IHsgUkVOVEFMX1RJRVJTLCBTRUFUUywgZ2V0U2VhdEJ5SWQgfSBmcm9tICcuL3Jvb21EYXRhJztcbmltcG9ydCB7IEF1dGhTbmFwc2hvdCwgQXZhdGFyUG9zZSwgR2VuZGVyLCBMYW5nLCBQcm9maWxlRGF0YSwgU3RpY2t5Tm90ZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFVJQWN0aW9ucyB7XG4gIG9uU3RhcnRHYW1lOiAobmlja25hbWU6IHN0cmluZywgZ2VuZGVyOiBHZW5kZXIpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlTGFuZ3VhZ2U6ICgpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlU291bmQ6ICgpID0+IHZvaWQ7XG4gIG9uQ2hhbmdlR2VuZGVyOiAoZ2VuZGVyOiBHZW5kZXIpID0+IHZvaWQ7XG4gIG9uU3dpdGNoT3JDcmVhdGVQcm9maWxlOiAobmlja25hbWU6IHN0cmluZywgZ2VuZGVyOiBHZW5kZXIsIHByb2ZpbGVJZD86IHN0cmluZykgPT4gdm9pZDtcbiAgb25BY3Rpb25TdHVkeTogKCkgPT4gdm9pZDtcbiAgb25BY3Rpb25OYXA6ICgpID0+IHZvaWQ7XG4gIG9uQWN0aW9uUGVuQ2xpY2s6ICgpID0+IHZvaWQ7XG4gIG9uQWN0aW9uUGFnZVR1cm46ICgpID0+IHZvaWQ7XG4gIG9uQWN0aW9uQmF0aHJvb206ICgpID0+IHZvaWQ7XG4gIG9uVGltZXJUb2dnbGU6ICgpID0+IHZvaWQ7XG4gIG9uVGltZXJSZXNldDogKCkgPT4gdm9pZDtcbiAgb25ab29tSW46ICgpID0+IHZvaWQ7XG4gIG9uWm9vbU91dDogKCkgPT4gdm9pZDtcbiAgb25DYW1SZXNldDogKCkgPT4gdm9pZDtcbiAgb25GdWxsc2NyZWVuOiAoKSA9PiB2b2lkO1xuICBvblJlbnRCb290aDogKHNlYXRJZDogc3RyaW5nLCBob3VyczogMSB8IDMgfCAxMiB8IDI0KSA9PiBib29sZWFuO1xuICBvbkFkZE5vdGU6IChzZWF0SWQ6IHN0cmluZywgdGV4dDogc3RyaW5nLCBjb2xvcjogU3RpY2t5Tm90ZVsnY29sb3InXSkgPT4gYm9vbGVhbjtcbiAgb25Db21wbGV0ZUFkOiAoKSA9PiB2b2lkO1xuICBvbkZvY3VzU2VhdDogKHNlYXRJZDogc3RyaW5nKSA9PiB2b2lkO1xuICBvbkdvb2dsZVNpZ25JbjogKCkgPT4gUHJvbWlzZTx7IG9rOiBib29sZWFuOyBlcnJvcj86IHN0cmluZyB9PjtcbiAgb25TZW5kTWFnaWNMaW5rOiAoZW1haWw6IHN0cmluZykgPT4gUHJvbWlzZTx7IG9rOiBib29sZWFuOyBlcnJvcj86IHN0cmluZyB9PjtcbiAgb25TeW5jTm93OiAoKSA9PiBQcm9taXNlPHZvaWQ+O1xuICBvblNpZ25PdXQ6ICgpID0+IFByb21pc2U8dm9pZD47XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgUm9vbUNvbnRleHRTbmFwc2hvdCB7XG4gIHByb2ZpbGU6IFByb2ZpbGVEYXRhO1xuICBhbGxQcm9maWxlczogUHJvZmlsZURhdGFbXTtcbiAgbGFuZzogTGFuZztcbiAgc291bmRFbmFibGVkOiBib29sZWFuO1xuICBwb3NlOiBBdmF0YXJQb3NlO1xuICBzZWF0SWQ6IHN0cmluZyB8IG51bGw7XG4gIHRpbWVyU2Vjb25kczogbnVtYmVyO1xuICB0aW1lclJ1bm5pbmc6IGJvb2xlYW47XG4gIG5vdGVzQnlTZWF0OiBSZWNvcmQ8c3RyaW5nLCBTdGlja3lOb3RlW10+O1xuICBhdXRoOiBBdXRoU25hcHNob3Q7XG4gIHNlYXRPY2N1cGFudE5hbWU6IChzZWF0SWQ6IHN0cmluZykgPT4geyBuYW1lOiBzdHJpbmc7IHN0YXR1czogc3RyaW5nOyBpc0RlbW86IGJvb2xlYW47IGlzUGxheWVyOiBib29sZWFuIH0gfCBudWxsO1xufVxuXG5leHBvcnQgY2xhc3MgVUlNYW5hZ2VyIHtcbiAgcHJpdmF0ZSBhY3Rpb25zOiBVSUFjdGlvbnM7XG4gIHByaXZhdGUgZ2V0U25hcHNob3Q6ICgpID0+IFJvb21Db250ZXh0U25hcHNob3Q7XG4gIHByaXZhdGUgYWN0aXZlTW9kYWw6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGFkVGltZXJIYW5kbGU6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGFkU2Vjb25kc0xlZnQgPSAzMDtcbiAgcHJpdmF0ZSBzZWxlY3RlZFJlbnRCb290aElkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzZWxlY3RlZE5vdGVDb2xvcjogU3RpY2t5Tm90ZVsnY29sb3InXSA9ICcjZmZmMTljJztcbiAgcHJpdmF0ZSB0aXRsZVNlbGVjdGVkR2VuZGVyOiBHZW5kZXIgPSAnZmVtYWxlJztcblxuICAvLyBDYWNoZWQgRE9NIHJlZmVyZW5jZXNcbiAgcHJpdmF0ZSB0aXRsZVNjcmVlbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1zY3JlZW4nKSE7XG4gIHByaXZhdGUgdG9wQmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvcC1iYXInKSE7XG4gIHByaXZhdGUgYm90dG9tQmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvdHRvbS1iYXInKSE7XG4gIHByaXZhdGUgaW5wdXROaWNrbmFtZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnB1dC1uaWNrbmFtZScpIGFzIEhUTUxJbnB1dEVsZW1lbnQ7XG4gIHByaXZhdGUgcGlja0ZlbWFsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwaWNrLWZlbWFsZScpITtcbiAgcHJpdmF0ZSBwaWNrTWFsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwaWNrLW1hbGUnKSE7XG4gIHByaXZhdGUgYnRuU3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0JykhO1xuICBwcml2YXRlIGJ0blRpdGxlTGFuZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdGl0bGUtbGFuZycpITtcbiAgcHJpdmF0ZSBidG5UaXRsZVN5bmMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRpdGxlLXN5bmMnKSE7XG5cbiAgcHJpdmF0ZSB0aW1lckRpc3BsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGltZXItZGlzcGxheScpITtcbiAgcHJpdmF0ZSB0aW1lckRvdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aW1lci1zdGF0dXMtZG90JykhO1xuICBwcml2YXRlIGJ0blRpbWVyVG9nZ2xlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10aW1lci10b2dnbGUnKSE7XG4gIHByaXZhdGUgYnRuVGltZXJSZXNldCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdGltZXItcmVzZXQnKSE7XG5cbiAgcHJpdmF0ZSBjb2luQ291bnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29pbi1jb3VudCcpITtcbiAgcHJpdmF0ZSBjb2luUGlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb2luLXBpbGwnKSE7XG4gIHByaXZhdGUgdG9hc3RDb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9hc3QtY29udGFpbmVyJykhO1xuXG4gIHByaXZhdGUgbWVudURyYXdlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtZW51LWRyYXdlcicpITtcbiAgcHJpdmF0ZSBtb2RhbEJhY2tkcm9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWJhY2tkcm9wJykhO1xuICBwcml2YXRlIG1vZGFsVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtdGl0bGUnKSE7XG4gIHByaXZhdGUgbW9kYWxCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWJvZHknKSE7XG5cbiAgcHJpdmF0ZSBzdGlja3lGbG9hdEJhY2tkcm9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0aWNreS1mbG9hdC1iYWNrZHJvcCcpITtcbiAgcHJpdmF0ZSBzdGlja3lGbG9hdE1ldGEgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RpY2t5LWZsb2F0LW1ldGEnKSE7XG4gIHByaXZhdGUgc3RpY2t5RmxvYXRUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0aWNreS1mbG9hdC10ZXh0JykhO1xuICBwcml2YXRlIHN0aWNreUZsb2F0Q2xvc2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RpY2t5LWZsb2F0LWNsb3NlJykhO1xuXG4gIHByaXZhdGUgY29pblJld2FyZEZ4ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvaW4tcmV3YXJkLWZ4JykhO1xuICBwcml2YXRlIGNvaW5SZXdhcmRUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvaW4tcmV3YXJkLXRleHQnKSE7XG5cbiAgcHJpdmF0ZSBhY3RTdHVkeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhY3Qtc3R1ZHknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBhY3ROYXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWN0LW5hcCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGFjdFBlbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhY3QtcGVuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYWN0UGFnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhY3QtcGFnZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGFjdEJhdGhyb29tID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FjdC1iYXRocm9vbScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIGNvbnN0cnVjdG9yKGFjdGlvbnM6IFVJQWN0aW9ucywgZ2V0U25hcHNob3Q6ICgpID0+IFJvb21Db250ZXh0U25hcHNob3QpIHtcbiAgICB0aGlzLmFjdGlvbnMgPSBhY3Rpb25zO1xuICAgIHRoaXMuZ2V0U25hcHNob3QgPSBnZXRTbmFwc2hvdDtcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRBY3RpdmVNb2RhbCgpOiBzdHJpbmcgfCBudWxsIHtcbiAgICByZXR1cm4gdGhpcy5hY3RpdmVNb2RhbDtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnBpY2tGZW1hbGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnRpdGxlU2VsZWN0ZWRHZW5kZXIgPSAnZmVtYWxlJztcbiAgICAgIHRoaXMucGlja0ZlbWFsZS5jbGFzc0xpc3QuYWRkKCdhY3RpdmUnKTtcbiAgICAgIHRoaXMucGlja01hbGUuY2xhc3NMaXN0LnJlbW92ZSgnYWN0aXZlJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnBpY2tNYWxlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy50aXRsZVNlbGVjdGVkR2VuZGVyID0gJ21hbGUnO1xuICAgICAgdGhpcy5waWNrTWFsZS5jbGFzc0xpc3QuYWRkKCdhY3RpdmUnKTtcbiAgICAgIHRoaXMucGlja0ZlbWFsZS5jbGFzc0xpc3QucmVtb3ZlKCdhY3RpdmUnKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuVGl0bGVMYW5nLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hY3Rpb25zLm9uVG9nZ2xlTGFuZ3VhZ2UoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuVGl0bGVTeW5jLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5vcGVuQXV0aE1vZGFsKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3Qgc25hcCA9IHRoaXMuZ2V0U25hcHNob3QoKTtcbiAgICAgIGNvbnN0IHN0cmluZ3MgPSB0KHNuYXAubGFuZyk7XG4gICAgICBjb25zdCByYXdOYW1lID0gdGhpcy5pbnB1dE5pY2tuYW1lLnZhbHVlLnRyaW0oKTtcbiAgICAgIGNvbnN0IG5pY2tuYW1lID0gcmF3TmFtZSB8fCBzbmFwLnByb2ZpbGUubmlja25hbWUgfHwgc3RyaW5ncy5kZWZhdWx0Tmlja25hbWU7XG4gICAgICB0aGlzLmFjdGlvbnMub25TdGFydEdhbWUobmlja25hbWUsIHRoaXMudGl0bGVTZWxlY3RlZEdlbmRlcik7XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Tmlja25hbWUuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAoZS5rZXkgPT09ICdFbnRlcicpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLmJ0blN0YXJ0LmNsaWNrKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBUb3AgYmFyXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tZW51JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5vcGVuRHJhd2VyKCkpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtbWVudScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2xvc2VEcmF3ZXIoKSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RyYXdlci1iYWNrZHJvcCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2xvc2VEcmF3ZXIoKSk7XG5cbiAgICB0aGlzLmJ0blRpbWVyVG9nZ2xlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5hY3Rpb25zLm9uVGltZXJUb2dnbGUoKSk7XG4gICAgdGhpcy5idG5UaW1lclJlc2V0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5hY3Rpb25zLm9uVGltZXJSZXNldCgpKTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tem9vbS1pbicpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuYWN0aW9ucy5vblpvb21JbigpKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXpvb20tb3V0JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5hY3Rpb25zLm9uWm9vbU91dCgpKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNhbS1yZXNldCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuYWN0aW9ucy5vbkNhbVJlc2V0KCkpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZnVsbHNjcmVlbicpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuYWN0aW9ucy5vbkZ1bGxzY3JlZW4oKSk7XG5cbiAgICB0aGlzLmNvaW5QaWxsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5vcGVuQWRNb2RhbCgpKTtcblxuICAgIC8vIEJvdHRvbSBhY3Rpb24gYmFyXG4gICAgdGhpcy5hY3RTdHVkeS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuYWN0aW9ucy5vbkFjdGlvblN0dWR5KCkpO1xuICAgIHRoaXMuYWN0TmFwLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5hY3Rpb25zLm9uQWN0aW9uTmFwKCkpO1xuICAgIHRoaXMuYWN0UGVuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5hY3Rpb25zLm9uQWN0aW9uUGVuQ2xpY2soKSk7XG4gICAgdGhpcy5hY3RQYWdlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5hY3Rpb25zLm9uQWN0aW9uUGFnZVR1cm4oKSk7XG4gICAgdGhpcy5hY3RCYXRocm9vbS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuYWN0aW9ucy5vbkFjdGlvbkJhdGhyb29tKCkpO1xuXG4gICAgLy8gRHJhd2VyIGNvbnRyb2xzXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10b2dnbGUtc291bmQnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmFjdGlvbnMub25Ub2dnbGVTb3VuZCgpKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRvZ2dsZS1sYW5nJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5hY3Rpb25zLm9uVG9nZ2xlTGFuZ3VhZ2UoKSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21lbnUtYXZhdGFyLWYnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmFjdGlvbnMub25DaGFuZ2VHZW5kZXIoJ2ZlbWFsZScpKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWVudS1hdmF0YXItbScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuYWN0aW9ucy5vbkNoYW5nZUdlbmRlcignbWFsZScpKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN3aXRjaC1wcm9maWxlJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jbG9zZURyYXdlcigpO1xuICAgICAgdGhpcy5vcGVuUHJvZmlsZU1vZGFsKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21lbnUtYWNjb3VudC1zeW5jJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jbG9zZURyYXdlcigpO1xuICAgICAgdGhpcy5vcGVuQXV0aE1vZGFsKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21lbnUtcmVudC1ib290aCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2xvc2VEcmF3ZXIoKTtcbiAgICAgIHRoaXMub3BlblJlbnRNb2RhbCgpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtZW51LXBvc3Qtbm90ZScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2xvc2VEcmF3ZXIoKTtcbiAgICAgIHRoaXMub3Blbk5vdGVQaWNrZXJNb2RhbCgpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtZW51LXdhdGNoLWFkJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jbG9zZURyYXdlcigpO1xuICAgICAgdGhpcy5vcGVuQWRNb2RhbCgpO1xuICAgIH0pO1xuXG4gICAgLy8gTW9kYWxzXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWNsb3NlJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jbG9zZU1vZGFsKCkpO1xuICAgIHRoaXMubW9kYWxCYWNrZHJvcC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBpZiAoZS50YXJnZXQgPT09IHRoaXMubW9kYWxCYWNrZHJvcCkgdGhpcy5jbG9zZU1vZGFsKCk7XG4gICAgfSk7XG5cbiAgICAvLyBGbG9hdGluZyBzdGlja3kgbm90ZSBjYXJkXG4gICAgdGhpcy5zdGlja3lGbG9hdENsb3NlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jbG9zZUZsb2F0aW5nTm90ZSgpKTtcbiAgICB0aGlzLnN0aWNreUZsb2F0QmFja2Ryb3AuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgaWYgKGUudGFyZ2V0ID09PSB0aGlzLnN0aWNreUZsb2F0QmFja2Ryb3ApIHRoaXMuY2xvc2VGbG9hdGluZ05vdGUoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBpbml0VGl0bGVGcm9tUHJvZmlsZShwcm9maWxlOiBQcm9maWxlRGF0YSk6IHZvaWQge1xuICAgIHRoaXMudGl0bGVTZWxlY3RlZEdlbmRlciA9IHByb2ZpbGUuZ2VuZGVyO1xuICAgIHRoaXMuaW5wdXROaWNrbmFtZS52YWx1ZSA9IHByb2ZpbGUubmlja25hbWU7XG4gICAgdGhpcy5waWNrRmVtYWxlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHByb2ZpbGUuZ2VuZGVyID09PSAnZmVtYWxlJyk7XG4gICAgdGhpcy5waWNrTWFsZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBwcm9maWxlLmdlbmRlciA9PT0gJ21hbGUnKTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93R2FtZXBsYXlIVUQoKTogdm9pZCB7XG4gICAgdGhpcy50aXRsZVNjcmVlbi5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnRvcEJhci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLmJvdHRvbUJhci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLnN5bmNBbGwoKTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93VGl0bGVTY3JlZW4oKTogdm9pZCB7XG4gICAgdGhpcy50aXRsZVNjcmVlbi5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLnRvcEJhci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmJvdHRvbUJhci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmNsb3NlRHJhd2VyKCk7XG4gICAgdGhpcy5jbG9zZU1vZGFsKCk7XG4gIH1cblxuICBwdWJsaWMgc2hvd1RvYXN0KG1lc3NhZ2U6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgZWwuY2xhc3NOYW1lID0gJ3RvYXN0LWl0ZW0nO1xuICAgIGVsLnRleHRDb250ZW50ID0gbWVzc2FnZTtcbiAgICB0aGlzLnRvYXN0Q29udGFpbmVyLmFwcGVuZENoaWxkKGVsKTtcbiAgICB3aGlsZSAodGhpcy50b2FzdENvbnRhaW5lci5jaGlsZHJlbi5sZW5ndGggPiAzKSB7XG4gICAgICB0aGlzLnRvYXN0Q29udGFpbmVyLmZpcnN0Q2hpbGQ/LnJlbW92ZSgpO1xuICAgIH1cbiAgICB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBlbC5yZW1vdmUoKTtcbiAgICB9LCAyNjAwKTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5Q29pblJvbGxBbmltYXRpb24oYW1vdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmNvaW5SZXdhcmRUZXh0LnRleHRDb250ZW50ID0gYCske2Ftb3VudH1gO1xuICAgIHRoaXMuY29pblJld2FyZEZ4LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMuY29pblJld2FyZEZ4LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0sIDE0NTApO1xuICB9XG5cbiAgcHVibGljIG9wZW5EcmF3ZXIoKTogdm9pZCB7XG4gICAgdGhpcy5zeW5jQWxsKCk7XG4gICAgdGhpcy5tZW51RHJhd2VyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMubWVudURyYXdlci5zZXRBdHRyaWJ1dGUoJ2FyaWEtaGlkZGVuJywgJ2ZhbHNlJyk7XG4gICAgdGhpcy5hY3RpdmVNb2RhbCA9ICdtZW51JztcbiAgfVxuXG4gIHB1YmxpYyBjbG9zZURyYXdlcigpOiB2b2lkIHtcbiAgICB0aGlzLm1lbnVEcmF3ZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5tZW51RHJhd2VyLnNldEF0dHJpYnV0ZSgnYXJpYS1oaWRkZW4nLCAndHJ1ZScpO1xuICAgIGlmICh0aGlzLmFjdGl2ZU1vZGFsID09PSAnbWVudScpIHRoaXMuYWN0aXZlTW9kYWwgPSBudWxsO1xuICB9XG5cbiAgcHVibGljIGNsb3NlTW9kYWwoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuYWRUaW1lckhhbmRsZSAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFySW50ZXJ2YWwodGhpcy5hZFRpbWVySGFuZGxlKTtcbiAgICAgIHRoaXMuYWRUaW1lckhhbmRsZSA9IG51bGw7XG4gICAgfVxuICAgIHRoaXMubW9kYWxCYWNrZHJvcC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLm1vZGFsQm9keS5pbm5lckhUTUwgPSAnJztcbiAgICB0aGlzLmFjdGl2ZU1vZGFsID0gbnVsbDtcbiAgfVxuXG4gIHB1YmxpYyBvcGVuRmxvYXRpbmdOb3RlKG5vdGU6IFN0aWNreU5vdGUsIHNlYXRMYWJlbDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuZ2V0U25hcHNob3QoKTtcbiAgICBjb25zdCBzdHJpbmdzID0gdChzbmFwLmxhbmcpO1xuICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RpY2t5LWZsb2F0LWNhcmQnKSE7XG4gICAgY2FyZC5zdHlsZS5iYWNrZ3JvdW5kID0gYGxpbmVhci1ncmFkaWVudCgxNjVkZWcsICR7bm90ZS5jb2xvcn0gMCUsICNmMWRlN2EgMTAwJSlgO1xuICAgIHRoaXMuc3RpY2t5RmxvYXRNZXRhLnRleHRDb250ZW50ID0gYCR7c2VhdExhYmVsfSBcdTAwQjcgJHtub3RlLmF1dGhvcn1gO1xuICAgIHRoaXMuc3RpY2t5RmxvYXRUZXh0LnRleHRDb250ZW50ID0gbm90ZS50ZXh0O1xuICAgIHRoaXMuc3RpY2t5RmxvYXRDbG9zZS50ZXh0Q29udGVudCA9IHN0cmluZ3Mubm90ZUNsb3NlO1xuICAgIHRoaXMuc3RpY2t5RmxvYXRCYWNrZHJvcC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLmFjdGl2ZU1vZGFsID0gJ3N0aWNreS1jYXJkJztcbiAgfVxuXG4gIHB1YmxpYyBjbG9zZUZsb2F0aW5nTm90ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnN0aWNreUZsb2F0QmFja2Ryb3AuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgaWYgKHRoaXMuYWN0aXZlTW9kYWwgPT09ICdzdGlja3ktY2FyZCcpIHRoaXMuYWN0aXZlTW9kYWwgPSBudWxsO1xuICB9XG5cbiAgcHVibGljIHN5bmNBbGwoKTogdm9pZCB7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuZ2V0U25hcHNob3QoKTtcbiAgICBjb25zdCBzdHJpbmdzID0gdChzbmFwLmxhbmcpO1xuXG4gICAgLy8gVGl0bGUgc2NyZWVuIGxvY2FsaXphdGlvblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS10YWdsaW5lJykhLnRleHRDb250ZW50ID0gc3RyaW5ncy50YWdsaW5lO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYmwtbmlja25hbWUnKSEudGV4dENvbnRlbnQgPSBzdHJpbmdzLm5pY2tuYW1lTGFiZWw7XG4gICAgdGhpcy5pbnB1dE5pY2tuYW1lLnBsYWNlaG9sZGVyID0gc3RyaW5ncy5uaWNrbmFtZVBsYWNlaG9sZGVyO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYmwtYXZhdGFyLXBpY2snKSEudGV4dENvbnRlbnQgPSBzdHJpbmdzLmF2YXRhclBpY2tMYWJlbDtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGJsLWZlbWFsZScpIS50ZXh0Q29udGVudCA9IHN0cmluZ3MuZmVtYWxlO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYmwtbWFsZScpIS50ZXh0Q29udGVudCA9IHN0cmluZ3MubWFsZTtcbiAgICB0aGlzLmJ0blN0YXJ0LnRleHRDb250ZW50ID0gc3RyaW5ncy5lbnRlclJvb207XG5cbiAgICBjb25zdCBsYmxUaXRsZVN5bmMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGJsLXRpdGxlLXN5bmMnKTtcbiAgICBpZiAobGJsVGl0bGVTeW5jKSB7XG4gICAgICBsYmxUaXRsZVN5bmMudGV4dENvbnRlbnQgPVxuICAgICAgICBzbmFwLmF1dGguc3RhdGUgPT09ICdzeW5jZWQnID8gc3RyaW5ncy5zeW5jU3RhdHVzU3luY2VkIDogc3RyaW5ncy5zeW5jQnRuTGFiZWw7XG4gICAgfVxuXG4gICAgLy8gVG9wIGJhclxuICAgIHRoaXMuY29pbkNvdW50LnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAucHJvZmlsZS5jb2lucyk7XG5cbiAgICAvLyBUaW1lciBkaXNwbGF5XG4gICAgY29uc3QgbWlucyA9IE1hdGguZmxvb3Ioc25hcC50aW1lclNlY29uZHMgLyA2MCk7XG4gICAgY29uc3Qgc2VjcyA9IHNuYXAudGltZXJTZWNvbmRzICUgNjA7XG4gICAgdGhpcy50aW1lckRpc3BsYXkudGV4dENvbnRlbnQgPSBgJHtTdHJpbmcobWlucykucGFkU3RhcnQoMiwgJzAnKX06JHtTdHJpbmcoc2VjcykucGFkU3RhcnQoMiwgJzAnKX1gO1xuICAgIHRoaXMudGltZXJEb3QuY2xhc3NOYW1lID0gYHN0YXR1cy1kb3QgJHtzbmFwLnRpbWVyUnVubmluZyA/ICdydW5uaW5nJyA6ICdwYXVzZWQnfWA7XG4gICAgdGhpcy5idG5UaW1lclRvZ2dsZS50ZXh0Q29udGVudCA9IHNuYXAudGltZXJSdW5uaW5nID8gJ1x1MjNGOCcgOiAnXHUyNUI2JztcblxuICAgIC8vIEJvdHRvbSBBY3Rpb24gQmFyXG4gICAgdGhpcy5hY3RTdHVkeS5xdWVyeVNlbGVjdG9yKCcuYWN0LWxhYmVsJykhLnRleHRDb250ZW50ID0gc3RyaW5ncy5hY3RTdHVkeTtcbiAgICB0aGlzLmFjdE5hcC5xdWVyeVNlbGVjdG9yKCcuYWN0LWxhYmVsJykhLnRleHRDb250ZW50ID0gc3RyaW5ncy5hY3ROYXA7XG4gICAgdGhpcy5hY3RQZW4ucXVlcnlTZWxlY3RvcignLmFjdC1sYWJlbCcpIS50ZXh0Q29udGVudCA9IHN0cmluZ3MuYWN0UGVuO1xuICAgIHRoaXMuYWN0UGFnZS5xdWVyeVNlbGVjdG9yKCcuYWN0LWxhYmVsJykhLnRleHRDb250ZW50ID0gc3RyaW5ncy5hY3RQYWdlO1xuICAgIHRoaXMuYWN0QmF0aHJvb20ucXVlcnlTZWxlY3RvcignLmFjdC1sYWJlbCcpIS50ZXh0Q29udGVudCA9IHN0cmluZ3MuYWN0QmF0aHJvb207XG5cbiAgICBjb25zdCBpc1NlYXRlZCA9IHNuYXAucG9zZSA9PT0gJ3NlYXRlZCc7XG4gICAgY29uc3QgaXNOYXBwaW5nID0gc25hcC5wb3NlID09PSAnbmFwJztcbiAgICBjb25zdCBpc0F3YXlPclN0YW5kaW5nID0gc25hcC5wb3NlID09PSAnYXdheScgfHwgc25hcC5wb3NlID09PSAnc3RhbmRpbmcnIHx8IHNuYXAucG9zZSA9PT0gJ3dhbGtpbmcnO1xuXG4gICAgdGhpcy5hY3RTdHVkeS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUtc3RhdGUnLCBpc1NlYXRlZCk7XG4gICAgdGhpcy5hY3ROYXAuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlLXN0YXRlJywgaXNOYXBwaW5nKTtcbiAgICB0aGlzLmFjdEJhdGhyb29tLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZS1zdGF0ZScsIHNuYXAucG9zZSA9PT0gJ2F3YXknKTtcblxuICAgIHRoaXMuYWN0TmFwLmRpc2FibGVkID0gaXNBd2F5T3JTdGFuZGluZztcbiAgICB0aGlzLmFjdFBlbi5kaXNhYmxlZCA9IGlzQXdheU9yU3RhbmRpbmcgfHwgaXNOYXBwaW5nO1xuICAgIHRoaXMuYWN0UGFnZS5kaXNhYmxlZCA9IGlzQXdheU9yU3RhbmRpbmcgfHwgaXNOYXBwaW5nO1xuXG4gICAgLy8gSGFtYnVyZ2VyIERyYXdlclxuICAgIGNvbnN0IGF2YXRhckltZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkcmF3ZXItYXZhdGFyLWltZycpIGFzIEhUTUxJbWFnZUVsZW1lbnQ7XG4gICAgYXZhdGFySW1nLnNyYyA9IHNuYXAucHJvZmlsZS5nZW5kZXIgPT09ICdmZW1hbGUnID8gJ2Fzc2V0cy9zcHJpdGVzL2F2YXRhcl9mZW1hbGUucG5nJyA6ICdhc3NldHMvc3ByaXRlcy9hdmF0YXJfbWFsZS5wbmcnO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkcmF3ZXItcHJvZi1uYW1lJykhLnRleHRDb250ZW50ID0gc25hcC5wcm9maWxlLm5pY2tuYW1lO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkcmF3ZXItcHJvZi1jb2lucycpIS50ZXh0Q29udGVudCA9IGAke3NuYXAucHJvZmlsZS5jb2luc30gJHtzdHJpbmdzLmNvaW5zVW5pdH1gO1xuXG4gICAgY29uc3QgaGFzQWN0aXZlUmVudGFsID0gaXNCb290aFJlbnRhbEFjdGl2ZShzbmFwLnByb2ZpbGUpO1xuICAgIGNvbnN0IHJlbnRlZFNlYXQgPSBoYXNBY3RpdmVSZW50YWwgPyBnZXRTZWF0QnlJZChzbmFwLnByb2ZpbGUucmVudGVkQm9vdGhJZCkgOiB1bmRlZmluZWQ7XG4gICAgY29uc3QgYm9vdGhUZXh0ID0gcmVudGVkU2VhdFxuICAgICAgPyBzbmFwLmxhbmcgPT09ICdrbydcbiAgICAgICAgPyByZW50ZWRTZWF0LmxhYmVsS29cbiAgICAgICAgOiByZW50ZWRTZWF0LmxhYmVsRW5cbiAgICAgIDogc3RyaW5ncy5mcmVlU2VhdDtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHJhd2VyLWJvb3RoLXN0YXR1cycpIS50ZXh0Q29udGVudCA9IGJvb3RoVGV4dDtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN3aXRjaC1wcm9maWxlJykhLnRleHRDb250ZW50ID0gc3RyaW5ncy5zd2l0Y2hQcm9maWxlQnRuO1xuXG4gICAgY29uc3QgbGJsTWVudVN5bmMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGJsLW1lbnUtc3luYycpO1xuICAgIGlmIChsYmxNZW51U3luYykgbGJsTWVudVN5bmMudGV4dENvbnRlbnQgPSBzdHJpbmdzLnN5bmNCdG5MYWJlbDtcbiAgICBjb25zdCBzeW5jQmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHJhd2VyLXN5bmMtYmFkZ2UnKTtcbiAgICBpZiAoc3luY0JhZGdlKSB7XG4gICAgICBpZiAoc25hcC5hdXRoLnN0YXRlID09PSAnc3luY2VkJykge1xuICAgICAgICBzeW5jQmFkZ2UudGV4dENvbnRlbnQgPSBzbmFwLmxhbmcgPT09ICdrbycgPyAnXHVCM0Q5XHVBRTMwXHVENjU0JyA6ICdTeW5jZWQnO1xuICAgICAgfSBlbHNlIGlmIChzbmFwLmF1dGguc3RhdGUgPT09ICdzeW5jaW5nJykge1xuICAgICAgICBzeW5jQmFkZ2UudGV4dENvbnRlbnQgPSAnLi4uJztcbiAgICAgIH0gZWxzZSBpZiAoc25hcC5hdXRoLnN0YXRlID09PSAnZXJyb3InKSB7XG4gICAgICAgIHN5bmNCYWRnZS50ZXh0Q29udGVudCA9ICchJztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHN5bmNCYWRnZS50ZXh0Q29udGVudCA9IHNuYXAubGFuZyA9PT0gJ2tvJyA/ICdcdUI4NUNcdUNFRUMnIDogJ0xvY2FsJztcbiAgICAgIH1cbiAgICB9XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGJsLXNvdW5kJykhLnRleHRDb250ZW50ID0gc3RyaW5ncy5zb3VuZExhYmVsO1xuICAgIGNvbnN0IGJ0blNvdW5kID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi10b2dnbGUtc291bmQnKSE7XG4gICAgYnRuU291bmQudGV4dENvbnRlbnQgPSBzbmFwLnNvdW5kRW5hYmxlZCA/ICdPTicgOiAnT0ZGJztcbiAgICBidG5Tb3VuZC5jbGFzc0xpc3QudG9nZ2xlKCdvbicsIHNuYXAuc291bmRFbmFibGVkKTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYmwtbGFuZycpIS50ZXh0Q29udGVudCA9IHN0cmluZ3MubGFuZ0xhYmVsO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdG9nZ2xlLWxhbmcnKSEudGV4dENvbnRlbnQgPSBzbmFwLmxhbmcgPT09ICdrbycgPyAnXHVENTVDXHVBRDZEXHVDNUI0JyA6ICdFbmdsaXNoJztcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYmwtbWVudS1hdmF0YXInKSEudGV4dENvbnRlbnQgPSBzdHJpbmdzLmF2YXRhckxhYmVsO1xuICAgIGNvbnN0IGZCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWVudS1hdmF0YXItZicpITtcbiAgICBjb25zdCBtQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21lbnUtYXZhdGFyLW0nKSE7XG4gICAgZkJ0bi50ZXh0Q29udGVudCA9IHN0cmluZ3MuZmVtYWxlU2hvcnQ7XG4gICAgbUJ0bi50ZXh0Q29udGVudCA9IHN0cmluZ3MubWFsZVNob3J0O1xuICAgIGZCdG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5wcm9maWxlLmdlbmRlciA9PT0gJ2ZlbWFsZScpO1xuICAgIG1CdG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5wcm9maWxlLmdlbmRlciA9PT0gJ21hbGUnKTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYmwtcmVudC1ib290aCcpIS50ZXh0Q29udGVudCA9IHN0cmluZ3MucmVudEJvb3RoQnRuO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYmwtcG9zdC1ub3RlJykhLnRleHRDb250ZW50ID0gc3RyaW5ncy5wb3N0Tm90ZUJ0bjtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGJsLXdhdGNoLWFkJykhLnRleHRDb250ZW50ID0gc3RyaW5ncy53YXRjaEFkQnRuO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYmwtc2hvcCcpIS50ZXh0Q29udGVudCA9IHN0cmluZ3Muc2hvcEJ0bjtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGJsLXNob3Atc29vbicpIS50ZXh0Q29udGVudCA9IHN0cmluZ3Muc2hvcFNvb247XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FkLXF1b3RhLWJhZGdlJykhLnRleHRDb250ZW50ID0gYCR7TWF0aC5tYXgoMCwgNSAtIHNuYXAucHJvZmlsZS5hZENvdW50VG9kYXkpfS81YDtcbiAgfVxuXG4gIHB1YmxpYyBvcGVuUmVudE1vZGFsKHByZXNlbGVjdFNlYXRJZD86IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHNuYXAgPSB0aGlzLmdldFNuYXBzaG90KCk7XG4gICAgY29uc3Qgc3RyaW5ncyA9IHQoc25hcC5sYW5nKTtcbiAgICB0aGlzLmFjdGl2ZU1vZGFsID0gJ3JlbnQnO1xuICAgIHRoaXMubW9kYWxUaXRsZS50ZXh0Q29udGVudCA9IHN0cmluZ3MucmVudE1vZGFsVGl0bGU7XG5cbiAgICBjb25zdCBib290aHMgPSBTRUFUUy5maWx0ZXIoKHMpID0+IHMua2luZCA9PT0gJ2Jvb3RoJyk7XG4gICAgY29uc3QgYWN0aXZlT3duZWRJZCA9IGlzQm9vdGhSZW50YWxBY3RpdmUoc25hcC5wcm9maWxlKSA/IHNuYXAucHJvZmlsZS5yZW50ZWRCb290aElkIDogbnVsbDtcbiAgICBpZiAocHJlc2VsZWN0U2VhdElkKSB7XG4gICAgICB0aGlzLnNlbGVjdGVkUmVudEJvb3RoSWQgPSBwcmVzZWxlY3RTZWF0SWQ7XG4gICAgfSBlbHNlIGlmIChhY3RpdmVPd25lZElkKSB7XG4gICAgICB0aGlzLnNlbGVjdGVkUmVudEJvb3RoSWQgPSBhY3RpdmVPd25lZElkO1xuICAgIH0gZWxzZSBpZiAoIXRoaXMuc2VsZWN0ZWRSZW50Qm9vdGhJZCkge1xuICAgICAgY29uc3QgZmlyc3RGcmVlID0gYm9vdGhzLmZpbmQoKGIpID0+ICFzbmFwLnNlYXRPY2N1cGFudE5hbWUoYi5pZCkpO1xuICAgICAgdGhpcy5zZWxlY3RlZFJlbnRCb290aElkID0gZmlyc3RGcmVlID8gZmlyc3RGcmVlLmlkIDogYm9vdGhzWzBdLmlkO1xuICAgIH1cblxuICAgIGNvbnN0IHJlbmRlckJvZHkgPSAoKSA9PiB7XG4gICAgICBjb25zdCBjdXIgPSB0aGlzLmdldFNuYXBzaG90KCk7XG4gICAgICBjb25zdCBzID0gdChjdXIubGFuZyk7XG4gICAgICB0aGlzLm1vZGFsQm9keS5pbm5lckhUTUwgPSAnJztcblxuICAgICAgY29uc3QgZGVzYyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3AnKTtcbiAgICAgIGRlc2Muc3R5bGUubWFyZ2luID0gJzAnO1xuICAgICAgZGVzYy5zdHlsZS5jb2xvciA9ICcjZTBkM2JjJztcbiAgICAgIGRlc2MudGV4dENvbnRlbnQgPSBzLnJlbnREZXNjO1xuICAgICAgdGhpcy5tb2RhbEJvZHkuYXBwZW5kQ2hpbGQoZGVzYyk7XG5cbiAgICAgIGNvbnN0IG93bmVkSWQgPSBpc0Jvb3RoUmVudGFsQWN0aXZlKGN1ci5wcm9maWxlKSA/IGN1ci5wcm9maWxlLnJlbnRlZEJvb3RoSWQgOiBudWxsO1xuICAgICAgaWYgKG93bmVkSWQgJiYgY3VyLnByb2ZpbGUucmVudGVkVW50aWwpIHtcbiAgICAgICAgY29uc3QgcmVtTXMgPSBNYXRoLm1heCgwLCBjdXIucHJvZmlsZS5yZW50ZWRVbnRpbCAtIERhdGUubm93KCkpO1xuICAgICAgICBjb25zdCByZW1NaW5zID0gTWF0aC5jZWlsKHJlbU1zIC8gNjAwMDApO1xuICAgICAgICBjb25zdCBvd25lZEluZm8gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgICAgb3duZWRJbmZvLnN0eWxlLnBhZGRpbmcgPSAnOHB4IDEwcHgnO1xuICAgICAgICBvd25lZEluZm8uc3R5bGUuYmFja2dyb3VuZCA9ICdyZ2JhKDI1NSwgMjA3LCAxMTIsIDAuMTQpJztcbiAgICAgICAgb3duZWRJbmZvLnN0eWxlLmJvcmRlciA9ICcxcHggc29saWQgI2ZmY2Y3MCc7XG4gICAgICAgIG93bmVkSW5mby5zdHlsZS5ib3JkZXJSYWRpdXMgPSAnNnB4JztcbiAgICAgICAgY29uc3Qgc2VhdE9iaiA9IGdldFNlYXRCeUlkKG93bmVkSWQpO1xuICAgICAgICBjb25zdCBzZWF0TGFiZWwgPSBzZWF0T2JqID8gKGN1ci5sYW5nID09PSAna28nID8gc2VhdE9iai5sYWJlbEtvIDogc2VhdE9iai5sYWJlbEVuKSA6IG93bmVkSWQ7XG4gICAgICAgIG93bmVkSW5mby50ZXh0Q29udGVudCA9IGAke3NlYXRMYWJlbH0gXHUwMEI3ICR7cy5yZW1haW5pbmdSZW50YWx9OiAke3JlbU1pbnN9bWA7XG4gICAgICAgIHRoaXMubW9kYWxCb2R5LmFwcGVuZENoaWxkKG93bmVkSW5mbyk7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHNlY0Jvb3RoID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBzZWNCb290aC5zdHlsZS5mb250V2VpZ2h0ID0gJzcwMCc7XG4gICAgICBzZWNCb290aC50ZXh0Q29udGVudCA9IHMuc2VsZWN0Qm9vdGg7XG4gICAgICB0aGlzLm1vZGFsQm9keS5hcHBlbmRDaGlsZChzZWNCb290aCk7XG5cbiAgICAgIGNvbnN0IGdyaWQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGdyaWQuY2xhc3NOYW1lID0gJ2Jvb3RoLWdyaWQnO1xuICAgICAgZm9yIChjb25zdCBib290aCBvZiBib290aHMpIHtcbiAgICAgICAgY29uc3Qgb2NjID0gY3VyLnNlYXRPY2N1cGFudE5hbWUoYm9vdGguaWQpO1xuICAgICAgICBjb25zdCBpc093bmVkQnlQbGF5ZXIgPSBvd25lZElkID09PSBib290aC5pZDtcbiAgICAgICAgY29uc3QgaXNUYWtlbkJ5T3RoZXIgPSBCb29sZWFuKG9jYyAmJiAhb2NjLmlzUGxheWVyKTtcbiAgICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICAgIGJ0bi5jbGFzc05hbWUgPSBgYm9vdGgtdGlsZS1idG4gJHt0aGlzLnNlbGVjdGVkUmVudEJvb3RoSWQgPT09IGJvb3RoLmlkID8gJ3NlbGVjdGVkJyA6ICcnfSAke2lzVGFrZW5CeU90aGVyID8gJ3Rha2VuJyA6ICcnfWA7XG4gICAgICAgIGNvbnN0IGxhYmVsID0gY3VyLmxhbmcgPT09ICdrbycgPyBib290aC5sYWJlbEtvIDogYm9vdGgubGFiZWxFbjtcbiAgICAgICAgY29uc3Qgc3ViID0gaXNPd25lZEJ5UGxheWVyID8gcy5ib290aE1pbmVCYWRnZSA6IG9jYyA/IG9jYy5uYW1lIDogcy5vcGVuU2VhdDtcbiAgICAgICAgYnRuLmlubmVySFRNTCA9IGA8c3Ryb25nPiR7bGFiZWx9PC9zdHJvbmc+PHNwYW4gc3R5bGU9XCJmb250LXNpemU6MTFweDtjb2xvcjoke2lzT3duZWRCeVBsYXllciA/ICcjZmZjZjcwJyA6ICcjY2JiZGE0J31cIj4ke3N1Yn08L3NwYW4+YDtcbiAgICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuc2VsZWN0ZWRSZW50Qm9vdGhJZCA9IGJvb3RoLmlkO1xuICAgICAgICAgIHJlbmRlckJvZHkoKTtcbiAgICAgICAgfSk7XG4gICAgICAgIGdyaWQuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICAgIH1cbiAgICAgIHRoaXMubW9kYWxCb2R5LmFwcGVuZENoaWxkKGdyaWQpO1xuXG4gICAgICBjb25zdCBibG9ja2VkQnlPd25PdGhlciA9IEJvb2xlYW4ob3duZWRJZCAmJiB0aGlzLnNlbGVjdGVkUmVudEJvb3RoSWQgJiYgdGhpcy5zZWxlY3RlZFJlbnRCb290aElkICE9PSBvd25lZElkKTtcbiAgICAgIGNvbnN0IHNlbGVjdGVkT2NjID0gdGhpcy5zZWxlY3RlZFJlbnRCb290aElkID8gY3VyLnNlYXRPY2N1cGFudE5hbWUodGhpcy5zZWxlY3RlZFJlbnRCb290aElkKSA6IG51bGw7XG4gICAgICBjb25zdCBibG9ja2VkQnlPdGhlclVzZXIgPSBCb29sZWFuKHNlbGVjdGVkT2NjICYmICFzZWxlY3RlZE9jYy5pc1BsYXllcik7XG5cbiAgICAgIGlmIChibG9ja2VkQnlPd25PdGhlcikge1xuICAgICAgICBjb25zdCB3YXJuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgIHdhcm4uc3R5bGUuZm9udFNpemUgPSAnMTJweCc7XG4gICAgICAgIHdhcm4uc3R5bGUuY29sb3IgPSAnI2ZmYjI0Nic7XG4gICAgICAgIHdhcm4udGV4dENvbnRlbnQgPSBzLmFscmVhZHlPd25Cb290aDtcbiAgICAgICAgdGhpcy5tb2RhbEJvZHkuYXBwZW5kQ2hpbGQod2Fybik7XG4gICAgICB9IGVsc2UgaWYgKGJsb2NrZWRCeU90aGVyVXNlcikge1xuICAgICAgICBjb25zdCB3YXJuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgIHdhcm4uc3R5bGUuZm9udFNpemUgPSAnMTJweCc7XG4gICAgICAgIHdhcm4uc3R5bGUuY29sb3IgPSAnI2ZmYjI0Nic7XG4gICAgICAgIHdhcm4udGV4dENvbnRlbnQgPSBzLmJvb3RoT2NjdXBpZWQ7XG4gICAgICAgIHRoaXMubW9kYWxCb2R5LmFwcGVuZENoaWxkKHdhcm4pO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBzZWNEdXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIHNlY0R1ci5zdHlsZS5mb250V2VpZ2h0ID0gJzcwMCc7XG4gICAgICBzZWNEdXIudGV4dENvbnRlbnQgPSBzLnNlbGVjdER1cmF0aW9uO1xuICAgICAgdGhpcy5tb2RhbEJvZHkuYXBwZW5kQ2hpbGQoc2VjRHVyKTtcblxuICAgICAgY29uc3QgdGllcnMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIHRpZXJzLmNsYXNzTmFtZSA9ICd0aWVyLWdyaWQnO1xuICAgICAgZm9yIChjb25zdCB0aWVyIG9mIFJFTlRBTF9USUVSUykge1xuICAgICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgICAgYnRuLmNsYXNzTmFtZSA9ICd0aWVyLWJ0bic7XG4gICAgICAgIGJ0bi5pbm5lckhUTUwgPSBgPHNwYW4+JHt0aWVyLmhvdXJzfSR7cy5ob3VyVW5pdH08L3NwYW4+PHNwYW4gY2xhc3M9XCJ0aWVyLXByaWNlXCI+JHt0aWVyLnByaWNlfSAke3MuY29pbnNVbml0fTwvc3Bhbj5gO1xuICAgICAgICBidG4uZGlzYWJsZWQgPSBjdXIucHJvZmlsZS5jb2lucyA8IHRpZXIucHJpY2UgfHwgYmxvY2tlZEJ5T3duT3RoZXIgfHwgYmxvY2tlZEJ5T3RoZXJVc2VyO1xuICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgaWYgKCF0aGlzLnNlbGVjdGVkUmVudEJvb3RoSWQpIHJldHVybjtcbiAgICAgICAgICBjb25zdCBvayA9IHRoaXMuYWN0aW9ucy5vblJlbnRCb290aCh0aGlzLnNlbGVjdGVkUmVudEJvb3RoSWQsIHRpZXIuaG91cnMpO1xuICAgICAgICAgIGlmIChvaykgdGhpcy5jbG9zZU1vZGFsKCk7XG4gICAgICAgIH0pO1xuICAgICAgICB0aWVycy5hcHBlbmRDaGlsZChidG4pO1xuICAgICAgfVxuICAgICAgdGhpcy5tb2RhbEJvZHkuYXBwZW5kQ2hpbGQodGllcnMpO1xuICAgIH07XG5cbiAgICByZW5kZXJCb2R5KCk7XG4gICAgdGhpcy5tb2RhbEJhY2tkcm9wLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHVibGljIG9wZW5Ob3RlUGlja2VyTW9kYWwoKTogdm9pZCB7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuZ2V0U25hcHNob3QoKTtcbiAgICBjb25zdCBzdHJpbmdzID0gdChzbmFwLmxhbmcpO1xuICAgIHRoaXMuYWN0aXZlTW9kYWwgPSAnbm90ZS1waWNrZXInO1xuICAgIHRoaXMubW9kYWxUaXRsZS50ZXh0Q29udGVudCA9IHN0cmluZ3Mubm90ZU1vZGFsVGl0bGU7XG4gICAgdGhpcy5tb2RhbEJvZHkuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBjb25zdCB0aXAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdwJyk7XG4gICAgdGlwLnN0eWxlLm1hcmdpbiA9ICcwJztcbiAgICB0aXAudGV4dENvbnRlbnQgPSBzdHJpbmdzLm5vdGVQaWNrVGFyZ2V0O1xuICAgIHRoaXMubW9kYWxCb2R5LmFwcGVuZENoaWxkKHRpcCk7XG5cbiAgICBjb25zdCBncmlkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgZ3JpZC5jbGFzc05hbWUgPSAnYm9vdGgtZ3JpZCc7XG4gICAgZm9yIChjb25zdCBzZWF0IG9mIFNFQVRTKSB7XG4gICAgICBjb25zdCBvY2MgPSBzbmFwLnNlYXRPY2N1cGFudE5hbWUoc2VhdC5pZCk7XG4gICAgICBjb25zdCBjb3VudCA9IChzbmFwLm5vdGVzQnlTZWF0W3NlYXQuaWRdID8/IFtdKS5sZW5ndGg7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ2Jvb3RoLXRpbGUtYnRuJztcbiAgICAgIGNvbnN0IGxhYmVsID0gc25hcC5sYW5nID09PSAna28nID8gc2VhdC5sYWJlbEtvIDogc2VhdC5sYWJlbEVuO1xuICAgICAgY29uc3Qgd2hvID0gb2NjID8gb2NjLm5hbWUgOiBzdHJpbmdzLm9wZW5TZWF0O1xuICAgICAgYnRuLmlubmVySFRNTCA9IGA8c3Ryb25nPiR7bGFiZWx9PC9zdHJvbmc+PHNwYW4gc3R5bGU9XCJmb250LXNpemU6MTFweDtjb2xvcjojY2JiZGE0XCI+JHt3aG99IFx1MDBCNyBcdUQ4M0RcdURDREQgJHtjb3VudH0vODwvc3Bhbj5gO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmFjdGlvbnMub25Gb2N1c1NlYXQoc2VhdC5pZCk7XG4gICAgICAgIHRoaXMub3BlbkJvb3RoSW5zcGVjdG9yKHNlYXQuaWQpO1xuICAgICAgfSk7XG4gICAgICBncmlkLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgfVxuICAgIHRoaXMubW9kYWxCb2R5LmFwcGVuZENoaWxkKGdyaWQpO1xuICAgIHRoaXMubW9kYWxCYWNrZHJvcC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHB1YmxpYyBvcGVuQm9vdGhJbnNwZWN0b3Ioc2VhdElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBzbmFwID0gdGhpcy5nZXRTbmFwc2hvdCgpO1xuICAgIGNvbnN0IHN0cmluZ3MgPSB0KHNuYXAubGFuZyk7XG4gICAgY29uc3Qgc2VhdCA9IGdldFNlYXRCeUlkKHNlYXRJZCk7XG4gICAgaWYgKCFzZWF0KSByZXR1cm47XG5cbiAgICB0aGlzLmFjdGl2ZU1vZGFsID0gYGJvb3RoOiR7c2VhdElkfWA7XG4gICAgY29uc3Qgc2VhdExhYmVsID0gc25hcC5sYW5nID09PSAna28nID8gc2VhdC5sYWJlbEtvIDogc2VhdC5sYWJlbEVuO1xuICAgIGNvbnN0IG9jYyA9IHNuYXAuc2VhdE9jY3VwYW50TmFtZShzZWF0SWQpO1xuICAgIHRoaXMubW9kYWxUaXRsZS50ZXh0Q29udGVudCA9IG9jYyA/IGAke3NlYXRMYWJlbH0gXHUwMEI3ICR7b2NjLm5hbWV9YCA6IHNlYXRMYWJlbDtcblxuICAgIGNvbnN0IHJlbmRlckJvZHkgPSAoKSA9PiB7XG4gICAgICBjb25zdCBjdXIgPSB0aGlzLmdldFNuYXBzaG90KCk7XG4gICAgICBjb25zdCBzID0gdChjdXIubGFuZyk7XG4gICAgICBjb25zdCBub3RlcyA9IGN1ci5ub3Rlc0J5U2VhdFtzZWF0SWRdID8/IFtdO1xuICAgICAgdGhpcy5tb2RhbEJvZHkuaW5uZXJIVE1MID0gJyc7XG5cbiAgICAgIGlmIChub3Rlcy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgY29uc3QgZW1wdHkgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgICAgZW1wdHkuc3R5bGUuY29sb3IgPSAnI2NiYmRhNCc7XG4gICAgICAgIGVtcHR5LnRleHRDb250ZW50ID0gcy5ub3RlRW1wdHk7XG4gICAgICAgIHRoaXMubW9kYWxCb2R5LmFwcGVuZENoaWxkKGVtcHR5KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGJvYXJkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgIGJvYXJkLmNsYXNzTmFtZSA9ICdub3Rlcy1ib2FyZCc7XG4gICAgICAgIGZvciAoY29uc3Qgbm90ZSBvZiBub3Rlcykge1xuICAgICAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgICBjYXJkLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgICAgICBjYXJkLmNsYXNzTmFtZSA9ICdub3RlLXRodW1iJztcbiAgICAgICAgICBjYXJkLnN0eWxlLmJhY2tncm91bmQgPSBub3RlLmNvbG9yO1xuICAgICAgICAgIGNhcmQuaW5uZXJIVE1MID0gYDxzcGFuPiR7dGhpcy5lc2NhcGVIdG1sKG5vdGUudGV4dCl9PC9zcGFuPjxzcGFuIGNsYXNzPVwibm90ZS10aHVtYi1hdXRob3JcIj5cdTIwMTQgJHt0aGlzLmVzY2FwZUh0bWwobm90ZS5hdXRob3IpfTwvc3Bhbj5gO1xuICAgICAgICAgIGNhcmQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLm9wZW5GbG9hdGluZ05vdGUobm90ZSwgc2VhdExhYmVsKTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgICBib2FyZC5hcHBlbmRDaGlsZChjYXJkKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLm1vZGFsQm9keS5hcHBlbmRDaGlsZChib2FyZCk7XG4gICAgICB9XG5cbiAgICAgIC8vIENvbXBvc2VyXG4gICAgICBjb25zdCBjb21wb3NlciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY29tcG9zZXIuY2xhc3NOYW1lID0gJ25vdGUtY29tcG9zZS1ib3gnO1xuXG4gICAgICBjb25zdCB0ZXh0YXJlYSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3RleHRhcmVhJyk7XG4gICAgICB0ZXh0YXJlYS5yb3dzID0gMjtcbiAgICAgIHRleHRhcmVhLm1heExlbmd0aCA9IDQwO1xuICAgICAgdGV4dGFyZWEucGxhY2Vob2xkZXIgPSBzLm5vdGVQbGFjZWhvbGRlcjtcblxuICAgICAgY29uc3Qgcm93Qm90dG9tID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICByb3dCb3R0b20uc3R5bGUuZGlzcGxheSA9ICdmbGV4JztcbiAgICAgIHJvd0JvdHRvbS5zdHlsZS5qdXN0aWZ5Q29udGVudCA9ICdzcGFjZS1iZXR3ZWVuJztcbiAgICAgIHJvd0JvdHRvbS5zdHlsZS5hbGlnbkl0ZW1zID0gJ2NlbnRlcic7XG4gICAgICByb3dCb3R0b20uc3R5bGUuZ2FwID0gJzhweCc7XG5cbiAgICAgIGNvbnN0IHN3YXRjaGVzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBzd2F0Y2hlcy5jbGFzc05hbWUgPSAnY29sb3Itc3dhdGNoZXMnO1xuICAgICAgY29uc3QgY29sb3JzOiBTdGlja3lOb3RlWydjb2xvciddW10gPSBbJyNmZmYxOWMnLCAnI2M4ZjBkNCcsICcjZmZkMWM3JywgJyNjZGU4ZmYnXTtcbiAgICAgIGZvciAoY29uc3QgYyBvZiBjb2xvcnMpIHtcbiAgICAgICAgY29uc3Qgc3cgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgc3cudHlwZSA9ICdidXR0b24nO1xuICAgICAgICBzdy5jbGFzc05hbWUgPSBgc3dhdGNoLWJ0biAke3RoaXMuc2VsZWN0ZWROb3RlQ29sb3IgPT09IGMgPyAnYWN0aXZlJyA6ICcnfWA7XG4gICAgICAgIHN3LnN0eWxlLmJhY2tncm91bmQgPSBjO1xuICAgICAgICBzdy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgICB0aGlzLnNlbGVjdGVkTm90ZUNvbG9yID0gYztcbiAgICAgICAgICByZW5kZXJCb2R5KCk7XG4gICAgICAgIH0pO1xuICAgICAgICBzd2F0Y2hlcy5hcHBlbmRDaGlsZChzdyk7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGNoYXJDb3VudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgIGNoYXJDb3VudC5zdHlsZS5mb250U2l6ZSA9ICcxMXB4JztcbiAgICAgIGNoYXJDb3VudC5zdHlsZS5jb2xvciA9ICcjY2JiZGE0JztcbiAgICAgIGNoYXJDb3VudC50ZXh0Q29udGVudCA9IGAwLzQwYDtcbiAgICAgIHRleHRhcmVhLmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgKCkgPT4ge1xuICAgICAgICBjaGFyQ291bnQudGV4dENvbnRlbnQgPSBgJHt0ZXh0YXJlYS52YWx1ZS5sZW5ndGh9LzQwYDtcbiAgICAgIH0pO1xuXG4gICAgICBjb25zdCBzdWJtaXRCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIHN1Ym1pdEJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBzdWJtaXRCdG4uY2xhc3NOYW1lID0gJ3dvb2QtYnRuIG1pbmktdGV4dC1idG4nO1xuICAgICAgc3VibWl0QnRuLnRleHRDb250ZW50ID0gcy5ub3RlU3VibWl0O1xuICAgICAgc3VibWl0QnRuLmRpc2FibGVkID0gbm90ZXMubGVuZ3RoID49IDg7XG4gICAgICBzdWJtaXRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IG9rID0gdGhpcy5hY3Rpb25zLm9uQWRkTm90ZShzZWF0SWQsIHRleHRhcmVhLnZhbHVlLCB0aGlzLnNlbGVjdGVkTm90ZUNvbG9yKTtcbiAgICAgICAgaWYgKG9rKSByZW5kZXJCb2R5KCk7XG4gICAgICB9KTtcblxuICAgICAgcm93Qm90dG9tLmFwcGVuZENoaWxkKHN3YXRjaGVzKTtcbiAgICAgIHJvd0JvdHRvbS5hcHBlbmRDaGlsZChjaGFyQ291bnQpO1xuICAgICAgcm93Qm90dG9tLmFwcGVuZENoaWxkKHN1Ym1pdEJ0bik7XG5cbiAgICAgIGNvbXBvc2VyLmFwcGVuZENoaWxkKHRleHRhcmVhKTtcbiAgICAgIGNvbXBvc2VyLmFwcGVuZENoaWxkKHJvd0JvdHRvbSk7XG4gICAgICB0aGlzLm1vZGFsQm9keS5hcHBlbmRDaGlsZChjb21wb3Nlcik7XG5cbiAgICAgIC8vIFF1aWNrIHJlbnQgYnV0dG9uIGlmIGl0J3MgYW4gdW5yZW50ZWQgcHJpdmF0ZSBib290aFxuICAgICAgaWYgKHNlYXQua2luZCA9PT0gJ2Jvb3RoJyAmJiAhb2NjKSB7XG4gICAgICAgIGNvbnN0IHJlbnRTaG9ydGN1dCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICByZW50U2hvcnRjdXQudHlwZSA9ICdidXR0b24nO1xuICAgICAgICByZW50U2hvcnRjdXQuY2xhc3NOYW1lID0gJ2RyYXdlci1hY3Rpb24tYnRuIGhpZ2hsaWdodCc7XG4gICAgICAgIHJlbnRTaG9ydGN1dC50ZXh0Q29udGVudCA9IGBcdUQ4M0VcdURFOTEgJHtzLnJlbnRCb290aEJ0bn1gO1xuICAgICAgICByZW50U2hvcnRjdXQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5vcGVuUmVudE1vZGFsKHNlYXRJZCk7XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLm1vZGFsQm9keS5hcHBlbmRDaGlsZChyZW50U2hvcnRjdXQpO1xuICAgICAgfVxuICAgIH07XG5cbiAgICByZW5kZXJCb2R5KCk7XG4gICAgdGhpcy5tb2RhbEJhY2tkcm9wLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHVibGljIG9wZW5BZE1vZGFsKCk6IHZvaWQge1xuICAgIGNvbnN0IHNuYXAgPSB0aGlzLmdldFNuYXBzaG90KCk7XG4gICAgY29uc3Qgc3RyaW5ncyA9IHQoc25hcC5sYW5nKTtcbiAgICBpZiAoc25hcC5wcm9maWxlLmFkQ291bnRUb2RheSA+PSA1KSB7XG4gICAgICB0aGlzLnNob3dUb2FzdChzdHJpbmdzLmFkUXVvdGFFbXB0eSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5hY3RpdmVNb2RhbCA9ICdhZCc7XG4gICAgdGhpcy5hZFNlY29uZHNMZWZ0ID0gMzA7XG4gICAgdGhpcy5tb2RhbFRpdGxlLnRleHRDb250ZW50ID0gc3RyaW5ncy5hZE1vZGFsVGl0bGU7XG4gICAgdGhpcy5tb2RhbEJvZHkuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBjb25zdCBib3ggPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBib3guY2xhc3NOYW1lID0gJ2FkLWJveCc7XG5cbiAgICBjb25zdCB0aXRsZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIHRpdGxlLnN0eWxlLmZvbnRXZWlnaHQgPSAnNzAwJztcbiAgICB0aXRsZS5zdHlsZS5jb2xvciA9ICcjZmZjZjcwJztcbiAgICB0aXRsZS50ZXh0Q29udGVudCA9IHN0cmluZ3MuYWRTcG9uc29yVGl0bGU7XG5cbiAgICBjb25zdCBkZXNjID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgncCcpO1xuICAgIGRlc2Muc3R5bGUubWFyZ2luID0gJzAnO1xuICAgIGRlc2Muc3R5bGUuZm9udFNpemUgPSAnMTJweCc7XG4gICAgZGVzYy5zdHlsZS5jb2xvciA9ICcjZGJlM2YwJztcbiAgICBkZXNjLnRleHRDb250ZW50ID0gc3RyaW5ncy5hZFNwb25zb3JEZXNjO1xuXG4gICAgY29uc3QgdHJhY2sgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICB0cmFjay5jbGFzc05hbWUgPSAnYWQtcHJvZ3Jlc3MtdHJhY2snO1xuICAgIGNvbnN0IGZpbGwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBmaWxsLmNsYXNzTmFtZSA9ICdhZC1wcm9ncmVzcy1maWxsJztcbiAgICB0cmFjay5hcHBlbmRDaGlsZChmaWxsKTtcblxuICAgIGNvbnN0IGNvdW50ZG93biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGNvdW50ZG93bi5zdHlsZS5mb250RmFtaWx5ID0gJ3ZhcigtLWZvbnQtbW9ubyknO1xuICAgIGNvdW50ZG93bi5zdHlsZS5mb250U2l6ZSA9ICcxOHB4JztcbiAgICBjb3VudGRvd24uc3R5bGUuZm9udFdlaWdodCA9ICc3MDAnO1xuICAgIGNvdW50ZG93bi50ZXh0Q29udGVudCA9IGAke3N0cmluZ3MuYWRXYXRjaGluZ306ICR7dGhpcy5hZFNlY29uZHNMZWZ0fXNgO1xuXG4gICAgY29uc3QgY2FuY2VsQnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgY2FuY2VsQnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICBjYW5jZWxCdG4uY2xhc3NOYW1lID0gJ3dvb2QtYnRuIG1pbmktdGV4dC1idG4nO1xuICAgIGNhbmNlbEJ0bi5zdHlsZS5hbGlnblNlbGYgPSAnY2VudGVyJztcbiAgICBjYW5jZWxCdG4udGV4dENvbnRlbnQgPSBzdHJpbmdzLmFkQ2FuY2VsO1xuICAgIGNhbmNlbEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2xvc2VNb2RhbCgpKTtcblxuICAgIGJveC5hcHBlbmRDaGlsZCh0aXRsZSk7XG4gICAgYm94LmFwcGVuZENoaWxkKGRlc2MpO1xuICAgIGJveC5hcHBlbmRDaGlsZCh0cmFjayk7XG4gICAgYm94LmFwcGVuZENoaWxkKGNvdW50ZG93bik7XG4gICAgYm94LmFwcGVuZENoaWxkKGNhbmNlbEJ0bik7XG4gICAgdGhpcy5tb2RhbEJvZHkuYXBwZW5kQ2hpbGQoYm94KTtcbiAgICB0aGlzLm1vZGFsQmFja2Ryb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG5cbiAgICB0aGlzLmFkVGltZXJIYW5kbGUgPSB3aW5kb3cuc2V0SW50ZXJ2YWwoKCkgPT4ge1xuICAgICAgdGhpcy5hZFNlY29uZHNMZWZ0ID0gTWF0aC5tYXgoMCwgdGhpcy5hZFNlY29uZHNMZWZ0IC0gMSk7XG4gICAgICBjb25zdCBwY3QgPSAoKDMwIC0gdGhpcy5hZFNlY29uZHNMZWZ0KSAvIDMwKSAqIDEwMDtcbiAgICAgIGZpbGwuc3R5bGUud2lkdGggPSBgJHtwY3R9JWA7XG4gICAgICBjb3VudGRvd24udGV4dENvbnRlbnQgPSBgJHtzdHJpbmdzLmFkV2F0Y2hpbmd9OiAke3RoaXMuYWRTZWNvbmRzTGVmdH1zYDtcbiAgICAgIGlmICh0aGlzLmFkU2Vjb25kc0xlZnQgPD0gMCkge1xuICAgICAgICBpZiAodGhpcy5hZFRpbWVySGFuZGxlICE9PSBudWxsKSB7XG4gICAgICAgICAgd2luZG93LmNsZWFySW50ZXJ2YWwodGhpcy5hZFRpbWVySGFuZGxlKTtcbiAgICAgICAgICB0aGlzLmFkVGltZXJIYW5kbGUgPSBudWxsO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgICAgICB0aGlzLmFjdGlvbnMub25Db21wbGV0ZUFkKCk7XG4gICAgICB9XG4gICAgfSwgMTAwMCk7XG4gIH1cblxuICBwdWJsaWMgb3BlblByb2ZpbGVNb2RhbCgpOiB2b2lkIHtcbiAgICBjb25zdCBzbmFwID0gdGhpcy5nZXRTbmFwc2hvdCgpO1xuICAgIGNvbnN0IHN0cmluZ3MgPSB0KHNuYXAubGFuZyk7XG4gICAgdGhpcy5hY3RpdmVNb2RhbCA9ICdwcm9maWxlJztcbiAgICB0aGlzLm1vZGFsVGl0bGUudGV4dENvbnRlbnQgPSBzdHJpbmdzLnByb2ZpbGVNb2RhbFRpdGxlO1xuICAgIHRoaXMubW9kYWxCb2R5LmlubmVySFRNTCA9ICcnO1xuXG4gICAgY29uc3Qgc3dpdGNoTGJsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgc3dpdGNoTGJsLnN0eWxlLmZvbnRXZWlnaHQgPSAnNzAwJztcbiAgICBzd2l0Y2hMYmwudGV4dENvbnRlbnQgPSBzdHJpbmdzLnByb2ZpbGVTd2l0Y2hMYWJlbDtcbiAgICB0aGlzLm1vZGFsQm9keS5hcHBlbmRDaGlsZChzd2l0Y2hMYmwpO1xuXG4gICAgY29uc3QgbGlzdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGxpc3QuY2xhc3NOYW1lID0gJ2Jvb3RoLWdyaWQnO1xuICAgIGZvciAoY29uc3QgcCBvZiBzbmFwLmFsbFByb2ZpbGVzKSB7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBidG4uY2xhc3NOYW1lID0gYGJvb3RoLXRpbGUtYnRuICR7cC5pZCA9PT0gc25hcC5wcm9maWxlLmlkID8gJ3NlbGVjdGVkJyA6ICcnfWA7XG4gICAgICBidG4uaW5uZXJIVE1MID0gYDxzdHJvbmc+JHt0aGlzLmVzY2FwZUh0bWwocC5uaWNrbmFtZSl9PC9zdHJvbmc+PHNwYW4gc3R5bGU9XCJmb250LXNpemU6MTFweDtjb2xvcjojZmZjZjcwXCI+JHtwLmNvaW5zfSAke3N0cmluZ3MuY29pbnNVbml0fTwvc3Bhbj5gO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmFjdGlvbnMub25Td2l0Y2hPckNyZWF0ZVByb2ZpbGUocC5uaWNrbmFtZSwgcC5nZW5kZXIsIHAuaWQpO1xuICAgICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICAgIH0pO1xuICAgICAgbGlzdC5hcHBlbmRDaGlsZChidG4pO1xuICAgIH1cbiAgICB0aGlzLm1vZGFsQm9keS5hcHBlbmRDaGlsZChsaXN0KTtcblxuICAgIGNvbnN0IGNyZWF0ZUJveCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGNyZWF0ZUJveC5jbGFzc05hbWUgPSAnbm90ZS1jb21wb3NlLWJveCc7XG4gICAgY29uc3QgbGJsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgbGJsLnN0eWxlLmZvbnRXZWlnaHQgPSAnNzAwJztcbiAgICBsYmwudGV4dENvbnRlbnQgPSBzdHJpbmdzLnByb2ZpbGVDcmVhdGVUaXRsZTtcblxuICAgIGNvbnN0IGlucCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2lucHV0Jyk7XG4gICAgaW5wLnR5cGUgPSAndGV4dCc7XG4gICAgaW5wLm1heExlbmd0aCA9IDEyO1xuICAgIGlucC5wbGFjZWhvbGRlciA9IHN0cmluZ3Mubmlja25hbWVQbGFjZWhvbGRlcjtcbiAgICBpbnAuc3R5bGUuYmFja2dyb3VuZCA9ICcjMWExMjBkJztcbiAgICBpbnAuc3R5bGUuYm9yZGVyID0gJzJweCBzb2xpZCAjNTkzYjI3JztcbiAgICBpbnAuc3R5bGUuYm9yZGVyUmFkaXVzID0gJzZweCc7XG4gICAgaW5wLnN0eWxlLnBhZGRpbmcgPSAnOHB4JztcbiAgICBpbnAuc3R5bGUuY29sb3IgPSAnI2Y3ZWVkYyc7XG4gICAgaW5wLnN0eWxlLmZvbnRGYW1pbHkgPSAndmFyKC0tZm9udC11aSknO1xuXG4gICAgbGV0IGNob3NlbkdlbmRlcjogR2VuZGVyID0gc25hcC5wcm9maWxlLmdlbmRlcjtcbiAgICBjb25zdCBnUm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgZ1Jvdy5zdHlsZS5kaXNwbGF5ID0gJ2ZsZXgnO1xuICAgIGdSb3cuc3R5bGUuZ2FwID0gJzhweCc7XG4gICAgZ1Jvdy5zdHlsZS5hbGlnbkl0ZW1zID0gJ2NlbnRlcic7XG5cbiAgICBjb25zdCBidG5GID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgYnRuRi50eXBlID0gJ2J1dHRvbic7XG4gICAgYnRuRi5jbGFzc05hbWUgPSBgc2VnLWJ0biAke2Nob3NlbkdlbmRlciA9PT0gJ2ZlbWFsZScgPyAnYWN0aXZlJyA6ICcnfWA7XG4gICAgYnRuRi50ZXh0Q29udGVudCA9IHN0cmluZ3MuZmVtYWxlO1xuICAgIGNvbnN0IGJ0bk0gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICBidG5NLnR5cGUgPSAnYnV0dG9uJztcbiAgICBidG5NLmNsYXNzTmFtZSA9IGBzZWctYnRuICR7Y2hvc2VuR2VuZGVyID09PSAnbWFsZScgPyAnYWN0aXZlJyA6ICcnfWA7XG4gICAgYnRuTS50ZXh0Q29udGVudCA9IHN0cmluZ3MubWFsZTtcblxuICAgIGJ0bkYuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjaG9zZW5HZW5kZXIgPSAnZmVtYWxlJztcbiAgICAgIGJ0bkYuY2xhc3NMaXN0LmFkZCgnYWN0aXZlJyk7XG4gICAgICBidG5NLmNsYXNzTGlzdC5yZW1vdmUoJ2FjdGl2ZScpO1xuICAgIH0pO1xuICAgIGJ0bk0uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjaG9zZW5HZW5kZXIgPSAnbWFsZSc7XG4gICAgICBidG5NLmNsYXNzTGlzdC5hZGQoJ2FjdGl2ZScpO1xuICAgICAgYnRuRi5jbGFzc0xpc3QucmVtb3ZlKCdhY3RpdmUnKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IHNhdmVCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICBzYXZlQnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICBzYXZlQnRuLmNsYXNzTmFtZSA9ICd3b29kLWJ0biBtaW5pLXRleHQtYnRuJztcbiAgICBzYXZlQnRuLnN0eWxlLm1hcmdpbkxlZnQgPSAnYXV0byc7XG4gICAgc2F2ZUJ0bi50ZXh0Q29udGVudCA9IHN0cmluZ3MucHJvZmlsZVNhdmVCdG47XG4gICAgc2F2ZUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG5pY2sgPSBpbnAudmFsdWUudHJpbSgpO1xuICAgICAgaWYgKCFuaWNrKSByZXR1cm47XG4gICAgICB0aGlzLmFjdGlvbnMub25Td2l0Y2hPckNyZWF0ZVByb2ZpbGUobmljaywgY2hvc2VuR2VuZGVyKTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgIH0pO1xuXG4gICAgZ1Jvdy5hcHBlbmRDaGlsZChidG5GKTtcbiAgICBnUm93LmFwcGVuZENoaWxkKGJ0bk0pO1xuICAgIGdSb3cuYXBwZW5kQ2hpbGQoc2F2ZUJ0bik7XG4gICAgY3JlYXRlQm94LmFwcGVuZENoaWxkKGxibCk7XG4gICAgY3JlYXRlQm94LmFwcGVuZENoaWxkKGlucCk7XG4gICAgY3JlYXRlQm94LmFwcGVuZENoaWxkKGdSb3cpO1xuICAgIHRoaXMubW9kYWxCb2R5LmFwcGVuZENoaWxkKGNyZWF0ZUJveCk7XG4gICAgdGhpcy5tb2RhbEJhY2tkcm9wLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHVibGljIG9wZW5BdXRoTW9kYWwoKTogdm9pZCB7XG4gICAgdGhpcy5hY3RpdmVNb2RhbCA9ICdhdXRoJztcbiAgICBjb25zdCByZW5kZXJCb2R5ID0gKCkgPT4ge1xuICAgICAgY29uc3Qgc25hcCA9IHRoaXMuZ2V0U25hcHNob3QoKTtcbiAgICAgIGNvbnN0IHN0cmluZ3MgPSB0KHNuYXAubGFuZyk7XG4gICAgICBjb25zdCBhdXRoID0gc25hcC5hdXRoO1xuICAgICAgdGhpcy5tb2RhbFRpdGxlLnRleHRDb250ZW50ID0gc3RyaW5ncy5zeW5jTW9kYWxUaXRsZTtcbiAgICAgIHRoaXMubW9kYWxCb2R5LmlubmVySFRNTCA9ICcnO1xuXG4gICAgICBjb25zdCBkZXNjID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgncCcpO1xuICAgICAgZGVzYy5zdHlsZS5tYXJnaW4gPSAnMCc7XG4gICAgICBkZXNjLnN0eWxlLmNvbG9yID0gJyNlMGQzYmMnO1xuICAgICAgZGVzYy5zdHlsZS5saW5lSGVpZ2h0ID0gJzEuNDUnO1xuICAgICAgZGVzYy50ZXh0Q29udGVudCA9IHN0cmluZ3Muc3luY0Rlc2M7XG4gICAgICB0aGlzLm1vZGFsQm9keS5hcHBlbmRDaGlsZChkZXNjKTtcblxuICAgICAgY29uc3QgYmFubmVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBiYW5uZXIuY2xhc3NOYW1lID0gJ3N5bmMtc3RhdHVzLWJhbm5lcic7XG5cbiAgICAgIGNvbnN0IHBpbGwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIHBpbGwuY2xhc3NOYW1lID0gJ3N5bmMtc3RhdHVzLXBpbGwnO1xuICAgICAgbGV0IHN0YXR1c0xhYmVsID0gc3RyaW5ncy5zeW5jU3RhdHVzVW5jb25maWd1cmVkO1xuICAgICAgbGV0IGljb24gPSAnXHVEODNEXHVEQ0JFJztcbiAgICAgIGlmIChhdXRoLmNvbmZpZ3VyZWQpIHtcbiAgICAgICAgaWYgKGF1dGguc3RhdGUgPT09ICdzeW5jZWQnKSB7XG4gICAgICAgICAgc3RhdHVzTGFiZWwgPSBzdHJpbmdzLnN5bmNTdGF0dXNTeW5jZWQ7XG4gICAgICAgICAgaWNvbiA9ICdcdTI2MDFcdUZFMEYnO1xuICAgICAgICB9IGVsc2UgaWYgKGF1dGguc3RhdGUgPT09ICdzeW5jaW5nJykge1xuICAgICAgICAgIHN0YXR1c0xhYmVsID0gc3RyaW5ncy5zeW5jU3RhdHVzU3luY2luZztcbiAgICAgICAgICBpY29uID0gJ1x1RDgzRFx1REQwNCc7XG4gICAgICAgIH0gZWxzZSBpZiAoYXV0aC5zdGF0ZSA9PT0gJ2Vycm9yJykge1xuICAgICAgICAgIHN0YXR1c0xhYmVsID0gc3RyaW5ncy5zeW5jU3RhdHVzRXJyb3I7XG4gICAgICAgICAgaWNvbiA9ICdcdTI2QTBcdUZFMEYnO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHN0YXR1c0xhYmVsID0gc3RyaW5ncy5zeW5jU3RhdHVzU2lnbmVkT3V0O1xuICAgICAgICAgIGljb24gPSAnXHVEODNEXHVEQ0JFJztcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgcGlsbC50ZXh0Q29udGVudCA9IGAke2ljb259ICR7c3RhdHVzTGFiZWx9YDtcbiAgICAgIGJhbm5lci5hcHBlbmRDaGlsZChwaWxsKTtcblxuICAgICAgaWYgKGF1dGgudXNlcklkKSB7XG4gICAgICAgIGNvbnN0IGFjY3QgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgICAgYWNjdC5zdHlsZS5mb250U2l6ZSA9ICcxMXB4JztcbiAgICAgICAgYWNjdC5zdHlsZS5jb2xvciA9ICcjY2JiZGE0JztcbiAgICAgICAgY29uc3QgcHJvdmlkZXJUYWcgPSBhdXRoLnByb3ZpZGVyID8gYXV0aC5wcm92aWRlci50b1VwcGVyQ2FzZSgpIDogJ0FVVEgnO1xuICAgICAgICBhY2N0LnRleHRDb250ZW50ID0gYCR7c3RyaW5ncy5zeW5jQWNjb3VudExhYmVsfTogJHthdXRoLmRpc3BsYXlFbWFpbCB8fCBhdXRoLnVzZXJJZC5zbGljZSgwLCA4KX0gKCR7cHJvdmlkZXJUYWd9KWA7XG4gICAgICAgIGJhbm5lci5hcHBlbmRDaGlsZChhY2N0KTtcbiAgICAgIH1cblxuICAgICAgaWYgKGF1dGgubGFzdFN5bmNlZEF0KSB7XG4gICAgICAgIGNvbnN0IHRzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgIHRzLnN0eWxlLmZvbnRTaXplID0gJzExcHgnO1xuICAgICAgICB0cy5zdHlsZS5jb2xvciA9ICcjY2JiZGE0JztcbiAgICAgICAgdHMudGV4dENvbnRlbnQgPSBgJHtzdHJpbmdzLnN5bmNMYXN0VXBkYXRlZH06ICR7bmV3IERhdGUoYXV0aC5sYXN0U3luY2VkQXQpLnRvTG9jYWxlVGltZVN0cmluZygpfWA7XG4gICAgICAgIGJhbm5lci5hcHBlbmRDaGlsZCh0cyk7XG4gICAgICB9XG5cbiAgICAgIGlmIChhdXRoLmVycm9yTXNnKSB7XG4gICAgICAgIGNvbnN0IGVyckVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgIGVyckVsLnN0eWxlLmZvbnRTaXplID0gJzExcHgnO1xuICAgICAgICBlcnJFbC5zdHlsZS5jb2xvciA9ICcjZmY5YzdhJztcbiAgICAgICAgZXJyRWwudGV4dENvbnRlbnQgPSBhdXRoLmVycm9yTXNnO1xuICAgICAgICBiYW5uZXIuYXBwZW5kQ2hpbGQoZXJyRWwpO1xuICAgICAgfVxuXG4gICAgICB0aGlzLm1vZGFsQm9keS5hcHBlbmRDaGlsZChiYW5uZXIpO1xuXG4gICAgICBpZiAoIWF1dGguY29uZmlndXJlZCkge1xuICAgICAgICBjb25zdCBoaW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgIGhpbnQuc3R5bGUucGFkZGluZyA9ICcxMHB4IDEycHgnO1xuICAgICAgICBoaW50LnN0eWxlLmJvcmRlclJhZGl1cyA9ICc4cHgnO1xuICAgICAgICBoaW50LnN0eWxlLmJhY2tncm91bmQgPSAncmdiYSgyNTUsIDIwNywgMTEyLCAwLjEpJztcbiAgICAgICAgaGludC5zdHlsZS5ib3JkZXIgPSAnMXB4IHNvbGlkIHJnYmEoMjU1LCAyMDcsIDExMiwgMC40NSknO1xuICAgICAgICBoaW50LnN0eWxlLmZvbnRTaXplID0gJzEycHgnO1xuICAgICAgICBoaW50LnN0eWxlLmxpbmVIZWlnaHQgPSAnMS41JztcbiAgICAgICAgaGludC5zdHlsZS5jb2xvciA9ICcjZjdlZWRjJztcbiAgICAgICAgaGludC50ZXh0Q29udGVudCA9IHN0cmluZ3Muc3luY1VuY29uZmlndXJlZEhpbnQ7XG4gICAgICAgIHRoaXMubW9kYWxCb2R5LmFwcGVuZENoaWxkKGhpbnQpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmIChhdXRoLnVzZXJJZCkge1xuICAgICAgICBjb25zdCByb3cgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgICAgcm93LnN0eWxlLmRpc3BsYXkgPSAnZ3JpZCc7XG4gICAgICAgIHJvdy5zdHlsZS5ncmlkVGVtcGxhdGVDb2x1bW5zID0gJzFmciAxZnInO1xuICAgICAgICByb3cuc3R5bGUuZ2FwID0gJzhweCc7XG5cbiAgICAgICAgY29uc3Qgc3luY0J0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICBzeW5jQnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgICAgc3luY0J0bi5jbGFzc05hbWUgPSAnd29vZC1idG4gbWluaS10ZXh0LWJ0bic7XG4gICAgICAgIHN5bmNCdG4uc3R5bGUucGFkZGluZyA9ICcxMHB4JztcbiAgICAgICAgc3luY0J0bi50ZXh0Q29udGVudCA9IGBcdUQ4M0RcdUREMDQgJHtzdHJpbmdzLnN5bmNOb3dCdG59YDtcbiAgICAgICAgc3luY0J0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGFzeW5jICgpID0+IHtcbiAgICAgICAgICBzeW5jQnRuLmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgICAgICBhd2FpdCB0aGlzLmFjdGlvbnMub25TeW5jTm93KCk7XG4gICAgICAgICAgaWYgKHRoaXMuYWN0aXZlTW9kYWwgPT09ICdhdXRoJykgcmVuZGVyQm9keSgpO1xuICAgICAgICB9KTtcblxuICAgICAgICBjb25zdCBzaWduT3V0QnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICAgIHNpZ25PdXRCdG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgICBzaWduT3V0QnRuLmNsYXNzTmFtZSA9ICd3b29kLWJ0biBtaW5pLXRleHQtYnRuJztcbiAgICAgICAgc2lnbk91dEJ0bi5zdHlsZS5wYWRkaW5nID0gJzEwcHgnO1xuICAgICAgICBzaWduT3V0QnRuLnRleHRDb250ZW50ID0gc3RyaW5ncy5zeW5jU2lnbk91dEJ0bjtcbiAgICAgICAgc2lnbk91dEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGFzeW5jICgpID0+IHtcbiAgICAgICAgICBhd2FpdCB0aGlzLmFjdGlvbnMub25TaWduT3V0KCk7XG4gICAgICAgICAgaWYgKHRoaXMuYWN0aXZlTW9kYWwgPT09ICdhdXRoJykgcmVuZGVyQm9keSgpO1xuICAgICAgICB9KTtcblxuICAgICAgICByb3cuYXBwZW5kQ2hpbGQoc3luY0J0bik7XG4gICAgICAgIHJvdy5hcHBlbmRDaGlsZChzaWduT3V0QnRuKTtcbiAgICAgICAgdGhpcy5tb2RhbEJvZHkuYXBwZW5kQ2hpbGQocm93KTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICAvLyBTaWduZWQgb3V0ICsgU3VwYWJhc2UgY29uZmlndXJlZDogR29vZ2xlIFNpZ24tSW4gKyBFbWFpbCBNYWdpYyBMaW5rXG4gICAgICBjb25zdCBnb29nbGVCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGdvb2dsZUJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBnb29nbGVCdG4uY2xhc3NOYW1lID0gJ2dvb2dsZS1idG4nO1xuICAgICAgZ29vZ2xlQnRuLmlubmVySFRNTCA9IGA8c3ZnIHdpZHRoPVwiMTZcIiBoZWlnaHQ9XCIxNlwiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBmaWxsPVwiIzQyODVGNFwiIGQ9XCJNMjMuNSAxMi4zYzAtLjgtLjEtMS42LS4yLTIuM0gxMnY0LjRoNi41Yy0uMyAxLjUtMS4xIDIuNy0yLjQgMy42djNoMy45YzIuMy0yLjEgMy41LTUuMiAzLjUtOC43elwiLz48cGF0aCBmaWxsPVwiIzM0QTg1M1wiIGQ9XCJNMTIgMjRjMy4yIDAgNi0xLjEgOC0yLjlsLTMuOS0zYy0xLjEuNy0yLjUgMS4yLTQuMSAxLjItMy4xIDAtNS44LTIuMS02LjgtNUgxLjJ2My4xQzMuMiAyMS4zIDcuMyAyNCAxMiAyNHpcIi8+PHBhdGggZmlsbD1cIiNGQkJDMDVcIiBkPVwiTTUuMiAxNC4zYy0uMi0uNy0uNC0xLjUtLjQtMi4zcy4xLTEuNi40LTIuM1Y2LjZIMS4yQy40IDguMiAwIDEwLjEgMCAxMnMuNCAzLjggMS4yIDUuNGw0LTMuMXpcIi8+PHBhdGggZmlsbD1cIiNFQTQzMzVcIiBkPVwiTTEyIDQuOGMxLjggMCAzLjMuNiA0LjYgMS44bDMuNC0zLjRDMTcuOSAxLjIgMTUuMiAwIDEyIDAgNy4zIDAgMy4yIDIuNyAxLjIgNi42bDQgMy4xYzEtMi45IDMuNy00LjkgNi44LTQuOXpcIi8+PC9zdmc+PHNwYW4+JHt0aGlzLmVzY2FwZUh0bWwoc3RyaW5ncy5zeW5jR29vZ2xlQnRuKX08L3NwYW4+YDtcbiAgICAgIGdvb2dsZUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGFzeW5jICgpID0+IHtcbiAgICAgICAgZ29vZ2xlQnRuLmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgICAgY29uc3QgcmVzID0gYXdhaXQgdGhpcy5hY3Rpb25zLm9uR29vZ2xlU2lnbkluKCk7XG4gICAgICAgIGlmICghcmVzLm9rKSB7XG4gICAgICAgICAgZ29vZ2xlQnRuLmRpc2FibGVkID0gZmFsc2U7XG4gICAgICAgICAgdGhpcy5zaG93VG9hc3QocmVzLmVycm9yIHx8IHN0cmluZ3Muc3luY1N0YXR1c0Vycm9yKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICB0aGlzLm1vZGFsQm9keS5hcHBlbmRDaGlsZChnb29nbGVCdG4pO1xuXG4gICAgICBjb25zdCBkaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGRpdi5jbGFzc05hbWUgPSAnc3luYy1kaXZpZGVyJztcbiAgICAgIGRpdi50ZXh0Q29udGVudCA9IHN0cmluZ3Muc3luY09yRW1haWw7XG4gICAgICB0aGlzLm1vZGFsQm9keS5hcHBlbmRDaGlsZChkaXYpO1xuXG4gICAgICBjb25zdCBlbWFpbEJveCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgZW1haWxCb3guY2xhc3NOYW1lID0gJ25vdGUtY29tcG9zZS1ib3gnO1xuXG4gICAgICBjb25zdCBlbWFpbElucHV0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW5wdXQnKTtcbiAgICAgIGVtYWlsSW5wdXQudHlwZSA9ICdlbWFpbCc7XG4gICAgICBlbWFpbElucHV0LmNsYXNzTmFtZSA9ICdzeW5jLWlucHV0JztcbiAgICAgIGVtYWlsSW5wdXQucGxhY2Vob2xkZXIgPSBzdHJpbmdzLnN5bmNFbWFpbFBsYWNlaG9sZGVyO1xuXG4gICAgICBjb25zdCBmZWVkYmFjayA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgZmVlZGJhY2suc3R5bGUuZm9udFNpemUgPSAnMTFweCc7XG4gICAgICBmZWVkYmFjay5zdHlsZS5jb2xvciA9ICcjZmZjZjcwJztcbiAgICAgIGZlZWRiYWNrLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XG5cbiAgICAgIGNvbnN0IHNlbmRCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIHNlbmRCdG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgc2VuZEJ0bi5jbGFzc05hbWUgPSAnd29vZC1idG4gbWluaS10ZXh0LWJ0bic7XG4gICAgICBzZW5kQnRuLnRleHRDb250ZW50ID0gc3RyaW5ncy5zeW5jU2VuZExpbmtCdG47XG4gICAgICBzZW5kQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgYXN5bmMgKCkgPT4ge1xuICAgICAgICBjb25zdCBlbWFpbCA9IGVtYWlsSW5wdXQudmFsdWUudHJpbSgpO1xuICAgICAgICBpZiAoIWVtYWlsIHx8ICFlbWFpbC5pbmNsdWRlcygnQCcpKSB7XG4gICAgICAgICAgZmVlZGJhY2suc3R5bGUuZGlzcGxheSA9ICdibG9jayc7XG4gICAgICAgICAgZmVlZGJhY2suc3R5bGUuY29sb3IgPSAnI2ZmOWM3YSc7XG4gICAgICAgICAgZmVlZGJhY2sudGV4dENvbnRlbnQgPSBzdHJpbmdzLnN5bmNJbnZhbGlkRW1haWw7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIHNlbmRCdG4uZGlzYWJsZWQgPSB0cnVlO1xuICAgICAgICBjb25zdCByZXMgPSBhd2FpdCB0aGlzLmFjdGlvbnMub25TZW5kTWFnaWNMaW5rKGVtYWlsKTtcbiAgICAgICAgc2VuZEJ0bi5kaXNhYmxlZCA9IGZhbHNlO1xuICAgICAgICBmZWVkYmFjay5zdHlsZS5kaXNwbGF5ID0gJ2Jsb2NrJztcbiAgICAgICAgaWYgKHJlcy5vaykge1xuICAgICAgICAgIGZlZWRiYWNrLnN0eWxlLmNvbG9yID0gJyNjOGYwZDQnO1xuICAgICAgICAgIGZlZWRiYWNrLnRleHRDb250ZW50ID0gc3RyaW5ncy5zeW5jTGlua1NlbnQ7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgZmVlZGJhY2suc3R5bGUuY29sb3IgPSAnI2ZmOWM3YSc7XG4gICAgICAgICAgZmVlZGJhY2sudGV4dENvbnRlbnQgPSByZXMuZXJyb3IgfHwgc3RyaW5ncy5zeW5jU3RhdHVzRXJyb3I7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICBlbWFpbEJveC5hcHBlbmRDaGlsZChlbWFpbElucHV0KTtcbiAgICAgIGVtYWlsQm94LmFwcGVuZENoaWxkKHNlbmRCdG4pO1xuICAgICAgZW1haWxCb3guYXBwZW5kQ2hpbGQoZmVlZGJhY2spO1xuICAgICAgdGhpcy5tb2RhbEJvZHkuYXBwZW5kQ2hpbGQoZW1haWxCb3gpO1xuICAgIH07XG5cbiAgICByZW5kZXJCb2R5KCk7XG4gICAgdGhpcy5tb2RhbEJhY2tkcm9wLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBlc2NhcGVIdG1sKHN0cjogc3RyaW5nKTogc3RyaW5nIHtcbiAgICByZXR1cm4gc3RyXG4gICAgICAucmVwbGFjZSgvJi9nLCAnJmFtcDsnKVxuICAgICAgLnJlcGxhY2UoLzwvZywgJyZsdDsnKVxuICAgICAgLnJlcGxhY2UoLz4vZywgJyZndDsnKVxuICAgICAgLnJlcGxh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LE1BQU0sZUFBZTtBQUNwQyxlQUFPO0FBQUEsVUFDTCxRQUFRO0FBQUEsVUFDUixPQUFPLEtBQUs7QUFBQSxVQUNaLE9BQU87QUFBQSxVQUNQLFFBQVE7QUFBQSxZQUNOLFVBQVUsS0FBSztBQUFBLFlBQ2YsUUFBUSxLQUFLO0FBQUEsWUFDYixNQUFNLE9BQU87QUFBQSxZQUNiLE9BQU8sT0FBTztBQUFBLFlBQ2QsT0FBTyxPQUFPO0FBQUEsWUFDZCxRQUFRLE9BQU87QUFBQSxZQUNmLGVBQWUsb0JBQW9CLElBQUksSUFBSSxLQUFLLGdCQUFnQjtBQUFBLFlBQ2hFLGFBQWEsb0JBQW9CLElBQUksSUFBSSxLQUFLLGNBQWM7QUFBQSxZQUM1RCxPQUFPLEtBQUs7QUFBQSxZQUNaLE1BQU0sVUFBVTtBQUFBLFVBQ2xCO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBLGFBQWEsR0FBRyxlQUFlO0FBQUEsVUFDL0IsV0FBVyxVQUFVLFlBQVk7QUFBQSxVQUNqQyxnQkFBZ0IsTUFBTSxlQUFlO0FBQUEsUUFDdkM7QUFBQSxNQUNGO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLEtBQUssVUFBVSxJQUFJLENBQUM7QUFDbkQsY0FBTSxLQUFLLFVBQVU7QUFDckIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGdCQUFNLGVBQWUsRUFBRTtBQUN2Qix5QkFBZSxFQUFFO0FBQUEsUUFDbkI7QUFBQSxNQUNGO0FBQUEsTUFDQSxRQUFRO0FBQ04saUJBQVM7QUFBQSxNQUNYO0FBQUEsTUFDQSxTQUFTO0FBQ1AsaUJBQVM7QUFBQSxNQUNYO0FBQUEsSUFDRjtBQUdBLFNBQUs7QUFBQSxFQUNQO0FBRUEsWUFBVTsiLAogICJuYW1lcyI6IFsiX2oiLCAiX3JlZiIsICJIZWFwIiwgInJlcXVpcmVfaGVhcCIsICJHcmlkIiwgIkFTdGFyRmluZGVyIiwgIkFTdGFyRmluZGVyIiwgIkFTdGFyRmluZGVyIiwgInJvdXRlIiwgInQiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
