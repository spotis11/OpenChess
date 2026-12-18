"use strict";

var e = {
},
t = "object" == typeof process && "object" == typeof process["versions"] && "string" == typeof process["versions"]["node"];

if (t) {
    var r = require("worker_threads"),
    a = r["parentPort"];
    a["on"]("message", _0x21895 => onmessage({
        "data": _0x21895
    }));
    var o = require("fs");
    Object["assign"](global, {
        "self": global, "require": require, "Module": e, "location": {
            "href": __filename
        }, "Worker": r["Worker"], "importScripts": function(_0xc8de6) {
             (0x0, eval)(o["readFileSync"](_0xc8de6, "utf8"));
        }, "postMessage": function(_0xed5df6) {
            a["postMessage"](_0xed5df6);
        }, "performance": global["performance"] || {
            "now": function() {
                 return Date["now"]();
            }
        }
    });
}

var s = !0x1,
n = [],
i = function() {
    var _0x3192c9 = Array["prototype"]["slice"]["call"](arguments)["join"](" ");
    t ? o["writeSync"](0x2, _0x3192c9 + "\n"): console["error"](_0x3192c9);
};
self["alert"] = function() {
    var _0x4cefa9 = Array["prototype"]["slice"]["call"](arguments)["join"](" ");
    postMessage({
        "cmd": "alert", "text": _0x4cefa9, "threadId": e["_pthread_self"]()
    });
},
e["instantiateWasm"] = (_0x40f2f7, _0x1412d7) => {
    var _0x2f0986 = new WebAssembly[("Instance")](e["wasmModule"], _0x40f2f7);
    return _0x1412d7(_0x2f0986),
    e["wasmModule"] = null,
    _0x2f0986["exports"];
},
self["onunhandledrejection"] = _0x28d46b => {
    
    throw _0x28d46b["reason"] ?? _0x28d46b;
},
self["onmessage"] = _0x43be86 => {
    
    try {
        if ("load" === _0x43be86["data"]["cmd"]) {
            if (e["wasmModule"] = _0x43be86["data"]["wasmModule"], e["wasmMemory"] = _0x43be86["data"]["wasmMemory"], e["buffer"] = e["wasmMemory"]["buffer"], e["ENVIRONMENT_IS_PTHREAD"] = !0x0, "string" == typeof _0x43be86["data"]["urlOrBlob"]) importScripts(_0x43be86["data"]["urlOrBlob"]);
            else {
                var _0xf664d8 = URL["createObjectURL"](_0x43be86["data"]["urlOrBlob"]);
                importScripts(_0xf664d8),
                URL["revokeObjectURL"](_0xf664d8);
            }
            ortWasmThreaded(e)["then"](function(_0x40ec50) {
                e = _0x40ec50;
            });
        } else {
            if ("run" === _0x43be86["data"]["cmd"]) {
                e["__performance_now_clock_drift"] = performance["now"]() - _0x43be86["data"]["time"],
                e["__emscripten_thread_init"](_0x43be86["data"]["pthread_ptr"], 0x0, 0x0, 0x1),
                e["establishStackSpace"](),
                e["PThread"]["receiveObjectTransfer"](_0x43be86["data"]),
                e["PThread"]["threadInitTLS"](),
                s || (n["forEach"](_0x57e50a => {
                     e["executeNotifiedProxyingQueue"](_0x57e50a);
                }), n = [], s = !0x0);
                try {
                    e["invokeEntryPoint"](_0x43be86["data"]["start_routine"], _0x43be86["data"]["arg"]);
                } catch (_0x2a3650) {
                    if ("unwind" != _0x2a3650) {
                        if (!(_0x2a3650 instanceof e["ExitStatus"])) throw _0x2a3650;
                        e["keepRuntimeAlive"]() || e["__emscripten_thread_exit"](_0x2a3650["status"]);
                    }
                }
            } else "cancel" === _0x43be86["data"]["cmd"] ? e["_pthread_self"]() && e["__emscripten_thread_exit"]( - 0x1): "setimmediate" === _0x43be86["data"]["target"] || ("processProxyingQueue" === _0x43be86["data"]["cmd"] ? s ? e["executeNotifiedProxyingQueue"](_0x43be86["data"]["queue"]): n["push"](_0x43be86["data"]["queue"]): (i("worker.js received unknown command " + _0x43be86["data"]["cmd"]), i(_0x43be86["data"])));
        }
    } catch (_0x47a828) {
        throw i("worker.js onmessage() captured an uncaught exception: " + _0x47a828),
        _0x47a828 && _0x47a828["stack"] && i(_0x47a828["stack"]),
        e["__emscripten_thread_crashed"] && e["__emscripten_thread_crashed"](),
        _0x47a828;
    }
};
