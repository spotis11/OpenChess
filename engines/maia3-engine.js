


const TAG = "[Maia3]";
let session = null,
allMoves = null,
allMovesDict = null;
try {
    ort["env"]["wasm"]["wasmPaths"] = chrome["runtime"]["getURL"]("lib/ort");
} catch (error) {
    console["error"](""["concat"](TAG, " HATA: ort.env.wasm.wasmPaths ayarlanamadı →"), error["message"]);
}
async function initEngine() {
    
    if (session) return;
    const modelUrl = chrome["runtime"]["getURL"]("lib/maia3/maia3-5m.onnx"),
    movesUrl = chrome["runtime"]["getURL"]("lib/maia3/all_moves.json");
    let modelBuffer,
    allMovesData;
    try {
        [modelBuffer,
        allMovesData] = await Promise["all"]([fetch(modelUrl)["then"](modelResponse => {
             if (!modelResponse["ok"]) throw new Error("model fetch HTTP "["concat"](modelResponse["status"])); return modelResponse["arrayBuffer"]();
        }), fetch(movesUrl)["then"](movesResponse => {
             if (!movesResponse["ok"]) throw new Error("all_moves fetch HTTP "["concat"](movesResponse["status"])); return movesResponse["json"]();
        })]);
    } catch (error) {
        console["error"](""["concat"](TAG, " HATA: dosya fetch başarısız →"), error["message"]);
        throw error;
    }
    allMoves = allMovesData,
    allMovesDict = {
    },
    allMoves["forEach"]((move, index) => allMovesDict[move] = index);
    try {
        session = await ort["InferenceSession"]["create"](modelBuffer, {
            "executionProviders": ["wasm"], "graphOptimizationLevel": "all"
        });
    } catch (error) {
        console["error"](""["concat"](TAG, " HATA: ONNX session oluşturulamadı →"), error["message"]);
        throw error;
    }
}
async function getBestMove(fen, selfElo = 0x5dc, opponentElo = 0x5dc, topMoveCount = 0x5) {
    
    try {
        await initEngine();
    } catch (error) {
        console["error"](""["concat"](TAG, " HATA: initEngine başarısız →"), error["message"]);
        throw error;
    }
    const sideToMove = fen["split"](" ")[0x1];
    let boardTokens,
    modelTokens;
    try {
        boardTokens = tokenizeBoard(fen),
        modelTokens = getHistoricalTokens([boardTokens], {
            "history": 0x8, "include_time_info": ![]
        });
    } catch (error) {
        console["error"](""["concat"](TAG, " HATA: tokenizasyon başarısız →"), error["message"]);
        throw error;
    }
    let inferenceResult;
    try {
        const tokensTensor = new ort[("Tensor")]("float32", modelTokens, [0x1, 0x40, 0x61]),
        selfEloTensor = new ort[("Tensor")]("int64", BigInt64Array["from"]([BigInt(selfElo)]), [0x1]),
        opponentEloTensor = new ort[("Tensor")]("int64", BigInt64Array["from"]([BigInt(opponentElo)]), [0x1]);
        inferenceResult = await session["run"]({
            "tokens": tokensTensor, "self_elo": selfEloTensor, "oppo_elo": opponentEloTensor
        });
    } catch (error) {
        console["error"](""["concat"](TAG, " HATA: inference başarısız →"), error["message"]);
        throw error;
    }
    const moveLogits = inferenceResult["logits_move"]["data"];
    let legalMoveMask;
    try {
        legalMoveMask = getLegalMovesMask(fen, allMovesDict, sideToMove);
        const legalMoveCount = legalMoveMask["filter"](Boolean)["length"];
        legalMoveCount === 0x0 && console["error"](""["concat"](TAG, " HATA: Legal hamle yok! FEN geçersiz olabilir"));
    } catch (error) {
        console["error"](""["concat"](TAG, " HATA: getLegalMovesMask başarısız →"), error["message"]);
        throw error;
    }
    const maskedLogits = new Float32Array(0x1100);
    for (let logitIndex = 0x0; logitIndex < 0x1100; logitIndex++) {
        maskedLogits[logitIndex] = legalMoveMask[logitIndex] ? moveLogits[logitIndex]: - Infinity;
    }
    const finiteLogits = maskedLogits["filter"](isFiniteLogit => isFinite(isFiniteLogit));
    if (finiteLogits["length"] === 0x0) {
        console["error"](""["concat"](TAG, " HATA: Tüm logitler -Infinity! Mask tamamen boş olabilir"));
        throw new Error("Tüm logitler masked, legal hamle üretilemedi");
    }
    const maxLogit = Math["max"](...finiteLogits);
    let probabilityTotal = 0x0;
    const moveProbabilities = new Float32Array(0x1100);
    for (let probabilityIndex = 0x0; probabilityIndex < 0x1100; probabilityIndex++) {
        legalMoveMask[probabilityIndex] && (moveProbabilities[probabilityIndex] = Math["exp"](maskedLogits[probabilityIndex] - maxLogit), probabilityTotal += moveProbabilities[probabilityIndex]);
    }
    for (let normalizeIndex = 0x0; normalizeIndex < 0x1100; normalizeIndex++) moveProbabilities[normalizeIndex] /= probabilityTotal;
    const legalMoveCandidates = [];
    for (let candidateIndex = 0x0; candidateIndex < 0x1100; candidateIndex++) {
        if (legalMoveMask[candidateIndex]) legalMoveCandidates["push"]({
            "idx": candidateIndex, "prob": moveProbabilities[candidateIndex]
        });
    }
    legalMoveCandidates["sort"]((leftCandidate, rightCandidate) => rightCandidate["prob"] - leftCandidate["prob"]);
    const topCandidates = legalMoveCandidates["slice"](0x0, topMoveCount),
    rankedMoveResults = topCandidates["map"](({
        idx: moveIndex, prob: moveProbability
    }) => ({
        "move": indexToUci(moveIndex, allMoves, sideToMove), "prob": Math["round"](moveProbability * 0x3e8) / 0x3e8
    })),
    bestMove = rankedMoveResults[0x0]?.["move"] ?? "0000";
    return{
        "bestmove": bestMove,
        "topMoves": rankedMoveResults
    };
}
