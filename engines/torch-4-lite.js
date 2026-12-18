(void 0, (function() {
    var _0x250b59 = _0x16ff, _0x4cf346; function _0x55d2a6() {
        var _0x3f34b1 = _0x16ff, _0x1551fd = ((() => {
            var _0x39fea7 = _0x16ff, _0x39e63b = typeof document !== "undefined" && document["currentScript"] ? document["currentScript"]["src"]: undefined; if (typeof __filename !== "undefined") _0x39e63b = _0x39e63b || __filename; return function(_0x1902c9) {
                var _0xdd5ae0 = _0x39fea7; _0x1902c9 = _0x1902c9 || {
                }; var _0x5dbb53; _0x5dbb53 || (_0x5dbb53 = typeof _0x1902c9 !== "undefined" ? _0x1902c9: {
                }); var _0x1f5856, _0x1c2756; _0x5dbb53["ready"] = new Promise(function(_0x215bd4, _0x1892cb) {
                    _0x1f5856 = _0x215bd4, _0x1c2756 = _0x1892cb;
                }), "undefined" !== typeof global && "[object process]" === Object["prototype"]["toString"]["call"](global["process"]) && "undefined" !== typeof fetch && ("undefined" === typeof XMLHttpRequest && (global["XMLHttpRequest"] = function() {
                    var _0x2c6b0d, _0x3af9d6 = {
                        "open": function(_0x31d52d, _0x2f62a2) {
                            _0x2c6b0d = _0x2f62a2;
                        }, "send": function() {
                            require("fs")["readFile"](_0x2c6b0d, function(_0x1c6ba6, _0x2b89f3) {
                                var _0x569108 = _0x16ff; _0x3af9d6["readyState"] = 0x4, _0x1c6ba6 ? (console["error"](_0x1c6ba6), _0x3af9d6["status"] = 0x194, _0x3af9d6["onerror"](_0x1c6ba6)): (_0x3af9d6["status"] = 0xc8, _0x3af9d6["response"] = _0x2b89f3, _0x3af9d6["onreadystatechange"](), _0x3af9d6["onload"]());
                            });
                        }
                    }; return _0x3af9d6;
                }), fetch = null), _0x5dbb53["print"] = function(_0x89ac6) {
                    var _0x49af6f = _0xdd5ae0; _0x5dbb53["listener"] ? _0x5dbb53["listener"](_0x89ac6): console["log"](_0x89ac6);
                }, _0x5dbb53["printErr"] = function(_0xf44713) {
                    var _0x2bd7f1 = _0xdd5ae0; _0x5dbb53["listener"] ? _0x5dbb53["listener"](_0xf44713): console["error"](_0xf44713);
                }, _0x5dbb53["terminate"] = function() {
                    var _0x2c74a1 = _0xdd5ae0; "undefined" !== typeof _0x27fa45 && _0x27fa45["va"]();
                }; var _0x48f306 = Object["assign"]({
                }, _0x5dbb53), _0x10352f = [], _0x33ad29 = "./this.program", _0x3827c1 = (_0x5f8ed1, _0x4441a0) => {
                    throw _0x4441a0;
                }, _0x2742cc = "object" == typeof window, _0x3022d0 = "function" == typeof importScripts, _0x8f46d0 = "object" == typeof process && "object" == typeof process["versions"] && "string" == typeof process["versions"]["node"], _0x421f9d = _0x5dbb53["ENVIRONMENT_IS_PTHREAD"] || !0x1, _0x13768b = ""; function _0xea780b(_0x180d4b) {
                    var _0x56b593 = _0xdd5ae0; return _0x5dbb53["locateFile"] ? _0x5dbb53["locateFile"](_0x180d4b, _0x13768b): _0x13768b + _0x180d4b;
                }
                var _0x2174f9, _0x3e71c6, _0x9123a0, _0x39d3a8, _0x3d846b; if (_0x8f46d0) {
                    _0x13768b = _0x3022d0 ? require("path")["dirname"](_0x13768b) + "/": __dirname + "/", _0x3d846b = () => {
                        var _0xff1750 = _0xdd5ae0; _0x39d3a8 || (_0x9123a0 = require("fs"), _0x39d3a8 = require("path"));
                    }, _0x2174f9 = function(_0x51ce30, _0xd3df50) {
                        var _0x1b94a4 = _0xdd5ae0; return _0x3d846b(), _0x51ce30 = _0x39d3a8["normalize"](_0x51ce30), _0x9123a0["readFileSync"](_0x51ce30, _0xd3df50 ? void 0x0: "utf8");
                    }, _0x3e71c6 = _0x4a13d5 => {
                        return _0x4a13d5 = _0x2174f9(_0x4a13d5, !0x0), _0x4a13d5["buffer"] || (_0x4a13d5 = new Uint8Array(_0x4a13d5)), _0x4a13d5;
                    }, 0x1 < process["argv"]["length"] && (_0x33ad29 = process["argv"][0x1]["replace"](/\\/g, "/")), _0x10352f = process["argv"]["slice"](0x2), process["on"]("uncaughtException", function(_0x1d5a47) {
                        if (!(_0x1d5a47 instanceof _0x12d345)) throw _0x1d5a47;
                    }), process["on"]("unhandledRejection", function(_0x40f0b8) {
                        throw _0x40f0b8;
                    }), _0x3827c1 = (_0x29b3fa, _0x1cc75d) => {
                        var _0x271805 = _0xdd5ae0; if (_0x26f272()) throw process["exitCode"] = _0x29b3fa, _0x1cc75d; _0x1cc75d instanceof _0x12d345 || _0x46e37c("exiting due to exception: " + _0x1cc75d), process["exit"](_0x29b3fa);
                    }, _0x5dbb53["inspect"] = function() {
                        return "[Emscripten Module object]";
                    }; let _0x58075c; try {
                        _0x58075c = require("worker_threads");
                    } catch (_0xe5c1f4) {
                        throw console["error"]("The \"worker_threads\" module is not supported in this node.js build - perhaps a newer version is needed?"), _0xe5c1f4;
                    }
                    global["Worker"] = _0x58075c["Worker"];
                } else {
                    if (_0x2742cc || _0x3022d0) _0x3022d0 ? _0x13768b = self["location"]["href"]: "undefined" != typeof document && document["currentScript"] && (_0x13768b = document["currentScript"]["src"]), _0x39e63b && (_0x13768b = _0x39e63b), 0x0 !== _0x13768b["indexOf"]("blob:") ? _0x13768b = _0x13768b["substr"](0x0, _0x13768b["replace"](/[?#].*/, "")["lastIndexOf"]("/") + 0x1): _0x13768b = "", _0x8f46d0 || (_0x2174f9 = _0x5b9582 => {
                        var _0x63e878 = _0xdd5ae0, _0x174515 = new XMLHttpRequest(); return _0x174515["open"]("GET", _0x5b9582, !0x1), _0x174515["send"](null), _0x174515["responseText"];
                    }, _0x3022d0 && (_0x3e71c6 = _0x30b0ad => {
                        var _0x312109 = _0xdd5ae0, _0x4e0326 = new XMLHttpRequest(); return _0x4e0326["open"]("GET", _0x30b0ad, !0x1), _0x4e0326["responseType"] = "arraybuffer", _0x4e0326["send"](null), new Uint8Array(_0x4e0326["response"]);
                    }));
                }
                _0x8f46d0 && "undefined" == typeof performance && (global["performance"] = require("perf_hooks")["performance"]); var _0x4d257e = console["log"]["bind"](console), _0x25da61 = console["warn"]["bind"](console); _0x8f46d0 && (_0x3d846b(), _0x4d257e = _0x5d3f6e => _0x9123a0["writeSync"](0x1, _0x5d3f6e + "\n"), _0x25da61 = _0x47f627 => _0x9123a0["writeSync"](0x2, _0x47f627 + "\n")); var _0x17f10b = _0x5dbb53["print"] || _0x4d257e, _0x46e37c = _0x5dbb53["printErr"] || _0x25da61; Object["assign"](_0x5dbb53, _0x48f306), _0x48f306 = null, _0x5dbb53["arguments"] && (_0x10352f = _0x5dbb53["arguments"]), _0x5dbb53["thisProgram"] && (_0x33ad29 = _0x5dbb53["thisProgram"]), _0x5dbb53["quit"] && (_0x3827c1 = _0x5dbb53["quit"]); var _0x40bab7, _0xb162e7; _0x5dbb53["wasmBinary"] && (_0xb162e7 = _0x5dbb53["wasmBinary"]); var _0xee2879 = _0x5dbb53["noExitRuntime"] || !0x0; "object" != typeof WebAssembly && _0x5d83cf("no native wasm support detected"); var _0x2eda85, _0x446ced, _0x5bc5e7 = !0x1; function _0x17bd46(_0x1b9ec2, _0xb120cb, _0x5d4893, _0x5aae18) {
                    var _0x4e99da = _0xdd5ae0, _0x1aba9c = {
                        "string": function(_0x4bf6fd) {
                            var _0xc6990 = _0x16ff, _0x4d9071 = 0x0; if (null !== _0x4bf6fd && void 0x0 !== _0x4bf6fd && 0x0 !== _0x4bf6fd) {
                                var _0xf3343e = (_0x4bf6fd["length"] << 0x2) + 0x1; _0x4d9071 = _0xc79de2(_0xf3343e), _0x473b07(_0x4bf6fd, _0x4de777, _0x4d9071, _0xf3343e);
                            }
                            return _0x4d9071;
                        }, "array": function(_0x5603ae) {
                            var _0x157b3d = _0x16ff, _0x46df7e = _0xc79de2(_0x5603ae["length"]); return _0x2320b9["set"](_0x5603ae, _0x46df7e), _0x46df7e;
                        }
                    }; _0x1b9ec2 = _0x5dbb53["_" + _0x1b9ec2]; var _0x4dd7f4 = [], _0x27e33e = 0x0; if (_0x5aae18) for (var _0x5ee347 = 0x0; _0x5ee347 < _0x5aae18["length"]; _0x5ee347++) {
                        var _0x2c0e95 = _0x1aba9c[_0x5d4893[_0x5ee347]]; _0x2c0e95 ? (0x0 === _0x27e33e && (_0x27e33e = _0x248e00()), _0x4dd7f4[_0x5ee347] = _0x2c0e95(_0x5aae18[_0x5ee347])): _0x4dd7f4[_0x5ee347] = _0x5aae18[_0x5ee347];
                    }
                    return _0x5d4893 = _0x1b9ec2["apply"](null, _0x4dd7f4), _0x5d4893 = function(_0x441a94) {
                        var _0x2bbc6b = _0x4e99da; return 0x0 !== _0x27e33e && _0x117e36(_0x27e33e), "string" === _0xb120cb ? _0x3866f5(_0x441a94): "boolean" === _0xb120cb ? !!_0x441a94: _0x441a94;
                    }
                    (_0x5d4893);
                }
                function _0x50370f(_0x36345e) {
                    var _0x218ef9 = new TextDecoder(_0x36345e); this["decode"] = _0x14f946 => {
                        var _0x101d65 = _0x16ff; return _0x14f946["buffer"] instanceof SharedArrayBuffer && (_0x14f946 = new Uint8Array(_0x14f946)), _0x218ef9["decode"]["call"](_0x218ef9, _0x14f946);
                    };
                }
                var _0x188b03 = "undefined" != typeof TextDecoder ? new _0x50370f("utf8"): void 0x0; function _0x1e0e7c(_0x24bfbb, _0x7ac63a, _0x4a026b) {
                    var _0x4ddda9 = _0xdd5ae0, _0x5e3ec8 = _0x7ac63a + _0x4a026b; for (_0x4a026b = _0x7ac63a; _0x24bfbb[_0x4a026b] && !(_0x4a026b >= _0x5e3ec8);)++_0x4a026b; if (0x10 < _0x4a026b - _0x7ac63a && _0x24bfbb["subarray"] && _0x188b03) return _0x188b03["decode"](_0x24bfbb["subarray"](_0x7ac63a, _0x4a026b)); for (_0x5e3ec8 = ""; _0x7ac63a < _0x4a026b;) {
                        var _0x1c0dc4 = _0x24bfbb[_0x7ac63a++]; if (_0x1c0dc4 & 0x80) {
                            var _0x24d3fe = _0x24bfbb[_0x7ac63a++] & 0x3f; if (0xc0 == (_0x1c0dc4 & 0xe0)) _0x5e3ec8 += String["fromCharCode"]((_0x1c0dc4 & 0x1f) << 0x6 | _0x24d3fe); else {
                                var _0x2d0718 = _0x24bfbb[_0x7ac63a++] & 0x3f; _0x1c0dc4 = 0xe0 == (_0x1c0dc4 & 0xf0) ? (_0x1c0dc4 & 0xf) << 0xc | _0x24d3fe << 0x6 | _0x2d0718: (_0x1c0dc4 & 0x7) << 0x12 | _0x24d3fe << 0xc | _0x2d0718 << 0x6 | _0x24bfbb[_0x7ac63a++] & 0x3f, 0x10000 > _0x1c0dc4 ? _0x5e3ec8 += String["fromCharCode"](_0x1c0dc4): (_0x1c0dc4 -= 0x10000, _0x5e3ec8 += String["fromCharCode"](0xd800 | _0x1c0dc4 >> 0xa, 0xdc00 | _0x1c0dc4 & 0x3ff));
                            }
                        } else _0x5e3ec8 += String["fromCharCode"](_0x1c0dc4);
                    }
                    return _0x5e3ec8;
                }
                function _0x3866f5(_0x57b6fc) {
                    return _0x57b6fc ? _0x1e0e7c(_0x4de777, _0x57b6fc, void 0x0): "";
                }
                function _0x473b07(_0x1a0e22, _0x77b87c, _0x3d31ac, _0x142153) {
                    var _0x2de177 = _0xdd5ae0; if (0x0 < _0x142153) {
                        _0x142153 = _0x3d31ac + _0x142153 - 0x1; for (var _0xbe2340 = 0x0; _0xbe2340 < _0x1a0e22["length"];++_0xbe2340) {
                            var _0x23f18f = _0x1a0e22["charCodeAt"](_0xbe2340); if (0xd800 <= _0x23f18f && 0xdfff >= _0x23f18f) {
                                var _0x4a865b = _0x1a0e22["charCodeAt"](++_0xbe2340); _0x23f18f = 0x10000 + ((_0x23f18f & 0x3ff) << 0xa) | _0x4a865b & 0x3ff;
                            }
                            if (0x7f >= _0x23f18f) {
                                if (_0x3d31ac >= _0x142153) break; _0x77b87c[_0x3d31ac++] = _0x23f18f;
                            } else {
                                if (0x7ff >= _0x23f18f) {
                                    if (_0x3d31ac + 0x1 >= _0x142153) break; _0x77b87c[_0x3d31ac++] = 0xc0 | _0x23f18f >> 0x6;
                                } else {
                                    if (0xffff >= _0x23f18f) {
                                        if (_0x3d31ac + 0x2 >= _0x142153) break; _0x77b87c[_0x3d31ac++] = 0xe0 | _0x23f18f >> 0xc;
                                    } else {
                                        if (_0x3d31ac + 0x3 >= _0x142153) break; _0x77b87c[_0x3d31ac++] = 0xf0 | _0x23f18f >> 0x12, _0x77b87c[_0x3d31ac++] = 0x80 | _0x23f18f >> 0xc & 0x3f;
                                    }
                                    _0x77b87c[_0x3d31ac++] = 0x80 | _0x23f18f >> 0x6 & 0x3f;
                                }
                                _0x77b87c[_0x3d31ac++] = 0x80 | _0x23f18f & 0x3f;
                            }
                        }
                        _0x77b87c[_0x3d31ac] = 0x0;
                    }
                }
                function _0x5e4db5(_0x29fbaa) {
                    var _0x3e911a = _0xdd5ae0; for (var _0x28af04 = 0x0, _0x3a2375 = 0x0; _0x3a2375 < _0x29fbaa["length"];++_0x3a2375) {
                        var _0xd1a17a = _0x29fbaa["charCodeAt"](_0x3a2375); 0xd800 <= _0xd1a17a && 0xdfff >= _0xd1a17a && (_0xd1a17a = 0x10000 + ((_0xd1a17a & 0x3ff) << 0xa) | _0x29fbaa["charCodeAt"](++_0x3a2375) & 0x3ff), 0x7f >= _0xd1a17a ?++_0x28af04: _0x28af04 = 0x7ff >= _0xd1a17a ? _0x28af04 + 0x2: 0xffff >= _0xd1a17a ? _0x28af04 + 0x3: _0x28af04 + 0x4;
                    }
                    return _0x28af04;
                }
                "undefined" != typeof TextDecoder && new _0x50370f("utf-16le"); function _0x47c315(_0x2377b0) {
                    var _0x2b19e7 = _0x5e4db5(_0x2377b0) + 0x1, _0x14e305 = _0xc79de2(_0x2b19e7); return _0x473b07(_0x2377b0, _0x2320b9, _0x14e305, _0x2b19e7), _0x14e305;
                }
                var _0x3bde35, _0x2320b9, _0x4de777, _0x51d1b6, _0x57d4f8; _0x421f9d && (_0x3bde35 = _0x5dbb53["buffer"]); var _0x15cb60 = _0x5dbb53["INITIAL_MEMORY"] || 0x20000000; if (_0x421f9d) _0x2eda85 = _0x5dbb53["wasmMemory"], _0x3bde35 = _0x5dbb53["buffer"]; else {
                    if (_0x5dbb53["wasmMemory"]) _0x2eda85 = _0x5dbb53["wasmMemory"]; else {
                        if (_0x2eda85 = new WebAssembly[("Memory")]({
                            "initial": _0x15cb60 / 0x10000, "maximum": _0x15cb60 / 0x10000, "shared": !0x0
                        }), !(_0x2eda85["buffer"] instanceof SharedArrayBuffer)) throw _0x46e37c("requested a shared WebAssembly.Memory but the returned buffer is not a SharedArrayBuffer, indicating that while the browser has SharedArrayBuffer it does not have WebAssembly threads support - you may need to set a flag"), _0x8f46d0 && console["log"]("(on node you may need: --experimental-wasm-threads --experimental-wasm-bulk-memory and also use a recent version)"), Error("bad memory");
                    }
                }
                _0x2eda85 && (_0x3bde35 = _0x2eda85["buffer"]), _0x15cb60 = _0x3bde35["byteLength"]; var _0x53642d = _0x3bde35; _0x3bde35 = _0x53642d, _0x5dbb53["HEAP8"] = _0x2320b9 = new Int8Array(_0x53642d), _0x5dbb53["HEAP16"] = new Int16Array(_0x53642d), _0x5dbb53["HEAP32"] = _0x51d1b6 = new Int32Array(_0x53642d), _0x5dbb53["HEAPU8"] = _0x4de777 = new Uint8Array(_0x53642d), _0x5dbb53["HEAPU16"] = new Uint16Array(_0x53642d), _0x5dbb53["HEAPU32"] = new Uint32Array(_0x53642d), _0x5dbb53["HEAPF32"] = new Float32Array(_0x53642d), _0x5dbb53["HEAPF64"] = _0x57d4f8 = new Float64Array(_0x53642d); var _0x192cf8, _0x4d93e3 = [], _0x39f99a = [], _0x2c6f2f = [], _0x1d5178 = [], _0x382939 = 0x0; function _0x26f272() {
                    return _0xee2879 || 0x0 < _0x382939;
                }
                function _0x32f289() {
                    var _0x4f3dec = _0xdd5ae0, _0x340ebe = _0x5dbb53["preRun"]["shift"](); _0x4d93e3["unshift"](_0x340ebe);
                }
                var _0x35f351 = 0x0, _0x153075 = null, _0x4f1d0a = null; _0x5dbb53["preloadedImages"] = {
                }, _0x5dbb53["preloadedAudios"] = {
                }; function _0x5d83cf(_0x1cba37) {
                    var _0x5539e8 = _0xdd5ae0; if (_0x421f9d) postMessage({
                        "cmd": "onAbort", "arg": _0x1cba37
                    }); else {
                        if (_0x5dbb53["onAbort"]) _0x5dbb53["onAbort"](_0x1cba37);
                    }
                    _0x1cba37 = "Aborted(" + _0x1cba37 + ")", _0x46e37c(_0x1cba37), _0x5bc5e7 = !0x0, _0x1cba37 = new WebAssembly[("RuntimeError")](_0x1cba37 + ". Build with -s ASSERTIONS=1 for more info."), _0x1c2756(_0x1cba37); throw _0x1cba37;
                }
                function _0x143c5a() {
                    var _0x3474d9 = _0xdd5ae0; return _0x440822["startsWith"]("data:application/octet-stream;base64,");
                }
                var _0x440822; _0x440822 = "torch-$TORCH_VERSION-lite.wasm", _0x143c5a() || (_0x440822 = _0xea780b(_0x440822)); function _0x5acdfa() {
                    var _0x119e0d = _0xdd5ae0, _0x1966c8 = _0x440822; try {
                        if (_0x1966c8 == _0x440822 && _0xb162e7) return new Uint8Array(_0xb162e7); if (_0x3e71c6) return _0x3e71c6(_0x1966c8); throw "both async and sync fetching of the wasm failed";
                    } catch (_0x5d9b16) {
                        _0x5d83cf(_0x5d9b16);
                    }
                }
                function _0x275eec() {
                    var _0xcdeaac = _0xdd5ae0; return _0xb162e7 || !_0x2742cc && !_0x3022d0 || "function" != typeof fetch ? Promise["resolve"]()["then"](function() {
                        return _0x5acdfa();
                    }): fetch(_0x440822, {
                        "credentials": "same-origin"
                    })["then"](function(_0x27609f) {
                        var _0x30921e = _0xcdeaac; if (!_0x27609f["ok"]) throw "failed to load wasm binary file at '" + _0x440822 + "'"; return _0x27609f["arrayBuffer"]();
                    })["catch"](function() {
                        return _0x5acdfa();
                    });
                }
                var _0x16d8ce = {
                }; function _0x506622(_0x14cde3) {
                    var _0x2615ea = _0xdd5ae0; for (; 0x0 < _0x14cde3["length"];) {
                        var _0x470b58 = _0x14cde3["shift"](); if ("function" == typeof _0x470b58) _0x470b58(_0x5dbb53); else {
                            var _0x2d9749 = _0x470b58["bb"]; "number" == typeof _0x2d9749 ? void 0x0 === _0x470b58["ia"] ? _0x34e31a(_0x2d9749)(): _0x34e31a(_0x2d9749)(_0x470b58["ia"]): _0x2d9749(void 0x0 === _0x470b58["ia"] ? null: _0x470b58["ia"]);
                        }
                    }
                }
                function _0x436026(_0x1c07e8) {
                    var _0x52e580 = _0x248e00(); return _0x1c07e8 = _0x1c07e8(), _0x117e36(_0x52e580), _0x1c07e8;
                }
                function _0x460704(_0x1eb4d1) {
                    var _0x5a7031 = _0x27fa45["da"][_0x1eb4d1]; _0x5a7031 && (_0x51d1b6[_0x1eb4d1 >> 0x2] = 0x0, _0x27fa45["Aa"](_0x5a7031["worker"]));
                }
                function _0x166892(_0x340a04) {
                    var _0x4e1a4d = _0xdd5ae0; _0x340a04 instanceof _0x12d345 || "unwind" == _0x340a04 || _0x3827c1(0x1, _0x340a04);
                }
                var _0x27fa45 = {
                    "fa": [], "ka": [], "pa": [], "ta": function() {
                        _0x421f9d && _0x27fa45["Ma"]();
                    }, "fb": function() {
                    }, "Ma": function() {
                        var _0x17be6b = _0xdd5ae0; _0x27fa45["receiveObjectTransfer"] = _0x27fa45["Pa"], _0x27fa45["threadInit"] = _0x27fa45["Ba"], _0x27fa45["setExitStatus"] = _0x27fa45["Ra"], _0xee2879 = !0x1;
                    }, "da": {
                    }, "Ra": function() {
                    }, "va": function() {
                        var _0x111e2e = _0xdd5ae0; for (var _0x9842aa in _0x27fa45["da"]) {
                            var _0x5a70bc = _0x27fa45["da"][_0x9842aa]; _0x5a70bc && _0x5a70bc["worker"] && _0x27fa45["Aa"](_0x5a70bc["worker"]);
                        }
                        for (_0x9842aa = 0x0; _0x9842aa < _0x27fa45["fa"]["length"];++_0x9842aa) _0x27fa45["fa"][_0x9842aa]["terminate"](); _0x27fa45["fa"] = [];
                    }, "Aa": function(_0x2905f6) {
                        _0x27fa45["Qa"](function() {
                            var _0x3ebf27 = _0x16ff; delete _0x27fa45["da"][_0x2905f6["ga"]["wa"]], _0x27fa45["fa"]["push"](_0x2905f6), _0x27fa45["ka"]["splice"](_0x27fa45["ka"]["indexOf"](_0x2905f6), 0x1), _0x25fc94(_0x2905f6["ga"]["wa"]), _0x2905f6["ga"] = void 0x0;
                        });
                    }, "Qa": function(_0x27a266) {
                        _0x51d1b6[_0x16ab8d >> 0x2] = 0x0; try {
                            _0x27a266();
                        } finally {
                            _0x51d1b6[_0x16ab8d >> 0x2] = 0x1;
                        }
                    }, "Pa": function() {
                    }, "Ba": function() {
                        var _0x3d1261 = _0xdd5ae0; for (var _0x5aafb1 in _0x27fa45["pa"]) if (_0x27fa45["pa"]["hasOwnProperty"](_0x5aafb1)) _0x27fa45["pa"][_0x5aafb1]();
                    }, "Na": function(_0x26b8d4, _0x461cc1) {
                        var _0x13a3fd = _0xdd5ae0; _0x26b8d4["onmessage"] = _0x25441b => {
                            var _0x185f4b = _0x13a3fd; _0x25441b = _0x25441b["data"]; var _0x9907e4 = _0x25441b["cmd"]; _0x26b8d4["ga"] && (_0x27fa45["Da"] = _0x26b8d4["ga"]["wa"]); if (_0x25441b["targetThread"] && _0x25441b["targetThread"] != _0xd365d8()) {
                                var _0x4f3fde = _0x27fa45["da"][_0x25441b["kb"]]; _0x4f3fde ? _0x4f3fde["worker"]["postMessage"](_0x25441b, _0x25441b["transferList"]): _0x46e37c("Internal error! Worker sent a message \"" + _0x9907e4 + "\" to target pthread " + _0x25441b["targetThread"] + ", but that thread no longer exists!");
                            } else {
                                if ("processQueuedMainThreadWork" === _0x9907e4) _0x4a64d5(); else {
                                    if ("spawnThread" === _0x9907e4) _0x264a95(_0x25441b); else {
                                        if ("cleanupThread" === _0x9907e4) _0x460704(_0x25441b["thread"]); else {
                                            if ("killThread" === _0x9907e4) _0x25441b = _0x25441b["thread"], _0x51d1b6[_0x25441b >> 0x2] = 0x0, _0x9907e4 = _0x27fa45["da"][_0x25441b], delete _0x27fa45["da"][_0x25441b], _0x9907e4["worker"]["terminate"](), _0x25fc94(_0x25441b), _0x27fa45["ka"]["splice"](_0x27fa45["ka"]["indexOf"](_0x9907e4["worker"]), 0x1), _0x9907e4["worker"]["ga"] = void 0x0; else {
                                                if ("cancelThread" === _0x9907e4) _0x27fa45["da"][_0x25441b["thread"]]["worker"]["postMessage"]({
                                                    "cmd": "cancel"
                                                }); else {
                                                    if ("loaded" === _0x9907e4) _0x26b8d4["loaded"] = !0x0, _0x461cc1 && _0x461cc1(_0x26b8d4), _0x26b8d4["ja"] && (_0x26b8d4["ja"](), delete _0x26b8d4["ja"]); else {
                                                        if ("print" === _0x9907e4) _0x17f10b("Thread " + _0x25441b["threadId"] + ": " + _0x25441b["text"]); else {
                                                            if ("printErr" === _0x9907e4) _0x46e37c("Thread " + _0x25441b["threadId"] + ": " + _0x25441b["text"]); else {
                                                                if ("alert" === _0x9907e4) alert("Thread " + _0x25441b["threadId"] + ": " + _0x25441b["text"]); else {
                                                                    if ("setimmediate" === _0x25441b["target"]) _0x26b8d4["postMessage"](_0x25441b); else {
                                                                        if ("onAbort" === _0x9907e4) {
                                                                            if (_0x5dbb53["onAbort"]) _0x5dbb53["onAbort"](_0x25441b["arg"]);
                                                                        } else _0x46e37c("worker sent an unknown command " + _0x9907e4);
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                            _0x27fa45["Da"] = void 0x0;
                        }, _0x26b8d4["onerror"] = _0x4ed0f9 => {
                            var _0x49e52f = _0x13a3fd; _0x46e37c("worker sent an error! " + _0x4ed0f9["filename"] + ":" + _0x4ed0f9["lineno"] + ": " + _0x4ed0f9["message"]); throw _0x4ed0f9;
                        }, _0x8f46d0 && (_0x26b8d4["on"]("message", function(_0x3ab4e6) {
                            var _0x2a2921 = _0x13a3fd; _0x26b8d4["onmessage"]({
                                "data": _0x3ab4e6
                            });
                        }), _0x26b8d4["on"]("error", function(_0x489318) {
                            var _0x2a3f3c = _0x13a3fd; _0x26b8d4["onerror"](_0x489318);
                        }), _0x26b8d4["on"]("detachedExit", function() {
                        })), _0x26b8d4["postMessage"]({
                            "cmd": "load", "urlOrBlob": _0x5dbb53["mainScriptUrlOrBlob"] || _0x39e63b, "wasmMemory": _0x2eda85, "wasmModule": _0x446ced
                        });
                    }, "Ca": function() {
                        var _0x307f55 = _0xdd5ae0, _0x3ff48c = _0xea780b("torch.worker.js"); _0x27fa45["fa"]["push"](new Worker(_0x3ff48c));
                    }, "Ja": function() {
                        var _0x1571ce = _0xdd5ae0; return 0x0 == _0x27fa45["fa"]["length"] && (_0x27fa45["Ca"](), _0x27fa45["Na"](_0x27fa45["fa"][0x0])), _0x27fa45["fa"]["pop"]();
                    }
                }; _0x5dbb53["establishStackSpace"] = function() {
                    var _0x49494d = _0xd365d8(), _0x414cff = _0x51d1b6[_0x49494d + 0x2c >> 0x2]; _0x303956(_0x414cff, _0x414cff - _0x51d1b6[_0x49494d + 0x30 >> 0x2]), _0x117e36(_0x414cff);
                }; function _0x52a660(_0x38a401) {
                    if (_0x421f9d) return _0x22f932(0x1, 0x0, _0x38a401); try {
                        _0x48c677(_0x38a401);
                    } catch (_0x42f68b) {
                        _0x166892(_0x42f68b);
                    }
                }
                var _0x3afa9f = []; function _0x34e31a(_0x5e024d) {
                    var _0x4324a0 = _0x3afa9f[_0x5e024d]; return _0x4324a0 || (_0x5e024d >= _0x3afa9f["length"] && (_0x3afa9f["length"] = _0x5e024d + 0x1), _0x3afa9f[_0x5e024d] = _0x4324a0 = _0x192cf8["get"](_0x5e024d)), _0x4324a0;
                }
                _0x5dbb53["invokeEntryPoint"] = function(_0x43fb00, _0x41e3d6) {
                    return _0x34e31a(_0x43fb00)(_0x41e3d6);
                }; var _0x2e1c16; _0x2e1c16 = _0x8f46d0 ? () => {
                    var _0x3e2ebe = process["hrtime"](); return 0x3e8 * _0x3e2ebe[0x0] + _0x3e2ebe[0x1] / 0xf4240;
                }: _0x421f9d ? () => performance["now"]() - _0x5dbb53["__performance_now_clock_drift"]: () => performance["now"](); function _0x2404ca(_0x454e0b) {
                    this["ea"] = _0x454e0b - 0x10, this["Ka"] = function(_0x1a17dd) {
                        _0x51d1b6[this["ea"] + 0x4 >> 0x2] = _0x1a17dd;
                    }, this["Fa"] = function(_0x1629b7) {
                        _0x51d1b6[this["ea"] + 0x8 >> 0x2] = _0x1629b7;
                    }, this["Ha"] = function() {
                        _0x51d1b6[this["ea"] >> 0x2] = 0x0;
                    }, this["Ea"] = function() {
                        _0x2320b9[this["ea"] + 0xc >> 0x0] = 0x0;
                    }, this["Ia"] = function() {
                        _0x2320b9[this["ea"] + 0xd >> 0x0] = 0x0;
                    }, this["ta"] = function(_0x2e9fa7, _0x227ec9) {
                        this["Ka"](_0x2e9fa7), this["Fa"](_0x227ec9), this["Ha"](), this["Ea"](), this["Ia"]();
                    };
                }
                var _0x55ff4e = 0x0; function _0x264a95(_0x2611b2) {
                    var _0x420816 = _0xdd5ae0, _0x4c2125 = _0x27fa45["Ja"](); if (!_0x4c2125) return 0x6; _0x27fa45["ka"]["push"](_0x4c2125); var _0x3bf5c8 = _0x27fa45["da"][_0x2611b2["ua"]] = {
                        "worker": _0x4c2125, "wa": _0x2611b2["ua"]
                    }; _0x4c2125["ga"] = _0x3bf5c8; var _0xfd4cc4 = {
                        "cmd": "run", "start_routine": _0x2611b2["Sa"], "arg": _0x2611b2["ia"], "threadInfoStruct": _0x2611b2["ua"]
                    }; return _0x4c2125["ja"] = () => {
                        var _0x502daf = _0x420816; _0xfd4cc4["time"] = performance["now"](), _0x4c2125["postMessage"](_0xfd4cc4, _0x2611b2["Xa"]);
                    }, _0x4c2125["loaded"] && (_0x4c2125["ja"](), delete _0x4c2125["ja"]), 0x0;
                }
                var _0x4947e6 = [null, [], []], _0x5f11ff = {
                }; function _0x387e77(_0x1b0927, _0x5dc653, _0xa364b8) {
                    return _0x421f9d ? _0x22f932(0x2, 0x1, _0x1b0927, _0x5dc653, _0xa364b8): 0x0;
                }
                function _0x317f86(_0x364d21, _0x38ea69) {
                    if (_0x421f9d) return _0x22f932(0x3, 0x1, _0x364d21, _0x38ea69);
                }
                function _0x63fbc6(_0x493046, _0x576283, _0x3fc19a) {
                    return _0x421f9d ? _0x22f932(0x4, 0x1, _0x493046, _0x576283, _0x3fc19a): 0x0;
                }
                function _0x14b06e(_0x14c974, _0x10e7f3, _0x222698) {
                    if (_0x421f9d) return _0x22f932(0x5, 0x1, _0x14c974, _0x10e7f3, _0x222698);
                }
                function _0x548710(_0x1dd91a, _0x2d3470, _0x3a8e24, _0x3f48f2, _0x4eeb13, _0x52e659, _0x6d7cb2, _0x392a36) {
                    return _0x421f9d ? _0x22f932(0x6, 0x1, _0x1dd91a, _0x2d3470, _0x3a8e24, _0x3f48f2, _0x4eeb13, _0x52e659, _0x6d7cb2, _0x392a36): - 0x34;
                }
                function _0x256efc(_0x3915b7, _0x4e8a5e, _0x447982, _0x483eb4, _0x5bb37b, _0x2646bf) {
                    if (_0x421f9d) return _0x22f932(0x7, 0x1, _0x3915b7, _0x4e8a5e, _0x447982, _0x483eb4, _0x5bb37b, _0x2646bf);
                }
                function _0x22f932(_0x16a27c, _0x2ae436) {
                    var _0xc6be35 = arguments["length"] - 0x2, _0x2532fb = arguments; return _0x436026(function() {
                        for (var _0x57b063 = _0xc79de2(0x8 * _0xc6be35), _0x2cbcda = _0x57b063 >> 0x3, _0x4a25d7 = 0x0; _0x4a25d7 < _0xc6be35; _0x4a25d7++) _0x57d4f8[_0x2cbcda + _0x4a25d7] = _0x2532fb[0x2 + _0x4a25d7]; return _0x550b17(_0x16a27c, _0xc6be35, _0x57b063, _0x2ae436);
                    });
                }
                var _0x1e2be3 = []; function _0x5d7182(_0x40b155, _0xd4bd38, _0x45b208, _0x34ed02) {
                    _0x436026(function() {
                        var _0x4fff10 = _0xc79de2(0xc), _0x103503 = 0x0; if (_0xd4bd38) {
                            _0x103503 = _0x5e4db5(_0xd4bd38) + 0x1; var _0x420854 = _0x52c3ad(_0x103503); _0x473b07(_0xd4bd38, _0x4de777, _0x420854, _0x103503), _0x103503 = _0x420854;
                        }
                        _0x51d1b6[_0x4fff10 >> 0x2] = _0x103503, _0x51d1b6[_0x4fff10 + 0x4 >> 0x2] = _0x45b208, _0x51d1b6[_0x4fff10 + 0x8 >> 0x2] = _0x34ed02, _0x24e8d8(_0x40b155, 0x27300000, 0x0, _0x103503, _0x4fff10);
                    });
                }
                var _0x3c64f6 = [0x0, "undefined" != typeof document ? document: 0x0, "undefined" != typeof window ? window: 0x0]; function _0x51b2f2(_0x3ad7a7) {
                    var _0x262742 = _0xdd5ae0; return _0x3ad7a7 = 0x2 < _0x3ad7a7 ? _0x3866f5(_0x3ad7a7): _0x3ad7a7, _0x3c64f6[_0x3ad7a7] || ("undefined" != typeof document ? document["querySelector"](_0x3ad7a7): void 0x0);
                }
                function _0x477adf(_0x53ac3a, _0x5294c7, _0x242642) {
                    var _0x5846ed = _0xdd5ae0, _0x42bf17 = _0x51b2f2(_0x53ac3a); if (!_0x42bf17) return - 0x4; _0x42bf17["oa"] && (_0x51d1b6[_0x42bf17["oa"] >> 0x2] = _0x5294c7, _0x51d1b6[_0x42bf17["oa"] + 0x4 >> 0x2] = _0x242642); if (_0x42bf17["ya"] || !_0x42bf17["Za"]) _0x42bf17["ya"] && (_0x42bf17 = _0x42bf17["ya"]), _0x53ac3a = !0x1, _0x42bf17["na"] && _0x42bf17["na"]["ma"] && (_0x53ac3a = _0x42bf17["na"]["ma"]["getParameter"](0xba2), _0x53ac3a = 0x0 === _0x53ac3a[0x0] && 0x0 === _0x53ac3a[0x1] && _0x53ac3a[0x2] === _0x42bf17["width"] && _0x53ac3a[0x3] === _0x42bf17["height"]), _0x42bf17["width"] = _0x5294c7, _0x42bf17["height"] = _0x242642, _0x53ac3a && _0x42bf17["na"]["ma"]["viewport"](0x0, 0x0, _0x5294c7, _0x242642); else return _0x42bf17["oa"] ? (_0x42bf17 = _0x51d1b6[_0x42bf17["oa"] + 0x8 >> 0x2], _0x53ac3a = _0x53ac3a ? _0x3866f5(_0x53ac3a): "", _0x5d7182(_0x42bf17, _0x53ac3a, _0x5294c7, _0x242642), 0x1): - 0x4; return 0x0;
                }
                function _0xbaa246(_0x5cea45, _0x22e3d4, _0x5a7937) {
                    return _0x421f9d ? _0x22f932(0x8, 0x1, _0x5cea45, _0x22e3d4, _0x5a7937): _0x477adf(_0x5cea45, _0x22e3d4, _0x5a7937);
                }
                function _0x2d4542(_0x2551d4) {
                    var _0x411a49 = _0xdd5ae0, _0x1b1e5f = _0x2551d4["getExtension"]("ANGLE_instanced_arrays"); _0x1b1e5f && (_0x2551d4["vertexAttribDivisor"] = function(_0x340aef, _0x11990b) {
                        var _0x55a6cd = _0x411a49; _0x1b1e5f["vertexAttribDivisorANGLE"](_0x340aef, _0x11990b);
                    }, _0x2551d4["drawArraysInstanced"] = function(_0x4a1340, _0x3eb025, _0x44968f, _0xfc6c0f) {
                        var _0x41939c = _0x411a49; _0x1b1e5f["drawArraysInstancedANGLE"](_0x4a1340, _0x3eb025, _0x44968f, _0xfc6c0f);
                    }, _0x2551d4["drawElementsInstanced"] = function(_0x598c39, _0x14643b, _0x549c7b, _0x2aff7a, _0xb9f20) {
                        _0x1b1e5f["drawElementsInstancedANGLE"](_0x598c39, _0x14643b, _0x549c7b, _0x2aff7a, _0xb9f20);
                    });
                }
                function _0x3fb450(_0x49b14a) {
                    var _0x4537ea = _0xdd5ae0, _0x134529 = _0x49b14a["getExtension"]("OES_vertex_array_object"); _0x134529 && (_0x49b14a["createVertexArray"] = function() {
                        var _0x183d7e = _0x4537ea; return _0x134529["createVertexArrayOES"]();
                    }, _0x49b14a["deleteVertexArray"] = function(_0x1398ff) {
                        var _0x12e267 = _0x4537ea; _0x134529["deleteVertexArrayOES"](_0x1398ff);
                    }, _0x49b14a["bindVertexArray"] = function(_0x41433a) {
                        var _0x41a7b4 = _0x4537ea; _0x134529["bindVertexArrayOES"](_0x41433a);
                    }, _0x49b14a["isVertexArray"] = function(_0x30000a) {
                        return _0x134529["isVertexArrayOES"](_0x30000a);
                    });
                }
                function _0x3a6015(_0x4a806a) {
                    var _0x340135 = _0xdd5ae0, _0x1bd771 = _0x4a806a["getExtension"]("WEBGL_draw_buffers"); _0x1bd771 && (_0x4a806a["drawBuffers"] = function(_0x4bef12, _0x406c7) {
                        var _0x273da0 = _0x340135; _0x1bd771["drawBuffersWEBGL"](_0x4bef12, _0x406c7);
                    });
                }
                function _0x81af63(_0x3af6dd, _0x1de3ea) {
                    var _0x119d69 = _0xdd5ae0; _0x3af6dd["ea"] || (_0x3af6dd["ea"] = _0x3af6dd["getContext"], _0x3af6dd["getContext"] = function(_0x47038b, _0x24843b) {
                        var _0x1081c8 = _0x119d69; return _0x24843b = _0x3af6dd["ea"](_0x47038b, _0x24843b), "webgl" == _0x47038b == _0x24843b instanceof WebGLRenderingContext ? _0x24843b: null;
                    }); var _0x190d20 = _0x3af6dd["getContext"]("webgl", _0x1de3ea); return _0x190d20 ? _0x409542(_0x190d20, _0x1de3ea): 0x0;
                }
                function _0x409542(_0x61d0dd, _0x3edebd) {
                    var _0x20aba9 = _0xdd5ae0, _0x283286 = _0x52c3ad(0x8); _0x51d1b6[_0x283286 + 0x4 >> 0x2] = _0xd365d8(); var _0x5bd0bd = {
                        "eb": _0x283286, "attributes": _0x3edebd, "version": _0x3edebd["Oa"], "ma": _0x61d0dd
                    }; return _0x61d0dd["canvas"] && (_0x61d0dd["canvas"]["na"] = _0x5bd0bd), ("undefined" == typeof _0x3edebd["xa"] || _0x3edebd["xa"]) && _0x25d1ed(_0x5bd0bd), _0x283286;
                }
                function _0x25d1ed(_0x4d3746) {
                    var _0x4d1cb5 = _0xdd5ae0; _0x4d3746 || (_0x4d3746 = _0x208281); if (!_0x4d3746["La"]) {
                        _0x4d3746["La"] = !0x0; var _0x282ec1 = _0x4d3746["ma"]; _0x2d4542(_0x282ec1), _0x3fb450(_0x282ec1), _0x3a6015(_0x282ec1), _0x282ec1["$a"] = _0x282ec1["getExtension"]("EXT_disjoint_timer_query"), _0x282ec1["hb"] = _0x282ec1["getExtension"]("WEBGL_multi_draw"), (_0x282ec1["getSupportedExtensions"]() || [])["forEach"](function(_0x241d24) {
                            var _0x1c5184 = _0x4d1cb5; _0x241d24["includes"]("lose_context") || _0x241d24["includes"]("debug") || _0x282ec1["getExtension"](_0x241d24);
                        });
                    }
                }
                var _0x208281, _0x2cbde7 = ["default", "low-power", "high-performance"], _0x485ced = {
                }; function _0xe9987() {
                    var _0x417250 = _0xdd5ae0; if (!_0x3d277c) {
                        var _0x5cf618 = {
                            "USER": "web_user", "LOGNAME": "web_user", "PATH": "/", "PWD": "/", "HOME": "/home/web_user", "LANG": ("object" == typeof navigator && navigator["languages"] && navigator["languages"][0x0] || "C")["replace"]("-", "_") + ".UTF-8", "_": _0x33ad29 || "./this.program"
                        }, _0x653615; for (_0x653615 in _0x485ced) void 0x0 === _0x485ced[_0x653615] ? delete _0x5cf618[_0x653615]: _0x5cf618[_0x653615] = _0x485ced[_0x653615]; var _0x3ede9b = []; for (_0x653615 in _0x5cf618) _0x3ede9b["push"](_0x653615 + "=" + _0x5cf618[_0x653615]); _0x3d277c = _0x3ede9b;
                    }
                    return _0x3d277c;
                }
                var _0x3d277c; function _0x254ff8(_0x18ed86, _0x2668cb) {
                    var _0x235a30 = _0xdd5ae0; if (_0x421f9d) return _0x22f932(0x9, 0x1, _0x18ed86, _0x2668cb); var _0x4937cf = 0x0; return _0xe9987()["forEach"](function(_0x204684, _0x5bc383) {
                        var _0x14dc4f = _0x235a30, _0x5e15f8 = _0x2668cb + _0x4937cf; _0x5bc383 = _0x51d1b6[_0x18ed86 + 0x4 * _0x5bc383 >> 0x2] = _0x5e15f8; for (_0x5e15f8 = 0x0; _0x5e15f8 < _0x204684["length"];++_0x5e15f8) _0x2320b9[_0x5bc383++ >> 0x0] = _0x204684["charCodeAt"](_0x5e15f8); _0x2320b9[_0x5bc383 >> 0x0] = 0x0, _0x4937cf += _0x204684["length"] + 0x1;
                    }), 0x0;
                }
                function _0x13878f(_0x5df5c6, _0x33a168) {
                    var _0x26be0e = _0xdd5ae0; if (_0x421f9d) return _0x22f932(0xa, 0x1, _0x5df5c6, _0x33a168); var _0x5392cb = _0xe9987(); _0x51d1b6[_0x5df5c6 >> 0x2] = _0x5392cb["length"]; var _0x2d3276 = 0x0; return _0x5392cb["forEach"](function(_0x41f5b7) {
                        var _0x15baf2 = _0x26be0e; _0x2d3276 += _0x41f5b7["length"] + 0x1;
                    }), _0x51d1b6[_0x33a168 >> 0x2] = _0x2d3276, 0x0;
                }
                function _0x407eb3(_0x3bb443) {
                    return _0x421f9d ? _0x22f932(0xb, 0x1, _0x3bb443): 0x0;
                }
                function _0x4e9e34(_0x4545ca, _0x38366f, _0x30e778, _0x13f15c) {
                    if (_0x421f9d) return _0x22f932(0xc, 0x1, _0x4545ca, _0x38366f, _0x30e778, _0x13f15c); return _0x4545ca = _0x5f11ff["cb"](_0x4545ca), _0x38366f = _0x5f11ff["ab"](_0x4545ca, _0x38366f, _0x30e778), _0x51d1b6[_0x13f15c >> 0x2] = _0x38366f, 0x0;
                }
                function _0x57dc2b(_0x3fef7d, _0x3f63a8, _0x10186e, _0x2a3590, _0x25e276) {
                    if (_0x421f9d) return _0x22f932(0xd, 0x1, _0x3fef7d, _0x3f63a8, _0x10186e, _0x2a3590, _0x25e276);
                }
                function _0xca8b76(_0x54c2a1, _0x9c7814, _0x178fdb, _0x54b5cd) {
                    var _0xbda09c = _0xdd5ae0; if (_0x421f9d) return _0x22f932(0xe, 0x1, _0x54c2a1, _0x9c7814, _0x178fdb, _0x54b5cd); for (var _0x12980e = 0x0, _0x1816b0 = 0x0; _0x1816b0 < _0x178fdb; _0x1816b0++) {
                        var _0x351431 = _0x51d1b6[_0x9c7814 >> 0x2], _0x3880ff = _0x51d1b6[_0x9c7814 + 0x4 >> 0x2]; _0x9c7814 += 0x8; for (var _0x19edb2 = 0x0; _0x19edb2 < _0x3880ff; _0x19edb2++) {
                            var _0x3224a6 = _0x4de777[_0x351431 + _0x19edb2], _0x37e275 = _0x4947e6[_0x54c2a1]; 0x0 === _0x3224a6 || 0xa === _0x3224a6 ? ((0x1 === _0x54c2a1 ? _0x17f10b: _0x46e37c)(_0x1e0e7c(_0x37e275, 0x0)), _0x37e275["length"] = 0x0): _0x37e275["push"](_0x3224a6);
                        }
                        _0x12980e += _0x3880ff;
                    }
                    return _0x51d1b6[_0x54b5cd >> 0x2] = _0x12980e, 0x0;
                }
                function _0x4b49eb() {
                    var _0x190684 = _0xdd5ae0; if ("object" == typeof crypto && "function" == typeof crypto["getRandomValues"]) {
                        var _0x4f6236 = new Uint8Array(0x1); return function() {
                            var _0x480c7b = _0x190684; return crypto["getRandomValues"](_0x4f6236), _0x4f6236[0x0];
                        };
                    }
                    if (_0x8f46d0) try {
                        var _0x51739a = require("crypto"); return function() {
                            var _0x3ae9a3 = _0x190684; return _0x51739a["randomBytes"](0x1)[0x0];
                        };
                    } catch (_0x4a610a) {
                    }
                    return function() {
                        var _0x239ffc = _0x190684; _0x5d83cf("randomDevice");
                    };
                }
                function _0x181788(_0x4dd988, _0x4a47d9) {
                    _0x181788["za"] || (_0x181788["za"] = _0x4b49eb()); for (var _0x4a7ab1 = 0x0; _0x4a7ab1 < _0x4a47d9; _0x4a7ab1++) _0x2320b9[_0x4dd988 + _0x4a7ab1 >> 0x0] = _0x181788["za"](); return 0x0;
                }
                function _0x1a8766(_0x199ac5) {
                    return 0x0 === _0x199ac5 % 0x4 && (0x0 !== _0x199ac5 % 0x64 || 0x0 === _0x199ac5 % 0x190);
                }
                function _0x50752d(_0x48709d, _0x133efe) {
                    for (var _0x50214d = 0x0, _0x4ddb0d = 0x0; _0x4ddb0d <= _0x133efe; _0x50214d += _0x48709d[_0x4ddb0d++]); return _0x50214d;
                }
                var _0x16eb11 = [0x1f, 0x1d, 0x1f, 0x1e, 0x1f, 0x1e, 0x1f, 0x1f, 0x1e, 0x1f, 0x1e, 0x1f], _0x4ea9d5 = [0x1f, 0x1c, 0x1f, 0x1e, 0x1f, 0x1e, 0x1f, 0x1f, 0x1e, 0x1f, 0x1e, 0x1f]; function _0x4fdaae(_0x381e4b, _0x415fa2) {
                    var _0x3c624f = _0xdd5ae0; for (_0x381e4b = new Date(_0x381e4b["getTime"]()); 0x0 < _0x415fa2;) {
                        var _0x15f7ce = _0x381e4b["getMonth"](), _0xa7e55e = (_0x1a8766(_0x381e4b["getFullYear"]()) ? _0x16eb11: _0x4ea9d5)[_0x15f7ce]; if (_0x415fa2 > _0xa7e55e - _0x381e4b["getDate"]()) _0x415fa2 -= _0xa7e55e - _0x381e4b["getDate"]() + 0x1, _0x381e4b["setDate"](0x1), 0xb > _0x15f7ce ? _0x381e4b["setMonth"](_0x15f7ce + 0x1): (_0x381e4b["setMonth"](0x0), _0x381e4b["setFullYear"](_0x381e4b["getFullYear"]() + 0x1)); else {
                            _0x381e4b["setDate"](_0x381e4b["getDate"]() + _0x415fa2); break;
                        }
                    }
                    return _0x381e4b;
                }
                function _0xb005fb(_0x84fec2, _0x17f5fd, _0x5efebc, _0x1d5677) {
                    var _0xfbf61f = _0xdd5ae0; function _0x1effc1(_0x2fdf50, _0x4c5bce, _0x401a1b) {
                        var _0x524931 = _0x16ff; for (_0x2fdf50 = "number" == typeof _0x2fdf50 ? _0x2fdf50["toString"](): _0x2fdf50 || ""; _0x2fdf50["length"] < _0x4c5bce;) _0x2fdf50 = _0x401a1b[0x0] + _0x2fdf50; return _0x2fdf50;
                    }
                    function _0x43c79d(_0x50a6d8, _0x16ec5c) {
                        return _0x1effc1(_0x50a6d8, _0x16ec5c, "0");
                    }
                    function _0x4f5219(_0x17bbb0, _0x123a1b) {
                        var _0x295a50 = _0x16ff; function _0x3f9f9a(_0x4d100f) {
                            return 0x0 > _0x4d100f ? - 0x1: 0x0 < _0x4d100f ? 0x1: 0x0;
                        }
                        var _0x203904; return 0x0 === (_0x203904 = _0x3f9f9a(_0x17bbb0["getFullYear"]() - _0x123a1b["getFullYear"]())) && 0x0 === (_0x203904 = _0x3f9f9a(_0x17bbb0["getMonth"]() - _0x123a1b["getMonth"]())) && (_0x203904 = _0x3f9f9a(_0x17bbb0["getDate"]() - _0x123a1b["getDate"]())), _0x203904;
                    }
                    function _0x5344e5(_0x3713e5) {
                        var _0x5244c0 = _0x16ff; switch (_0x3713e5["getDay"]()) {
                            case 0x0: return new Date(_0x3713e5["getFullYear"]() - 0x1, 0xb, 0x1d); case 0x1: return _0x3713e5; case 0x2: return new Date(_0x3713e5["getFullYear"](), 0x0, 0x3); case 0x3: return new Date(_0x3713e5["getFullYear"](), 0x0, 0x2); case 0x4: return new Date(_0x3713e5["getFullYear"](), 0x0, 0x1); case 0x5: return new Date(_0x3713e5["getFullYear"]() - 0x1, 0xb, 0x1f); case 0x6: return new Date(_0x3713e5["getFullYear"]() - 0x1, 0xb, 0x1e);
                        }
                    }
                    function _0x52ecd9(_0x2abf61) {
                        var _0x9d09cd = _0x16ff; _0x2abf61 = _0x4fdaae(new Date(_0x2abf61["ba"] + 0x76c, 0x0, 0x1), _0x2abf61["sa"]); var _0x25d1ef = new Date(_0x2abf61["getFullYear"]() + 0x1, 0x0, 0x4), _0x31a115 = _0x5344e5(new Date(_0x2abf61["getFullYear"](), 0x0, 0x4)); return _0x25d1ef = _0x5344e5(_0x25d1ef), 0x0 >= _0x4f5219(_0x31a115, _0x2abf61) ? 0x0 >= _0x4f5219(_0x25d1ef, _0x2abf61) ? _0x2abf61["getFullYear"]() + 0x1: _0x2abf61["getFullYear"](): _0x2abf61["getFullYear"]() - 0x1;
                    }
                    var _0x55ec2f = _0x51d1b6[_0x1d5677 + 0x28 >> 0x2]; _0x1d5677 = {
                        "Va": _0x51d1b6[_0x1d5677 >> 0x2], "Ua": _0x51d1b6[_0x1d5677 + 0x4 >> 0x2], "qa": _0x51d1b6[_0x1d5677 + 0x8 >> 0x2], "la": _0x51d1b6[_0x1d5677 + 0xc >> 0x2], "ha": _0x51d1b6[_0x1d5677 + 0x10 >> 0x2], "ba": _0x51d1b6[_0x1d5677 + 0x14 >> 0x2], "ra": _0x51d1b6[_0x1d5677 + 0x18 >> 0x2], "sa": _0x51d1b6[_0x1d5677 + 0x1c >> 0x2], "lb": _0x51d1b6[_0x1d5677 + 0x20 >> 0x2], "Ta": _0x51d1b6[_0x1d5677 + 0x24 >> 0x2], "Wa": _0x55ec2f ? _0x3866f5(_0x55ec2f): ""
                    }, _0x5efebc = _0x3866f5(_0x5efebc), _0x55ec2f = {
                        "%c": "%a %b %d %H:%M:%S %Y", "%D": "%m/%d/%y", "%F": "%Y-%m-%d", "%h": "%b", "%r": "%I:%M:%S %p", "%R": "%H:%M", "%T": "%H:%M:%S", "%x": "%m/%d/%y", "%X": "%H:%M:%S", "%Ec": "%c", "%EC": "%C", "%Ex": "%m/%d/%y", "%EX": "%H:%M:%S", "%Ey": "%y", "%EY": "%Y", "%Od": "%d", "%Oe": "%e", "%OH": "%H", "%OI": "%I", "%Om": "%m", "%OM": "%M", "%OS": "%S", "%Ou": "%u", "%OU": "%U", "%OV": "%V", "%Ow": "%w", "%OW": "%W", "%Oy": "%y"
                    }; for (var _0xa77f79 in _0x55ec2f) _0x5efebc = _0x5efebc["replace"](new RegExp(_0xa77f79, "g"), _0x55ec2f[_0xa77f79]); var _0x2972fd = "Sunday Monday Tuesday Wednesday Thursday Friday Saturday"["split"](" "), _0x4d1318 = "January February March April May June July August September October November December"["split"](" "); _0x55ec2f = {
                        "%a": function(_0xe1d233) {
                            var _0x52afc5 = _0xfbf61f; return _0x2972fd[_0xe1d233["ra"]]["substring"](0x0, 0x3);
                        }, "%A": function(_0x5a6379) {
                            return _0x2972fd[_0x5a6379["ra"]];
                        }, "%b": function(_0x3b9d3d) {
                            var _0x3befa7 = _0xfbf61f; return _0x4d1318[_0x3b9d3d["ha"]]["substring"](0x0, 0x3);
                        }, "%B": function(_0x5d0ff9) {
                            return _0x4d1318[_0x5d0ff9["ha"]];
                        }, "%C": function(_0x5a6a63) {
                            return _0x43c79d((_0x5a6a63["ba"] + 0x76c) / 0x64 | 0x0, 0x2);
                        }, "%d": function(_0x5a4b0f) {
                            return _0x43c79d(_0x5a4b0f["la"], 0x2);
                        }, "%e": function(_0x309892) {
                            return _0x1effc1(_0x309892["la"], 0x2, " ");
                        }, "%g": function(_0x23ba10) {
                            var _0x5ac51a = _0xfbf61f; return _0x52ecd9(_0x23ba10)["toString"]()["substring"](0x2);
                        }, "%G": function(_0x58f269) {
                            return _0x52ecd9(_0x58f269);
                        }, "%H": function(_0x3ec004) {
                            return _0x43c79d(_0x3ec004["qa"], 0x2);
                        }, "%I": function(_0x4e065c) {
                            return _0x4e065c = _0x4e065c["qa"], 0x0 == _0x4e065c ? _0x4e065c = 0xc: 0xc < _0x4e065c && (_0x4e065c -= 0xc), _0x43c79d(_0x4e065c, 0x2);
                        }, "%j": function(_0x3bbb3b) {
                            return _0x43c79d(_0x3bbb3b["la"] + _0x50752d(_0x1a8766(_0x3bbb3b["ba"] + 0x76c) ? _0x16eb11: _0x4ea9d5, _0x3bbb3b["ha"] - 0x1), 0x3);
                        }, "%m": function(_0x3f95d9) {
                            return _0x43c79d(_0x3f95d9["ha"] + 0x1, 0x2);
                        }, "%M": function(_0x23e17a) {
                            return _0x43c79d(_0x23e17a["Ua"], 0x2);
                        }, "%n": function() {
                            return "\n";
                        }, "%p": function(_0x5a314f) {
                            return 0x0 <= _0x5a314f["qa"] && 0xc > _0x5a314f["qa"] ? "AM": "PM";
                        }, "%S": function(_0x450bd5) {
                            return _0x43c79d(_0x450bd5["Va"], 0x2);
                        }, "%t": function() {
                            return "\t";
                        }, "%u": function(_0x45f8d8) {
                            return _0x45f8d8["ra"] || 0x7;
                        }, "%U": function(_0xc75afb) {
                            var _0x4b1fe0 = _0xfbf61f, _0x1ff173 = new Date(_0xc75afb["ba"] + 0x76c, 0x0, 0x1), _0x482750 = 0x0 === _0x1ff173["getDay"]() ? _0x1ff173: _0x4fdaae(_0x1ff173, 0x7 - _0x1ff173["getDay"]()); return _0xc75afb = new Date(_0xc75afb["ba"] + 0x76c, _0xc75afb["ha"], _0xc75afb["la"]), 0x0 > _0x4f5219(_0x482750, _0xc75afb) ? _0x43c79d(Math["ceil"]((0x1f - _0x482750["getDate"]() + (_0x50752d(_0x1a8766(_0xc75afb["getFullYear"]()) ? _0x16eb11: _0x4ea9d5, _0xc75afb["getMonth"]() - 0x1) - 0x1f) + _0xc75afb["getDate"]()) / 0x7), 0x2): 0x0 === _0x4f5219(_0x482750, _0x1ff173) ? "01": "00";
                        }, "%V": function(_0x424432) {
                            var _0x5e2322 = _0xfbf61f, _0x2cf725 = new Date(_0x424432["ba"] + 0x76d, 0x0, 0x4), _0x3473d0 = _0x5344e5(new Date(_0x424432["ba"] + 0x76c, 0x0, 0x4)); _0x2cf725 = _0x5344e5(_0x2cf725); var _0x1038d6 = _0x4fdaae(new Date(_0x424432["ba"] + 0x76c, 0x0, 0x1), _0x424432["sa"]); return 0x0 > _0x4f5219(_0x1038d6, _0x3473d0) ? "53": 0x0 >= _0x4f5219(_0x2cf725, _0x1038d6) ? "01": _0x43c79d(Math["ceil"]((_0x3473d0["getFullYear"]() < _0x424432["ba"] + 0x76c ? _0x424432["sa"] + 0x20 - _0x3473d0["getDate"](): _0x424432["sa"] + 0x1 - _0x3473d0["getDate"]()) / 0x7), 0x2);
                        }, "%w": function(_0x4dc0f0) {
                            return _0x4dc0f0["ra"];
                        }, "%W": function(_0x1634c0) {
                            var _0x16a163 = _0xfbf61f, _0x5d95b0 = new Date(_0x1634c0["ba"], 0x0, 0x1), _0x340a4c = 0x1 === _0x5d95b0["getDay"]() ? _0x5d95b0: _0x4fdaae(_0x5d95b0, 0x0 === _0x5d95b0["getDay"]() ? 0x1: 0x7 - _0x5d95b0["getDay"]() + 0x1); return _0x1634c0 = new Date(_0x1634c0["ba"] + 0x76c, _0x1634c0["ha"], _0x1634c0["la"]), 0x0 > _0x4f5219(_0x340a4c, _0x1634c0) ? _0x43c79d(Math["ceil"]((0x1f - _0x340a4c["getDate"]() + (_0x50752d(_0x1a8766(_0x1634c0["getFullYear"]()) ? _0x16eb11: _0x4ea9d5, _0x1634c0["getMonth"]() - 0x1) - 0x1f) + _0x1634c0["getDate"]()) / 0x7), 0x2): 0x0 === _0x4f5219(_0x340a4c, _0x5d95b0) ? "01": "00";
                        }, "%y": function(_0xe35c2f) {
                            return(_0xe35c2f["ba"] + 0x76c)["toString"]()["substring"](0x2);
                        }, "%Y": function(_0x356e79) {
                            return _0x356e79["ba"] + 0x76c;
                        }, "%z": function(_0x2d10ed) {
                            var _0x3cac3c = _0xfbf61f; _0x2d10ed = _0x2d10ed["Ta"]; var _0x88c080 = 0x0 <= _0x2d10ed; return _0x2d10ed = Math["abs"](_0x2d10ed) / 0x3c, (_0x88c080 ? "+": "-") + String("0000" + (_0x2d10ed / 0x3c * 0x64 + _0x2d10ed % 0x3c))["slice"]( - 0x4);
                        }, "%Z": function(_0x1f857f) {
                            return _0x1f857f["Wa"];
                        }, "%%": function() {
                            return "%";
                        }
                    }, _0x5efebc = _0x5efebc["replace"](/%%/g, "\u0000\u0000"); for (_0xa77f79 in _0x55ec2f) _0x5efebc["includes"](_0xa77f79) && (_0x5efebc = _0x5efebc["replace"](new RegExp(_0xa77f79, "g"), _0x55ec2f[_0xa77f79](_0x1d5677))); _0x5efebc = _0x5efebc["replace"](/\0\0/g, "%"), _0xa77f79 = _0x5f1520(_0x5efebc); if (_0xa77f79["length"] > _0x17f5fd) return 0x0; return _0x2320b9["set"](_0xa77f79, _0x84fec2), _0xa77f79["length"] - 0x1;
                }
                _0x27fa45["ta"](); var _0x2e12e9 = [null, _0x52a660, _0x387e77, _0x317f86, _0x63fbc6, _0x14b06e, _0x548710, _0x256efc, _0xbaa246, _0x254ff8, _0x13878f, _0x407eb3, _0x4e9e34, _0x57dc2b, _0xca8b76]; function _0x5f1520(_0xdc17b1) {
                    var _0x35c27a = _0xdd5ae0, _0x3d7cfe = Array(_0x5e4db5(_0xdc17b1) + 0x1); return _0x473b07(_0xdc17b1, _0x3d7cfe, 0x0, _0x3d7cfe["length"]), _0x3d7cfe;
                }
                var _0x477649 = {
                    "k": function(_0x23e963) {
                        return _0x52c3ad(_0x23e963 + 0x10) + 0x10;
                    }, "j": function(_0x2336dd, _0x5bb201, _0xddd61f) {
                        new _0x2404ca(_0x2336dd)["ta"](_0x5bb201, _0xddd61f), _0x55ff4e++; throw _0x2336dd;
                    }, "E": function(_0x5a1950) {
                        _0x30e0a1(_0x5a1950, !_0x3022d0, 0x1, !_0x2742cc), _0x27fa45["Ba"]();
                    }, "g": function(_0x46127e) {
                        var _0x24f301 = _0xdd5ae0; _0x421f9d ? postMessage({
                            "cmd": "cleanupThread", "thread": _0x46127e
                        }): _0x460704(_0x46127e);
                    }, "h": function(_0x3d090e, _0x5ed5c0, _0x3a3336, _0xe0b90b) {
                        var _0xd9fd94 = _0xdd5ae0; if ("undefined" == typeof SharedArrayBuffer) return _0x46e37c("Current environment does not support SharedArrayBuffer, pthreads are not available!"), 0x6; var _0x4d5b66 = []; if (_0x421f9d && 0x0 === _0x4d5b66["length"]) return _0x2c0fc8(0x29000000, _0x3d090e, _0x5ed5c0, _0x3a3336, _0xe0b90b); return _0x3d090e = {
                            "Sa": _0x3a3336, "ua": _0x3d090e, "ia": _0xe0b90b, "Xa": _0x4d5b66
                        }, _0x421f9d ? (_0x3d090e["Ya"] = "spawnThread", postMessage(_0x3d090e, _0x4d5b66), 0x0): _0x264a95(_0x3d090e);
                    }, "e": _0x387e77, "G": _0x317f86, "n": _0x63fbc6, "o": _0x14b06e, "y": function() {
                        return 0x200000;
                    }, "F": function(_0xd29ecc, _0x4e9a69) {
                        var _0x7729ca = _0xdd5ae0; if (_0xd29ecc == _0x4e9a69) postMessage({
                            "cmd": "processQueuedMainThreadWork"
                        }); else {
                            if (_0x421f9d) postMessage({
                                "targetThread": _0xd29ecc, "cmd": "processThreadQueue"
                            }); else {
                                _0xd29ecc = (_0xd29ecc = _0x27fa45["da"][_0xd29ecc]) && _0xd29ecc["worker"]; if (!_0xd29ecc) return; _0xd29ecc["postMessage"]({
                                    "cmd": "processThreadQueue"
                                });
                            }
                        }
                        return 0x1;
                    }, "z": _0x548710, "A": _0x256efc, "d": function() {
                        _0x5d83cf("");
                    }, "v": function(_0x220a55, _0xe0c532) {
                        var _0x5ed75e = _0xdd5ae0; if (0x0 === _0x220a55) _0x220a55 = Date["now"](); else {
                            if (0x1 === _0x220a55 || 0x4 === _0x220a55) _0x220a55 = _0x2e1c16(); else return _0x51d1b6[_0x5680f8() >> 0x2] = 0x1c, - 0x1;
                        }
                        return _0x51d1b6[_0xe0c532 >> 0x2] = _0x220a55 / 0x3e8 | 0x0, _0x51d1b6[_0xe0c532 + 0x4 >> 0x2] = _0x220a55 % 0x3e8 * 0xf4240 | 0x0, 0x0;
                    }, "f": function() {
                        var _0x1b33f5 = _0xdd5ae0; _0x8f46d0 || _0x3022d0 || (_0x40bab7 || (_0x40bab7 = {
                        }), _0x40bab7["Blocking on the main thread is very dangerous, see https://emscripten.org/docs/porting/pthreads.html#blocking-on-the-main-browser-thread"] || (_0x40bab7["Blocking on the main thread is very dangerous, see https://emscripten.org/docs/porting/pthreads.html#blocking-on-the-main-browser-thread"] = 0x1, _0x46e37c("Blocking on the main thread is very dangerous, see https://emscripten.org/docs/porting/pthreads.html#blocking-on-the-main-browser-thread")));
                    }, "b": _0x2e1c16, "x": function(_0x44ca1d, _0x2e6c16, _0x34b76f) {
                        var _0x3aea31 = _0xdd5ae0; _0x4de777["copyWithin"](_0x44ca1d, _0x2e6c16, _0x2e6c16 + _0x34b76f);
                    }, "B": function(_0x1de0fb, _0x32a1d1, _0x22657b) {
                        var _0x594618 = _0xdd5ae0; _0x1e2be3["length"] = _0x32a1d1, _0x22657b>>=0x3; for (var _0x5b4296 = 0x0; _0x5b4296 < _0x32a1d1; _0x5b4296++) _0x1e2be3[_0x5b4296] = _0x57d4f8[_0x22657b + _0x5b4296]; return(0x0 > _0x1de0fb ? _0x16d8ce[ - _0x1de0fb - 0x1]: _0x2e12e9[_0x1de0fb])["apply"](null, _0x1e2be3);
                    }, "w": function() {
                        var _0x37c76d = _0xdd5ae0; _0x5d83cf("OOM");
                    }, "C": function(_0x3ead62, _0x452483, _0x577ef4) {
                        return _0x51b2f2(_0x3ead62) ? _0x477adf(_0x3ead62, _0x452483, _0x577ef4): _0xbaa246(_0x3ead62, _0x452483, _0x577ef4);
                    }, "r": function() {
                        throw "unwind";
                    }, "D": function(_0x23d8c3, _0x16501b) {
                        return _0x16501b>>=0x2, _0x16501b = {
                            "alpha": !!_0x51d1b6[_0x16501b], "depth": !!_0x51d1b6[_0x16501b + 0x1], "stencil": !!_0x51d1b6[_0x16501b + 0x2], "antialias": !!_0x51d1b6[_0x16501b + 0x3], "premultipliedAlpha": !!_0x51d1b6[_0x16501b + 0x4], "preserveDrawingBuffer": !!_0x51d1b6[_0x16501b + 0x5], "powerPreference": _0x2cbde7[_0x51d1b6[_0x16501b + 0x6]], "failIfMajorPerformanceCaveat": !!_0x51d1b6[_0x16501b + 0x7], "Oa": _0x51d1b6[_0x16501b + 0x8], "gb": _0x51d1b6[_0x16501b + 0x9], "xa": _0x51d1b6[_0x16501b + 0xa], "Ga": _0x51d1b6[_0x16501b + 0xb], "ib": _0x51d1b6[_0x16501b + 0xc], "jb": _0x51d1b6[_0x16501b + 0xd]
                        }, _0x23d8c3 = _0x51b2f2(_0x23d8c3), !_0x23d8c3 || _0x16501b["Ga"] ? 0x0: _0x81af63(_0x23d8c3, _0x16501b);
                    }, "t": _0x254ff8, "u": _0x13878f, "c": function(_0x58deba) {
                        _0x48c677(_0x58deba);
                    }, "i": _0x407eb3, "m": _0x4e9e34, "p": _0x57dc2b, "l": _0xca8b76, "q": _0x181788, "a": _0x2eda85 || _0x5dbb53["wasmMemory"], "s": function(_0x3a3b41, _0x4e62a4, _0x968ff4, _0x2c526) {
                        return _0xb005fb(_0x3a3b41, _0x4e62a4, _0x968ff4, _0x2c526);
                    }
                }; (function() {
                    var _0x1f37a0 = _0xdd5ae0; function _0x27546e(_0x8b341f, _0x24c591) {
                        var _0x3b5a36 = _0x16ff; _0x5dbb53["asm"] = _0x8b341f["exports"], _0x27fa45["pa"]["push"](_0x5dbb53["asm"]["L"]), _0x192cf8 = _0x5dbb53["asm"]["Y"], _0x39f99a["unshift"](_0x5dbb53["asm"]["H"]), _0x446ced = _0x24c591, _0x421f9d || (_0x35f351--, _0x5dbb53["monitorRunDependencies"] && _0x5dbb53["monitorRunDependencies"](_0x35f351), 0x0 == _0x35f351 && (null !== _0x153075 && (clearInterval(_0x153075), _0x153075 = null), _0x4f1d0a && (_0x8b341f = _0x4f1d0a, _0x4f1d0a = null, _0x8b341f())));
                    }
                    function _0x51ad42(_0x40b8ec) {
                        var _0x4caf88 = _0x16ff; _0x27546e(_0x40b8ec["instance"], _0x40b8ec["module"]);
                    }
                    function _0x4d9356(_0x38cf24) {
                        var _0x8eb945 = _0x16ff; return _0x275eec()["then"](function(_0x4b18f6) {
                            var _0xee4747 = _0x8eb945; return WebAssembly["instantiate"](_0x4b18f6, _0x42c24a);
                        })["then"](function(_0x4c2f9b) {
                            return _0x4c2f9b;
                        })["then"](_0x38cf24, function(_0x31c78e) {
                            _0x46e37c("failed to asynchronously prepare wasm: " + _0x31c78e), _0x5d83cf(_0x31c78e);
                        });
                    }
                    var _0x42c24a = {
                        "a": _0x477649
                    }; _0x421f9d || (_0x35f351++, _0x5dbb53["monitorRunDependencies"] && _0x5dbb53["monitorRunDependencies"](_0x35f351)); if (_0x5dbb53["instantiateWasm"]) try {
                        return _0x5dbb53["instantiateWasm"](_0x42c24a, _0x27546e);
                    } catch (_0x5e5652) {
                        return _0x46e37c("Module.instantiateWasm callback failed with error: " + _0x5e5652), !0x1;
                    }
                    return function() {
                        var _0x50f837 = _0x1f37a0; return _0xb162e7 || "function" != typeof WebAssembly["instantiateStreaming"] || _0x143c5a() || "function" != typeof fetch ? _0x4d9356(_0x51ad42): fetch(_0x440822, {
                            "credentials": "same-origin"
                        })["then"](function(_0x192f76) {
                            var _0x5996f0 = _0x50f837; return WebAssembly["instantiateStreaming"](_0x192f76, _0x42c24a)["then"](_0x51ad42, function(_0x164016) {
                                var _0x350c2f = _0x5996f0; return _0x46e37c("wasm streaming compile failed: " + _0x164016), _0x46e37c("falling back to ArrayBuffer instantiation"), _0x4d9356(_0x51ad42);
                            });
                        });
                    }
                    ()["catch"](_0x1c2756), {
                    };
                }
                ()), _0x5dbb53["___wasm_call_ctors"] = function() {
                    var _0x4bdd60 = _0xdd5ae0; return(_0x5dbb53["___wasm_call_ctors"] = _0x5dbb53["asm"]["H"])["apply"](null, arguments);
                }, _0x5dbb53["_free"] = function() {
                    var _0x14df32 = _0xdd5ae0; return(_0x5dbb53["_free"] = _0x5dbb53["asm"]["I"])["apply"](null, arguments);
                }, _0x5dbb53["_main"] = function() {
                    var _0x35bf96 = _0xdd5ae0; return(_0x5dbb53["_main"] = _0x5dbb53["asm"]["J"])["apply"](null, arguments);
                }, _0x5dbb53["_command"] = function() {
                    var _0x1310eb = _0xdd5ae0; return(_0x5dbb53["_command"] = _0x5dbb53["asm"]["K"])["apply"](null, arguments);
                }, _0x5dbb53["_emscripten_tls_init"] = function() {
                    var _0x3abba9 = _0xdd5ae0; return(_0x5dbb53["_emscripten_tls_init"] = _0x5dbb53["asm"]["L"])["apply"](null, arguments);
                }; var _0x5680f8 = _0x5dbb53["___errno_location"] = function() {
                    var _0x358bf0 = _0xdd5ae0; return(_0x5680f8 = _0x5dbb53["___errno_location"] = _0x5dbb53["asm"]["M"])["apply"](null, arguments);
                }; _0x5dbb53["__emscripten_thread_crashed"] = function() {
                    var _0xcbe09b = _0xdd5ae0; return(_0x5dbb53["__emscripten_thread_crashed"] = _0x5dbb53["asm"]["N"])["apply"](null, arguments);
                }; var _0x30e0a1 = _0x5dbb53["__emscripten_thread_init"] = function() {
                    var _0x5c1e73 = _0xdd5ae0; return(_0x30e0a1 = _0x5dbb53["__emscripten_thread_init"] = _0x5dbb53["asm"]["O"])["apply"](null, arguments);
                }, _0xd365d8 = _0x5dbb53["_pthread_self"] = function() {
                    var _0x482811 = _0xdd5ae0; return(_0xd365d8 = _0x5dbb53["_pthread_self"] = _0x5dbb53["asm"]["P"])["apply"](null, arguments);
                }, _0x4a64d5 = _0x5dbb53["_emscripten_main_thread_process_queued_calls"] = function() {
                    var _0x3c0422 = _0xdd5ae0; return(_0x4a64d5 = _0x5dbb53["_emscripten_main_thread_process_queued_calls"] = _0x5dbb53["asm"]["Q"])["apply"](null, arguments);
                }, _0x52c3ad = _0x5dbb53["_malloc"] = function() {
                    var _0x411625 = _0xdd5ae0; return(_0x52c3ad = _0x5dbb53["_malloc"] = _0x5dbb53["asm"]["R"])["apply"](null, arguments);
                }; _0x5dbb53["_emscripten_current_thread_process_queued_calls"] = function() {
                    var _0x4ea876 = _0xdd5ae0; return(_0x5dbb53["_emscripten_current_thread_process_queued_calls"] = _0x5dbb53["asm"]["S"])["apply"](null, arguments);
                }; var _0x2c0fc8 = _0x5dbb53["_emscripten_sync_run_in_main_thread_4"] = function() {
                    var _0x375ee6 = _0xdd5ae0; return(_0x2c0fc8 = _0x5dbb53["_emscripten_sync_run_in_main_thread_4"] = _0x5dbb53["asm"]["T"])["apply"](null, arguments);
                }, _0x550b17 = _0x5dbb53["_emscripten_run_in_main_runtime_thread_js"] = function() {
                    var _0xebd8f2 = _0xdd5ae0; return(_0x550b17 = _0x5dbb53["_emscripten_run_in_main_runtime_thread_js"] = _0x5dbb53["asm"]["U"])["apply"](null, arguments);
                }, _0x24e8d8 = _0x5dbb53["_emscripten_dispatch_to_thread_"] = function() {
                    var _0x1a06c9 = _0xdd5ae0; return(_0x24e8d8 = _0x5dbb53["_emscripten_dispatch_to_thread_"] = _0x5dbb53["asm"]["V"])["apply"](null, arguments);
                }, _0x25fc94 = _0x5dbb53["__emscripten_thread_free_data"] = function() {
                    var _0x3951a6 = _0xdd5ae0; return(_0x25fc94 = _0x5dbb53["__emscripten_thread_free_data"] = _0x5dbb53["asm"]["W"])["apply"](null, arguments);
                }; _0x5dbb53["__emscripten_thread_exit"] = function() {
                    var _0x2be950 = _0xdd5ae0; return(_0x5dbb53["__emscripten_thread_exit"] = _0x5dbb53["asm"]["X"])["apply"](null, arguments);
                }; var _0x303956 = _0x5dbb53["_emscripten_stack_set_limits"] = function() {
                    var _0x251721 = _0xdd5ae0; return(_0x303956 = _0x5dbb53["_emscripten_stack_set_limits"] = _0x5dbb53["asm"]["Z"])["apply"](null, arguments);
                }, _0x248e00 = _0x5dbb53["stackSave"] = function() {
                    var _0xdd903c = _0xdd5ae0; return(_0x248e00 = _0x5dbb53["stackSave"] = _0x5dbb53["asm"]["_"])["apply"](null, arguments);
                }, _0x117e36 = _0x5dbb53["stackRestore"] = function() {
                    var _0x28ff71 = _0xdd5ae0; return(_0x117e36 = _0x5dbb53["stackRestore"] = _0x5dbb53["asm"]["$"])["apply"](null, arguments);
                }, _0xc79de2 = _0x5dbb53["stackAlloc"] = function() {
                    var _0x33bf34 = _0xdd5ae0; return(_0xc79de2 = _0x5dbb53["stackAlloc"] = _0x5dbb53["asm"]["aa"])["apply"](null, arguments);
                }, _0x16ab8d = _0x5dbb53["__emscripten_allow_main_runtime_queued_calls"] = 0x63ab30; _0x5dbb53["cwrap"] = function(_0x380fa9, _0x5ccc40, _0x2fb041, _0x11ef56) {
                    var _0x28dc1d = _0xdd5ae0; _0x2fb041 = _0x2fb041 || []; var _0x31a3eb = _0x2fb041["every"](function(_0x3c6131) {
                        return "number" === _0x3c6131;
                    }); return "string" !== _0x5ccc40 && _0x31a3eb && !_0x11ef56 ? _0x5dbb53["_" + _0x380fa9]: function() {
                        return _0x17bd46(_0x380fa9, _0x5ccc40, _0x2fb041, arguments);
                    };
                }, _0x5dbb53["keepRuntimeAlive"] = _0x26f272, _0x5dbb53["PThread"] = _0x27fa45, _0x5dbb53["PThread"] = _0x27fa45, _0x5dbb53["wasmMemory"] = _0x2eda85, _0x5dbb53["ExitStatus"] = _0x12d345; var _0x6429c9; function _0x12d345(_0x471a89) {
                    var _0x54b8d5 = _0xdd5ae0; this["name"] = "ExitStatus", this["message"] = "Program terminated with exit(" + _0x471a89 + ")", this["status"] = _0x471a89;
                }
                _0x4f1d0a = function _0x20eb5f() {
                    _0x6429c9 || _0x3e28e4(), _0x6429c9 || (_0x4f1d0a = _0x20eb5f);
                }; function _0x3e28e4(_0x39e55a) {
                    var _0x9b4a71 = _0xdd5ae0; function _0x37360d() {
                        var _0x41dfa4 = _0x16ff; if (!_0x6429c9 && (_0x6429c9 = !0x0, _0x5dbb53["calledRun"] = !0x0, !_0x5bc5e7)) {
                            _0x421f9d || _0x506622(_0x39f99a), _0x421f9d || _0x506622(_0x2c6f2f), _0x1f5856(_0x5dbb53); if (_0x5dbb53["onRuntimeInitialized"]) _0x5dbb53["onRuntimeInitialized"](); if (_0x33c6c9) {
                                var _0x46db9d = _0x39e55a, _0x3f73e4 = _0x5dbb53["_main"]; _0x46db9d = _0x46db9d || []; var _0x21774d = _0x46db9d["length"] + 0x1, _0x3faddd = _0xc79de2(0x4 * (_0x21774d + 0x1)); _0x51d1b6[_0x3faddd >> 0x2] = _0x47c315(_0x33ad29); for (var _0x1945c3 = 0x1; _0x1945c3 < _0x21774d; _0x1945c3++) _0x51d1b6[(_0x3faddd >> 0x2) + _0x1945c3] = _0x47c315(_0x46db9d[_0x1945c3 - 0x1]); _0x51d1b6[(_0x3faddd >> 0x2) + _0x21774d] = 0x0; try {
                                    var _0x2689d9 = _0x3f73e4(_0x21774d, _0x3faddd); _0x48c677(_0x2689d9, !0x0);
                                } catch (_0x3f8daa) {
                                    _0x166892(_0x3f8daa);
                                } finally {
                                }
                            }
                            if (!_0x421f9d) {
                                if (_0x5dbb53["postRun"]) {
                                    for ("function" == typeof _0x5dbb53["postRun"] && (_0x5dbb53["postRun"] = [_0x5dbb53["postRun"]]); _0x5dbb53["postRun"]["length"];) _0x46db9d = _0x5dbb53["postRun"]["shift"](), _0x1d5178["unshift"](_0x46db9d);
                                }
                                _0x506622(_0x1d5178);
                            }
                        }
                    }
                    _0x39e55a = _0x39e55a || _0x10352f; if (!(0x0 < _0x35f351)) {
                        if (_0x421f9d) _0x1f5856(_0x5dbb53), _0x421f9d || _0x506622(_0x39f99a), postMessage({
                            "cmd": "loaded"
                        }); else {
                            if (_0x5dbb53["preRun"]) {
                                for ("function" == typeof _0x5dbb53["preRun"] && (_0x5dbb53["preRun"] = [_0x5dbb53["preRun"]]); _0x5dbb53["preRun"]["length"];) _0x32f289();
                            }
                            _0x506622(_0x4d93e3), 0x0 < _0x35f351 || (_0x5dbb53["setStatus"] ? (_0x5dbb53["setStatus"]("Running..."), setTimeout(function() {
                                setTimeout(function() {
                                    _0x5dbb53["setStatus"]("");
                                }, 0x1), _0x37360d();
                            }, 0x1)): _0x37360d());
                        }
                    }
                }
                _0x5dbb53["run"] = _0x3e28e4; function _0x48c677(_0x43f3bb, _0x3ac310) {
                    var _0x5f31e4 = _0xdd5ae0; if (!_0x3ac310 && _0x421f9d) throw _0x52a660(_0x43f3bb), "unwind"; _0x26f272() || _0x421f9d || _0x27fa45["va"](); if (!_0x26f272()) {
                        _0x27fa45["va"](); if (_0x5dbb53["onExit"]) _0x5dbb53["onExit"](_0x43f3bb); _0x5bc5e7 = !0x0;
                    }
                    _0x3827c1(_0x43f3bb, new _0x12d345(_0x43f3bb));
                }
                if (_0x5dbb53["preInit"]) {
                    for ("function" == typeof _0x5dbb53["preInit"] && (_0x5dbb53["preInit"] = [_0x5dbb53["preInit"]]); 0x0 < _0x5dbb53["preInit"]["length"];) _0x5dbb53["preInit"]["pop"]()();
                }
                var _0x33c6c9 = !0x0; return _0x5dbb53["noInitialRun"] && (_0x33c6c9 = !0x1), _0x3e28e4(), _0x1902c9["ready"];
            };
        })()); if (typeof exports === "object" && typeof module === "object") module["exports"] = _0x1551fd; else {
            if (typeof define === "function" && define["amd"]) define([], function() {
                return _0x1551fd;
            }); else {
                if (typeof exports === "object") exports["Torch"] = _0x1551fd;
            }
        }
        return _0x1551fd;
    }
    if (typeof self !== "undefined" && self["location"]["hash"]["split"](",")[0x1] === "worker" || typeof global !== "undefined" && Object["prototype"]["toString"]["call"](global["process"]) === "[object process]" && !require("worker_threads")["isMainThread"])(function() {
        "use strict"; var _0x4a3bdf = _0x250b59; var _0x579065 = {
        }, _0x64b9a8 = typeof process == "object" && typeof process["versions"] == "object" && typeof process["versions"]["node"] == "string"; if (_0x64b9a8) {
            var _0x57954d = require("worker_threads"), _0x5444ab = _0x57954d["parentPort"]; _0x5444ab["on"]("message", function(_0xa7673b) {
                onmessage({
                    "data": _0xa7673b
                });
            }); var _0x2ead73 = require("fs"); Object["assign"](global, {
                "self": global, "require": require, "Module": _0x579065, "location": {
                    "href": __filename
                }, "Worker": _0x57954d["Worker"], "importScripts": function(_0x228e79) {
                    var _0x4d80e8 = _0x4a3bdf; (0x0, eval)(_0x2ead73["readFileSync"](_0x228e79, "utf8"));
                }, "postMessage": function(_0x38af56) {
                    _0x5444ab["postMessage"](_0x38af56);
                }, "performance": global["performance"] || {
                    "now": function() {
                        var _0x3f9019 = _0x4a3bdf; return Date["now"]();
                    }
                }
            });
        }
        function _0x21d98e() {
            var _0x25f770 = _0x4a3bdf, _0xd6859c = Array["prototype"]["slice"]["call"](arguments)["join"](" "); if (_0x64b9a8) {
                _0x2ead73["writeSync"](0x2, _0xd6859c + "\n"); return;
            }
            console["error"](_0xd6859c);
        }
        function _0x27fecb() {
            var _0x15474c = _0x4a3bdf, _0x4a7876 = Array["prototype"]["slice"]["call"](arguments)["join"](" "); postMessage({
                "cmd": "alert", "text": _0x4a7876, "threadId": _0x579065["_pthread_self"]()
            });
        }
        var _0x1c438d = _0x21d98e; self["alert"] = _0x27fecb, _0x579065["instantiateWasm"] = (_0x18e588, _0x2c1400) => {
            var _0x4b3f4f = _0x4a3bdf, _0x11d55c = new WebAssembly["Instance"](_0x579065["wasmModule"], _0x18e588); return _0x2c1400(_0x11d55c), _0x579065["wasmModule"] = null, _0x11d55c["exports"];
        }, self["onmessage"] = _0x547d4c => {
            var _0x47c167 = _0x4a3bdf; try {
                if (_0x547d4c["data"]["cmd"] === "load") {
                    _0x579065["wasmModule"] = _0x547d4c["data"]["wasmModule"], _0x579065["wasmMemory"] = _0x547d4c["data"]["wasmMemory"], _0x579065["buffer"] = _0x579065["wasmMemory"]["buffer"], _0x579065["ENVIRONMENT_IS_PTHREAD"] = !![]; if (typeof _0x547d4c["data"]["urlOrBlob"] == "string") importScripts(_0x547d4c["data"]["urlOrBlob"]); else {
                        var _0x55a49d = URL["createObjectURL"](_0x547d4c["data"]["urlOrBlob"]); importScripts(_0x55a49d), URL["revokeObjectURL"](_0x55a49d);
                    }
                    _0x4cf346(_0x579065)["then"](function(_0x532eed) {
                        _0x579065 = _0x532eed;
                    });
                } else {
                    if (_0x547d4c["data"]["cmd"] === "run") {
                        _0x579065["__performance_now_clock_drift"] = performance["now"]() - _0x547d4c["data"]["time"], _0x579065["__emscripten_thread_init"](_0x547d4c["data"]["threadInfoStruct"], 0x0, 0x0, 0x1), _0x579065["establishStackSpace"](), _0x579065["PThread"]["receiveObjectTransfer"](_0x547d4c["data"]), _0x579065["PThread"]["threadInit"](); try {
                            var _0x147b6d = _0x579065["invokeEntryPoint"](_0x547d4c["data"]["start_routine"], _0x547d4c["data"]["arg"]); _0x579065["keepRuntimeAlive"]() ? _0x579065["PThread"]["setExitStatus"](_0x147b6d): _0x579065["__emscripten_thread_exit"](_0x147b6d);
                        } catch (_0x401bde) {
                            if (_0x401bde != "unwind") {
                                if (_0x401bde instanceof _0x579065["ExitStatus"]) {
                                    if (_0x579065["keepRuntimeAlive"]()) {
                                    } else _0x579065["__emscripten_thread_exit"](_0x401bde["status"]);
                                } else throw _0x401bde;
                            }
                        }
                    } else {
                        if (_0x547d4c["data"]["cmd"] === "cancel") _0x579065["_pthread_self"]() && _0x579065["__emscripten_thread_exit"]( - 0x1); else {
                            if (_0x547d4c["data"]["target"] === "setimmediate") {
                            } else {
                                if (_0x547d4c["data"]["cmd"] === "processThreadQueue") _0x579065["_pthread_self"]() && _0x579065["_emscripten_current_thread_process_queued_calls"](); else _0x547d4c["data"]["cmd"] === "processProxyingQueue" ? _0x579065["_pthread_self"]() && _0x579065["_emscripten_proxy_execute_queue"](_0x547d4c["data"]["queue"]): (_0x1c438d("worker.js received unknown command " + _0x547d4c["data"]["cmd"]), _0x1c438d(_0x547d4c["data"]));
                            }
                        }
                    }
                }
            } catch (_0x187bb5) {
                _0x1c438d("worker.js onmessage() captured an uncaught exception: " + _0x187bb5); if (_0x187bb5 && _0x187bb5["stack"]) _0x1c438d(_0x187bb5["stack"]); _0x579065["__emscripten_thread_crashed"] && _0x579065["__emscripten_thread_crashed"](); throw _0x187bb5;
            }
        }, self["_origOnmessage"] = self["onmessage"], self["onmessage"] = function(_0xc0cec2) {
            var _0x202b09 = _0x4a3bdf; _0xc0cec2["data"]["cmd"] === "load" ? (_0x579065["wasmModule"] = _0xc0cec2["data"]["wasmModule"], _0x579065["wasmMemory"] = _0xc0cec2["data"]["wasmMemory"], _0x579065["buffer"] = _0x579065["wasmMemory"]["buffer"], _0x579065["ENVIRONMENT_IS_PTHREAD"] = !![], _0xc0cec2["data"]["workerID"] && (_0x579065["workerID"] = _0xc0cec2["data"]["workerID"]), _0xc0cec2["data"]["wasmSourceMap"] && (_0x579065["wasmSourceMapData"] = _0xc0cec2["data"]["wasmSourceMap"]), _0xc0cec2["data"]["wasmOffsetConverter"] && (_0x579065["wasmOffsetData"] = _0xc0cec2["data"]["wasmOffsetConverter"]), _0x4cf346 = _0x55d2a6(), _0x4cf346(_0x579065)["then"](function(_0x4e6256) {
                _0x579065 = _0x4e6256;
            })): self["_origOnmessage"](_0xc0cec2);
        };
    }
    ()); else typeof onmessage !== "undefined" && (typeof window === "undefined" || typeof window["document"] === "undefined") || typeof global !== "undefined" && Object["prototype"]["toString"]["call"](global["process"]) === "[object process]" ? (function() {
        var _0x5b85fb = _0x250b59, _0x218b25 = typeof global !== "undefined" && Object["prototype"]["toString"]["call"](global["process"]) === "[object process]", _0x450c85 = {
        }, _0x1f42e8 = [], _0xafc97d; _0x218b25 ? require["main"] === module ? ((function() {
            var _0x4f4c2d = _0x5b85fb, _0x3a68b4 = require("path"); function _0x4cfff7(_0x27a773) {
                var _0x267ce2 = _0x4f4c2d, _0x5dad20 = require("fs"), _0xe8a4c4 = _0x3a68b4["extname"](_0xafc97d), _0x305b87 = _0xafc97d["slice"](0x0, - _0xe8a4c4["length"]), _0x1e4cae, _0x3d99d9 = []; for (_0x1e4cae = 0x0; _0x1e4cae < _0x27a773;++_0x1e4cae) {
                    _0x3d99d9["push"](_0x5dad20["readFileSync"](_0x305b87 + "-part-" + _0x1e4cae + ".wasm"));
                }
                return Buffer["concat"](_0x3d99d9);
            }
            _0xafc97d = _0x3a68b4["join"](__dirname, _0x3a68b4["basename"](__filename, _0x3a68b4["extname"](__filename)) + ".wasm"), _0x450c85 = {
                "locateFile": function(_0x4b2fb6) {
                    var _0x3f9454 = _0x4f4c2d; if (_0x4b2fb6["indexOf"](".wasm") > - 0x1) {
                        if (_0x4b2fb6["indexOf"](".wasm.map") > - 0x1) return _0xafc97d + ".map"; return _0xafc97d;
                    }
                    return __filename;
                }, "listener": function _0x400445(_0x2856c5) {
                    var _0x53851c = _0x4f4c2d; process["stdout"]["write"](_0x2856c5 + "\n");
                }
            }, typeof enginePartsCount === "number" && (_0x450c85["wasmBinary"] = _0x4cfff7(enginePartsCount));
        }
        ()), _0x4cf346 = _0x55d2a6(), _0x4cf346(_0x450c85)["then"](function() {
            var _0x1f3e59 = _0x5b85fb; _0x450c85["sendCommand"] = _0x450c85["cwrap"]("command", null, ["string"]), _0x1f42e8["length"] && _0x1f42e8["forEach"](function(_0x36f5de) {
                var _0x416bc8 = _0x1f3e59; _0x450c85["sendCommand"](_0x36f5de);
            }), _0x1f42e8 = null;
        }), require("readline")["createInterface"]({
            "input": process["stdin"], "output": process["stdout"], "historySize": 0x64
        })["on"]("line", function _0x2b6a16(_0x96fdbf) {
            var _0x4cf537 = _0x5b85fb; _0x96fdbf && (_0x450c85["sendCommand"] ? _0x450c85["sendCommand"](_0x96fdbf): _0x1f42e8["push"](_0x96fdbf), (_0x96fdbf === "quit" || _0x96fdbf === "exit") && process["exit"]());
        })["on"]("close", function _0x5ae518() {
            process["exit"]();
        })["setPrompt"]("")): module["exports"] = _0x55d2a6: (function() {
            var _0x376c57 = _0x5b85fb, _0x972e1a; function _0x1949fe(_0x2bf6ae) {
                var _0x4ca5f7 = _0x16ff; function _0x3e86e4(_0x425bdf, _0x3c91ab) {
                    var _0x19637a = _0x16ff; fetch(new Request(_0x425bdf))["then"](function(_0x435a67) {
                        return _0x435a67["blob"]();
                    })["then"](function(_0x1a9dc0) {
                        _0x3c91ab(_0x1a9dc0);
                    });
                }
                function _0x4178d7(_0x4730ab) {
                    var _0x5638bf = _0x16ff, _0x3d6f61 = 0x0, _0x260e7e, _0x34ee4e = [], _0x3bea21 = _0xafc97d["slice"]((_0xafc97d["lastIndexOf"](".") - 0x1 >>> 0x0) + 0x1), _0x2e2aa4 = _0xafc97d["slice"](0x0, - _0x3bea21["length"]); function _0x189bba(_0x2a3c18) {
                        return function _0x12567d(_0xb7780b) {
                            var _0xc7eacd = _0x16ff, _0x1d6093;++_0x3d6f61, _0x34ee4e[_0x2a3c18] = _0xb7780b, _0x3d6f61 === _0x4730ab && (_0x1d6093 = URL["createObjectURL"](new Blob(_0x34ee4e)), _0x2bf6ae(_0x1d6093));
                        };
                    }
                    for (_0x260e7e = 0x0; _0x260e7e < _0x4730ab;++_0x260e7e) {
                        _0x3e86e4(_0x2e2aa4 + "-part-" + _0x260e7e + _0x3bea21, _0x189bba(_0x260e7e));
                    }
                }
                typeof enginePartsCount === "number" ? _0x4178d7(enginePartsCount): _0x2bf6ae();
            }
            var _0x47f9ab = self["location"]["hash"]["substr"](0x1)["split"](","); _0xafc97d = decodeURIComponent(_0x47f9ab[0x0] || location["origin"] + location["pathname"]["replace"](/\.js$/i, ".wasm")), _0x1949fe(function(_0xe2a266) {
                var _0x70a7df = _0x376c57; _0x450c85 = {
                    "locateFile": function(_0x472274) {
                        var _0x1f2c9c = _0x16ff; if (_0x472274["indexOf"](".wasm") > - 0x1) {
                            if (_0x472274["indexOf"](".wasm.map") > - 0x1) return _0xafc97d + ".map"; return _0xe2a266 || _0xafc97d;
                        }
                        return self["location"]["origin"] + self["location"]["pathname"] + "#" + _0xafc97d + ",worker";
                    }, "listener": function _0x2f986f(_0x5a1ae9) {
                        postMessage(_0x5a1ae9);
                    }
                }, _0x4cf346 = _0x55d2a6(), _0x4cf346(_0x450c85)["then"](function _0x599ff5() {
                    var _0x49f21d = _0x70a7df; _0x450c85["sendCommand"] = _0x450c85["cwrap"]("command", null, ["string"]), _0x1f42e8["length"] && _0x1f42e8["forEach"](function(_0x16e1a1) {
                        var _0x12931f = _0x49f21d; _0x450c85["sendCommand"](_0x16e1a1);
                    }), _0x1f42e8 = null;
                })["catch"](function(_0x44fa0e) {
                    setTimeout(function _0x219fff() {
                        throw _0x44fa0e;
                    }, 0x1);
                });
            }), !onmessage && (onmessage = function(_0xca6440) {
                var _0x43ba11 = _0x376c57; _0x450c85["sendCommand"] ? _0x450c85["sendCommand"](_0xca6440["data"]): _0x1f42e8["push"](_0xca6440["data"]), (_0xca6440["data"] === "quit" || _0xca6440["data"] === "exit") && (typeof self !== "undefined" && self["close"] && self["close"](), _0x450c85["terminate"]());
            });
        }
        ());
    }
    ()): typeof document === "object" && document["currentScript"] ? document["currentScript"]["_exports"] = _0x55d2a6(): _0x4cf346 = _0x55d2a6();
}
()));
function _0x16ff(_0x26a5e1, _0x5bb4bc) {
    _0x26a5e1 = _0x26a5e1 - 0x18d;
    var _0x49218a = _0x4921();
    var _0x16ff71 = _0x49218a[_0x26a5e1];
    return _0x16ff71;
}
function _0x4921() {
    var _0x46c1c2 = ["cwrap",
    "torch-$TORCH_VERSION-lite.wasm",
    "readline",
    "high-performance",
    "createObjectURL",
    "status",
    "prototype",
    "__emscripten_thread_crashed",
    ".UTF-8",
    "\" to target pthread ",
    "_emscripten_sync_run_in_main_thread_4",
    "_emscripten_main_thread_process_queued_calls",
    "OES_vertex_array_object",
    "querySelector",
    "line",
    "drawBuffers",
    "__emscripten_thread_exit",
    "location",
    "_emscripten_dispatch_to_thread_",
    "worker sent an error! ",
    "replace",
    "every",
    "createVertexArrayOES",
    "queue",
    "viewport",
    "sendCommand",
    "___wasm_call_ctors",
    "(on node you may need: --experimental-wasm-threads --experimental-wasm-bulk-memory and also use a recent version)",
    "Aborted(",
    "Sunday Monday Tuesday Wednesday Thursday Friday Saturday",
    "_emscripten_stack_set_limits",
    "keepRuntimeAlive",
    "stackRestore",
    "wasmModule",
    "origin",
    "workerID",
    ".map",
    "data",
    "OOM",
    "getDay",
    "object",
    "pop",
    "canvas",
    "torch.worker.js",
    "ceil",
    "WEBGL_multi_draw",
    "falling back to ArrayBuffer instantiation",
    "_main",
    "threadInit",
    "perf_hooks",
    "bindVertexArray",
    "undefined",
    "normalize",
    "node",
    "getSupportedExtensions",
    "%H:%M:%S",
    "concat",
    "blob:",
    "instance",
    "processQueuedMainThreadWork",
    "preInit",
    "___errno_location",
    "readFileSync",
    "wasm streaming compile failed: ",
    "0000",
    "onAbort",
    "load",
    "thisProgram",
    "processProxyingQueue",
    "%m/%d/%y",
    "worker sent an unknown command ",
    "parentPort",
    "module",
    "onreadystatechange",
    "_exports",
    "HEAPU8",
    "4042927hEoxIg",
    "now",
    "buffer",
    "preloadedAudios",
    "performance",
    "cancel",
    "instantiate",
    "name",
    "wasmBinary",
    "onRuntimeInitialized",
    "_emscripten_current_thread_process_queued_calls",
    "currentScript",
    "split",
    "printErr",
    "utf8",
    "[object process]",
    "amd",
    "argv",
    "Memory",
    "inspect",
    "_emscripten_run_in_main_runtime_thread_js",
    "lastIndexOf",
    "arguments",
    "path",
    "getExtension",
    "readyState",
    "_free",
    "onerror",
    "arraybuffer",
    "wasmOffsetConverter",
    "locateFile",
    "bind",
    "monitorRunDependencies",
    "instantiateWasm",
    "substring",
    "cancelThread",
    "width",
    "drawBuffersWEBGL",
    "randomBytes",
    "bindVertexArrayOES",
    "wasmOffsetData",
    "abs",
    "threadId",
    "close",
    "Thread ",
    "GET",
    "listener",
    "response",
    "same-origin",
    "stack",
    "worker.js onmessage() captured an uncaught exception: ",
    "byteLength",
    "spawnThread",
    "text",
    "unhandledRejection",
    "target",
    "drawElementsInstanced",
    "document",
    "instantiateStreaming",
    "unshift",
    "shift",
    "__emscripten_allow_main_runtime_queued_calls",
    "pathname",
    "boolean",
    "6366964rDXxHY",
    "exitCode",
    "worker",
    "error",
    "decode",
    "unwind",
    "requested a shared WebAssembly.Memory but the returned buffer is not a SharedArrayBuffer, indicating that while the browser has SharedArrayBuffer it does not have WebAssembly threads support - you may need to set a flag",
    "apply",
    "catch",
    "January February March April May June July August September October November December",
    "copyWithin",
    "getContext",
    "string",
    "loaded",
    "-part-",
    "killThread",
    "command",
    "log",
    "quit",
    "_origOnmessage",
    "__performance_now_clock_drift",
    "__emscripten_thread_init",
    "transferList",
    "dirname",
    "write",
    "exit",
    "getMonth",
    "set",
    "assign",
    "noInitialRun",
    "utf-16le",
    "getDate",
    "setFullYear",
    "_pthread_self",
    "exports",
    "asm",
    "HEAPF64",
    "Current environment does not support SharedArrayBuffer, pthreads are not available!",
    "process",
    "join",
    "stdout",
    "splice",
    "run",
    "Torch",
    "postMessage",
    "hasOwnProperty",
    "number",
    ". Build with -s ASSERTIONS=1 for more info.",
    "href",
    "_emscripten_proxy_execute_queue",
    "isVertexArray",
    "getTime",
    "deleteVertexArrayOES",
    "HEAPU16",
    "processThreadQueue",
    "Blocking on the main thread is very dangerous, see https://emscripten.org/docs/porting/pthreads.html#blocking-on-the-main-browser-thread",
    "ExitStatus",
    "setStatus",
    "length",
    "worker_threads",
    "open",
    "wasmMemory",
    "height",
    "setExitStatus",
    "mainScriptUrlOrBlob",
    "languages",
    ".wasm",
    "10orJUka",
    "both async and sync fetching of the wasm failed",
    "invokeEntryPoint",
    "PThread",
    "setDate",
    "onmessage",
    "targetThread",
    "data:application/octet-stream;base64,",
    "cleanupThread",
    "subarray",
    "%Y-%m-%d",
    "send",
    "slice",
    "Program terminated with exit(",
    "./this.program",
    "uncaughtException",
    "isMainThread",
    "onExit",
    "vertexAttribDivisorANGLE",
    "HEAP16",
    "calledRun",
    "webgl",
    "Running...",
    "getParameter",
    "includes",
    "then",
    "ready",
    "terminate",
    "/home/web_user",
    "charCodeAt",
    "getFullYear",
    "drawArraysInstancedANGLE",
    "16621560xSrURH",
    "versions",
    "thread",
    "getRandomValues",
    "urlOrBlob",
    "RuntimeError",
    "createVertexArray",
    "debug",
    "38353YLeYTT",
    "WEBGL_draw_buffers",
    "failed to load wasm binary file at '",
    "forEach",
    "lineno",
    "fromCharCode",
    "Internal error! Worker sent a message \"",
    "_malloc",
    "onload",
    "resolve",
    "XMLHttpRequest",
    "noExitRuntime",
    "ENVIRONMENT_IS_PTHREAD",
    "vertexAttribDivisor",
    "toString",
    "indexOf",
    "default",
    "HEAPF32",
    "The \"worker_threads\" module is not supported in this node.js build - perhaps a newer version is needed?",
    "arrayBuffer",
    "__emscripten_thread_free_data",
    "cmd",
    "setimmediate",
    "Worker",
    "message",
    "call",
    "threadInfoStruct",
    "hash",
    "substr",
    "warn",
    "responseType",
    "_command",
    "wasmSourceMap",
    "low-power",
    "randomDevice",
    "establishStackSpace",
    "HEAPU32",
    "1820661COViwk",
    "alert",
    "createInterface",
    "setMonth",
    "INITIAL_MEMORY",
    "%H:%M",
    "4234405DUeNZT",
    "wasmSourceMapData",
    "1574376cGjEPD",
    ".wasm.map",
    "function",
    "postRun",
    "preRun",
    "writeSync",
    "time",
    "arg",
    "push",
    "startsWith"];
    _0x4921 = function() {
        return _0x46c1c2;
    };
    return _0x4921();
}
