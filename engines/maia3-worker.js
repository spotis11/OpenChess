
const TAG = "[Maia3-Worker]";
let session = null;
self["onmessage"] = async event => {
    const message = event["data"];
    if (message["type"] === "init") {
        await handleInit(message);
        return;
    }
    if (message["type"] === "inference") {
        await handleInference(message);
        return;
    }
    console["warn"](""["concat"](TAG, " Bilinmeyen mesaj tipi:"), message["type"]);
};
async function handleInit({
    modelUrl: modelUrl, ortBaseUrl: ortBaseUrl, ortRuntimeUrl: ortRuntimeUrl
}) {
    
    try {
        self["postMessage"]({
            "type": "status", "status": "loading", "progress": 0x0
        }),
        importScripts(ortRuntimeUrl),
        ort["env"]["wasm"]["wasmPaths"] = ortBaseUrl,
        self["postMessage"]({
            "type": "status", "status": "loading", "progress": 0x1e
        });
        const modelResponse = await fetch(modelUrl);
        if (!modelResponse["ok"]) throw new Error("Model fetch HTTP "["concat"](modelResponse["status"]));
        const modelBuffer = await modelResponse["arrayBuffer"]();
        self["postMessage"]({
            "type": "status", "status": "loading", "progress": 0x46
        }),
        session = await ort["InferenceSession"]["create"](modelBuffer, {
            "executionProviders": ["wasm"], "graphOptimizationLevel": "all"
        }),
        self["postMessage"]({
            "type": "status", "status": "ready"
        });
    } catch (error) {
        console["error"](""["concat"](TAG, " init HATA:"), error["message"]),
        self["postMessage"]({
            "type": "error", "id": null, "message": error["message"]
        });
    }
}


async function handleInference({
    id: requestId, tokens: tokenData, eloSelfs: selfEloValues, eloOppos: opponentEloValues, batchSize: batchSize
}) {
    
    if (!session) {
        console["error"](""["concat"](TAG, " inference çağrıldı ama session yok! id: ")["concat"](requestId)),
        self["postMessage"]({
            "type": "error", "id": requestId, "message": "Session hazır değil"
        });
        return;
    }
    try {
        const actualBatchSize = batchSize ?? 0x1,
        tokenArray = new Float32Array(tokenData),
        tokensTensor = new ort[("Tensor")]("float32", tokenArray, [actualBatchSize, 0x40, 0x61]),
        selfEloTensor = new ort[("Tensor")]("int64", BigInt64Array["from"](selfEloValues["map"](BigInt)), [actualBatchSize]),
        opponentEloTensor = new ort[("Tensor")]("int64", BigInt64Array["from"](opponentEloValues["map"](BigInt)), [actualBatchSize]),
        inferenceResult = await session["run"]({
            "tokens": tokensTensor, "self_elo": selfEloTensor, "oppo_elo": opponentEloTensor
        }),
        moveLogits = new Float32Array(inferenceResult["logits_move"]["data"]),
        logitsBuffer = moveLogits["buffer"]["slice"](0x0);
        self["postMessage"]({
            "type": "inference-result", "id": requestId, "logitsMove": logitsBuffer
        }, [logitsBuffer]);
    } catch (error) {
        console["error"](""["concat"](TAG, " inference HATA id:")["concat"](requestId, ":"), error["message"]),
        self["postMessage"]({
            "type": "error", "id": requestId, "message": error["message"]
        });
    }
}
