


const TAG_TOK = "[Maia3-Tokenizer]",
PIECE_MAP = {
    "p": 0x1,
    "n": 0x2,
    "b": 0x3,
    "r": 0x4,
    "q": 0x5,
    "k": 0x6
};
function mirrorSquare(square) {
    return square[0x0] + (0x9 - parseInt(square[0x1]));
}
function mirrorMove(move) {
    const promotionSuffix = move["length"] > 0x4 ? move["slice"](0x4): "";
    return mirrorSquare(move["slice"](0x0, 0x2)) + mirrorSquare(move["slice"](0x2, 0x4)) + promotionSuffix;
}
function tokenizeBoard(fen) {
    const boardTokens = new Float32Array(0x40 * 0xc), fenFields = fen["split"](" "), activeColor = fenFields[0x1], ranks = fenFields[0x0]["split"]("/");
    ranks["length"] !== 0x8 && console["error"](""["concat"](TAG_TOK, " HATA: FEN rank sayısı yanlış: ")["concat"](ranks["length"], ", FEN: ")["concat"](fen));
    const orderedRanks = activeColor === "w" ? ranks: [...ranks]["reverse"]();
    for (let rankIndex = 0x0; rankIndex < 0x8; rankIndex++) {
        const rank = orderedRanks[0x7 - rankIndex];
        let fileIndex = 0x0;
        for (const piece of rank) {
            if (piece >= "1" && piece <= "8") fileIndex += parseInt(piece);
            else {
                fileIndex >= 0x8 && console["error"](""["concat"](TAG_TOK, " HATA: fileIdx sınır dışı: ")["concat"](fileIndex, ", rank: ")["concat"](rank));
                const squareIndex = rankIndex * 0x8 + fileIndex,
                isWhitePiece = piece === piece["toUpperCase"](),
                isCurrentPlayerPiece = activeColor === "w" ? isWhitePiece: !isWhitePiece,
                pieceType = PIECE_MAP[piece["toLowerCase"]()];
                !pieceType && console["error"](""["concat"](TAG_TOK, " HATA: Tanınmayan taş karakteri: '")["concat"](piece, "'"));
                const pieceChannel = isCurrentPlayerPiece ? pieceType - 0x1: pieceType + 0x5;
                boardTokens[squareIndex * 0xc + pieceChannel] = 0x1,
                fileIndex++;
            }
        }
    }
    return boardTokens;
}
function getHistoricalTokens(boardHistory, options) {
    const historyLength = options["history"], channelsPerSquare = historyLength * 0xc + 0x1;
    boardHistory["length"] === 0x0 && console["error"](""["concat"](TAG_TOK, " HATA: history boş!"));
    boardHistory[0x0]["length"] !== 0x300 && console["error"](""["concat"](TAG_TOK, " HATA: history[0] boyutu yanlış: ")["concat"](boardHistory[0x0]["length"], ", beklenen: 768"));
    const historicalTokens = new Float32Array(0x40 * channelsPerSquare),
    paddedHistory = [];
    while (paddedHistory["length"] < historyLength) paddedHistory["push"](boardHistory[0x0]);
    for (const board of boardHistory) paddedHistory["push"](board);
    const recentHistory = paddedHistory["slice"](paddedHistory["length"] - historyLength);
    for (let squareIndex = 0x0; squareIndex < 0x40; squareIndex++) {
        for (let historyIndex = 0x0; historyIndex < historyLength; historyIndex++) {
            const historicalBoard = recentHistory[historyIndex];
            for (let channelIndex = 0x0; channelIndex < 0xc; channelIndex++) {
                historicalTokens[squareIndex * channelsPerSquare + historyIndex * 0xc + channelIndex] = historicalBoard[squareIndex * 0xc + channelIndex];
            }
        }
        historicalTokens[squareIndex * channelsPerSquare + historyLength * 0xc] = 0x0;
    }
    return historicalTokens;
}
function getLegalMovesMask(fen, allMovesDict, sideToMove) {
    const legalMoveMask = new Uint8Array(0x1100);
    let chessGame;
    try {
        chessGame = new Chess(fen);
    } catch (error) {
        return console["error"](""["concat"](TAG_TOK, " HATA: Chess(fen) başarısız →"), error["message"], "| FEN:", fen),
        legalMoveMask;
    }
    const legalMoves = chessGame["moves"]({
        "verbose": !![]
    });
    let missingMoveCount = 0x0;
    for (const legalMove of legalMoves) {
        let moveUci = legalMove["from"] + legalMove["to"];
        if (legalMove["promotion"]) moveUci += legalMove["promotion"];
        const originalMove = moveUci;
        if (sideToMove === "b") moveUci = mirrorMove(moveUci);
        const moveIndex = allMovesDict[moveUci];
        moveIndex !== undefined ? legalMoveMask[moveIndex] = 0x1: (missingMoveCount++, missingMoveCount <= 0x5 && console["warn"](""["concat"](TAG_TOK, " UYARI: Hamle all_moves'da bulunamadı | orijinal: ")["concat"](originalMove, " | mirror: ")["concat"](moveUci)));
    }
    missingMoveCount > 0x0 && console["warn"](""["concat"](TAG_TOK, " Toplam bulunamayan hamle: ")["concat"](missingMoveCount, "/")["concat"](legalMoves["length"]));
    const legalMoveCount = legalMoveMask["filter"](Boolean)["length"];
    return legalMoveMask;
}
function indexToUci(moveIndex, allMoves, sideToMove) {
    
    if (moveIndex < 0x0 || moveIndex >= allMoves["length"]) return console["error"](""["concat"](TAG_TOK, " HATA: indexToUci idx sınır dışı: ")["concat"](moveIndex)),
    "0000";
    let uciMove = allMoves[moveIndex];
    if (sideToMove === "b") uciMove = mirrorMove(uciMove);
    return uciMove;
}
