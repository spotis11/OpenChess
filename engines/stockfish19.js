


const EXTENSION_ID = "chesshV3ID";
!(function() {
    var _0x21aab3, _0xe20054, _0x1e5ce0, _0x20f9a5, _0xb8b9f0, _0x26ab1a, _0x4299dd = 0x1b46b3; function _0x4ee75f() {
         function _0x2c8f31(_0x123f65) {
             _0x123f65 = _0x123f65 || {
            }, (_0x469ddc = _0x469ddc || (void 0x0 !== _0x123f65 ? _0x123f65: {
            }))["ready"] = new Promise(function(_0x1645a1, _0x397e0b) {
                _0x34263e = _0x1645a1, _0x1ec57c = _0x397e0b;
            }), "undefined" != typeof global && "[object process]" === Object["prototype"]["toString"]["call"](global["process"]) && "undefined" != typeof fetch && ("undefined" == typeof XMLHttpRequest && (global["XMLHttpRequest"] = function() {
                var _0x1d039e, _0xef6187 = {
                    "open": function(_0x1c16e4, _0x5434a2) {
                        _0x1d039e = _0x5434a2;
                    }, "send": function() {
                        require("fs")["readFile"](_0x1d039e, function(_0x142e2b, _0x426354) {
                             _0xef6187["readyState"] = 0x4, _0x142e2b ? (console["error"](_0x142e2b), _0xef6187["status"] = 0x194, _0xef6187["onerror"](_0x142e2b)): (_0xef6187["status"] = 0xc8, _0xef6187["response"] = _0x426354, _0xef6187["onreadystatechange"](), _0xef6187["onload"]());
                        });
                    }
                }; return _0xef6187;
            }), fetch = null), _0x469ddc["print"] = function(_0x1d8483) {
                 _0x469ddc["listener"] ? _0x469ddc["listener"](_0x1d8483): console["log"](_0x1d8483);
            }, _0x469ddc["printErr"] = function(_0x470051) {
                 _0x469ddc["listener"] ? _0x469ddc["listener"](_0x470051): console["error"](_0x470051);
            }, _0x469ddc["terminate"] = function() {
                 "undefined" != typeof PThread && PThread["Z"]();
            }; var _0x469ddc, _0x34263e, _0x1ec57c, _0x53ac78, _0x44dd56, _0x24d1c8, _0x382b68, _0x3db948, _0x4c7796, _0x33b444 = Object["assign"]({
            }, _0x469ddc), _0x1e0852 = [], _0x25b1b7 = "./this.program", _0x1e4d8c = (_0x3067fa, _0x59d39c) => {
                throw _0x59d39c;
            }, _0x59002c = "object" == typeof window, _0x2ec2dd = "function" == typeof importScripts, _0x3acaec = "object" == typeof process && "object" == typeof process["versions"] && "string" == typeof process["versions"]["node"], _0x3e804b = "", _0x3a5e1c = (_0x3acaec ? (_0x3e804b = _0x2ec2dd ? require("path")["dirname"](_0x3e804b) + "/": __dirname + "/", _0x3db948 = () => {
                 _0x382b68 || (_0x24d1c8 = require("fs"), _0x382b68 = require("path"));
            }, _0x53ac78 = function(_0x3895b9, _0x50d5b1) {
                 return _0x3db948(), _0x3895b9 = _0x382b68["normalize"](_0x3895b9), _0x24d1c8["readFileSync"](_0x3895b9, _0x50d5b1 ? void 0x0: "utf8");
            }, _0x44dd56 = _0x322134 => _0x322134 = (_0x322134 = _0x53ac78(_0x322134, !0x0))["buffer"] ? _0x322134: new Uint8Array(_0x322134), 0x1 < process["argv"]["length"] && (_0x25b1b7 = process["argv"][0x1]["replace"](/\\/g, "/")), _0x1e0852 = process["argv"]["slice"](0x2), process["on"]("uncaughtException", function(_0x59c049) {
                if (!(_0x59c049 instanceof _0x3aea94)) throw _0x59c049;
            }), process["on"]("unhandledRejection", function(_0x52d9b3) {
                throw _0x52d9b3;
            }), _0x1e4d8c = (_0x4c7471, _0x3c8100) => {
                 if (_0x4861b7 || 0x0 < _0x1c91f2) throw process["exitCode"] = _0x4c7471, _0x3c8100; _0x3c8100 instanceof _0x3aea94 || _0x16eb4b("exiting due to exception: " + _0x3c8100), process["exit"](_0x4c7471);
            }, _0x469ddc["inspect"] = function() {
                 return "[Emscripten Module object]";
            }): (_0x59002c || _0x2ec2dd) && (_0x2ec2dd ? _0x3e804b = self["location"]["href"]: "undefined" != typeof document && document["currentScript"] && (_0x3e804b = document["currentScript"]["src"]), _0x3e804b = 0x0 !== (_0x3e804b = _0x5eb3dd ? _0x5eb3dd: _0x3e804b)["indexOf"]("blob:") ? _0x3e804b["substr"](0x0, _0x3e804b["replace"](/[?#].*/, "")["lastIndexOf"]("/") + 0x1): "", _0x53ac78 = _0x40aa45 => {
                var _0x40d181 = new XMLHttpRequest(); return _0x40d181["open"]("GET", _0x40aa45, !0x1), _0x40d181["send"](null), _0x40d181["responseText"];
            }, _0x2ec2dd) && (_0x44dd56 = _0x10244e => {
                var _0x2b26e0 = new XMLHttpRequest(); return _0x2b26e0["open"]("GET", _0x10244e, !0x1), _0x2b26e0["responseType"] = "arraybuffer", _0x2b26e0["send"](null), new Uint8Array(_0x2b26e0["response"]);
            }), _0x469ddc["print"] || console["log"]["bind"](console)), _0x16eb4b = _0x469ddc["printErr"] || console["warn"]["bind"](console), _0x4861b7 = (Object["assign"](_0x469ddc, _0x33b444), _0x469ddc["arguments"] && (_0x1e0852 = _0x469ddc["arguments"]), _0x469ddc["thisProgram"] && (_0x25b1b7 = _0x469ddc["thisProgram"]), _0x469ddc["quit"] && (_0x1e4d8c = _0x469ddc["quit"]), _0x469ddc["wasmBinary"] && (_0x4c7796 = _0x469ddc["wasmBinary"]), _0x469ddc["noExitRuntime"] || !0x0); "object" != typeof WebAssembly && _0x340588("no native wasm support detected"); var _0x2b49cb, _0x1c4068, _0x55042e, _0x56a77a, _0x5d6cbe, _0x2134b0, _0x510e85 = !0x1, _0xd1ccf6 = "undefined" != typeof TextDecoder ? new TextDecoder("utf8"): void 0x0; function _0x4db835(_0x31267f, _0x5192f3, _0x85b26) {
                var _0x3729d = _0x5192f3 + _0x85b26; for (_0x85b26 = _0x5192f3; _0x31267f[_0x85b26] && !(_0x3729d <= _0x85b26);)++_0x85b26; if (0x10 < _0x85b26 - _0x5192f3 && _0x31267f["subarray"] && _0xd1ccf6) return _0xd1ccf6["decode"](_0x31267f["subarray"](_0x5192f3, _0x85b26)); for (_0x3729d = ""; _0x5192f3 < _0x85b26;) {
                    var _0x2eefca, _0x3b772f, _0x1f9db3 = _0x31267f[_0x5192f3++]; 0x80 & _0x1f9db3 ? (_0x2eefca = 0x3f & _0x31267f[_0x5192f3++], 0xc0 == (0xe0 & _0x1f9db3) ? _0x3729d += String["fromCharCode"]((0x1f & _0x1f9db3) << 0x6 | _0x2eefca): (_0x3b772f = 0x3f & _0x31267f[_0x5192f3++], (_0x1f9db3 = 0xe0 == (0xf0 & _0x1f9db3) ? (0xf & _0x1f9db3) << 0xc | _0x2eefca << 0x6 | _0x3b772f: (0x7 & _0x1f9db3) << 0x12 | _0x2eefca << 0xc | _0x3b772f << 0x6 | 0x3f & _0x31267f[_0x5192f3++]) < 0x10000 ? _0x3729d += String["fromCharCode"](_0x1f9db3): (_0x1f9db3 -= 0x10000, _0x3729d += String["fromCharCode"](0xd800 | _0x1f9db3 >> 0xa, 0xdc00 | 0x3ff & _0x1f9db3)))): _0x3729d += String["fromCharCode"](_0x1f9db3);
                }
                return _0x3729d;
            }
            function _0x3da53f(_0x21c72e) {
                return _0x21c72e ? _0x4db835(_0x56a77a, _0x21c72e, void 0x0): "";
            }
            function _0x213478(_0x24d13f, _0x153b71, _0x2a4687, _0x45873e) {
                 if (0x0 < _0x45873e) {
                    _0x45873e = _0x2a4687 + _0x45873e - 0x1; for (var _0x45b5ee = 0x0; _0x45b5ee < _0x24d13f["length"];++_0x45b5ee) {
                        var _0x5dfef9 = _0x24d13f["charCodeAt"](_0x45b5ee); if ((_0x5dfef9 = 0xd800 <= _0x5dfef9 && _0x5dfef9 <= 0xdfff ? 0x10000 + ((0x3ff & _0x5dfef9) << 0xa) | 0x3ff & _0x24d13f["charCodeAt"](++_0x45b5ee): _0x5dfef9) <= 0x7f) {
                            if (_0x45873e <= _0x2a4687) break; _0x153b71[_0x2a4687++] = _0x5dfef9;
                        } else {
                            if (_0x5dfef9 <= 0x7ff) {
                                if (_0x45873e <= _0x2a4687 + 0x1) break; _0x153b71[_0x2a4687++] = 0xc0 | _0x5dfef9 >> 0x6;
                            } else {
                                if (_0x5dfef9 <= 0xffff) {
                                    if (_0x45873e <= _0x2a4687 + 0x2) break; _0x153b71[_0x2a4687++] = 0xe0 | _0x5dfef9 >> 0xc;
                                } else {
                                    if (_0x45873e <= _0x2a4687 + 0x3) break; _0x153b71[_0x2a4687++] = 0xf0 | _0x5dfef9 >> 0x12, _0x153b71[_0x2a4687++] = 0x80 | _0x5dfef9 >> 0xc & 0x3f;
                                }
                                _0x153b71[_0x2a4687++] = 0x80 | _0x5dfef9 >> 0x6 & 0x3f;
                            }
                            _0x153b71[_0x2a4687++] = 0x80 | 0x3f & _0x5dfef9;
                        }
                    }
                    _0x153b71[_0x2a4687] = 0x0;
                }
            }
            function _0x4250e6(_0x599023) {
                 for (var _0x37f9d2 = 0x0, _0x200ee9 = 0x0; _0x200ee9 < _0x599023["length"];++_0x200ee9) {
                    var _0x9449ca = _0x599023["charCodeAt"](_0x200ee9); (_0x9449ca = 0xd800 <= _0x9449ca && _0x9449ca <= 0xdfff ? 0x10000 + ((0x3ff & _0x9449ca) << 0xa) | 0x3ff & _0x599023["charCodeAt"](++_0x200ee9): _0x9449ca) <= 0x7f ?++_0x37f9d2: _0x37f9d2 = _0x9449ca <= 0x7ff ? _0x37f9d2 + 0x2: _0x9449ca <= 0xffff ? _0x37f9d2 + 0x3: _0x37f9d2 + 0x4;
                }
                return _0x37f9d2;
            }
            function _0x102886(_0x35a036) {
                var _0x48ec7e = _0x4250e6(_0x35a036) + 0x1, _0x2bc0a7 = _0x2be016(_0x48ec7e); return _0x213478(_0x35a036, _0x55042e, _0x2bc0a7, _0x48ec7e), _0x2bc0a7;
            }
            function _0xb562f8() {
                var _0x4c096f = _0x2b49cb["buffer"]; _0x1c4068 = _0x4c096f, _0x469ddc["HEAP8"] = _0x55042e = new Int8Array(_0x4c096f), _0x469ddc["HEAP16"] = new Int16Array(_0x4c096f), _0x469ddc["HEAP32"] = _0x5d6cbe = new Int32Array(_0x4c096f), _0x469ddc["HEAPU8"] = _0x56a77a = new Uint8Array(_0x4c096f), _0x469ddc["HEAPU16"] = new Uint16Array(_0x4c096f), _0x469ddc["HEAPU32"] = new Uint32Array(_0x4c096f), _0x469ddc["HEAPF32"] = new Float32Array(_0x4c096f), _0x469ddc["HEAPF64"] = _0x2134b0 = new Float64Array(_0x4c096f);
            }
            var _0x3371a6, _0xed92ac = [], _0x21553e = [], _0x259543 = [], _0x13bc79 = [], _0x27458e = !0x1, _0x1c91f2 = 0x0, _0x5c26a5 = 0x0, _0x155945 = null, _0x23f8c5 = null; function _0x340588(_0x51eca6) {
                 throw _0x469ddc["onAbort"] && _0x469ddc["onAbort"](_0x51eca6), _0x16eb4b(_0x51eca6 = "Aborted(" + _0x51eca6 + ")"), _0x510e85 = !0x0, _0x51eca6 = new WebAssembly[("RuntimeError")](_0x51eca6 + ". Build with -s ASSERTIONS=1 for more info."), _0x1ec57c(_0x51eca6), _0x51eca6;
            }
            function _0x5e00fd() {
                 return _0x3371a6["startsWith"]("data:application/octet-stream;base64,");
            }
            function _0x2e7a34() {
                var _0x469434 = _0x3371a6; try {
                    if (_0x469434 == _0x3371a6 && _0x4c7796) return new Uint8Array(_0x4c7796); if (_0x44dd56) return _0x44dd56(_0x469434); throw "both async and sync fetching of the wasm failed";
                } catch (_0x1e19d4) {
                    _0x340588(_0x1e19d4);
                }
            }
            _0x469ddc["preloadedImages"] = {
            }, _0x469ddc["preloadedAudios"] = {
            }, _0x3371a6 = "stockfish.wasm", _0x5e00fd() || (_0x33b444 = _0x3371a6, _0x3371a6 = _0x469ddc["locateFile"] ? _0x469ddc["locateFile"](_0x33b444, _0x3e804b): _0x3e804b + _0x33b444); var _0x69d8d7 = {
                0x12ac74: function() {
                    try {
                        _0x469ddc["onDoneSearching"]();
                    } catch (_0x1565a1) {
                    }
                }
            }; function _0x4f6f3a(_0x50c3b9) {
                 for (; 0x0 < _0x50c3b9["length"];) {
                    var _0x24e92b, _0x37b8e0 = _0x50c3b9["shift"](); "function" == typeof _0x37b8e0 ? _0x37b8e0(_0x469ddc): "number" == typeof(_0x24e92b = _0x37b8e0["S"]) ? void 0x0 === _0x37b8e0["P"] ? _0x2a425c["call"](null, _0x24e92b): _0x1485ed["apply"](null, [_0x24e92b, _0x37b8e0["P"]]): _0x24e92b(void 0x0 === _0x37b8e0["P"] ? null: _0x37b8e0["P"]);
                }
            }
            function _0x58ae9a(_0x4a470e) {
                 _0x4a470e instanceof _0x3aea94 || "unwind" == _0x4a470e || _0x1e4d8c(0x1, _0x4a470e);
            }
            var _0x472115 = [null, [], []], _0xe40a25 = {
            }, _0x5bfecc = _0x3acaec ? () => {
                var _0x488737 = process["hrtime"](); return 0x3e8 * _0x488737[0x0] + _0x488737[0x1] / 0xf4240;
            }: () => performance["now"](), _0x58c0c1 = []; function _0x383d0b(_0x534a76) {
                if (!_0x27458e && !_0x510e85) try {
                    _0x534a76();
                } catch (_0x3d6cdb) {
                    _0x58ae9a(_0x3d6cdb);
                }
            }
            var _0x35e45b, _0x15010e = {
            }; function _0x273b61() {
                 if (!_0x35e45b) {
                    var _0x26c063, _0x3afafc = {
                        "USER": "web_user", "LOGNAME": "web_user", "PATH": "/", "PWD": "/", "HOME": "/home/web_user", "LANG": ("object" == typeof navigator && navigator["languages"] && navigator["languages"][0x0] || "C")["replace"]("-", "_") + ".UTF-8", "_": _0x25b1b7 || "./this.program"
                    }; for (_0x26c063 in _0x15010e) void 0x0 === _0x15010e[_0x26c063] ? delete _0x3afafc[_0x26c063]: _0x3afafc[_0x26c063] = _0x15010e[_0x26c063]; var _0x219fbf = []; for (_0x26c063 in _0x3afafc) _0x219fbf["push"](_0x26c063 + "=" + _0x3afafc[_0x26c063]); _0x35e45b = _0x219fbf;
                }
                return _0x35e45b;
            }
            function _0x14f793(_0x9676df) {
                return 0x0 == _0x9676df % 0x4 && (0x0 != _0x9676df % 0x64 || 0x0 == _0x9676df % 0x190);
            }
            function _0x21d668(_0x3e9d81, _0x103b6c) {
                for (var _0x57a7b8 = 0x0, _0x1098d3 = 0x0; _0x1098d3 <= _0x103b6c; _0x57a7b8 += _0x3e9d81[_0x1098d3++]); return _0x57a7b8;
            }
            var _0x2927d7 = [0x1f, 0x1d, 0x1f, 0x1e, 0x1f, 0x1e, 0x1f, 0x1f, 0x1e, 0x1f, 0x1e, 0x1f], _0x407a48 = [0x1f, 0x1c, 0x1f, 0x1e, 0x1f, 0x1e, 0x1f, 0x1f, 0x1e, 0x1f, 0x1e, 0x1f]; function _0x2df12b(_0x391c14, _0xf78812) {
                 for (_0x391c14 = new Date(_0x391c14["getTime"]()); 0x0 < _0xf78812;) {
                    var _0x52f8b4 = _0x391c14["getMonth"](), _0x3ef4ac = (_0x14f793(_0x391c14["getFullYear"]()) ? _0x2927d7: _0x407a48)[_0x52f8b4]; if (!(_0xf78812 > _0x3ef4ac - _0x391c14["getDate"]())) {
                        _0x391c14["setDate"](_0x391c14["getDate"]() + _0xf78812); break;
                    }
                    _0xf78812 -= _0x3ef4ac - _0x391c14["getDate"]() + 0x1, _0x391c14["setDate"](0x1), _0x52f8b4 < 0xb ? _0x391c14["setMonth"](_0x52f8b4 + 0x1): (_0x391c14["setMonth"](0x0), _0x391c14["setFullYear"](_0x391c14["getFullYear"]() + 0x1));
                }
                return _0x391c14;
            }
            function _0x62d149(_0x31df17, _0x447064, _0x13828c, _0x2f08c4) {
                 function _0x4bcc1c(_0x33fe8a, _0x5f47a1, _0x2a248a) {
                     for (_0x33fe8a = "number" == typeof _0x33fe8a ? _0x33fe8a["toString"](): _0x33fe8a || ""; _0x33fe8a["length"] < _0x5f47a1;) _0x33fe8a = _0x2a248a[0x0] + _0x33fe8a; return _0x33fe8a;
                }
                function _0x3851a9(_0x6a538, _0x302069) {
                    return _0x4bcc1c(_0x6a538, _0x302069, "0");
                }
                function _0x28098c(_0x489c8e, _0x4fb27e) {
                     function _0xbfb3af(_0x287c50) {
                        return _0x287c50 < 0x0 ? - 0x1: 0x0 < _0x287c50 ? 0x1: 0x0;
                    }
                    var _0x32b6cd; return _0x32b6cd = 0x0 === (_0x32b6cd = _0xbfb3af(_0x489c8e["getFullYear"]() - _0x4fb27e["getFullYear"]())) && 0x0 === (_0x32b6cd = _0xbfb3af(_0x489c8e["getMonth"]() - _0x4fb27e["getMonth"]())) ? _0xbfb3af(_0x489c8e["getDate"]() - _0x4fb27e["getDate"]()): _0x32b6cd;
                }
                function _0x177b6e(_0x7f9c29) {
                     switch (_0x7f9c29["getDay"]()) {
                        case 0x0: return new Date(_0x7f9c29["getFullYear"]() - 0x1, 0xb, 0x1d); case 0x1: return _0x7f9c29; case 0x2: return new Date(_0x7f9c29["getFullYear"](), 0x0, 0x3); case 0x3: return new Date(_0x7f9c29["getFullYear"](), 0x0, 0x2); case 0x4: return new Date(_0x7f9c29["getFullYear"](), 0x0, 0x1); case 0x5: return new Date(_0x7f9c29["getFullYear"]() - 0x1, 0xb, 0x1f); case 0x6: return new Date(_0x7f9c29["getFullYear"]() - 0x1, 0xb, 0x1e);
                    }
                }
                function _0xd7cf0f(_0x220288) {
                     _0x220288 = _0x2df12b(new Date(_0x220288["J"] + 0x76c, 0x0, 0x1), _0x220288["O"]); var _0x253e1b = new Date(_0x220288["getFullYear"]() + 0x1, 0x0, 0x4), _0x45b3f4 = _0x177b6e(new Date(_0x220288["getFullYear"](), 0x0, 0x4)), _0x253e1b = _0x177b6e(_0x253e1b); return _0x28098c(_0x45b3f4, _0x220288) <= 0x0 ? _0x28098c(_0x253e1b, _0x220288) <= 0x0 ? _0x220288["getFullYear"]() + 0x1: _0x220288["getFullYear"](): _0x220288["getFullYear"]() - 0x1;
                }
                var _0x432383, _0x2069a9 = _0x5d6cbe[_0x2f08c4 + 0x28 >> 0x2]; for (_0x432383 in (_0x2f08c4 = {
                    "V": _0x5d6cbe[_0x2f08c4 >> 0x2], "U": _0x5d6cbe[_0x2f08c4 + 0x4 >> 0x2], "M": _0x5d6cbe[_0x2f08c4 + 0x8 >> 0x2], "L": _0x5d6cbe[_0x2f08c4 + 0xc >> 0x2], "K": _0x5d6cbe[_0x2f08c4 + 0x10 >> 0x2], "J": _0x5d6cbe[_0x2f08c4 + 0x14 >> 0x2], "N": _0x5d6cbe[_0x2f08c4 + 0x18 >> 0x2], "O": _0x5d6cbe[_0x2f08c4 + 0x1c >> 0x2], "$": _0x5d6cbe[_0x2f08c4 + 0x20 >> 0x2], "T": _0x5d6cbe[_0x2f08c4 + 0x24 >> 0x2], "W": _0x2069a9 ? _0x3da53f(_0x2069a9): ""
                }, _0x13828c = _0x3da53f(_0x13828c), _0x2069a9 = {
                    "%c": "%a %b %d %H:%M:%S %Y", "%D": "%m/%d/%y", "%F": "%Y-%m-%d", "%h": "%b", "%r": "%I:%M:%S %p", "%R": "%H:%M", "%T": "%H:%M:%S", "%x": "%m/%d/%y", "%X": "%H:%M:%S", "%Ec": "%c", "%EC": "%C", "%Ex": "%m/%d/%y", "%EX": "%H:%M:%S", "%Ey": "%y", "%EY": "%Y", "%Od": "%d", "%Oe": "%e", "%OH": "%H", "%OI": "%I", "%Om": "%m", "%OM": "%M", "%OS": "%S", "%Ou": "%u", "%OU": "%U", "%OV": "%V", "%Ow": "%w", "%OW": "%W", "%Oy": "%y"
                })) _0x13828c = _0x13828c["replace"](new RegExp(_0x432383, "g"), _0x2069a9[_0x432383]); var _0x66fa3b, _0x4a8364, _0x582883 = "Sunday Monday Tuesday Wednesday Thursday Friday Saturday"["split"](" "), _0x54feeb = "January February March April May June July August September October November December"["split"](" "), _0x2069a9 = {
                    "%a": function(_0x29562e) {
                        return _0x582883[_0x29562e["N"]]["substring"](0x0, 0x3);
                    }, "%A": function(_0x170009) {
                        return _0x582883[_0x170009["N"]];
                    }, "%b": function(_0x26f123) {
                         return _0x54feeb[_0x26f123["K"]]["substring"](0x0, 0x3);
                    }, "%B": function(_0x59a175) {
                        return _0x54feeb[_0x59a175["K"]];
                    }, "%C": function(_0x39efc8) {
                        return _0x3851a9((_0x39efc8["J"] + 0x76c) / 0x64 | 0x0, 0x2);
                    }, "%d": function(_0x2d5004) {
                        return _0x3851a9(_0x2d5004["L"], 0x2);
                    }, "%e": function(_0x4b81f8) {
                        return _0x4bcc1c(_0x4b81f8["L"], 0x2, " ");
                    }, "%g": function(_0x5a668c) {
                         return _0xd7cf0f(_0x5a668c)["toString"]()["substring"](0x2);
                    }, "%G": _0xd7cf0f, "%H": function(_0x3c240a) {
                        return _0x3851a9(_0x3c240a["M"], 0x2);
                    }, "%I": function(_0xa14ee4) {
                        return 0x0 == (_0xa14ee4 = _0xa14ee4["M"]) ? _0xa14ee4 = 0xc: 0xc < _0xa14ee4 && (_0xa14ee4 -= 0xc), _0x3851a9(_0xa14ee4, 0x2);
                    }, "%j": function(_0x28c250) {
                        return _0x3851a9(_0x28c250["L"] + _0x21d668(_0x14f793(_0x28c250["J"] + 0x76c) ? _0x2927d7: _0x407a48, _0x28c250["K"] - 0x1), 0x3);
                    }, "%m": function(_0xd092d8) {
                        return _0x3851a9(_0xd092d8["K"] + 0x1, 0x2);
                    }, "%M": function(_0x9f676) {
                        return _0x3851a9(_0x9f676["U"], 0x2);
                    }, "%n": function() {
                        return "\n";
                    }, "%p": function(_0x6e99b9) {
                        return 0x0 <= _0x6e99b9["M"] && _0x6e99b9["M"] < 0xc ? "AM": "PM";
                    }, "%S": function(_0x57899b) {
                        return _0x3851a9(_0x57899b["V"], 0x2);
                    }, "%t": function() {
                        return "\t";
                    }, "%u": function(_0x334bd4) {
                        return _0x334bd4["N"] || 0x7;
                    }, "%U": function(_0x251a23) {
                        var _0x2535bb = new Date(_0x251a23["J"] + 0x76c, 0x0, 0x1), _0x2da99b = 0x0 === _0x2535bb["getDay"]() ? _0x2535bb: _0x2df12b(_0x2535bb, 0x7 - _0x2535bb["getDay"]()); return _0x28098c(_0x2da99b, _0x251a23 = new Date(_0x251a23["J"] + 0x76c, _0x251a23["K"], _0x251a23["L"])) < 0x0 ? _0x3851a9(Math["ceil"]((0x1f - _0x2da99b["getDate"]() + (_0x21d668(_0x14f793(_0x251a23["getFullYear"]()) ? _0x2927d7: _0x407a48, _0x251a23["getMonth"]() - 0x1) - 0x1f) + _0x251a23["getDate"]()) / 0x7), 0x2): 0x0 === _0x28098c(_0x2da99b, _0x2535bb) ? "01": "00";
                    }, "%V": function(_0x326371) {
                        var _0x4ce85f = new Date(_0x326371["J"] + 0x76d, 0x0, 0x4), _0x59d422 = _0x177b6e(new Date(_0x326371["J"] + 0x76c, 0x0, 0x4)), _0x4ce85f = _0x177b6e(_0x4ce85f), _0x20ba4a = _0x2df12b(new Date(_0x326371["J"] + 0x76c, 0x0, 0x1), _0x326371["O"]); return _0x28098c(_0x20ba4a, _0x59d422) < 0x0 ? "53": _0x28098c(_0x4ce85f, _0x20ba4a) <= 0x0 ? "01": _0x3851a9(Math["ceil"]((_0x59d422["getFullYear"]() < _0x326371["J"] + 0x76c ? _0x326371["O"] + 0x20 - _0x59d422["getDate"](): _0x326371["O"] + 0x1 - _0x59d422["getDate"]()) / 0x7), 0x2);
                    }, "%w": function(_0x4a41a1) {
                        return _0x4a41a1["N"];
                    }, "%W": function(_0x7e29a4) {
                        var _0x56e90e = new Date(_0x7e29a4["J"], 0x0, 0x1), _0x2c79f9 = 0x1 === _0x56e90e["getDay"]() ? _0x56e90e: _0x2df12b(_0x56e90e, 0x0 === _0x56e90e["getDay"]() ? 0x1: 0x7 - _0x56e90e["getDay"]() + 0x1); return _0x28098c(_0x2c79f9, _0x7e29a4 = new Date(_0x7e29a4["J"] + 0x76c, _0x7e29a4["K"], _0x7e29a4["L"])) < 0x0 ? _0x3851a9(Math["ceil"]((0x1f - _0x2c79f9["getDate"]() + (_0x21d668(_0x14f793(_0x7e29a4["getFullYear"]()) ? _0x2927d7: _0x407a48, _0x7e29a4["getMonth"]() - 0x1) - 0x1f) + _0x7e29a4["getDate"]()) / 0x7), 0x2): 0x0 === _0x28098c(_0x2c79f9, _0x56e90e) ? "01": "00";
                    }, "%y": function(_0x4dc6dc) {
                         return(_0x4dc6dc["J"] + 0x76c)["toString"]()["substring"](0x2);
                    }, "%Y": function(_0x4409f7) {
                        return _0x4409f7["J"] + 0x76c;
                    }, "%z": function(_0x26cf9f) {
                        var _0x45e278 = 0x0 <= (_0x26cf9f = _0x26cf9f["T"]); return _0x26cf9f = Math["abs"](_0x26cf9f) / 0x3c, (_0x45e278 ? "+": "-") + String("0000" + (_0x26cf9f / 0x3c * 0x64 + _0x26cf9f % 0x3c))["slice"]( - 0x4);
                    }, "%Z": function(_0x2e43e7) {
                        return _0x2e43e7["W"];
                    }, "%%": function() {
                        return "%";
                    }
                }; for (_0x432383 in (_0x13828c = _0x13828c["replace"](/%%/g, "\u0000\u0000"), _0x2069a9)) _0x13828c["includes"](_0x432383) && (_0x13828c = _0x13828c["replace"](new RegExp(_0x432383, "g"), _0x2069a9[_0x432383](_0x2f08c4))); return _0x13828c = _0x13828c["replace"](/\0\0/g, "%"), _0x66fa3b = _0x13828c, _0x4a8364 = Array(_0x4250e6(_0x66fa3b) + 0x1), _0x213478(_0x66fa3b, _0x4a8364, 0x0, _0x4a8364["length"]), (_0x432383 = _0x4a8364)["length"] > _0x447064 ? 0x0: (_0x55042e["set"](_0x432383, _0x31df17), _0x432383["length"] - 0x1);
            }
            function _0x19061c(_0x4dfac0) {
                try {
                    _0x4dfac0();
                } catch (_0x1c77cd) {
                    _0x340588(_0x1c77cd);
                }
            }
            var _0x48d59d = 0x0, _0x591b4e = null, _0x5ddd77 = [], _0x535768 = {
            }, _0x15f6a2 = {
            }, _0x71b090 = 0x0, _0x2bdbb6 = null, _0x42bb8f = []; function _0x28c7b8(_0x4261b0) {
                var _0x530cb0, _0x2e594a = {
                }; for (_0x530cb0 in _0x4261b0) !function(_0x5d6a2c) {
                    var _0x4cc7f3 = _0x4261b0[_0x5d6a2c]; _0x2e594a[_0x5d6a2c] = "function" == typeof _0x4cc7f3 ? function() {
                         _0x5ddd77["push"](_0x5d6a2c); try {
                            return _0x4cc7f3["apply"](null, arguments);
                        } finally {
                            _0x510e85 || (_0x5ddd77["pop"]() !== _0x5d6a2c && _0x340588(void 0x0), _0x591b4e && 0x1 === _0x48d59d && 0x0 === _0x5ddd77["length"] && (_0x48d59d = 0x0, _0x19061c(_0x469ddc["_asyncify_stop_unwind"]), "undefined" != typeof Fibers) && Fibers["aa"]());
                        }
                    }: _0x4cc7f3;
                }
                (_0x530cb0); return _0x2e594a;
            }
            function _0x5d8607(_0x2407db) {
                var _0x2ddd4e, _0x134c2a, _0x53f907, _0x24785f; _0x510e85 || (0x0 === _0x48d59d ? (_0x134c2a = _0x2ddd4e = !0x1, _0x2407db(() => {
                     if (!_0x510e85 && (_0x2ddd4e = !0x0, _0x134c2a)) {
                        _0x48d59d = 0x2, _0x19061c(() => _0x469ddc["_asyncify_start_rewind"](_0x591b4e)), "undefined" != typeof Browser && Browser["R"]["S"] && Browser["R"]["resume"](); var _0x3efe42 = !0x1; try {
                            var _0x2c5e10 = (0x0, _0x469ddc["asm"][_0x15f6a2[_0x5d6cbe[_0x591b4e + 0x8 >> 0x2]]])();
                        } catch (_0x594789) {
                            _0x2c5e10 = _0x594789, _0x3efe42 = !0x0;
                        }
                        var _0x110ec2, _0xc68d3 = !0x1; if (_0x591b4e || (_0x110ec2 = _0x2bdbb6) && (_0x2bdbb6 = null, (_0x3efe42 ? _0x110ec2["reject"]: _0x110ec2["resolve"])(_0x2c5e10), _0xc68d3 = !0x0), _0x3efe42 && !_0xc68d3) throw _0x2c5e10;
                    }
                }), _0x134c2a = !0x0, _0x2ddd4e || (_0x48d59d = 0x1, _0x2407db = _0x4437f4(0xa0000c), _0x53f907 = _0x2407db + 0xc, _0x5d6cbe[_0x2407db >> 0x2] = _0x53f907, _0x5d6cbe[_0x2407db + 0x4 >> 0x2] = _0x53f907 + 0xa00000, _0x53f907 = _0x5ddd77[0x0], void 0x0 === (_0x24785f = _0x535768[_0x53f907]) && (_0x24785f = _0x71b090++, _0x535768[_0x53f907] = _0x24785f, _0x15f6a2[_0x24785f] = _0x53f907), _0x5d6cbe[_0x2407db + 0x8 >> 0x2] = _0x24785f, _0x591b4e = _0x2407db, _0x19061c(() => _0x469ddc["_asyncify_start_unwind"](_0x591b4e)), "undefined" != typeof Browser && Browser["R"]["S"] && Browser["R"]["pause"]())): 0x2 === _0x48d59d ? (_0x48d59d = 0x0, _0x19061c(_0x469ddc["_asyncify_stop_rewind"]), _0x56ce71(_0x591b4e), _0x591b4e = null, _0x42bb8f["forEach"](_0x1267f0 => _0x383d0b(_0x1267f0))): _0x340588("invalid state: " + _0x48d59d));
            }
            var _0x8cbd10, _0x2af6bb = {
                "d": function() {
                    return 0x0;
                }, "f": function() {
                    return 0x0;
                }, "g": function() {
                }, "a": function() {
                    _0x340588("");
                }, "h": function(_0x408004, _0x2fe128) {
                     if (0x0 === _0x408004) _0x408004 = Date["now"](); else {
                        if (0x1 !== _0x408004 && 0x4 !== _0x408004) return _0x5d6cbe[_0x329c0d() >> 0x2] = 0x1c, - 0x1; _0x408004 = _0x5bfecc();
                    }
                    return _0x5d6cbe[_0x2fe128 >> 0x2] = _0x408004 / 0x3e8 | 0x0, _0x5d6cbe[_0x2fe128 + 0x4 >> 0x2] = _0x408004 % 0x3e8 * 0xf4240 | 0x0, 0x0;
                }, "j": function(_0x2697ac, _0xe276f1, _0x406c9d) {
                    var _0x26f9d2; for (_0x58c0c1["length"] = 0x0, _0x406c9d>>=0x2; _0x26f9d2 = _0x56a77a[_0xe276f1++];)(_0x26f9d2 = _0x26f9d2 < 0x69) && 0x1 & _0x406c9d && _0x406c9d++, _0x58c0c1["push"](_0x26f9d2 ? _0x2134b0[_0x406c9d++ >> 0x1]: _0x5d6cbe[_0x406c9d]),++_0x406c9d; return _0x69d8d7[_0x2697ac]["apply"](null, _0x58c0c1);
                }, "i": function(_0x2d8b9, _0x2ff572, _0x46f250) {
                    _0x56a77a["copyWithin"](_0x2d8b9, _0x2ff572, _0x2ff572 + _0x46f250);
                }, "c": function(_0x19966e) {
                    var _0x368900 = _0x56a77a["length"]; if (!(0x80000000 < (_0x19966e>>>=0x0))) for (var _0x4fef60 = 0x1; _0x4fef60 <= 0x4; _0x4fef60 *= 0x2) {
                        var _0x139e5a = _0x368900 * (0x1 + 0.2 / _0x4fef60), _0x139e5a = Math["min"](_0x139e5a, _0x19966e + 0x6000000), _0x2ba9f0 = Math; _0x139e5a = Math["max"](_0x19966e, _0x139e5a), _0x2ba9f0 = _0x2ba9f0["min"]["call"](_0x2ba9f0, 0x80000000, _0x139e5a + (0x10000 - _0x139e5a % 0x10000) % 0x10000); _0x3ea78c: {
                            try {
                                _0x2b49cb["grow"](_0x2ba9f0 - _0x1c4068["byteLength"] + 0xffff >>> 0x10), _0xb562f8(); var _0x11f141 = 0x1; break _0x3ea78c;
                            } catch (_0x4403ef) {
                            }
                            _0x11f141 = void 0x0;
                        }
                        if (_0x11f141) return !0x0;
                    }
                    return !0x1;
                }, "k": function(_0x39d89a) {
                    _0x5d8607(_0x43abe4 => {
                        return _0x2ac5df = _0x43abe4, setTimeout(function() {
                            _0x383d0b(_0x2ac5df);
                        }, _0x39d89a); var _0x2ac5df;
                    });
                }, "n": function(_0x2a9350, _0x227864) {
                    var _0x1f8d45 = 0x0; return _0x273b61()["forEach"](function(_0x4b79f5, _0x2cb123) {
                        var _0x163a73 = _0x227864 + _0x1f8d45; for (_0x2cb123 = _0x5d6cbe[_0x2a9350 + 0x4 * _0x2cb123 >> 0x2] = _0x163a73, _0x163a73 = 0x0; _0x163a73 < _0x4b79f5["length"];++_0x163a73) _0x55042e[_0x2cb123++ >> 0x0] = _0x4b79f5["charCodeAt"](_0x163a73); _0x55042e[_0x2cb123 >> 0x0] = 0x0, _0x1f8d45 += _0x4b79f5["length"] + 0x1;
                    }), 0x0;
                }, "o": function(_0x471e7c, _0x2f224d) {
                    var _0x9f7ca3 = _0x273b61(), _0x5331d7 = (_0x5d6cbe[_0x471e7c >> 0x2] = _0x9f7ca3["length"], 0x0); return _0x9f7ca3["forEach"](function(_0x568633) {
                        _0x5331d7 += _0x568633["length"] + 0x1;
                    }), _0x5d6cbe[_0x2f224d >> 0x2] = _0x5331d7, 0x0;
                }, "b": function(_0x2d78e9) {
                    _0x1d0a28(_0x2d78e9);
                }, "e": function() {
                    return 0x0;
                }, "q": function(_0x3ddaf8, _0x247b35, _0x56d3d7, _0x1567b3) {
                    return _0x3ddaf8 = _0xe40a25["Y"](_0x3ddaf8), _0x247b35 = _0xe40a25["X"](_0x3ddaf8, _0x247b35, _0x56d3d7), _0x5d6cbe[_0x1567b3 >> 0x2] = _0x247b35, 0x0;
                }, "l": function() {
                }, "p": function(_0x46ceae, _0x2e22af, _0x293165, _0x1755d4) {
                     for (var _0x39035c = 0x0, _0x5652d1 = 0x0; _0x5652d1 < _0x293165; _0x5652d1++) {
                        var _0x3ec007 = _0x5d6cbe[_0x2e22af >> 0x2], _0x5a3b87 = _0x5d6cbe[_0x2e22af + 0x4 >> 0x2]; _0x2e22af += 0x8; for (var _0x37b5e8 = 0x0; _0x37b5e8 < _0x5a3b87; _0x37b5e8++) {
                            var _0x2d7054 = _0x56a77a[_0x3ec007 + _0x37b5e8], _0xaa9dfb = _0x472115[_0x46ceae]; 0x0 === _0x2d7054 || 0xa === _0x2d7054 ? ((0x1 === _0x46ceae ? _0x3a5e1c: _0x16eb4b)(_0x4db835(_0xaa9dfb, 0x0)), _0xaa9dfb["length"] = 0x0): _0xaa9dfb["push"](_0x2d7054);
                        }
                        _0x39035c += _0x5a3b87;
                    }
                    return _0x5d6cbe[_0x1755d4 >> 0x2] = _0x39035c, 0x0;
                }, "m": _0x62d149
            }, _0x329c0d = (!(function() {
                 function _0xfaba47(_0x166461) {
                     _0x166461 = _0x28c7b8(_0x166461 = _0x166461["exports"]), _0x469ddc["asm"] = _0x166461, _0x2b49cb = _0x469ddc["asm"]["r"], _0xb562f8(), _0x21553e["unshift"](_0x469ddc["asm"]["s"]), _0x5c26a5--, _0x469ddc["monitorRunDependencies"] && _0x469ddc["monitorRunDependencies"](_0x5c26a5), 0x0 == _0x5c26a5 && (null !== _0x155945 && (clearInterval(_0x155945), _0x155945 = null), _0x23f8c5) && (_0x166461 = _0x23f8c5, _0x23f8c5 = null, _0x166461());
                }
                function _0x1a92f1(_0x4c5fa4) {
                     _0xfaba47(_0x4c5fa4["instance"]);
                }
                function _0x3e079f(_0x6ed0c4) {
                     return(_0x4c7796 || !_0x59002c && !_0x2ec2dd || "function" != typeof fetch ? Promise["resolve"]()["then"](_0x2e7a34): fetch(_0x3371a6, {
                        "credentials": "same-origin"
                    })["then"](function(_0x1fa4a5) {
                         if (_0x1fa4a5["ok"]) return _0x1fa4a5["arrayBuffer"](); throw "failed to load wasm binary file at '" + _0x3371a6 + "'";
                    })["catch"](_0x2e7a34))["then"](function(_0x1e2784) {
                         return WebAssembly["instantiate"](_0x1e2784, _0x2913de);
                    })["then"](function(_0x1c08c6) {
                        return _0x1c08c6;
                    })["then"](_0x6ed0c4, function(_0x2b6bb2) {
                         _0x16eb4b("failed to asynchronously prepare wasm: " + _0x2b6bb2), _0x340588(_0x2b6bb2);
                    });
                }
                var _0x2913de = {
                    "a": _0x2af6bb
                }; if (_0x5c26a5++, _0x469ddc["monitorRunDependencies"] && _0x469ddc["monitorRunDependencies"](_0x5c26a5), _0x469ddc["instantiateWasm"]) try {
                    var _0x5458ac = _0x469ddc["instantiateWasm"](_0x2913de, _0xfaba47); return _0x28c7b8(_0x5458ac);
                } catch (_0x2909c9) {
                    return _0x16eb4b("Module.instantiateWasm callback failed with error: " + _0x2909c9);
                }
                (_0x4c7796 || "function" != typeof WebAssembly["instantiateStreaming"] || _0x5e00fd() || "function" != typeof fetch ? _0x3e079f(_0x1a92f1): fetch(_0x3371a6, {
                    "credentials": "same-origin"
                })["then"](function(_0x5943fa) {
                    return WebAssembly["instantiateStreaming"](_0x5943fa, _0x2913de)["then"](_0x1a92f1, function(_0x420524) {
                         return _0x16eb4b("wasm streaming compile failed: " + _0x420524), _0x16eb4b("falling back to ArrayBuffer instantiation"), _0x3e079f(_0x1a92f1);
                    });
                }))["catch"](_0x1ec57c);
            }
            ()), _0x469ddc["___wasm_call_ctors"] = function() {
                 return(_0x469ddc["___wasm_call_ctors"] = _0x469ddc["asm"]["s"])["apply"](null, arguments);
            }, _0x469ddc["_main"] = function() {
                 return(_0x469ddc["_main"] = _0x469ddc["asm"]["t"])["apply"](null, arguments);
            }, _0x469ddc["_command"] = function() {
                 return(_0x469ddc["_command"] = _0x469ddc["asm"]["u"])["apply"](null, arguments);
            }, _0x469ddc["___errno_location"] = function() {
                 return(_0x329c0d = _0x469ddc["___errno_location"] = _0x469ddc["asm"]["v"])["apply"](null, arguments);
            }), _0x56ce71 = (_0x469ddc["_isSearching"] = function() {
                 return(_0x469ddc["_isSearching"] = _0x469ddc["asm"]["w"])["apply"](null, arguments);
            }, _0x469ddc["_free"] = function() {
                 return(_0x56ce71 = _0x469ddc["_free"] = _0x469ddc["asm"]["x"])["apply"](null, arguments);
            }), _0x4437f4 = _0x469ddc["_malloc"] = function() {
                 return(_0x4437f4 = _0x469ddc["_malloc"] = _0x469ddc["asm"]["z"])["apply"](null, arguments);
            }, _0xacc2be = _0x469ddc["stackSave"] = function() {
                 return(_0xacc2be = _0x469ddc["stackSave"] = _0x469ddc["asm"]["A"])["apply"](null, arguments);
            }, _0x50bdbc = _0x469ddc["stackRestore"] = function() {
                 return(_0x50bdbc = _0x469ddc["stackRestore"] = _0x469ddc["asm"]["B"])["apply"](null, arguments);
            }, _0x2be016 = _0x469ddc["stackAlloc"] = function() {
                 return(_0x2be016 = _0x469ddc["stackAlloc"] = _0x469ddc["asm"]["C"])["apply"](null, arguments);
            }, _0x1485ed = _0x469ddc["dynCall_vi"] = function() {
                 return(_0x1485ed = _0x469ddc["dynCall_vi"] = _0x469ddc["asm"]["D"])["apply"](null, arguments);
            }, _0x2a425c = _0x469ddc["dynCall_v"] = function() {
                 return(_0x2a425c = _0x469ddc["dynCall_v"] = _0x469ddc["asm"]["E"])["apply"](null, arguments);
            }; function _0x3aea94(_0x340df2) {
                 this["name"] = "ExitStatus", this["message"] = "Program terminated with exit(" + _0x340df2 + ")", this["status"] = _0x340df2;
            }
            function _0x14f94a(_0x3c1474) {
                 function _0x4c2ab3() {
                     if (!_0x8cbd10 && (_0x8cbd10 = !0x0, _0x469ddc["calledRun"] = !0x0, !_0x510e85)) {
                        if (_0x4f6f3a(_0x21553e), _0x4f6f3a(_0x259543), _0x34263e(_0x469ddc), _0x469ddc["onRuntimeInitialized"] && _0x469ddc["onRuntimeInitialized"](), _0x403c1a) {
                            var _0x31a461 = _0x3c1474, _0x3fd57a = _0x469ddc["_main"], _0x5e9764 = (_0x31a461 = _0x31a461 || [])["length"] + 0x1, _0x1271e0 = _0x2be016(0x4 * (_0x5e9764 + 0x1)); _0x5d6cbe[_0x1271e0 >> 0x2] = _0x102886(_0x25b1b7); for (var _0x1b1d76 = 0x1; _0x1b1d76 < _0x5e9764; _0x1b1d76++) _0x5d6cbe[(_0x1271e0 >> 0x2) + _0x1b1d76] = _0x102886(_0x31a461[_0x1b1d76 - 0x1]); _0x5d6cbe[(_0x1271e0 >> 0x2) + _0x5e9764] = 0x0; try {
                                _0x1d0a28(_0x3fd57a(_0x5e9764, _0x1271e0));
                            } catch (_0x4cc400) {
                                _0x58ae9a(_0x4cc400);
                            }
                        }
                        if (_0x469ddc["postRun"]) {
                            for ("function" == typeof _0x469ddc["postRun"] && (_0x469ddc["postRun"] = [_0x469ddc["postRun"]]); _0x469ddc["postRun"]["length"];) _0x31a461 = _0x469ddc["postRun"]["shift"](), _0x13bc79["unshift"](_0x31a461);
                        }
                        _0x4f6f3a(_0x13bc79);
                    }
                }
                if (_0x3c1474 = _0x3c1474 || _0x1e0852, !(0x0 < _0x5c26a5)) {
                    if (_0x469ddc["preRun"]) {
                        for ("function" == typeof _0x469ddc["preRun"] && (_0x469ddc["preRun"] = [_0x469ddc["preRun"]]); _0x469ddc["preRun"]["length"];) _0x52fea9 = void 0x0, _0x52fea9 = _0x469ddc["preRun"]["shift"](), _0xed92ac["unshift"](_0x52fea9);
                    }
                    _0x4f6f3a(_0xed92ac), 0x0 < _0x5c26a5 || (_0x469ddc["setStatus"] ? (_0x469ddc["setStatus"]("Running..."), setTimeout(function() {
                        setTimeout(function() {
                             _0x469ddc["setStatus"]("");
                        }, 0x1), _0x4c2ab3();
                    }, 0x1)): _0x4c2ab3());
                }
                var _0x52fea9;
            }
            function _0x1d0a28(_0x3924c2) {
                _0x4861b7 || 0x0 < _0x1c91f2 || (_0x27458e = !0x0), _0x4861b7 || 0x0 < _0x1c91f2 || (_0x469ddc["onExit"] && _0x469ddc["onExit"](_0x3924c2), _0x510e85 = !0x0), _0x1e4d8c(_0x3924c2, new _0x3aea94(_0x3924c2));
            }
            if (_0x469ddc["_asyncify_start_unwind"] = function() {
                 return(_0x469ddc["_asyncify_start_unwind"] = _0x469ddc["asm"]["F"])["apply"](null, arguments);
            }, _0x469ddc["_asyncify_stop_unwind"] = function() {
                 return(_0x469ddc["_asyncify_stop_unwind"] = _0x469ddc["asm"]["G"])["apply"](null, arguments);
            }, _0x469ddc["_asyncify_start_rewind"] = function() {
                 return(_0x469ddc["_asyncify_start_rewind"] = _0x469ddc["asm"]["H"])["apply"](null, arguments);
            }, _0x469ddc["_asyncify_stop_rewind"] = function() {
                 return(_0x469ddc["_asyncify_stop_rewind"] = _0x469ddc["asm"]["I"])["apply"](null, arguments);
            }, _0x469ddc["ccall"] = function(_0x22061f, _0x22ff40, _0x217575, _0x137b0e, _0x35c6ed) {
                 function _0x524883(_0x394292) {
                     return--_0x1c91f2, 0x0 !== _0x169991 && _0x50bdbc(_0x169991), "string" === _0x22ff40 ? _0x3da53f(_0x394292): "boolean" === _0x22ff40 ? !!_0x394292: _0x394292;
                }
                var _0x5153df = {
                    "string": function(_0x40f0ee) {
                        var _0x10cdd9, _0x29f912 = 0x0; return null != _0x40f0ee && 0x0 !== _0x40f0ee && (_0x10cdd9 = 0x1 + (_0x40f0ee["length"] << 0x2), _0x29f912 = _0x2be016(_0x10cdd9), _0x213478(_0x40f0ee, _0x56a77a, _0x29f912, _0x10cdd9)), _0x29f912;
                    }, "array": function(_0x712240) {
                        var _0x35f962 = _0x2be016(_0x712240["length"]); return _0x55042e["set"](_0x712240, _0x35f962), _0x35f962;
                    }
                }, _0x5bd7f7 = (_0x22061f = _0x469ddc["_" + _0x22061f], []), _0x169991 = 0x0; if (_0x137b0e) for (var _0x1a7fb0 = 0x0; _0x1a7fb0 < _0x137b0e["length"]; _0x1a7fb0++) {
                    var _0x27ddad = _0x5153df[_0x217575[_0x1a7fb0]]; _0x27ddad ? (0x0 === _0x169991 && (_0x169991 = _0xacc2be()), _0x5bd7f7[_0x1a7fb0] = _0x27ddad(_0x137b0e[_0x1a7fb0])): _0x5bd7f7[_0x1a7fb0] = _0x137b0e[_0x1a7fb0];
                }
                return _0x217575 = _0x591b4e, _0x137b0e = _0x22061f["apply"](null, _0x5bd7f7), _0x1c91f2 += 0x1, _0x35c6ed = _0x35c6ed && _0x35c6ed["async"], _0x591b4e != _0x217575 ? new Promise((_0x4927eb, _0x18b2cc) => {
                    _0x2bdbb6 = {
                        "resolve": _0x4927eb, "reject": _0x18b2cc
                    };
                })["then"](_0x524883): (_0x137b0e = _0x524883(_0x137b0e), _0x35c6ed ? Promise["resolve"](_0x137b0e): _0x137b0e);
            }, _0x23f8c5 = function _0x5667ff() {
                _0x8cbd10 || _0x14f94a(), _0x8cbd10 || (_0x23f8c5 = _0x5667ff);
            }, _0x469ddc["run"] = _0x14f94a, _0x469ddc["preInit"]) {
                for ("function" == typeof _0x469ddc["preInit"] && (_0x469ddc["preInit"] = [_0x469ddc["preInit"]]); 0x0 < _0x469ddc["preInit"]["length"];) _0x469ddc["preInit"]["pop"]()();
            }
            var _0x403c1a = !0x0; return _0x469ddc["noInitialRun"] && (_0x403c1a = !0x1), _0x14f94a(), _0x123f65["ready"];
        }
        var _0x5eb3dd; return _0x5eb3dd = "undefined" != typeof document && document["currentScript"] ? document["currentScript"]["src"]: void 0x0, "undefined" != typeof __filename && (_0x5eb3dd = _0x5eb3dd || __filename), ("object" == typeof exports && "object" == typeof module ? module["exports"] = _0x2c8f31: "function" == typeof define && define["amd"] ? define([], function() {
            return _0x2c8f31;
        }): "object" == typeof exports && (exports["Stockfish"] = _0x2c8f31), _0x2c8f31);
    }
    function _0x26a303(_0x207778) {
         if (_0x20f9a5["ccall"]("command", null, ["string"], [_0x207778], {
            "async": "undefined" != typeof IS_ASYNCIFY && /^go\b/["test"](_0x207778)
        }), "quit" === _0x207778) {
            try {
                _0x20f9a5["terminate"]();
            } catch (_0x207943) {
            }
            try {
                self["close"]();
            } catch (_0x5a19a5) {
            }
            try {
                process["exit"]();
            } catch (_0x55f59a) {
            }
        }
    }
    function _0x576de1() {
         for (; _0x26ab1a["length"] && (!_0x20f9a5["_isSearching"] || !_0x20f9a5["_isSearching"]());) _0x26a303(_0x26ab1a["shift"]());
    }
    function _0x3cf484(_0x2bb161) {
         "go" === (_0x2bb161 = _0x2bb161["trim"]())["substring"](0x0, 0x2) || "setoption" === _0x2bb161["substring"](0x0, 0x9) ? _0x26ab1a["push"](_0x2bb161): _0x26a303(_0x2bb161), _0x576de1();
    }
    function _0x4c9f58() {
         if (_0x20f9a5["_isReady"] && !_0x20f9a5["_isReady"]()) return setTimeout(_0x4c9f58, 0xa); var _0x5c0783; "undefined" == typeof IS_ASYNCIFY ? _0x20f9a5["onDoneSearching"] = _0x576de1: _0x20f9a5["onDoneSearching"] = function() {
            setTimeout(_0x576de1, 0x1);
        }, _0x20f9a5["processCommand"] = _0x3cf484, _0xb8b9f0["length"] && (_0x5c0783 = 0x0, function _0x4a2004() {
             for (var _0x1fe326; _0x5c0783 < _0xb8b9f0["length"];) {
                if ((_0x1fe326 = _0xb8b9f0[_0x5c0783++])["startsWith"]("sleep ")) return setTimeout(_0x4a2004, _0x1fe326["slice"](0x6)); _0x3cf484(_0x1fe326);
            }
        }
        ());
    }
    function _0x200cad(_0x569e44, _0x22c20d, _0x2f132a) {
        var _0x2f132a = _0x569e44 / ((Date["now"]() - _0x2f132a || 0x1) / 0x3e8), _0x1d9c47 = 0x0 < _0x2f132a && _0x569e44 < _0x22c20d ? (_0x22c20d - _0x569e44) / _0x2f132a: 0x0; return{
            "percent": _0x569e44 / _0x22c20d, "loaded": _0x569e44, "total": _0x22c20d, "speedBytesPerSec": _0x2f132a, "speedText": (_0x569e44 = _0x2f132a) < 0x400 ? Math["round"](_0x569e44) + " B/s": _0x569e44 < 0x100000 ? (_0x569e44 / 0x400)["toFixed"](0x1) + " KB/s": (_0x569e44 / 0x100000)["toFixed"](0x1) + " MB/s", "eta": _0x1d9c47, "etaText": !(_0x22c20d = _0x1d9c47) || _0x22c20d < 0x0 ? "": _0x22c20d < 0x3c ? Math["ceil"](_0x22c20d) + " sec": Math["round"](_0x22c20d / 0x3c) + " min"
        };
    }
    function _0x5c4337(_0x2c8108) {
        var _0x2174e1, _0x191e33; function _0x365217(_0x33552a, _0xe64686) {
             return fetch("chrome-extension://"["concat"](EXTENSION_ID, "/lib/stockfish19.wasm"))["then"](function(_0x1f05b8) {
                var _0x527fcb, _0x49947b, _0x4f9a8e, _0x27c227, _0xa91c4, _0x4dc97b = Date["now"](); if (_0x1f05b8["ok"]) return _0x527fcb = _0x4299dd, _0x49947b = 0x0, _0x4f9a8e = _0x1f05b8["body"]["getReader"](), _0x27c227 = new ReadableStream({
                    "start": function(_0x5a2d37) {
                        !function _0x4c2cac() {
                             _0x4f9a8e["read"]()["then"](function(_0x3dd4b8) {
                                var _0x43deb9 = _0x3dd4b8["done"], _0x3dd4b8 = _0x3dd4b8["value"]; _0x43deb9 ? (_0xe64686(_0x4dc97b, _0x527fcb, _0x527fcb), _0x5a2d37["close"]()): (_0x49947b += _0x3dd4b8["byteLength"], _0xe64686(_0x4dc97b, _0x49947b, _0x527fcb), _0x5a2d37["enqueue"](_0x3dd4b8), _0x4c2cac());
                            })["catch"](function _0x39e173(_0x352589) {
                                 _0x5a2d37["error"](_0x352589), _0x39e173(_0x352589);
                            });
                        }
                        ();
                    }
                }), _0xa91c4 = new Headers(_0x1f05b8["headers"]), new Response(_0x27c227, {
                    "status": _0x1f05b8["status"], "statusText": _0x1f05b8["statusText"], "headers": _0xa91c4
                }); throw new Error("HTTP " + _0x1f05b8["status"] + ": " + _0x1f05b8["statusText"]);
            });
        }
        function _0x3568ba() {
            return function(_0x354ad2, _0x35889d, _0x984226) {
                _0xe20054 && (_0x35889d = _0x200cad(_0x35889d, _0x984226, _0x354ad2), _0x191e33 = _0x35889d, _0x2174e1 = _0x2174e1 || setTimeout(function() {
                     _0x2174e1 = null, _0xe20054["postMessage"](_0x191e33), 0x1 <= _0x191e33["percent"] && (_0xe20054["close"](), _0xe20054 = null);
                }, 0x4));
            };
        }
        _0x20f9a5 = {
            "locateFile": function(_0x5d87d9) {
                 return - 0x1 < _0x5d87d9["indexOf"](".wasm") ? - 0x1 < _0x5d87d9["indexOf"](".wasm.map") ? _0x21aab3 + ".map": _0x2c8108 || _0x21aab3: self["location"]["origin"] + self["location"]["pathname"] + "#" + _0x21aab3 + ",worker";
            }, "listener": function(_0xd8af4c) {
                postMessage(_0xd8af4c);
            }, "instantiateWasm": function(_0x379ef6, _0xeb2120) {
                var _0x5375ee = _0x3568ba(); return _0x365217(_0x21aab3, _0x5375ee)["then"](function(_0x1f0bbe) {
                    return WebAssembly["instantiateStreaming"](_0x1f0bbe, _0x379ef6);
                })["then"](function(_0xc87208) {
                     return _0xeb2120(_0xc87208["instance"], _0xc87208["module"]), _0xc87208["instance"]["exports"];
                })["catch"](function(_0x46edc1) {
                     throw console["error"]("WASM streaming failed:", _0x46edc1), _0x46edc1;
                });
            }
        }, _0x4ee75f()(_0x20f9a5)["then"](_0x4c9f58)["catch"](function(_0xf9bdbc) {
            setTimeout(function() {
                throw _0xf9bdbc;
            }, 0x1);
        });
    }
    "undefined" != typeof self && "worker" === self["location"]["hash"]["split"](",")[0x1] || "undefined" != typeof global && "[object process]" === Object["prototype"]["toString"]["call"](global["process"]) && !require("worker_threads")["isMainThread"] || ("undefined" != typeof onmessage && ("undefined" == typeof window || void 0x0 === window["document"]) || "undefined" != typeof global && "[object process]" === Object["prototype"]["toString"]["call"](global["process"]) ? (_0x1e5ce0 = "undefined" != typeof global && "[object process]" === Object["prototype"]["toString"]["call"](global["process"]), _0x20f9a5 = {
    }, _0xb8b9f0 = [], _0x26ab1a = [], _0x1e5ce0 ? require["main"] === module ? (_0x1e5ce0 = require("path"), _0x21aab3 = _0x1e5ce0["join"](__dirname, _0x1e5ce0["basename"](__filename, _0x1e5ce0["extname"](__filename)) + ".wasm"), _0x20f9a5 = {
        "locateFile": function(_0x3708ef) {
             return - 0x1 < _0x3708ef["indexOf"](".wasm") ? - 0x1 < _0x3708ef["indexOf"](".wasm.map") ? _0x21aab3 + ".map": _0x21aab3: __filename;
        }, "listener": function(_0x564a35) {
             process["stdout"]["write"](_0x564a35 + "\n");
        }
    }, _0xb8b9f0 = process["argv"]["slice"](0x2), _0x4ee75f()(_0x20f9a5)["then"](_0x4c9f58), require("readline")["createInterface"]({
        "input": process["stdin"], "output": process["stdout"], "completer": function(_0x2f4e3d) {
            var _0x28ec3e = ["binc ", "btime ", "confidence ", "depth ", "infinite ", "mate ", "maxdepth ", "maxtime ", "mindepth ", "mintime ", "moves ", "movestogo ", "movetime ", "ponder ", "searchmoves ", "shallow ", "winc ", "wtime "]; function _0x29dd27(_0x468020) {
                 return 0x0 === _0x468020["toLowerCase"]()["indexOf"](_0x2f4e3d["toLowerCase"]());
            }
            var _0x4146a1 = ["compiler", "d", "eval", "flip", "go ", "isready", "ponderhit", "position fen ", "position startpos", "position startpos moves ", "quit", "setoption name Clear Hash value true", "setoption name Hash value ", "setoption name Minimum Thinking Time value ", "setoption name Move Overhead value ", "setoption name MultiPV value ", "setoption name Ponder value ", "setoption name Skill Level value ", "setoption name Slow Mover value ", "setoption name Threads value ", "setoption name UCI_Chess960 value false", "setoption name UCI_Chess960 value true", "setoption name UCI_LimitStrength value true", "setoption name UCI_LimitStrength value false", "setoption name UCI_Elo value ", "setoption name UCI_ShowWDL value true", "setoption name UCI_ShowWDL value false", "setoption name nodestime value ", "stop", "uci", "ucinewgame"]["filter"](_0x29dd27); return[_0x4146a1 = _0x4146a1["length"] ? _0x4146a1: (_0x2f4e3d = _0x2f4e3d["replace"](/^.*\s/, "")) ? _0x28ec3e["filter"](_0x29dd27): _0x28ec3e, _0x2f4e3d];
        }, "historySize": 0x64
    })["on"]("line", function(_0x2befe0) {
         _0x2befe0 && (_0x20f9a5["processCommand"] ? _0x20f9a5["processCommand"](_0x2befe0): _0xb8b9f0["push"](_0x2befe0), "quit" === _0x2befe0) && process["exit"]();
    })["on"]("close", function() {
         process["exit"]();
    })["setPrompt"]("")): module["exports"] = _0x4ee75f: (_0x1e5ce0 = self["location"]["hash"]["substr"](0x1)["split"](","), _0x21aab3 = decodeURIComponent(_0x1e5ce0[0x0] || location["origin"] + location["pathname"]["replace"](/\.js$/i, ".wasm")), _0x5c4337(), onmessage = onmessage || function(_0x56e6bc) {
         if ("setoption name CanOutputEngineDownloadProgress" === _0x56e6bc["data"]) postMessage("info WillOutputEngineDownloadProgress"); else {
            if (_0x56e6bc["data"]["progressPort"]) _0xe20054 = _0x56e6bc["data"]["progressPort"]; else {
                if (_0x20f9a5["processCommand"] ? _0x20f9a5["processCommand"](_0x56e6bc["data"]): _0xb8b9f0["push"](_0x56e6bc["data"]), "quit" === _0x56e6bc["data"]) try {
                    self["close"]();
                } catch (_0x238f78) {
                }
            }
        }
    })): "object" == typeof document && document["currentScript"] ? document["currentScript"]["_exports"] = _0x4ee75f(): _0x4ee75f());
}
());
