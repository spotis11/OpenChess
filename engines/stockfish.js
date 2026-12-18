(void 0, !(function() {
    var _0x3e215c, _0x48451c, _0x5b96ad, _0x39946a, _0x3b6139, _0x3dab05, _0x5adc27; function _0x287a35() {
         function _0x476c52(_0x22b436) {
             _0x22b436 = _0x22b436 || {
            }, (_0x2ba6cc = _0x2ba6cc || (void 0x0 !== _0x22b436 ? _0x22b436: {
            }))["ready"] = new Promise(function(_0x36f205, _0x5d82f6) {
                _0x342a48 = _0x36f205, _0x4bd734 = _0x5d82f6;
            }), "undefined" != typeof global && "[object process]" === Object["prototype"]["toString"]["call"](global["process"]) && "undefined" != typeof fetch && ("undefined" == typeof XMLHttpRequest && (global["XMLHttpRequest"] = function() {
                var _0x3cc789, _0x2476a8 = {
                    "open": function(_0x42edbb, _0x5a32b4) {
                        _0x3cc789 = _0x5a32b4;
                    }, "send": function() {
                         require("fs")["readFile"](_0x3cc789, function(_0x494456, _0x1077e8) {
                             _0x2476a8["readyState"] = 0x4, _0x494456 ? (console["error"](_0x494456), _0x2476a8["status"] = 0x194, _0x2476a8["onerror"](_0x494456)): (_0x2476a8["status"] = 0xc8, _0x2476a8["response"] = _0x1077e8, _0x2476a8["onreadystatechange"](), _0x2476a8["onload"]());
                        });
                    }
                }; return _0x2476a8;
            }), fetch = null), _0x2ba6cc["print"] = function(_0x244977) {
                 _0x2ba6cc["listener"] ? _0x2ba6cc["listener"](_0x244977): console["log"](_0x244977);
            }, _0x2ba6cc["printErr"] = function(_0x436982) {
                 _0x2ba6cc["listener"] ? _0x2ba6cc["listener"](_0x436982): console["error"](_0x436982);
            }, _0x2ba6cc["terminate"] = function() {
                 "undefined" != typeof PThread && PThread["Z"]();
            }; var _0x2ba6cc, _0x342a48, _0x4bd734, _0x3ed0ec, _0x15f5ed, _0x11defe, _0xdbf0ee, _0x542042, _0xa967e0, _0x3abc5b = Object["assign"]({
            }, _0x2ba6cc), _0x51aa25 = [], _0x2c0898 = "./this.program", _0x2229e4 = (_0x913b96, _0x4e29d8) => {
                throw _0x4e29d8;
            }, _0x4d548c = "object" == typeof window, _0x47fe7e = "function" == typeof importScripts, _0x3f62d6 = "object" == typeof process && "object" == typeof process["versions"] && "string" == typeof process["versions"]["node"], _0x526e78 = "", _0x156745 = (_0x3f62d6 ? (_0x526e78 = _0x47fe7e ? require("path")["dirname"](_0x526e78) + "/": __dirname + "/", _0x542042 = () => {
                 _0xdbf0ee || (_0x11defe = require("fs"), _0xdbf0ee = require("path"));
            }, _0x3ed0ec = function(_0xfd7fd5, _0x458a07) {
                 return _0x542042(), _0xfd7fd5 = _0xdbf0ee["normalize"](_0xfd7fd5), _0x11defe["readFileSync"](_0xfd7fd5, _0x458a07 ? void 0x0: "utf8");
            }, _0x15f5ed = _0x2d9be0 => _0x2d9be0 = (_0x2d9be0 = _0x3ed0ec(_0x2d9be0, !0x0))["buffer"] ? _0x2d9be0: new Uint8Array(_0x2d9be0), 0x1 < process["argv"]["length"] && (_0x2c0898 = process["argv"][0x1]["replace"](/\\/g, "/")), _0x51aa25 = process["argv"]["slice"](0x2), process["on"]("uncaughtException", function(_0x425961) {
                if (!(_0x425961 instanceof _0x3e42ee)) throw _0x425961;
            }), process["on"]("unhandledRejection", function(_0x28b1ca) {
                throw _0x28b1ca;
            }), _0x2229e4 = (_0x89eceb, _0x1e7692) => {
                 if (_0x192afd || 0x0 < _0x431be3) throw process["exitCode"] = _0x89eceb, _0x1e7692; _0x1e7692 instanceof _0x3e42ee || _0x182ead("exiting due to exception: " + _0x1e7692), process["exit"](_0x89eceb);
            }, _0x2ba6cc["inspect"] = function() {
                 return "[Emscripten Module object]";
            }): (_0x4d548c || _0x47fe7e) && (_0x47fe7e ? _0x526e78 = self["location"]["href"]: "undefined" != typeof document && document["currentScript"] && (_0x526e78 = document["currentScript"]["src"]), _0x526e78 = 0x0 !== (_0x526e78 = _0x5cff6f ? _0x5cff6f: _0x526e78)["indexOf"]("blob:") ? _0x526e78["substr"](0x0, _0x526e78["replace"](/[?#].*/, "")["lastIndexOf"]("/") + 0x1): "", _0x3ed0ec = _0x41b188 => {
                var _0x57ef7c = new XMLHttpRequest(); return _0x57ef7c["open"]("GET", _0x41b188, !0x1), _0x57ef7c["send"](null), _0x57ef7c["responseText"];
            }, _0x47fe7e) && (_0x15f5ed = _0x1e762c => {
                var _0xa6e32d = new XMLHttpRequest(); return _0xa6e32d["open"]("GET", _0x1e762c, !0x1), _0xa6e32d["responseType"] = "arraybuffer", _0xa6e32d["send"](null), new Uint8Array(_0xa6e32d["response"]);
            }), _0x2ba6cc["print"] || console["log"]["bind"](console)), _0x182ead = _0x2ba6cc["printErr"] || console["warn"]["bind"](console), _0x192afd = (Object["assign"](_0x2ba6cc, _0x3abc5b), _0x2ba6cc["arguments"] && (_0x51aa25 = _0x2ba6cc["arguments"]), _0x2ba6cc["thisProgram"] && (_0x2c0898 = _0x2ba6cc["thisProgram"]), _0x2ba6cc["quit"] && (_0x2229e4 = _0x2ba6cc["quit"]), _0x2ba6cc["wasmBinary"] && (_0xa967e0 = _0x2ba6cc["wasmBinary"]), _0x2ba6cc["noExitRuntime"] || !0x0); "object" != typeof WebAssembly && _0x20aac4("no native wasm support detected"); var _0x192780, _0x3b921d, _0x13bead, _0x5686c7, _0x363d61, _0x40fc94, _0x1b85c2 = !0x1, _0x1fa745 = "undefined" != typeof TextDecoder ? new TextDecoder("utf8"): void 0x0; function _0x20017a(_0x47181a, _0xa4448a, _0x405acd) {
                var _0x1645af = _0xa4448a + _0x405acd; for (_0x405acd = _0xa4448a; _0x47181a[_0x405acd] && !(_0x1645af <= _0x405acd);)++_0x405acd; if (0x10 < _0x405acd - _0xa4448a && _0x47181a["subarray"] && _0x1fa745) return _0x1fa745["decode"](_0x47181a["subarray"](_0xa4448a, _0x405acd)); for (_0x1645af = ""; _0xa4448a < _0x405acd;) {
                    var _0x1629f1, _0x6b72fc, _0x457b2e = _0x47181a[_0xa4448a++]; 0x80 & _0x457b2e ? (_0x1629f1 = 0x3f & _0x47181a[_0xa4448a++], 0xc0 == (0xe0 & _0x457b2e) ? _0x1645af += String["fromCharCode"]((0x1f & _0x457b2e) << 0x6 | _0x1629f1): (_0x6b72fc = 0x3f & _0x47181a[_0xa4448a++], (_0x457b2e = 0xe0 == (0xf0 & _0x457b2e) ? (0xf & _0x457b2e) << 0xc | _0x1629f1 << 0x6 | _0x6b72fc: (0x7 & _0x457b2e) << 0x12 | _0x1629f1 << 0xc | _0x6b72fc << 0x6 | 0x3f & _0x47181a[_0xa4448a++]) < 0x10000 ? _0x1645af += String["fromCharCode"](_0x457b2e): (_0x457b2e -= 0x10000, _0x1645af += String["fromCharCode"](0xd800 | _0x457b2e >> 0xa, 0xdc00 | 0x3ff & _0x457b2e)))): _0x1645af += String["fromCharCode"](_0x457b2e);
                }
                return _0x1645af;
            }
            function _0xdf81b5(_0x2d28fd) {
                return _0x2d28fd ? _0x20017a(_0x5686c7, _0x2d28fd, void 0x0): "";
            }
            function _0xf18c90(_0x3a63e0, _0x2a3472, _0x43aac4, _0x2a2cda) {
                 if (0x0 < _0x2a2cda) {
                    _0x2a2cda = _0x43aac4 + _0x2a2cda - 0x1; for (var _0x2e07f1 = 0x0; _0x2e07f1 < _0x3a63e0["length"];++_0x2e07f1) {
                        var _0x4eef41 = _0x3a63e0["charCodeAt"](_0x2e07f1); if ((_0x4eef41 = 0xd800 <= _0x4eef41 && _0x4eef41 <= 0xdfff ? 0x10000 + ((0x3ff & _0x4eef41) << 0xa) | 0x3ff & _0x3a63e0["charCodeAt"](++_0x2e07f1): _0x4eef41) <= 0x7f) {
                            if (_0x2a2cda <= _0x43aac4) break; _0x2a3472[_0x43aac4++] = _0x4eef41;
                        } else {
                            if (_0x4eef41 <= 0x7ff) {
                                if (_0x2a2cda <= _0x43aac4 + 0x1) break; _0x2a3472[_0x43aac4++] = 0xc0 | _0x4eef41 >> 0x6;
                            } else {
                                if (_0x4eef41 <= 0xffff) {
                                    if (_0x2a2cda <= _0x43aac4 + 0x2) break; _0x2a3472[_0x43aac4++] = 0xe0 | _0x4eef41 >> 0xc;
                                } else {
                                    if (_0x2a2cda <= _0x43aac4 + 0x3) break; _0x2a3472[_0x43aac4++] = 0xf0 | _0x4eef41 >> 0x12, _0x2a3472[_0x43aac4++] = 0x80 | _0x4eef41 >> 0xc & 0x3f;
                                }
                                _0x2a3472[_0x43aac4++] = 0x80 | _0x4eef41 >> 0x6 & 0x3f;
                            }
                            _0x2a3472[_0x43aac4++] = 0x80 | 0x3f & _0x4eef41;
                        }
                    }
                    _0x2a3472[_0x43aac4] = 0x0;
                }
            }
            function _0x6aced1(_0x3a62e8) {
                 for (var _0x1d8160 = 0x0, _0x2b2ee7 = 0x0; _0x2b2ee7 < _0x3a62e8["length"];++_0x2b2ee7) {
                    var _0x28ef7c = _0x3a62e8["charCodeAt"](_0x2b2ee7); (_0x28ef7c = 0xd800 <= _0x28ef7c && _0x28ef7c <= 0xdfff ? 0x10000 + ((0x3ff & _0x28ef7c) << 0xa) | 0x3ff & _0x3a62e8["charCodeAt"](++_0x2b2ee7): _0x28ef7c) <= 0x7f ?++_0x1d8160: _0x1d8160 = _0x28ef7c <= 0x7ff ? _0x1d8160 + 0x2: _0x28ef7c <= 0xffff ? _0x1d8160 + 0x3: _0x1d8160 + 0x4;
                }
                return _0x1d8160;
            }
            function _0x337172(_0x460ef8) {
                var _0x3fa1a5 = _0x6aced1(_0x460ef8) + 0x1, _0x3e43a3 = _0x4e81bd(_0x3fa1a5); return _0xf18c90(_0x460ef8, _0x13bead, _0x3e43a3, _0x3fa1a5), _0x3e43a3;
            }
            function _0x23b460() {
                var _0x283e14 = _0x192780["buffer"]; _0x3b921d = _0x283e14, _0x2ba6cc["HEAP8"] = _0x13bead = new Int8Array(_0x283e14), _0x2ba6cc["HEAP16"] = new Int16Array(_0x283e14), _0x2ba6cc["HEAP32"] = _0x363d61 = new Int32Array(_0x283e14), _0x2ba6cc["HEAPU8"] = _0x5686c7 = new Uint8Array(_0x283e14), _0x2ba6cc["HEAPU16"] = new Uint16Array(_0x283e14), _0x2ba6cc["HEAPU32"] = new Uint32Array(_0x283e14), _0x2ba6cc["HEAPF32"] = new Float32Array(_0x283e14), _0x2ba6cc["HEAPF64"] = _0x40fc94 = new Float64Array(_0x283e14);
            }
            var _0xfcc141, _0x29fc29 = [], _0x376052 = [], _0x1d825c = [], _0x36af32 = [], _0x5876f5 = !0x1, _0x431be3 = 0x0, _0x4a1cae = 0x0, _0x254b4f = null, _0x336274 = null; function _0x20aac4(_0x12270d) {
                 throw _0x2ba6cc["onAbort"] && _0x2ba6cc["onAbort"](_0x12270d), _0x182ead(_0x12270d = "Aborted(" + _0x12270d + ")"), _0x1b85c2 = !0x0, _0x12270d = new WebAssembly[("RuntimeError")](_0x12270d + ". Build with -s ASSERTIONS=1 for more info."), _0x4bd734(_0x12270d), _0x12270d;
            }
            function _0x1b634b() {
                 return _0xfcc141["startsWith"]("data:application/octet-stream;base64,");
            }
            function _0x6a6a90() {
                var _0x54a106 = _0xfcc141; try {
                    if (_0x54a106 == _0xfcc141 && _0xa967e0) return new Uint8Array(_0xa967e0); if (_0x15f5ed) return _0x15f5ed(_0x54a106); throw "both async and sync fetching of the wasm failed";
                } catch (_0x22bc71) {
                    _0x20aac4(_0x22bc71);
                }
            }
            _0x2ba6cc["preloadedImages"] = {
            }, _0x2ba6cc["preloadedAudios"] = {
            }, _0xfcc141 = "stockfish.wasm", _0x1b634b() || (_0x3abc5b = _0xfcc141, _0xfcc141 = _0x2ba6cc["locateFile"] ? _0x2ba6cc["locateFile"](_0x3abc5b, _0x526e78): _0x526e78 + _0x3abc5b); var _0x210557 = {
                0x65e658: function() {
                     try {
                        _0x2ba6cc["onDoneSearching"]();
                    } catch (_0xb2c6d4) {
                    }
                }
            }; function _0x5d6bdd(_0x56601d) {
                 for (; 0x0 < _0x56601d["length"];) {
                    var _0x38d789, _0x1f734b = _0x56601d["shift"](); "function" == typeof _0x1f734b ? _0x1f734b(_0x2ba6cc): "number" == typeof(_0x38d789 = _0x1f734b["S"]) ? void 0x0 === _0x1f734b["P"] ? _0x21d6ed["call"](null, _0x38d789): _0x30b852["apply"](null, [_0x38d789, _0x1f734b["P"]]): _0x38d789(void 0x0 === _0x1f734b["P"] ? null: _0x1f734b["P"]);
                }
            }
            function _0x579ad8(_0x367da3) {
                 _0x367da3 instanceof _0x3e42ee || "unwind" == _0x367da3 || _0x2229e4(0x1, _0x367da3);
            }
            var _0x13911f = [null, [], []], _0x1f2692 = {
            }, _0x28e7e9 = _0x3f62d6 ? () => {
                var _0x1db111 = process["hrtime"](); return 0x3e8 * _0x1db111[0x0] + _0x1db111[0x1] / 0xf4240;
            }: () => performance["now"](), _0x4ddb57 = []; function _0x377928(_0x53aafb) {
                if (!_0x5876f5 && !_0x1b85c2) try {
                    _0x53aafb();
                } catch (_0x49956c) {
                    _0x579ad8(_0x49956c);
                }
            }
            var _0x4fdb4f, _0x1409ac = {
            }; function _0x210908() {
                 if (!_0x4fdb4f) {
                    var _0xc441c7, _0x587ab8 = {
                        "USER": "web_user", "LOGNAME": "web_user", "PATH": "/", "PWD": "/", "HOME": "/home/web_user", "LANG": ("object" == typeof navigator && navigator["languages"] && navigator["languages"][0x0] || "C")["replace"]("-", "_") + ".UTF-8", "_": _0x2c0898 || "./this.program"
                    }; for (_0xc441c7 in _0x1409ac) void 0x0 === _0x1409ac[_0xc441c7] ? delete _0x587ab8[_0xc441c7]: _0x587ab8[_0xc441c7] = _0x1409ac[_0xc441c7]; var _0x286d91 = []; for (_0xc441c7 in _0x587ab8) _0x286d91["push"](_0xc441c7 + "=" + _0x587ab8[_0xc441c7]); _0x4fdb4f = _0x286d91;
                }
                return _0x4fdb4f;
            }
            function _0x259a15(_0x35535a) {
                return 0x0 == _0x35535a % 0x4 && (0x0 != _0x35535a % 0x64 || 0x0 == _0x35535a % 0x190);
            }
            function _0x438373(_0x47ef96, _0x3f8a88) {
                for (var _0x1c2ab7 = 0x0, _0x4f04c4 = 0x0; _0x4f04c4 <= _0x3f8a88; _0x1c2ab7 += _0x47ef96[_0x4f04c4++]); return _0x1c2ab7;
            }
            var _0x28054c = [0x1f, 0x1d, 0x1f, 0x1e, 0x1f, 0x1e, 0x1f, 0x1f, 0x1e, 0x1f, 0x1e, 0x1f], _0x10ba3d = [0x1f, 0x1c, 0x1f, 0x1e, 0x1f, 0x1e, 0x1f, 0x1f, 0x1e, 0x1f, 0x1e, 0x1f]; function _0x3e8cd8(_0x40e7ce, _0x38d57c) {
                 for (_0x40e7ce = new Date(_0x40e7ce["getTime"]()); 0x0 < _0x38d57c;) {
                    var _0x4652de = _0x40e7ce["getMonth"](), _0x2bcc95 = (_0x259a15(_0x40e7ce["getFullYear"]()) ? _0x28054c: _0x10ba3d)[_0x4652de]; if (!(_0x38d57c > _0x2bcc95 - _0x40e7ce["getDate"]())) {
                        _0x40e7ce["setDate"](_0x40e7ce["getDate"]() + _0x38d57c); break;
                    }
                    _0x38d57c -= _0x2bcc95 - _0x40e7ce["getDate"]() + 0x1, _0x40e7ce["setDate"](0x1), _0x4652de < 0xb ? _0x40e7ce["setMonth"](_0x4652de + 0x1): (_0x40e7ce["setMonth"](0x0), _0x40e7ce["setFullYear"](_0x40e7ce["getFullYear"]() + 0x1));
                }
                return _0x40e7ce;
            }
            function _0x13a510(_0x34652a, _0x5d1f51, _0x1761b7, _0x1d6057) {
                 function _0x317e64(_0xfd4438, _0xae47d7, _0x1b24e7) {
                     for (_0xfd4438 = "number" == typeof _0xfd4438 ? _0xfd4438["toString"](): _0xfd4438 || ""; _0xfd4438["length"] < _0xae47d7;) _0xfd4438 = _0x1b24e7[0x0] + _0xfd4438; return _0xfd4438;
                }
                function _0xcd46c2(_0x264950, _0x4dad3d) {
                    return _0x317e64(_0x264950, _0x4dad3d, "0");
                }
                function _0x594652(_0x463d7f, _0x49be0a) {
                     function _0x15c8c2(_0x4498cd) {
                        return _0x4498cd < 0x0 ? - 0x1: 0x0 < _0x4498cd ? 0x1: 0x0;
                    }
                    var _0x2d4d12; return _0x2d4d12 = 0x0 === (_0x2d4d12 = _0x15c8c2(_0x463d7f["getFullYear"]() - _0x49be0a["getFullYear"]())) && 0x0 === (_0x2d4d12 = _0x15c8c2(_0x463d7f["getMonth"]() - _0x49be0a["getMonth"]())) ? _0x15c8c2(_0x463d7f["getDate"]() - _0x49be0a["getDate"]()): _0x2d4d12;
                }
                function _0x244dd1(_0x870c50) {
                     switch (_0x870c50["getDay"]()) {
                        case 0x0: return new Date(_0x870c50["getFullYear"]() - 0x1, 0xb, 0x1d); case 0x1: return _0x870c50; case 0x2: return new Date(_0x870c50["getFullYear"](), 0x0, 0x3); case 0x3: return new Date(_0x870c50["getFullYear"](), 0x0, 0x2); case 0x4: return new Date(_0x870c50["getFullYear"](), 0x0, 0x1); case 0x5: return new Date(_0x870c50["getFullYear"]() - 0x1, 0xb, 0x1f); case 0x6: return new Date(_0x870c50["getFullYear"]() - 0x1, 0xb, 0x1e);
                    }
                }
                function _0x1388a8(_0x3b8ffc) {
                     _0x3b8ffc = _0x3e8cd8(new Date(_0x3b8ffc["A"] + 0x76c, 0x0, 0x1), _0x3b8ffc["O"]); var _0x113367 = new Date(_0x3b8ffc["getFullYear"]() + 0x1, 0x0, 0x4), _0x4913f8 = _0x244dd1(new Date(_0x3b8ffc["getFullYear"](), 0x0, 0x4)), _0x113367 = _0x244dd1(_0x113367); return _0x594652(_0x4913f8, _0x3b8ffc) <= 0x0 ? _0x594652(_0x113367, _0x3b8ffc) <= 0x0 ? _0x3b8ffc["getFullYear"]() + 0x1: _0x3b8ffc["getFullYear"](): _0x3b8ffc["getFullYear"]() - 0x1;
                }
                var _0x11a30e, _0x57f946 = _0x363d61[_0x1d6057 + 0x28 >> 0x2]; for (_0x11a30e in (_0x1d6057 = {
                    "V": _0x363d61[_0x1d6057 >> 0x2], "U": _0x363d61[_0x1d6057 + 0x4 >> 0x2], "M": _0x363d61[_0x1d6057 + 0x8 >> 0x2], "L": _0x363d61[_0x1d6057 + 0xc >> 0x2], "K": _0x363d61[_0x1d6057 + 0x10 >> 0x2], "A": _0x363d61[_0x1d6057 + 0x14 >> 0x2], "N": _0x363d61[_0x1d6057 + 0x18 >> 0x2], "O": _0x363d61[_0x1d6057 + 0x1c >> 0x2], "$": _0x363d61[_0x1d6057 + 0x20 >> 0x2], "T": _0x363d61[_0x1d6057 + 0x24 >> 0x2], "W": _0x57f946 ? _0xdf81b5(_0x57f946): ""
                }, _0x1761b7 = _0xdf81b5(_0x1761b7), _0x57f946 = {
                    "%c": "%a %b %d %H:%M:%S %Y", "%D": "%m/%d/%y", "%F": "%Y-%m-%d", "%h": "%b", "%r": "%I:%M:%S %p", "%R": "%H:%M", "%T": "%H:%M:%S", "%x": "%m/%d/%y", "%X": "%H:%M:%S", "%Ec": "%c", "%EC": "%C", "%Ex": "%m/%d/%y", "%EX": "%H:%M:%S", "%Ey": "%y", "%EY": "%Y", "%Od": "%d", "%Oe": "%e", "%OH": "%H", "%OI": "%I", "%Om": "%m", "%OM": "%M", "%OS": "%S", "%Ou": "%u", "%OU": "%U", "%OV": "%V", "%Ow": "%w", "%OW": "%W", "%Oy": "%y"
                })) _0x1761b7 = _0x1761b7["replace"](new RegExp(_0x11a30e, "g"), _0x57f946[_0x11a30e]); var _0x4209c8, _0x99f3e7, _0x5f3922 = "Sunday Monday Tuesday Wednesday Thursday Friday Saturday"["split"](" "), _0x2080f1 = "January February March April May June July August September October November December"["split"](" "), _0x57f946 = {
                    "%a": function(_0x8333b5) {
                        return _0x5f3922[_0x8333b5["N"]]["substring"](0x0, 0x3);
                    }, "%A": function(_0x4241ea) {
                        return _0x5f3922[_0x4241ea["N"]];
                    }, "%b": function(_0x102f80) {
                         return _0x2080f1[_0x102f80["K"]]["substring"](0x0, 0x3);
                    }, "%B": function(_0x592f) {
                        return _0x2080f1[_0x592f["K"]];
                    }, "%C": function(_0x52335c) {
                        return _0xcd46c2((_0x52335c["A"] + 0x76c) / 0x64 | 0x0, 0x2);
                    }, "%d": function(_0x3c4af1) {
                        return _0xcd46c2(_0x3c4af1["L"], 0x2);
                    }, "%e": function(_0x343536) {
                        return _0x317e64(_0x343536["L"], 0x2, " ");
                    }, "%g": function(_0x241843) {
                         return _0x1388a8(_0x241843)["toString"]()["substring"](0x2);
                    }, "%G": _0x1388a8, "%H": function(_0x16e76d) {
                        return _0xcd46c2(_0x16e76d["M"], 0x2);
                    }, "%I": function(_0x47e3e3) {
                        return 0x0 == (_0x47e3e3 = _0x47e3e3["M"]) ? _0x47e3e3 = 0xc: 0xc < _0x47e3e3 && (_0x47e3e3 -= 0xc), _0xcd46c2(_0x47e3e3, 0x2);
                    }, "%j": function(_0xaf00fc) {
                        return _0xcd46c2(_0xaf00fc["L"] + _0x438373(_0x259a15(_0xaf00fc["A"] + 0x76c) ? _0x28054c: _0x10ba3d, _0xaf00fc["K"] - 0x1), 0x3);
                    }, "%m": function(_0x2a9ccd) {
                        return _0xcd46c2(_0x2a9ccd["K"] + 0x1, 0x2);
                    }, "%M": function(_0x1ff7d7) {
                        return _0xcd46c2(_0x1ff7d7["U"], 0x2);
                    }, "%n": function() {
                        return "\n";
                    }, "%p": function(_0x4e670c) {
                        return 0x0 <= _0x4e670c["M"] && _0x4e670c["M"] < 0xc ? "AM": "PM";
                    }, "%S": function(_0x1fab00) {
                        return _0xcd46c2(_0x1fab00["V"], 0x2);
                    }, "%t": function() {
                        return "\t";
                    }, "%u": function(_0x470f14) {
                        return _0x470f14["N"] || 0x7;
                    }, "%U": function(_0x133392) {
                        var _0x2e6eb5 = new Date(_0x133392["A"] + 0x76c, 0x0, 0x1), _0xfb108c = 0x0 === _0x2e6eb5["getDay"]() ? _0x2e6eb5: _0x3e8cd8(_0x2e6eb5, 0x7 - _0x2e6eb5["getDay"]()); return _0x594652(_0xfb108c, _0x133392 = new Date(_0x133392["A"] + 0x76c, _0x133392["K"], _0x133392["L"])) < 0x0 ? _0xcd46c2(Math["ceil"]((0x1f - _0xfb108c["getDate"]() + (_0x438373(_0x259a15(_0x133392["getFullYear"]()) ? _0x28054c: _0x10ba3d, _0x133392["getMonth"]() - 0x1) - 0x1f) + _0x133392["getDate"]()) / 0x7), 0x2): 0x0 === _0x594652(_0xfb108c, _0x2e6eb5) ? "01": "00";
                    }, "%V": function(_0x364001) {
                        var _0x4ff2bf = new Date(_0x364001["A"] + 0x76d, 0x0, 0x4), _0x54113a = _0x244dd1(new Date(_0x364001["A"] + 0x76c, 0x0, 0x4)), _0x4ff2bf = _0x244dd1(_0x4ff2bf), _0x3f6c9c = _0x3e8cd8(new Date(_0x364001["A"] + 0x76c, 0x0, 0x1), _0x364001["O"]); return _0x594652(_0x3f6c9c, _0x54113a) < 0x0 ? "53": _0x594652(_0x4ff2bf, _0x3f6c9c) <= 0x0 ? "01": _0xcd46c2(Math["ceil"]((_0x54113a["getFullYear"]() < _0x364001["A"] + 0x76c ? _0x364001["O"] + 0x20 - _0x54113a["getDate"](): _0x364001["O"] + 0x1 - _0x54113a["getDate"]()) / 0x7), 0x2);
                    }, "%w": function(_0x451955) {
                        return _0x451955["N"];
                    }, "%W": function(_0x5d0f82) {
                        var _0x14e42b = new Date(_0x5d0f82["A"], 0x0, 0x1), _0x556898 = 0x1 === _0x14e42b["getDay"]() ? _0x14e42b: _0x3e8cd8(_0x14e42b, 0x0 === _0x14e42b["getDay"]() ? 0x1: 0x7 - _0x14e42b["getDay"]() + 0x1); return _0x594652(_0x556898, _0x5d0f82 = new Date(_0x5d0f82["A"] + 0x76c, _0x5d0f82["K"], _0x5d0f82["L"])) < 0x0 ? _0xcd46c2(Math["ceil"]((0x1f - _0x556898["getDate"]() + (_0x438373(_0x259a15(_0x5d0f82["getFullYear"]()) ? _0x28054c: _0x10ba3d, _0x5d0f82["getMonth"]() - 0x1) - 0x1f) + _0x5d0f82["getDate"]()) / 0x7), 0x2): 0x0 === _0x594652(_0x556898, _0x14e42b) ? "01": "00";
                    }, "%y": function(_0x1fae8e) {
                         return(_0x1fae8e["A"] + 0x76c)["toString"]()["substring"](0x2);
                    }, "%Y": function(_0x26884d) {
                        return _0x26884d["A"] + 0x76c;
                    }, "%z": function(_0x5a449c) {
                        var _0xdd7eb9 = 0x0 <= (_0x5a449c = _0x5a449c["T"]); return _0x5a449c = Math["abs"](_0x5a449c) / 0x3c, (_0xdd7eb9 ? "+": "-") + String("0000" + (_0x5a449c / 0x3c * 0x64 + _0x5a449c % 0x3c))["slice"]( - 0x4);
                    }, "%Z": function(_0x4dedd9) {
                        return _0x4dedd9["W"];
                    }, "%%": function() {
                        return "%";
                    }
                }; for (_0x11a30e in (_0x1761b7 = _0x1761b7["replace"](/%%/g, "\u0000\u0000"), _0x57f946)) _0x1761b7["includes"](_0x11a30e) && (_0x1761b7 = _0x1761b7["replace"](new RegExp(_0x11a30e, "g"), _0x57f946[_0x11a30e](_0x1d6057))); return _0x1761b7 = _0x1761b7["replace"](/\0\0/g, "%"), _0x4209c8 = _0x1761b7, _0x99f3e7 = Array(_0x6aced1(_0x4209c8) + 0x1), _0xf18c90(_0x4209c8, _0x99f3e7, 0x0, _0x99f3e7["length"]), (_0x11a30e = _0x99f3e7)["length"] > _0x5d1f51 ? 0x0: (_0x13bead["set"](_0x11a30e, _0x34652a), _0x11a30e["length"] - 0x1);
            }
            function _0x1b0b97(_0x155b44) {
                try {
                    _0x155b44();
                } catch (_0x24cb4c) {
                    _0x20aac4(_0x24cb4c);
                }
            }
            var _0x499faf = 0x0, _0x105d3f = null, _0x4c8de2 = [], _0x24c342 = {
            }, _0x3b8962 = {
            }, _0x1823ce = 0x0, _0x432368 = null, _0x321c62 = []; function _0x329bde(_0x253c0f) {
                var _0x2a0ea2, _0x312aaa = {
                }; for (_0x2a0ea2 in _0x253c0f) !function(_0xcb3d14) {
                    var _0x8463c4 = _0x253c0f[_0xcb3d14]; _0x312aaa[_0xcb3d14] = "function" == typeof _0x8463c4 ? function() {
                         _0x4c8de2["push"](_0xcb3d14); try {
                            return _0x8463c4["apply"](null, arguments);
                        } finally {
                            _0x1b85c2 || (_0x4c8de2["pop"]() !== _0xcb3d14 && _0x20aac4(void 0x0), _0x105d3f && 0x1 === _0x499faf && 0x0 === _0x4c8de2["length"] && (_0x499faf = 0x0, _0x1b0b97(_0x2ba6cc["_asyncify_stop_unwind"]), "undefined" != typeof Fibers) && Fibers["aa"]());
                        }
                    }: _0x8463c4;
                }
                (_0x2a0ea2); return _0x312aaa;
            }
            function _0x39feac(_0x1f120a) {
                var _0x502e9c, _0x199a4f, _0x17ae72, _0x386eea; _0x1b85c2 || (0x0 === _0x499faf ? (_0x199a4f = _0x502e9c = !0x1, _0x1f120a(() => {
                     if (!_0x1b85c2 && (_0x502e9c = !0x0, _0x199a4f)) {
                        _0x499faf = 0x2, _0x1b0b97(() => _0x2ba6cc["_asyncify_start_rewind"](_0x105d3f)), "undefined" != typeof Browser && Browser["R"]["S"] && Browser["R"]["resume"](); var _0x47d232 = !0x1; try {
                            var _0x26a135 = (0x0, _0x2ba6cc["asm"][_0x3b8962[_0x363d61[_0x105d3f + 0x8 >> 0x2]]])();
                        } catch (_0x5431dc) {
                            _0x26a135 = _0x5431dc, _0x47d232 = !0x0;
                        }
                        var _0x5b1b9f, _0xd6ab1e = !0x1; if (_0x105d3f || (_0x5b1b9f = _0x432368) && (_0x432368 = null, (_0x47d232 ? _0x5b1b9f["reject"]: _0x5b1b9f["resolve"])(_0x26a135), _0xd6ab1e = !0x0), _0x47d232 && !_0xd6ab1e) throw _0x26a135;
                    }
                }), _0x199a4f = !0x0, _0x502e9c || (_0x499faf = 0x1, _0x1f120a = _0x28a066(0xa0000c), _0x17ae72 = _0x1f120a + 0xc, _0x363d61[_0x1f120a >> 0x2] = _0x17ae72, _0x363d61[_0x1f120a + 0x4 >> 0x2] = _0x17ae72 + 0xa00000, _0x17ae72 = _0x4c8de2[0x0], void 0x0 === (_0x386eea = _0x24c342[_0x17ae72]) && (_0x386eea = _0x1823ce++, _0x24c342[_0x17ae72] = _0x386eea, _0x3b8962[_0x386eea] = _0x17ae72), _0x363d61[_0x1f120a + 0x8 >> 0x2] = _0x386eea, _0x105d3f = _0x1f120a, _0x1b0b97(() => _0x2ba6cc["_asyncify_start_unwind"](_0x105d3f)), "undefined" != typeof Browser && Browser["R"]["S"] && Browser["R"]["pause"]())): 0x2 === _0x499faf ? (_0x499faf = 0x0, _0x1b0b97(_0x2ba6cc["_asyncify_stop_rewind"]), _0x38976b(_0x105d3f), _0x105d3f = null, _0x321c62["forEach"](_0x18f34d => _0x377928(_0x18f34d))): _0x20aac4("invalid state: " + _0x499faf));
            }
            var _0x583cfb, _0xdb62bf = {
                "d": function() {
                    return 0x0;
                }, "i": function() {
                }, "r": function() {
                    return 0x0;
                }, "f": function() {
                }, "a": function() {
                    _0x20aac4("");
                }, "g": function(_0x47e36f, _0x476343) {
                    if (0x0 === _0x47e36f) _0x47e36f = Date["now"](); else {
                        if (0x1 !== _0x47e36f && 0x4 !== _0x47e36f) return _0x363d61[_0x2fa7e8() >> 0x2] = 0x1c, - 0x1; _0x47e36f = _0x28e7e9();
                    }
                    return _0x363d61[_0x476343 >> 0x2] = _0x47e36f / 0x3e8 | 0x0, _0x363d61[_0x476343 + 0x4 >> 0x2] = _0x47e36f % 0x3e8 * 0xf4240 | 0x0, 0x0;
                }, "j": function(_0xb4648e, _0x109080, _0xc8cb50) {
                    var _0x4ecce6; for (_0x4ddb57["length"] = 0x0, _0xc8cb50>>=0x2; _0x4ecce6 = _0x5686c7[_0x109080++];)(_0x4ecce6 = _0x4ecce6 < 0x69) && 0x1 & _0xc8cb50 && _0xc8cb50++, _0x4ddb57["push"](_0x4ecce6 ? _0x40fc94[_0xc8cb50++ >> 0x1]: _0x363d61[_0xc8cb50]),++_0xc8cb50; return _0x210557[_0xb4648e]["apply"](null, _0x4ddb57);
                }, "h": function(_0x33037b, _0x36831c, _0x3132b5) {
                     _0x5686c7["copyWithin"](_0x33037b, _0x36831c, _0x36831c + _0x3132b5);
                }, "c": function(_0x45e16f) {
                    var _0x6ca9c5 = _0x5686c7["length"]; if (!(0x80000000 < (_0x45e16f>>>=0x0))) for (var _0x287f8b = 0x1; _0x287f8b <= 0x4; _0x287f8b *= 0x2) {
                        var _0x21f8e2 = _0x6ca9c5 * (0x1 + 0.2 / _0x287f8b), _0x21f8e2 = Math["min"](_0x21f8e2, _0x45e16f + 0x6000000), _0xa7fdad = Math; _0x21f8e2 = Math["max"](_0x45e16f, _0x21f8e2), _0xa7fdad = _0xa7fdad["min"]["call"](_0xa7fdad, 0x80000000, _0x21f8e2 + (0x10000 - _0x21f8e2 % 0x10000) % 0x10000); _0x4ffcda: {
                            try {
                                _0x192780["grow"](_0xa7fdad - _0x3b921d["byteLength"] + 0xffff >>> 0x10), _0x23b460(); var _0x791ebe = 0x1; break _0x4ffcda;
                            } catch (_0x514e9b) {
                            }
                            _0x791ebe = void 0x0;
                        }
                        if (_0x791ebe) return !0x0;
                    }
                    return !0x1;
                }, "k": function(_0x9a387d) {
                    _0x39feac(_0x453008 => {
                        return _0x1a63de = _0x453008, setTimeout(function() {
                            _0x377928(_0x1a63de);
                        }, _0x9a387d); var _0x1a63de;
                    });
                }, "n": function(_0x3710ca, _0x7eb293) {
                    var _0x29a047 = 0x0; return _0x210908()["forEach"](function(_0x3fdaa9, _0x4ba2cf) {
                        var _0x45a023 = _0x7eb293 + _0x29a047; for (_0x4ba2cf = _0x363d61[_0x3710ca + 0x4 * _0x4ba2cf >> 0x2] = _0x45a023, _0x45a023 = 0x0; _0x45a023 < _0x3fdaa9["length"];++_0x45a023) _0x13bead[_0x4ba2cf++ >> 0x0] = _0x3fdaa9["charCodeAt"](_0x45a023); _0x13bead[_0x4ba2cf >> 0x0] = 0x0, _0x29a047 += _0x3fdaa9["length"] + 0x1;
                    }), 0x0;
                }, "o": function(_0x43e313, _0x34bd82) {
                    var _0x1bb3df = _0x210908(), _0x502e7f = (_0x363d61[_0x43e313 >> 0x2] = _0x1bb3df["length"], 0x0); return _0x1bb3df["forEach"](function(_0x5c010a) {
                         _0x502e7f += _0x5c010a["length"] + 0x1;
                    }), _0x363d61[_0x34bd82 >> 0x2] = _0x502e7f, 0x0;
                }, "b": function(_0x468993) {
                    _0xa874d3(_0x468993);
                }, "e": function() {
                    return 0x0;
                }, "q": function(_0x30e4e0, _0x20bd00, _0x3e9c31, _0x1214f9) {
                    return _0x30e4e0 = _0x1f2692["Y"](_0x30e4e0), _0x20bd00 = _0x1f2692["X"](_0x30e4e0, _0x20bd00, _0x3e9c31), _0x363d61[_0x1214f9 >> 0x2] = _0x20bd00, 0x0;
                }, "l": function() {
                }, "p": function(_0x2bfbfe, _0x10ce26, _0x271c69, _0x23cf91) {
                     for (var _0x148bfa = 0x0, _0x556eed = 0x0; _0x556eed < _0x271c69; _0x556eed++) {
                        var _0x12b4a7 = _0x363d61[_0x10ce26 >> 0x2], _0x4555f1 = _0x363d61[_0x10ce26 + 0x4 >> 0x2]; _0x10ce26 += 0x8; for (var _0x525219 = 0x0; _0x525219 < _0x4555f1; _0x525219++) {
                            var _0x235e32 = _0x5686c7[_0x12b4a7 + _0x525219], _0x394450 = _0x13911f[_0x2bfbfe]; 0x0 === _0x235e32 || 0xa === _0x235e32 ? ((0x1 === _0x2bfbfe ? _0x156745: _0x182ead)(_0x20017a(_0x394450, 0x0)), _0x394450["length"] = 0x0): _0x394450["push"](_0x235e32);
                        }
                        _0x148bfa += _0x4555f1;
                    }
                    return _0x363d61[_0x23cf91 >> 0x2] = _0x148bfa, 0x0;
                }, "m": _0x13a510
            }, _0x38976b = (!(function() {
                 function _0x203e36(_0x35b889) {
                     _0x35b889 = _0x329bde(_0x35b889 = _0x35b889["exports"]), _0x2ba6cc["asm"] = _0x35b889, _0x192780 = _0x2ba6cc["asm"]["s"], _0x23b460(), _0x376052["unshift"](_0x2ba6cc["asm"]["t"]), _0x4a1cae--, _0x2ba6cc["monitorRunDependencies"] && _0x2ba6cc["monitorRunDependencies"](_0x4a1cae), 0x0 == _0x4a1cae && (null !== _0x254b4f && (clearInterval(_0x254b4f), _0x254b4f = null), _0x336274) && (_0x35b889 = _0x336274, _0x336274 = null, _0x35b889());
                }
                function _0x40cdcf(_0x123ef3) {
                     _0x203e36(_0x123ef3["instance"]);
                }
                function _0x25489d(_0x3276da) {
                     return(_0xa967e0 || !_0x4d548c && !_0x47fe7e || "function" != typeof fetch ? Promise["resolve"]()["then"](_0x6a6a90): fetch(_0xfcc141, {
                        "credentials": "same-origin"
                    })["then"](function(_0x4d80d3) {
                         if (_0x4d80d3["ok"]) return _0x4d80d3["arrayBuffer"](); throw "failed to load wasm binary file at '" + _0xfcc141 + "'";
                    })["catch"](_0x6a6a90))["then"](function(_0x1b1190) {
                        return WebAssembly["instantiate"](_0x1b1190, _0x272e88);
                    })["then"](function(_0x27e53a) {
                        return _0x27e53a;
                    })["then"](_0x3276da, function(_0x694024) {
                        _0x182ead("failed to asynchronously prepare wasm: " + _0x694024), _0x20aac4(_0x694024);
                    });
                }
                var _0x272e88 = {
                    "a": _0xdb62bf
                }; if (_0x4a1cae++, _0x2ba6cc["monitorRunDependencies"] && _0x2ba6cc["monitorRunDependencies"](_0x4a1cae), _0x2ba6cc["instantiateWasm"]) try {
                    var _0x2f5bb4 = _0x2ba6cc["instantiateWasm"](_0x272e88, _0x203e36); return _0x329bde(_0x2f5bb4);
                } catch (_0x17d981) {
                    return _0x182ead("Module.instantiateWasm callback failed with error: " + _0x17d981);
                }
                (_0xa967e0 || "function" != typeof WebAssembly["instantiateStreaming"] || _0x1b634b() || "function" != typeof fetch ? _0x25489d(_0x40cdcf): fetch(_0xfcc141, {
                    "credentials": "same-origin"
                })["then"](function(_0x245cc9) {
                     return WebAssembly["instantiateStreaming"](_0x245cc9, _0x272e88)["then"](_0x40cdcf, function(_0x43ca97) {
                         return _0x182ead("wasm streaming compile failed: " + _0x43ca97), _0x182ead("falling back to ArrayBuffer instantiation"), _0x25489d(_0x40cdcf);
                    });
                }))["catch"](_0x4bd734);
            }
            ()), _0x2ba6cc["___wasm_call_ctors"] = function() {
                 return(_0x2ba6cc["___wasm_call_ctors"] = _0x2ba6cc["asm"]["t"])["apply"](null, arguments);
            }, _0x2ba6cc["_main"] = function() {
                 return(_0x2ba6cc["_main"] = _0x2ba6cc["asm"]["u"])["apply"](null, arguments);
            }, _0x2ba6cc["_command"] = function() {
                 return(_0x2ba6cc["_command"] = _0x2ba6cc["asm"]["v"])["apply"](null, arguments);
            }, _0x2ba6cc["_isSearching"] = function() {
                 return(_0x2ba6cc["_isSearching"] = _0x2ba6cc["asm"]["w"])["apply"](null, arguments);
            }, _0x2ba6cc["_free"] = function() {
                 return(_0x38976b = _0x2ba6cc["_free"] = _0x2ba6cc["asm"]["x"])["apply"](null, arguments);
            }), _0x2fa7e8 = _0x2ba6cc["___errno_location"] = function() {
                 return(_0x2fa7e8 = _0x2ba6cc["___errno_location"] = _0x2ba6cc["asm"]["y"])["apply"](null, arguments);
            }, _0x28a066 = _0x2ba6cc["_malloc"] = function() {
                 return(_0x28a066 = _0x2ba6cc["_malloc"] = _0x2ba6cc["asm"]["z"])["apply"](null, arguments);
            }, _0x48f294 = _0x2ba6cc["stackSave"] = function() {
                 return(_0x48f294 = _0x2ba6cc["stackSave"] = _0x2ba6cc["asm"]["B"])["apply"](null, arguments);
            }, _0x219d64 = _0x2ba6cc["stackRestore"] = function() {
                 return(_0x219d64 = _0x2ba6cc["stackRestore"] = _0x2ba6cc["asm"]["C"])["apply"](null, arguments);
            }, _0x4e81bd = _0x2ba6cc["stackAlloc"] = function() {
                 return(_0x4e81bd = _0x2ba6cc["stackAlloc"] = _0x2ba6cc["asm"]["D"])["apply"](null, arguments);
            }, _0x30b852 = _0x2ba6cc["dynCall_vi"] = function() {
                 return(_0x30b852 = _0x2ba6cc["dynCall_vi"] = _0x2ba6cc["asm"]["E"])["apply"](null, arguments);
            }, _0x21d6ed = _0x2ba6cc["dynCall_v"] = function() {
                 return(_0x21d6ed = _0x2ba6cc["dynCall_v"] = _0x2ba6cc["asm"]["F"])["apply"](null, arguments);
            }; function _0x3e42ee(_0x23cd30) {
                 this["name"] = "ExitStatus", this["message"] = "Program terminated with exit(" + _0x23cd30 + ")", this["status"] = _0x23cd30;
            }
            function _0x2d61a8(_0x2868be) {
                 function _0x81f134() {
                     if (!_0x583cfb && (_0x583cfb = !0x0, _0x2ba6cc["calledRun"] = !0x0, !_0x1b85c2)) {
                        if (_0x5d6bdd(_0x376052), _0x5d6bdd(_0x1d825c), _0x342a48(_0x2ba6cc), _0x2ba6cc["onRuntimeInitialized"] && _0x2ba6cc["onRuntimeInitialized"](), _0x10272b) {
                            var _0x3d9aa5 = _0x2868be, _0x1b6116 = _0x2ba6cc["_main"], _0x14693f = (_0x3d9aa5 = _0x3d9aa5 || [])["length"] + 0x1, _0x494eae = _0x4e81bd(0x4 * (_0x14693f + 0x1)); _0x363d61[_0x494eae >> 0x2] = _0x337172(_0x2c0898); for (var _0x21ba4f = 0x1; _0x21ba4f < _0x14693f; _0x21ba4f++) _0x363d61[(_0x494eae >> 0x2) + _0x21ba4f] = _0x337172(_0x3d9aa5[_0x21ba4f - 0x1]); _0x363d61[(_0x494eae >> 0x2) + _0x14693f] = 0x0; try {
                                _0xa874d3(_0x1b6116(_0x14693f, _0x494eae));
                            } catch (_0x498655) {
                                _0x579ad8(_0x498655);
                            }
                        }
                        if (_0x2ba6cc["postRun"]) {
                            for ("function" == typeof _0x2ba6cc["postRun"] && (_0x2ba6cc["postRun"] = [_0x2ba6cc["postRun"]]); _0x2ba6cc["postRun"]["length"];) _0x3d9aa5 = _0x2ba6cc["postRun"]["shift"](), _0x36af32["unshift"](_0x3d9aa5);
                        }
                        _0x5d6bdd(_0x36af32);
                    }
                }
                if (_0x2868be = _0x2868be || _0x51aa25, !(0x0 < _0x4a1cae)) {
                    if (_0x2ba6cc["preRun"]) {
                        for ("function" == typeof _0x2ba6cc["preRun"] && (_0x2ba6cc["preRun"] = [_0x2ba6cc["preRun"]]); _0x2ba6cc["preRun"]["length"];) _0x5cbd73 = void 0x0, _0x5cbd73 = _0x2ba6cc["preRun"]["shift"](), _0x29fc29["unshift"](_0x5cbd73);
                    }
                    _0x5d6bdd(_0x29fc29), 0x0 < _0x4a1cae || (_0x2ba6cc["setStatus"] ? (_0x2ba6cc["setStatus"]("Running..."), setTimeout(function() {
                        setTimeout(function() {
                             _0x2ba6cc["setStatus"]("");
                        }, 0x1), _0x81f134();
                    }, 0x1)): _0x81f134());
                }
                var _0x5cbd73;
            }
            function _0xa874d3(_0x5bac03) {
                _0x192afd || 0x0 < _0x431be3 || (_0x5876f5 = !0x0), _0x192afd || 0x0 < _0x431be3 || (_0x2ba6cc["onExit"] && _0x2ba6cc["onExit"](_0x5bac03), _0x1b85c2 = !0x0), _0x2229e4(_0x5bac03, new _0x3e42ee(_0x5bac03));
            }
            if (_0x2ba6cc["_asyncify_start_unwind"] = function() {
                 return(_0x2ba6cc["_asyncify_start_unwind"] = _0x2ba6cc["asm"]["G"])["apply"](null, arguments);
            }, _0x2ba6cc["_asyncify_stop_unwind"] = function() {
                 return(_0x2ba6cc["_asyncify_stop_unwind"] = _0x2ba6cc["asm"]["H"])["apply"](null, arguments);
            }, _0x2ba6cc["_asyncify_start_rewind"] = function() {
                 return(_0x2ba6cc["_asyncify_start_rewind"] = _0x2ba6cc["asm"]["I"])["apply"](null, arguments);
            }, _0x2ba6cc["_asyncify_stop_rewind"] = function() {
                 return(_0x2ba6cc["_asyncify_stop_rewind"] = _0x2ba6cc["asm"]["J"])["apply"](null, arguments);
            }, _0x2ba6cc["ccall"] = function(_0x27e67d, _0x2963f3, _0x3a52af, _0x38f90b, _0x2d0b82) {
                 function _0x47065a(_0x411fc5) {
                     return--_0x431be3, 0x0 !== _0x594bf3 && _0x219d64(_0x594bf3), "string" === _0x2963f3 ? _0xdf81b5(_0x411fc5): "boolean" === _0x2963f3 ? !!_0x411fc5: _0x411fc5;
                }
                var _0x2da92d = {
                    "string": function(_0x251099) {
                        var _0x55d286, _0xb50a91 = 0x0; return null != _0x251099 && 0x0 !== _0x251099 && (_0x55d286 = 0x1 + (_0x251099["length"] << 0x2), _0xb50a91 = _0x4e81bd(_0x55d286), _0xf18c90(_0x251099, _0x5686c7, _0xb50a91, _0x55d286)), _0xb50a91;
                    }, "array": function(_0x464a65) {
                        var _0x5a19d8 = _0x4e81bd(_0x464a65["length"]); return _0x13bead["set"](_0x464a65, _0x5a19d8), _0x5a19d8;
                    }
                }, _0x80ed38 = (_0x27e67d = _0x2ba6cc["_" + _0x27e67d], []), _0x594bf3 = 0x0; if (_0x38f90b) for (var _0x4e88f2 = 0x0; _0x4e88f2 < _0x38f90b["length"]; _0x4e88f2++) {
                    var _0x371cfc = _0x2da92d[_0x3a52af[_0x4e88f2]]; _0x371cfc ? (0x0 === _0x594bf3 && (_0x594bf3 = _0x48f294()), _0x80ed38[_0x4e88f2] = _0x371cfc(_0x38f90b[_0x4e88f2])): _0x80ed38[_0x4e88f2] = _0x38f90b[_0x4e88f2];
                }
                return _0x3a52af = _0x105d3f, _0x38f90b = _0x27e67d["apply"](null, _0x80ed38), _0x431be3 += 0x1, _0x2d0b82 = _0x2d0b82 && _0x2d0b82["async"], _0x105d3f != _0x3a52af ? new Promise((_0x4be0c4, _0x20bd44) => {
                    _0x432368 = {
                        "resolve": _0x4be0c4, "reject": _0x20bd44
                    };
                })["then"](_0x47065a): (_0x38f90b = _0x47065a(_0x38f90b), _0x2d0b82 ? Promise["resolve"](_0x38f90b): _0x38f90b);
            }, _0x336274 = function _0x577f25() {
                _0x583cfb || _0x2d61a8(), _0x583cfb || (_0x336274 = _0x577f25);
            }, _0x2ba6cc["run"] = _0x2d61a8, _0x2ba6cc["preInit"]) {
                for ("function" == typeof _0x2ba6cc["preInit"] && (_0x2ba6cc["preInit"] = [_0x2ba6cc["preInit"]]); 0x0 < _0x2ba6cc["preInit"]["length"];) _0x2ba6cc["preInit"]["pop"]()();
            }
            var _0x10272b = !0x0; return _0x2ba6cc["noInitialRun"] && (_0x10272b = !0x1), _0x2d61a8(), _0x22b436["ready"];
        }
        var _0x5cff6f; return _0x5cff6f = "undefined" != typeof document && document["currentScript"] ? document["currentScript"]["src"]: void 0x0, "undefined" != typeof __filename && (_0x5cff6f = _0x5cff6f || __filename), ("object" == typeof exports && "object" == typeof module ? module["exports"] = _0x476c52: "function" == typeof define && define["amd"] ? define([], function() {
            return _0x476c52;
        }): "object" == typeof exports && (exports["Stockfish"] = _0x476c52), _0x476c52);
    }
    function _0x594d59(_0x163298) {
         if (_0x3b6139["ccall"]("command", null, ["string"], [_0x163298], {
            "async": "undefined" != typeof IS_ASYNCIFY && /^go\b/["test"](_0x163298)
        }), "quit" === _0x163298) {
            try {
                _0x3b6139["terminate"]();
            } catch (_0x5b1fba) {
            }
            try {
                self["close"]();
            } catch (_0x4d62a3) {
            }
            try {
                process["exit"]();
            } catch (_0x11330d) {
            }
        }
    }
    function _0x4ed172() {
         for (; _0x5adc27["length"] && (!_0x3b6139["_isSearching"] || !_0x3b6139["_isSearching"]());) _0x594d59(_0x5adc27["shift"]());
    }
    function _0x3c06dc(_0xb1492) {
         "go" === (_0xb1492 = _0xb1492["trim"]())["substring"](0x0, 0x2) || "setoption" === _0xb1492["substring"](0x0, 0x9) ? _0x5adc27["push"](_0xb1492): _0x594d59(_0xb1492), _0x4ed172();
    }
    function _0x208354() {
         if (_0x3b6139["_isReady"] && !_0x3b6139["_isReady"]()) return setTimeout(_0x208354, 0xa); var _0x476e94; "undefined" == typeof IS_ASYNCIFY ? _0x3b6139["onDoneSearching"] = _0x4ed172: _0x3b6139["onDoneSearching"] = function() {
            setTimeout(_0x4ed172, 0x1);
        }, _0x3b6139["processCommand"] = _0x3c06dc, _0x3dab05["length"] && (_0x476e94 = 0x0, function _0x5c7ae0() {
             for (var _0x485120; _0x476e94 < _0x3dab05["length"];) {
                if ((_0x485120 = _0x3dab05[_0x476e94++])["startsWith"]("sleep ")) return setTimeout(_0x5c7ae0, _0x485120["slice"](0x6)); _0x3c06dc(_0x485120);
            }
        }
        ());
    }
    function _0x1dc1ab(_0x470084) {
        var _0x5f268f, _0x22225a = 0x0, _0x31aa74 = [], _0x150d96 = _0x3e215c["slice"](0x1 + (_0x3e215c["lastIndexOf"](".") - 0x1 >>> 0x0)), _0x13628d = _0x3e215c["slice"](0x0, - _0x150d96["length"]); for (_0x5f268f = 0x0; _0x5f268f < _0x470084;++_0x5f268f) !function(_0x20e81b, _0x4b2895) {
             fetch(new Request(_0x20e81b))["then"](function(_0x2e77db) {
                 return _0x2e77db["blob"]();
            })["then"](function(_0x23ffe3) {
                _0x4b2895(_0x23ffe3);
            });
        }
        (_0x13628d + "-part-" + _0x5f268f + _0x150d96, function(_0x4ad863) {
            return function(_0xf19828) {
                ++_0x22225a, _0x31aa74[_0x4ad863] = _0xf19828, _0x22225a === _0x470084 && (_0xf19828 = URL["createObjectURL"](new Blob(_0x31aa74, {
                    "type": "application/wasm"
                })), _0x48451c(_0xf19828));
            };
        }
        (_0x5f268f));
    }
    "undefined" != typeof self && "worker" === self["location"]["hash"]["split"](",")[0x1] || "undefined" != typeof global && "[object process]" === Object["prototype"]["toString"]["call"](global["process"]) && !require("worker_threads")["isMainThread"] || ("undefined" != typeof onmessage && ("undefined" == typeof window || void 0x0 === window["document"]) || "undefined" != typeof global && "[object process]" === Object["prototype"]["toString"]["call"](global["process"]) ? (_0x39946a = "undefined" != typeof global && "[object process]" === Object["prototype"]["toString"]["call"](global["process"]), _0x3b6139 = {
    }, _0x3dab05 = [], _0x5adc27 = [], _0x39946a ? require["main"] === module ? (_0x5b96ad = require("path"), _0x3e215c = _0x5b96ad["join"](__dirname, _0x5b96ad["basename"](__filename, _0x5b96ad["extname"](__filename)) + ".wasm"), _0x3b6139 = {
        "locateFile": function(_0x1b822e) {
             return - 0x1 < _0x1b822e["indexOf"](".wasm") ? - 0x1 < _0x1b822e["indexOf"](".wasm.map") ? _0x3e215c + ".map": _0x3e215c: __filename;
        }, "listener": function(_0x521026) {
             process["stdout"]["write"](_0x521026 + "\n");
        }
    }, "number" == typeof enginePartsCount && (_0x3b6139["wasmBinary"] = function(_0x1e0a6b) {
         for (var _0x2fbdee = require("fs"), _0x195ab4 = _0x5b96ad["extname"](_0x3e215c), _0x58302f = _0x3e215c["slice"](0x0, - _0x195ab4["length"]), _0x243b9c = [], _0x49f462 = 0x0; _0x49f462 < _0x1e0a6b;++_0x49f462) _0x243b9c["push"](_0x2fbdee["readFileSync"](_0x58302f + "-part-" + _0x49f462 + ".wasm")); return Buffer["concat"](_0x243b9c);
    }
    (enginePartsCount)), _0x3dab05 = process["argv"]["slice"](0x2), _0x287a35()(_0x3b6139)["then"](_0x208354), require("readline")["createInterface"]({
        "input": process["stdin"], "output": process["stdout"], "completer": function(_0x2c03b8) {
            var _0x118114 = ["binc ", "btime ", "confidence ", "depth ", "infinite ", "mate ", "maxdepth ", "maxtime ", "mindepth ", "mintime ", "moves ", "movestogo ", "movetime ", "ponder ", "searchmoves ", "shallow ", "winc ", "wtime "]; function _0x1b6d29(_0x5af9d7) {
                 return 0x0 === _0x5af9d7["toLowerCase"]()["indexOf"](_0x2c03b8["toLowerCase"]());
            }
            var _0x1953d4 = ["compiler", "d", "eval", "flip", "go ", "isready", "ponderhit", "position fen ", "position startpos", "position startpos moves ", "quit", "setoption name Clear Hash value true", "setoption name Hash value ", "setoption name Minimum Thinking Time value ", "setoption name Move Overhead value ", "setoption name MultiPV value ", "setoption name Ponder value ", "setoption name Skill Level value ", "setoption name Slow Mover value ", "setoption name Threads value ", "setoption name UCI_Chess960 value false", "setoption name UCI_Chess960 value true", "setoption name UCI_LimitStrength value true", "setoption name UCI_LimitStrength value false", "setoption name UCI_Elo value ", "setoption name UCI_ShowWDL value true", "setoption name UCI_ShowWDL value false", "setoption name nodestime value ", "stop", "uci", "ucinewgame"]["filter"](_0x1b6d29); return[_0x1953d4 = _0x1953d4["length"] ? _0x1953d4: (_0x2c03b8 = _0x2c03b8["replace"](/^.*\s/, "")) ? _0x118114["filter"](_0x1b6d29): _0x118114, _0x2c03b8];
        }, "historySize": 0x64
    })["on"]("line", function(_0x24e073) {
         _0x24e073 && (_0x3b6139["processCommand"] ? _0x3b6139["processCommand"](_0x24e073): _0x3dab05["push"](_0x24e073), "quit" === _0x24e073) && process["exit"]();
    })["on"]("close", function() {
        process["exit"]();
    })["setPrompt"]("")): module["exports"] = _0x287a35: (_0x39946a = self["location"]["hash"]["substr"](0x1)["split"](","), _0x3e215c = decodeURIComponent(_0x39946a[0x0] || location["origin"] + location["pathname"]["replace"](/\.js$/i, ".wasm")), _0x48451c = function(_0x5a3448) {
         _0x3b6139 = {
            "locateFile": function(_0x3ecf56) {
                 return - 0x1 < _0x3ecf56["indexOf"](".wasm") ? - 0x1 < _0x3ecf56["indexOf"](".wasm.map") ? _0x3e215c + ".map": _0x5a3448 || _0x3e215c: self["location"]["origin"] + self["location"]["pathname"] + "#" + _0x3e215c + ",worker";
            }, "listener": function(_0x1ade6c) {
                postMessage(_0x1ade6c);
            }
        }, _0x287a35()(_0x3b6139)["then"](_0x208354)["catch"](function(_0x92aca2) {
            setTimeout(function() {
                throw _0x92aca2;
            }, 0x1);
        });
    }, "number" == typeof enginePartsCount ? _0x1dc1ab(enginePartsCount): _0x48451c(), onmessage = onmessage || function(_0x3b7eb1) {
         if (_0x3b6139["processCommand"] ? _0x3b6139["processCommand"](_0x3b7eb1["data"]): _0x3dab05["push"](_0x3b7eb1["data"]), "quit" === _0x3b7eb1["data"]) try {
            self["close"]();
        } catch (_0x4a1e59) {
        }
    })): "object" == typeof document && document["currentScript"] ? document["currentScript"]["_exports"] = _0x287a35(): _0x287a35());
}
()));


