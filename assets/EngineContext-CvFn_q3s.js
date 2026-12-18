const localVar0001 = localVar0002;
(function (localVar0003, localVar0004) {
    const localVar0005 = localVar0002, localVar0006 = localVar0003();
    while (!![]) {
        try {
            const localVar0007 = -parseInt(localVar0005(0x52c)) / 0x1 * (parseInt(localVar0005(0x408)) / 0x2) + -parseInt(localVar0005(0x537)) / 0x3 + -parseInt(localVar0005(0x2f3)) / 0x4 + parseInt(localVar0005(0x1ca)) / 0x5 * (-parseInt(localVar0005(0x55f)) / 0x6) + -parseInt(localVar0005(0x4f9)) / 0x7 + -parseInt(localVar0005(0x549)) / 0x8 * (parseInt(localVar0005(0x392)) / 0x9) + parseInt(localVar0005(0x405)) / 0xa;
            if (localVar0007 === localVar0004)
                break;
            else
                localVar0006['push'](localVar0006['shift']());
        }
        catch (localVar0008) {
            localVar0006['push'](localVar0006['shift']());
        }
    }
}(localVar0009, 0x89442));
import { a as localVar0010 } from './rolldown-runtime-CSytR4sT.js';
import { a as localVar0011, i as localVar0012, n as localVar0013 } from './vendor-motion-D-dcs_9n.js';
import { d as localVar0014, t as localVar0015 } from './vendor-react-BIwrJNxz.js';
import { t as localVar0016 } from './useAuth-GRNrT3ca.js';
import { a as localVar0017, d as localVar0018, i as localVar0019, o as localVar0020, s as localVar0021 } from './premiumService-C4ySviv8.js';
import { a as localVar0022 } from './upgradePromptContext-DRwZEGJo.js';
import { t as localVar0023 } from './vendor-chess-BfOu8xSu.js';
import { t as localVar0024 } from './platform-DUb4vV9-.js';
var A = localVar0010(localVar0011(), 0x1);
function ae(localVar0025, localVar0026, localVar0027) { return localVar0025 < localVar0026 ? localVar0026 : localVar0025 > localVar0027 ? localVar0027 : localVar0025; }
function Lt(localVar0028, localVar0029) { const localVar0030 = localVar0002; return localVar0029 === 'w' ? localVar0028 : { 'type': localVar0028["type"], 'value': -localVar0028["value"] }; }
function ro(localVar0031) { const localVar0032 = localVar0002, localVar0033 = ae(localVar0031, -0x3e8, 0x3e8); return 0x32 + 0x32 * (0x2 / (0x1 + Math["exp"](-0.00368208 * localVar0033)) - 0x1); }
function no(localVar0034) { return localVar0034 > 0x0 ? 0x64 : 0x0; }
function Bt(localVar0035) { const localVar0036 = localVar0002; return localVar0035["type"] === "mate" ? no(localVar0035["moves"] ?? localVar0035["value"] ?? 0x0) : ro(localVar0035['value'] ?? 0x0); }
function ot(localVar0037) {
    const localVar0038 = localVar0002;
    if (localVar0037["type"] === "mate")
        return no(localVar0037["moves"] ?? localVar0037["value"] ?? 0x0);
    const localVar0039 = Math["round"](ro(localVar0037['value'] ?? 0x0));
    return Math['max'](0x1, Math["min"](0x63, localVar0039));
}
function Ko(localVar0040) {
    const localVar0041 = localVar0002;
    if (localVar0040["length"] <= 0x1)
        return 0.5;
    const localVar0042 = localVar0040["reduce"]((localVar0043, localVar0044) => localVar0043 + localVar0044, 0x0) / localVar0040['length'], localVar0045 = localVar0040['reduce']((localVar0046, localVar0047) => localVar0046 + Math["pow"](localVar0047 - localVar0042, 0x2), 0x0) / localVar0040['length'];
    return Math["sqrt"](localVar0045);
}
function Ho(localVar0048, localVar0049) {
    const localVar0050 = localVar0002;
    if (localVar0048["length"] === 0x0)
        return 0x0;
    let localVar0051 = 0x0, localVar0052 = 0x0;
    for (let localVar0053 = 0x0; localVar0053 < localVar0048["length"]; localVar0053++) {
        const localVar0054 = localVar0049[localVar0053] ?? 0x1;
        localVar0051 += localVar0048[localVar0053] * localVar0054, localVar0052 += localVar0054;
    }
    return localVar0052 > 0x0 ? localVar0051 / localVar0052 : 0x0;
}
function Qo(localVar0055, localVar0056 = 0xa) {
    const localVar0057 = localVar0002;
    if (localVar0055["length"] === 0x0)
        return 0x0;
    let localVar0058 = 0x0;
    for (const localVar0059 of localVar0055)
        localVar0058 += 0x1 / Math["max"](localVar0059, localVar0056);
    return localVar0055["length"] / localVar0058;
}
function io(localVar0060) {
    const localVar0061 = localVar0002, localVar0062 = Math['max'](0x0, localVar0060);
    if (localVar0062 <= 0.001)
        return 0x64;
    const localVar0063 = 103.1668100711649 * Math["exp"](-0.04354415386753951 * localVar0062) - 3.166924740191411;
    return ae(Math["round"](localVar0063 * 0xa) / 0xa, 0x0, 0x64);
}
function Xo(localVar0064) {
    const localVar0065 = localVar0002;
    if (localVar0064["length"] <= 0x1)
        return [0x1];
    const localVar0066 = ae(Math["ceil"](localVar0064["length"] / 0xa), 0x2, 0x8), localVar0067 = Math['round'](localVar0066 / 0x2), localVar0068 = [];
    for (let localVar0069 = 0x1; localVar0069 < localVar0064["length"]; localVar0069++) {
        const localVar0070 = Math["max"](0x0, localVar0069 - localVar0067), localVar0071 = Math['min'](localVar0064["length"], localVar0069 + localVar0067), localVar0072 = Ko(localVar0064["slice"](localVar0070, localVar0071));
        localVar0068["push"](ae(localVar0072, 0.5, 0xc));
    }
    return localVar0068;
}
function Yo(localVar0073) {
    const localVar0074 = localVar0002;
    if (localVar0073["length"] < 0x2)
        return { 'white': 0x0, 'black': 0x0 };
    const localVar0075 = [];
    for (let localVar0076 = 0x1; localVar0076 < localVar0073["length"]; localVar0076++) {
        const localVar0077 = localVar0073[localVar0076 - 0x1], localVar0078 = localVar0073[localVar0076], localVar0079 = (localVar0076 - 0x1) % 0x2 === 0x0 ? Math["max"](0x0, localVar0077 - localVar0078) : Math["max"](0x0, localVar0078 - localVar0077);
        localVar0075['push'](io(localVar0079));
    }
    const localVar0080 = Xo(localVar0073), localVar0081 = localVar0082 => {
        const localVar0083 = localVar0074, localVar0084 = [], localVar0085 = [];
        for (let localVar0086 = 0x0; localVar0086 < localVar0075["length"]; localVar0086++)
            localVar0086 % 0x2 === localVar0082 && (localVar0084['push'](localVar0075[localVar0086]), localVar0085['push'](localVar0080[localVar0086] ?? 0x1));
        if (localVar0084["length"] === 0x0)
            return 0x0;
        const localVar0087 = (Ho(localVar0084, localVar0085) + Qo(localVar0084, 0xa)) / 0x2;
        return ae(Math["round"](localVar0087 * 0xa) / 0xa, 0x0, 0x64);
    };
    return { 'white': localVar0081(0x0), 'black': localVar0081(0x1) };
}
function Nt(localVar0088) { const localVar0089 = localVar0002; return localVar0088["type"] === "mate" ? localVar0088["value"] > 0x0 ? 0x3e8 : -0x3e8 : ae(localVar0088["value"], -0x3e8, 0x3e8); }
function Zo(localVar0090) {
    const localVar0091 = localVar0002;
    if (localVar0090["length"] < 0x2)
        return { 'whiteAcpl': 0x0, 'blackAcpl': 0x0 };
    let localVar0092 = 0x0, localVar0093 = 0x0, localVar0094 = 0x0, localVar0095 = 0x0;
    for (let localVar0096 = 0x1; localVar0096 < localVar0090["length"]; localVar0096++) {
        const localVar0097 = Nt(localVar0090[localVar0096 - 0x1]), localVar0098 = Nt(localVar0090[localVar0096]);
        if ((localVar0096 - 0x1) % 0x2 === 0x0) {
            const localVar0099 = localVar0098 > localVar0097 ? 0x0 : Math['min'](localVar0097 - localVar0098, 0x3e8);
            localVar0092 += localVar0099, localVar0093++;
        }
        else {
            const localVar0100 = localVar0098 < localVar0097 ? 0x0 : Math['min'](localVar0098 - localVar0097, 0x3e8);
            localVar0094 += localVar0100, localVar0095++;
        }
    }
    return { 'whiteAcpl': localVar0093 > 0x0 ? Math['round'](localVar0092 / localVar0093 * 0xa) / 0xa : 0x0, 'blackAcpl': localVar0095 > 0x0 ? Math["round"](localVar0094 / localVar0095 * 0xa) / 0xa : 0x0 };
}
function Jo(localVar0101) { const localVar0102 = localVar0002, localVar0103 = 0xc1c * Math["exp"](-0.01 * Math["max"](0x0, localVar0101)); return ae(Math['round'](localVar0103), 0x258, 0xc4e); }
function er(localVar0104) { const localVar0105 = localVar0002, localVar0106 = ae(localVar0104, 0x258, 0xc1c); return -0x64 * Math["log"](localVar0106 / 0xc1c); }
function zt(localVar0107, localVar0108) {
    const localVar0109 = localVar0002, localVar0110 = Jo(localVar0107);
    if (!localVar0108 || localVar0108 <= 0x0)
        return localVar0110;
    const localVar0111 = localVar0107 - er(localVar0108);
    if (Math["abs"](localVar0111) < 0.5)
        return localVar0108;
    let localVar0112;
    localVar0111 > 0x0 ? localVar0112 = localVar0108 * Math["exp"](-0.005 * localVar0111) : localVar0112 = localVar0108 / Math["exp"](-0.005 * -localVar0111);
    const localVar0113 = 0.6 * localVar0112 + 0.4 * localVar0110;
    return ae(Math['round'](localVar0113), 0x258, 0xc4e);
}
function tr(localVar0114, localVar0115, localVar0116) { const { whiteAcpl: localVar0117, blackAcpl: localVar0118 } = Zo(localVar0114); return { 'whiteElo': zt(localVar0117, localVar0115), 'blackElo': zt(localVar0118, localVar0116), 'whiteAcpl': localVar0117, 'blackAcpl': localVar0118 }; }
var $ = { 'brilliant': "#26c2a3", 'great': "#5c8bb0", 'best': "#81b64c", 'excellent': '#81b64c', 'good': "#95b776", 'book': '#d5a47d', 'forced': "#96af8b", 'inaccuracy': "#f7c631", 'mistake': "#ffa459", 'blunder': "#fa412d", 'miss': "#ff7769" }, Z = { 'brilliant': "BRILLIANT", 'great': "GREAT", 'best': "BEST", 'excellent': 'EXCELLENT', 'good': "GOOD", 'book': "BOOK", 'forced': "FORCED", 'inaccuracy': 'INACCURACY', 'mistake': "MISTAKE", 'blunder': "BLUNDER", 'miss': "MISSED WIN" }, or = { 'p': 0x1, 'n': 0x3, 'b': 0x3, 'r': 0x5, 'q': 0x9, 'k': 0x0 };
function Ot(localVar0119) {
    const localVar0120 = localVar0001;
    try {
        return new localVar0023(localVar0119)["board"]()["flat"]()["reduce"]((localVar0121, localVar0122) => {
            const localVar0123 = localVar0120;
            if (!localVar0122)
                return localVar0121;
            const localVar0124 = or[localVar0122["type"]] ?? 0x0;
            return localVar0122["color"] === 'w' ? localVar0121 + localVar0124 : localVar0121 - localVar0124;
        }, 0x0);
    }
    catch {
        return 0x0;
    }
}
function rt(localVar0125) { const localVar0126 = localVar0001; return { 'from': localVar0125["slice"](0x0, 0x2), 'to': localVar0125["slice"](0x2, 0x4), 'promotion': localVar0125['slice'](0x4, 0x5) || void 0x0 }; }
function rr(localVar0127, localVar0128, localVar0129) {
    try {
        const localVar0130 = rt(localVar0128), localVar0131 = rt(localVar0129);
        if (localVar0130['to'] === localVar0131['to']) {
            const localVar0132 = new localVar0023(localVar0127)['move'](localVar0130);
            if (localVar0132 && localVar0132['captured'])
                return !0x0;
        }
        return !0x1;
    }
    catch {
        return !0x1;
    }
}
function nr(localVar0133, localVar0134, localVar0135) {
    const localVar0136 = localVar0001;
    try {
        const localVar0137 = new localVar0023(localVar0133), localVar0138 = localVar0137['turn'](), localVar0139 = Ot(localVar0133), localVar0140 = [localVar0134, ...localVar0135["slice"](0x0, 0x5)];
        let localVar0141 = 0x0;
        for (const localVar0142 of localVar0140)
            try {
                localVar0137["move"](rt(localVar0142))["captured"] && localVar0141++;
            }
            catch {
                break;
            }
        if (localVar0141 === 0x0)
            return !0x1;
        const localVar0143 = Ot(localVar0137["fen"]()) - localVar0139;
        return (localVar0138 === 'w' ? localVar0143 : -localVar0143) <= -0x2;
    }
    catch {
        return !0x1;
    }
}
function ir(localVar0144) {
    const localVar0145 = localVar0001, { fenBefore: localVar0146, fenAfter: localVar0147, playedUci: localVar0148, bestUci: localVar0149, pvLines: localVar0150 = [], prevWhiteWinPercent: localVar0151, currWhiteWinPercent: localVar0152, altLineWinPercent: localVar0153, isBook: localVar0154 = !0x1, legalMovesCount: localVar0155, previousMoves: localVar0156 } = localVar0144;
    let localVar0157 = 'w';
    try {
        localVar0157 = localVar0146['split']('\x20')[0x1] || 'w';
    }
    catch {
        localVar0157 = 'w';
    }
    const localVar0158 = localVar0157 === 'w' ? localVar0152 - localVar0151 : localVar0151 - localVar0152, localVar0159 = localVar0157 === 'w' ? localVar0152 : 0x64 - localVar0152, localVar0160 = localVar0157 === 'w' ? localVar0151 : 0x64 - localVar0151, localVar0161 = [];
    try {
        const localVar0162 = new localVar0023(localVar0147);
        localVar0162['inCheck']() && localVar0161["push"]('CHECK'), localVar0162["isCheckmate"]() && localVar0161["push"]('CHECKMATE');
    }
    catch { }
    if (localVar0154)
        return { 'classification': "book", 'label': Z["book"], 'color': $["book"], 'winDelta': localVar0158, 'isTactical': !0x1, 'attributes': ['BOOK', ...localVar0161] };
    if (localVar0155 === 0x1)
        return { 'classification': "forced", 'label': Z["forced"], 'color': $["forced"], 'winDelta': localVar0158, 'isTactical': !0x1, 'attributes': ["FORCED", ...localVar0161] };
    const localVar0163 = localVar0158 >= -0x2;
    if (localVar0163 && localVar0153 !== void 0x0) {
        const localVar0164 = (localVar0157 === 'w' ? localVar0153 : 0x64 - localVar0153) < 0x60;
        if (localVar0159 >= 0x30 && localVar0164 && nr(localVar0146, localVar0148, localVar0150))
            return { 'classification': "brilliant", 'label': Z['brilliant'], 'color': $['brilliant'], 'winDelta': localVar0158, 'isTactical': !0x0, 'attributes': ["SACRIFICE", ...localVar0161] };
    }
    if (localVar0163 && localVar0153 !== void 0x0) {
        const localVar0165 = localVar0157 === 'w' ? localVar0153 : 0x64 - localVar0153, localVar0166 = localVar0165 < 0x60;
        let localVar0167 = !0x1;
        if (localVar0156?.["opponentUci"] && localVar0156?.["fenTwoMovesAgo"] && (localVar0167 = rr(localVar0156["fenTwoMovesAgo"], localVar0156["opponentUci"], localVar0148)), localVar0166 && !localVar0167) {
            const localVar0168 = localVar0158 > 0xa && localVar0160 < 0x32 && localVar0159 >= 0x32, localVar0169 = localVar0159 - localVar0165 > 0xa;
            if (localVar0168 || localVar0169)
                return { 'classification': "great", 'label': Z['great'], 'color': $['great'], 'winDelta': localVar0158, 'isTactical': !0x0, 'attributes': localVar0168 ? ["TURNING POINT", ...localVar0161] : ['ONLY\x20MOVE', ...localVar0161] };
        }
    }
    return localVar0148 && localVar0149 && localVar0148 === localVar0149 ? { 'classification': "best", 'label': Z["best"], 'color': $['best'], 'winDelta': localVar0158, 'isTactical': !0x1, 'attributes': localVar0161 } : localVar0160 >= 0x4b && localVar0158 <= -0xf ? { 'classification': "miss", 'label': Z["miss"], 'color': $["miss"], 'winDelta': localVar0158, 'isTactical': !0x0, 'attributes': ['MISSED\x20OPPORTUNITY', ...localVar0161] } : localVar0158 < -0x14 ? { 'classification': "blunder", 'label': Z["blunder"], 'color': $["blunder"], 'winDelta': localVar0158, 'isTactical': !0x1, 'attributes': ['BLUNDER', ...localVar0161] } : localVar0158 < -0xa ? { 'classification': 'mistake', 'label': Z["mistake"], 'color': $['mistake'], 'winDelta': localVar0158, 'isTactical': !0x1, 'attributes': localVar0161 } : localVar0158 < -0x5 ? { 'classification': "inaccuracy", 'label': Z["inaccuracy"], 'color': $["inaccuracy"], 'winDelta': localVar0158, 'isTactical': !0x1, 'attributes': localVar0161 } : localVar0158 < -0x2 ? { 'classification': "good", 'label': Z['good'], 'color': $['good'], 'winDelta': localVar0158, 'isTactical': !0x1, 'attributes': localVar0161 } : { 'classification': "excellent", 'label': Z['excellent'], 'color': $["excellent"], 'winDelta': localVar0158, 'isTactical': !0x1, 'attributes': localVar0161 };
}
function Dt(localVar0170) {
    const localVar0171 = localVar0001, { fen: localVar0172, move: localVar0173, score: localVar0174, bestScore: localVar0175, rank: localVar0176 = 0x1, isBook: localVar0177 = !0x1, legalMoveCount: localVar0178, hasEvaluation: localVar0179 } = localVar0170, localVar0180 = [];
    let localVar0181 = !0x1, localVar0182 = !0x1, localVar0183 = !0x1;
    try {
        const localVar0184 = new localVar0023(localVar0172)["moves"]({ 'verbose': !0x0 })["find"](localVar0185 => localVar0185["from"] + localVar0185['to'] + (localVar0185['promotion'] || '') === localVar0173 || localVar0185["from"] === localVar0173['slice'](0x0, 0x2) && localVar0185['to'] === localVar0173['slice'](0x2, 0x4));
        localVar0184 && (localVar0184['captured'] && (localVar0183 = !0x0, localVar0180['push']("CAPTURE")), localVar0184["san"]["includes"]('+') && (localVar0181 = !0x0, localVar0180["push"]('CHECK')), localVar0184['san']["includes"]('#') && (localVar0182 = !0x0, localVar0181 = !0x0, localVar0180["push"]('MATE'), localVar0180["push"]("CHECK")), (localVar0184["san"] === "O-O" || localVar0184["san"] === "O-O-O") && localVar0180["push"]("CASTLE"), localVar0184["promotion"] && localVar0180["push"]("PROMO ("['concat'](localVar0184["promotion"]["toUpperCase"](), ')')));
    }
    catch { }
    const localVar0186 = localVar0179 ?? (localVar0174 !== void 0x0 || localVar0175 !== void 0x0 || localVar0170["winDelta"] !== void 0x0);
    let localVar0187 = 0x32, localVar0188 = 0x32, localVar0189 = 0x0;
    if (localVar0170["winDelta"] !== void 0x0)
        localVar0189 = Math["max"](0x0, localVar0170["winDelta"]), localVar0187 = Math["max"](0x0, Math["min"](0x64, Math['round'](0x64 - localVar0189))), localVar0188 = 0x64;
    else {
        if (localVar0186) {
            const localVar0190 = localVar0174 || { 'type': 'cp', 'value': 0x0 }, localVar0191 = localVar0175 || localVar0190;
            localVar0187 = ot(localVar0190), localVar0188 = ot(localVar0191), localVar0189 = Math["max"](0x0, localVar0188 - localVar0187);
        }
    }
    let localVar0192 = "good";
    if (localVar0177)
        localVar0192 = 'book';
    else {
        if (localVar0182)
            localVar0192 = 'best';
        else {
            if (localVar0178 === 0x1)
                localVar0192 = "forced";
            else {
                if (!localVar0186)
                    localVar0192 = localVar0176 === 0x1 ? "best" : 'good';
                else {
                    if (localVar0176 === 0x1 && localVar0189 <= 0x0) {
                        const localVar0193 = localVar0174 || { 'type': 'cp', 'value': 0x0 }, localVar0194 = localVar0193["type"] === 'cp' ? localVar0193['value'] ?? 0x0 : (localVar0193["moves"] ?? localVar0193["value"] ?? 0x0) > 0x0 ? 0x2710 : -0x2710;
                        localVar0183 === !0x1 && localVar0181 === !0x1 && localVar0194 > 0x96 && localVar0189 === 0x0 ? localVar0192 = "brilliant" : localVar0192 = 'best';
                    }
                    else
                        localVar0189 <= 0x2 ? localVar0192 = localVar0176 === 0x1 ? "best" : "excellent" : localVar0189 <= 0x6 ? localVar0192 = "good" : localVar0189 <= 0xf ? localVar0192 = "inaccuracy" : localVar0189 <= 0x1e ? localVar0192 = "mistake" : localVar0188 >= 0x46 && localVar0187 <= 0x28 ? localVar0192 = "miss" : localVar0192 = 'blunder';
                }
            }
        }
    }
    return { 'classification': localVar0192, 'label': Z[localVar0192] || localVar0192["toUpperCase"](), 'color': $[localVar0192] || "#81b64c", 'winDelta': localVar0189, 'isTactical': localVar0180["length"] > 0x0, 'attributes': localVar0180, 'isCheck': localVar0181, 'isCheckmate': localVar0182, 'isCapture': localVar0183 };
}
var de = [0x9d39247e33776d41n, 0x2af7398005aaa5c7n, 0x44db015024623547n, 0x9c15f73e62a76ae2n, 0x75834465489c0c89n, 0x3290ac3a203001bfn, 0xfbbad1f61042279n, 0xe83a908ff2fb60can, 0xd7e765d58755c10n, 0x1a083822ceafe02dn, 0x9605d5f0e25ec3b0n, 0xd021ff5cd13a2ed5n, 0x40bdf15d4a672e32n, 0x11355146fd56395n, 0x5db4832046f3d9e5n, 0x239f8b2d7ff719ccn, 0x5d1a1ae85b49aa1n, 0x679f848f6e8fc971n, 0x7449bbff801fed0bn, 0x7d11cdb1c3b7adf0n, 0x82c7709e781eb7ccn, 0xf3218f1c9510786cn, 0x331478f3af51bbe6n, 0x4bb38de5e7219443n, 0xaa649c6ebcfd50fcn, 0x8dbd98a352afd40bn, 0x87d2074b81d79217n, 0x19f3c751d3e92ae1n, 0xb4ab30f062b19abfn, 0x7b0500ac42047ac4n, 0xc9452ca81a09d85dn, 0x24aa6c514da27500n, 0x4c9f34427501b447n, 0x14a68fd73c910841n, 0xa71b9b83461cbd93n, 0x3488b95b0f1850fn, 0x637b2b34ff93c040n, 0x9d1bc9a3dd90a94n, 0x3575668334a1dd3bn, 0x735e2b97a4c45a23n, 0x18727070f1bd400bn, 0x1fcbacd259bf02e7n, 0xd310a7c2ce9b6555n, 0xbf983fe0fe5d8244n, 0x9f74d14f7454a824n, 0x51ebdc4ab9ba3035n, 0x5c82c505db9ab0fan, 0xfcf7fe8a3430b241n, 0x3253a729b9ba3dden, 0x8c74c368081b3075n, 0xb9bc6c87167c33e7n, 0x7ef48f2b83024e20n, 0x11d505d4c351bd7fn, 0x6568fca92c76a243n, 0x4de0b0f40f32a7b8n, 0x96d693460cc37e5dn, 0x42e240cb63689f2fn, 0x6d2bdcdae2919661n, 0x42880b0236e4d951n, 0x5f0f4a5898171bb6n, 0x39f890f579f92f88n, 0x93c5b5f47356388bn, 0x63dc359d8d231b78n, 0xec16ca8aea98ad76n, 0x5355f900c2a82dc7n, 0x7fb9f855a997142n, 0x5093417aa8a7ed5en, 0x7bcbc38da25a7f3cn, 0x19fc8a768cf4b6d4n, 0x637a7780decfc0d9n, 0x8249a47aee0e41f7n, 0x79ad695501e7d1e8n, 0x14acbaf4777d5776n, 0xf145b6beccdea195n, 0xdabf2ac8201752fcn, 0x24c3c94df9c8d3f6n, 0xbb6e2924f03912ean, 0xce26c0b95c980d9n, 0xa49cd132bfbf7cc4n, 0xe99d662af4243939n, 0x27e6ad7891165c3fn, 0x8535f040b9744ff1n, 0x54b3f4fa5f40d873n, 0x72b12c32127fed2bn, 0xee954d3c7b411f47n, 0x9a85ac909a24eaa1n, 0x70ac4cd9f04f21f5n, 0xf9b89d3e99a075c2n, 0x87b3e2b2b5c907b1n, 0xa366e5b8c54f48b8n, 0xae4a9346cc3f7cf2n, 0x1920c04d47267bbdn, 0x87bf02c6b49e2ae9n, 0x92237ac237f3859n, 0xff07f64ef8ed14d0n, 0x8de8dca9f03cc54en, 0x9c1633264db49c89n, 0xb3f22c3d0b0b38edn, 0x390e5fb44d01144bn, 0x5bfea5b4712768e9n, 0x1e1032911fa78984n, 0x9a74acb964e78cb3n, 0x4f80f7a035dafb04n, 0x6304d09a0b3738c4n, 0x2171e64683023a08n, 0x5b9b63eb9ceff80cn, 0x506aacf489889342n, 0x1881afc9a3a701d6n, 0x6503080440750644n, 0xdfd395339cdbf4a7n, 0xef927dbcf00c20f2n, 0x7b32f7d1e03680ecn, 0xb9fd7620e7316243n, 0x5a7e8a57db91b77n, 0xb5889c6e15630a75n, 0x4a750a09ce9573f7n, 0xcf464cec899a2f8an, 0xf538639ce705b824n, 0x3c79a0ff5580ef7fn, 0xede6c87f8477609dn, 0x799e81f05bc93f31n, 0x86536b8cf3428a8cn, 0x97d7374c60087b73n, 0xa246637cff328532n, 0x43fcae60cc0eba0n, 0x920e449535dd359en, 0x70eb093b15b290ccn, 0x73a1921916591cbdn, 0x56436c9fe1a1aa8dn, 0xefac4b70633b8f81n, 0xbb215798d45df7afn, 0x45f20042f24f1768n, 0x930f80f4e8eb7462n, 0xff6712ffcfd75ea1n, 0xae623fd67468aa70n, 0xdd2c5bc84bc8d8fcn, 0x7eed120d54cf2dd9n, 0x22fe545401165f1cn, 0xc91800e98fb99929n, 0x808bd68e6ac10365n, 0xdec468145b7605f6n, 0x1bede3a3aef53302n, 0x43539603d6c55602n, 0xaa969b5c691ccb7an, 0xa87832d392efee56n, 0x65942c7b3c7e11aen, 0xded2d633cad004f6n, 0x21f08570f420e565n, 0xb415938d7da94e3cn, 0x91b859e59ecb6350n, 0x10cff333e0ed804an, 0x28aed140be0bb7ddn, 0xc5cc1d89724fa456n, 0x5648f680f11a2741n, 0x2d255069f0b7dab3n, 0x9bc5a38ef729abd4n, 0xef2f054308f6a2bcn, 0xaf2042f5cc5c2858n, 0x480412bab7f5be2an, 0xaef3af4a563dfe43n, 0x19afe59ae451497fn, 0x52593803dff1e840n, 0xf4f076e65f2ce6f0n, 0x11379625747d5af3n, 0xbce5d2248682c115n, 0x9da4243de836994fn, 0x66f70b33fe09017n, 0x4dc4de189b671a1cn, 0x51039ab7712457c3n, 0xc07a3f80c31fb4b4n, 0xb46ee9c5e64a6e7cn, 0xb3819a42abe61c87n, 0x21a007933a522a20n, 0x2df16f761598aa4fn, 0x763c4a1371b368fdn, 0xf793c46702e086a0n, 0xd7288e012aeb8d31n, 0xde336a2a4bc1c44bn, 0xbf692b38d079f23n, 0x2c604a7a177326b3n, 0x4850e73e03eb6064n, 0xcfc447f1e53c8e1bn, 0xb05ca3f564268d99n, 0x9ae182c8bc9474e8n, 0xa4fc4bd4fc5558can, 0xe755178d58fc4e76n, 0x69b97db1a4c03dfen, 0xf9b5b7c4acc67c96n, 0xfc6a82d64b8655fbn, 0x9c684cb6c4d24417n, 0x8ec97d2917456ed0n, 0x6703df9d2924e97en, 0xc547f57e42a7444en, 0x78e37644e7cad29en, 0xfe9a44e9362f05fan, 0x8bd35cc38336615n, 0x9315e5eb3a129acen, 0x94061b871e04df75n, 0xdf1d9f9d784ba010n, 0x3bba57b68871b59dn, 0xd2b7adeeded1f73fn, 0xf7a255d83bc373f8n, 0xd7f4f2448c0ceb81n, 0xd95be88cd210ffa7n, 0x336f52f8ff4728e7n, 0xa74049dac312ac71n, 0xa2f61bb6e437fdb5n, 0x4f2a5cb07f6a35b3n, 0x87d380bda5bf7859n, 0x16b9f7e06c453a21n, 0x7ba2484c8a0fd54en, 0xf3a678cad9a2e38cn, 0x39b0bf7dde437ba2n, 0xfcaf55c1bf8a4424n, 0x18fcf680573fa594n, 0x4c0563b89f495ac3n, 0x40e087931a00930dn, 0x8cffa9412eb642c1n, 0x68ca39053261169fn, 0x7a1ee967d27579e2n, 0x9d1d60e5076f5b6fn, 0x3810e399b6f65ba2n, 0x32095b6d4ab5f9b1n, 0x35cab62109dd038an, 0xa90b24499fcfafb1n, 0x77a225a07cc2c6bdn, 0x513e5e634c70e331n, 0x4361c0ca3f692f12n, 0xd941aca44b20a45bn, 0x528f7c8602c5807bn, 0x52ab92beb9613989n, 0x9d1dfa2efc557f73n, 0x722ff175f572c348n, 0x1d1260a51107fe97n, 0x7a249a57ec0c9ba2n, 0x4208fe9e8f7f2d6n, 0x5a110c6058b920a0n, 0xcd9a497658a5698n, 0x56fd23c8f9715a4cn, 0x284c847b9d887aaen, 0x4feabfbbdb619cbn, 0x742e1e651c60ba83n, 0x9a9632e65904ad3cn, 0x881b82a13b51b9e2n, 0x506e6744cd974924n, 0xb0183db56ffc6a79n, 0xed9b915c66ed37en, 0x5e11e86d5873d484n, 0xf678647e3519ac6en, 0x1b85d488d0f20cc5n, 0xdab9fe6525d89021n, 0xd151d86adb73615n, 0xa865a54edcc0f019n, 0x93c42566aef98ffbn, 0x99e7afeabe000731n, 0x48cbff086ddf285an, 0x7f9b6af1ebf78bafn, 0x58627e1a149bba21n, 0x2cd16e2abd791e33n, 0xd363eff5f0977996n, 0xce2a38c344a6eedn, 0x1a804aadb9cfa741n, 0x907f30421d78c5den, 0x501f65edb3034d07n, 0x37624ae5a48fa6e9n, 0x957baf61700cff4en, 0x3a6c27934e31188an, 0xd49503536abca345n, 0x88e049589c432e0n, 0xf943aee7febf21b8n, 0x6c3b8e3e336139d3n, 0x364f6ffa464ee52en, 0xd60f6dcedc314222n, 0x56963b0dca418fc0n, 0x16f50edf91e513afn, 0xef1955914b609f93n, 0x565601c0364e3228n, 0xecb53939887e8175n, 0xbac7a9a18531294bn, 0xb344c470397bba52n, 0x65d34954daf3cebdn, 0xb4b81b3fa97511e2n, 0xb422061193d6f6a7n, 0x71582401c38434dn, 0x7a13f18bbedc4ff5n, 0xbc4097b116c524d2n, 0x59b97885e2f2ea28n, 0x99170a5dc3115544n, 0x6f423357e7c6a9f9n, 0x325928ee6e6f8794n, 0xd0e4366228b03343n, 0x565c31f7de89ea27n, 0x30f5611484119414n, 0xd873db391292ed4fn, 0x7bd94e1d8e17debcn, 0xc7d9f16864a76e94n, 0x947ae053ee56e63cn, 0xc8c93882f9475f5fn, 0x3a9bf55ba91f81can, 0xd9a11fbb3d9808e4n, 0xfd22063edc29fcan, 0xb3f256d8aca0b0b9n, 0xb03031a8b4516e84n, 0x35dd37d5871448afn, 0xe9f6082b05542e4en, 0xebfafa33d7254b59n, 0x9255abb50d532280n, 0xb9ab4ce57f2d34f3n, 0x693501d628297551n, 0xc62c58f97dd949bfn, 0xcd454f8f19c5126an, 0xbbe83f4ecc2bdecbn, 0xdc842b7e2819e230n, 0xba89142e007503b8n, 0xa3bc941d0a5061cbn, 0xe9f6760e32cd8021n, 0x9c7e552bc76492fn, 0x852f54934da55cc9n, 0x8107fccf064fcf56n, 0x98954d51fff6580n, 0x23b70edb1955c4bfn, 0xc330de426430f69dn, 0x4715ed43e8a45c0an, 0xa8d7e4dab780a08dn, 0x572b974f03ce0bbn, 0xb57d2e985e1419c7n, 0xe8d9ecbe2cf3d73fn, 0x2fe4b17170e59750n, 0x11317ba87905e790n, 0x7fbf21ec8a1f45ecn, 0x1725cabfcb045b00n, 0x964e915cd5e2b207n, 0x3e2b8bcbf016d66dn, 0xbe7444e39328a0acn, 0xf85b2b4fbcde44b7n, 0x49353fea39ba63b1n, 0x1dd01aafcd53486an, 0x1fca8a92fd719f85n, 0xfc7c95d827357afan, 0x18a6a990c8b35ebdn, 0xcccb7005c6b9c28dn, 0x3bdbb92c43b17f26n, 0xaa70b5b4f89695a2n, 0xe94c39a54a98307fn, 0xb7a0b174cff6f36en, 0xd4dba84729af48adn, 0x2e18bc1ad9704a68n, 0x2de0966daf2f8b1cn, 0xb9c11d5b1e43a07en, 0x64972d68dee33360n, 0x94628d38d0c20584n, 0xdbc0d2b6ab90a559n, 0xd2733c4335c6a72fn, 0x7e75d99d94a70f4dn, 0x6ced1983376fa72bn, 0x97fcaacbf030bc24n, 0x7b77497b32503b12n, 0x8547eddfb81ccb94n, 0x79999cdff70902cbn, 0xcffe1939438e9b24n, 0x829626e3892d95d7n, 0x92fae24291f2b3f1n, 0x63e22c147b9c3403n, 0xc678b6d860284a1cn, 0x5873888850659ae7n, 0x981dcd296a8736dn, 0x9f65789a6509a440n, 0x9ff38fed72e9052fn, 0xe479ee5b9930578cn, 0xe7f28ecd2d49eecdn, 0x56c074a581ea17fen, 0x5544f7d774b14aefn, 0x7b3f0195fc6f290fn, 0x12153635b2c0cf57n, 0x7f5126dbba5e0ca7n, 0x7a76956c3eafb413n, 0x3d5774a11d31ab39n, 0x8a1b083821f40cb4n, 0x7b4a38e32537df62n, 0x950113646d1d6e03n, 0x4da8979a0041e8a9n, 0x3bc36e078f7515d7n, 0x5d0a12f27ad310d1n, 0x7f9d1a2e1ebe1327n, 0xda3a361b1c5157b1n, 0xdcdd7d20903d0c25n, 0x36833336d068f707n, 0xce68341f79893389n, 0xab9090168dd05f34n, 0x43954b3252dc25e5n, 0xb438c2b67f98e5e9n, 0x10dcd78e3851a492n, 0xdbc27ab5447822bfn, 0x9b3cdb65f82ca382n, 0xb67b7896167b4c84n, 0xbfced1b0048eac50n, 0xa9119b60369ffebdn, 0x1fff7ac80904bf45n, 0xac12fb171817eee7n, 0xaf08da9177dda93dn, 0x1b0cab936e65c744n, 0xb559eb1d04e5e932n, 0xc37b45b3f8d6f2ban, 0xc3a9dc228caac9e9n, 0xf3b8b6675a6507ffn, 0x9fc477de4ed681dan, 0x67378d8eccef96cbn, 0x6dd856d94d259236n, 0xa319ce15b0b4db31n, 0x73973751f12dd5en, 0x8a8e849eb32781a5n, 0xe1925c71285279f5n, 0x74c04bf1790c0efen, 0x4dda48153c94938an, 0x9d266d6a1cc0542cn, 0x7440fb816508c4fen, 0x13328503df48229fn, 0xd6bf7baee43cac40n, 0x4838d65f6ef6748fn, 0x1e152328f3318dean, 0x8f8419a348f296bfn, 0x72c8834a5957b511n, 0xd7a023a73260b45cn, 0x94ebc8abcfb56daen, 0x9fc10d0f989993e0n, 0xde68a2355b93cae6n, 0xa44cfe79ae538bben, 0x9d1d84fcce371425n, 0x51d2b1ab2ddfb636n, 0x2fd7e4b9e72cd38cn, 0x65ca5b96b7552210n, 0xdd69a0d8ab3b546dn, 0x604d51b25fbf70e2n, 0x73aa8a564fb7ac9en, 0x1a8c1e992b941148n, 0xaac40a2703d9bea0n, 0x764dbeae7fa4f3a6n, 0x1e99b96e70a9be8bn, 0x2c5e9deb57ef4743n, 0x3a938fee32d29981n, 0x26e6db8ffdf5adfen, 0x469356c504ec9f9dn, 0xc8763c5b08d1908cn, 0x3f6c6af859d80055n, 0x7f7cc39420a3a545n, 0x9bfb227ebdf4c5cen, 0x89039d79d6fc5c5cn, 0x8fe88b57305e2ab6n, 0xa09e8c8c35ab96den, 0xfa7e393983325753n, 0xd6b6d0ecc617c699n, 0xdfea21ea9e7557e3n, 0xb67c1fa481680af8n, 0xca1e3785a9e724e5n, 0x1cfc8bed0d681639n, 0xd18d8549d140caean, 0x4ed0fe7e9dc91335n, 0xe4dbf0634473f5d2n, 0x1761f93a44d5aefen, 0x53898e4c3910da55n, 0x734de8181f6ec39an, 0x2680b122baa28d97n, 0x298af231c85bafabn, 0x7983eed3740847d5n, 0x66c1a2a1a60cd889n, 0x9e17e49642a3e4c1n, 0xedb454e7badc0805n, 0x50b704cab602c329n, 0x4cc317fb9cddd023n, 0x66b4835d9eafea22n, 0x219b97e26ffc81bdn, 0x261e4e4c0a333a9dn, 0x1fe2cca76517db90n, 0xd7504dfa8816edbbn, 0xb9571fa04dc089c8n, 0x1ddc0325259b27den, 0xcf3f4688801eb9aan, 0xf4f5d05c10cab243n, 0x38b6525c21a42b0en, 0x36f60e2ba4fa6800n, 0xeb3593803173e0cen, 0x9c4cd6257c5a3603n, 0xaf0c317d32adaa8an, 0x258e5a80c7204c4bn, 0x8b889d624d44885dn, 0xf4d14597e660f855n, 0xd4347f66ec8941c3n, 0xe699ed85b0dfb40dn, 0x2472f6207c2d0484n, 0xc2a1e7b5b459aeb5n, 0xab4f6451cc1d45ecn, 0x63767572ae3d6174n, 0xa59e0bd101731a28n, 0x116d0016cb948f09n, 0x2cf9c8ca052f6e9fn, 0xb090a7560a968e3n, 0xabeeddb2dde06ff1n, 0x58efc10b06a2068dn, 0xc6e57a78fbd986e0n, 0x2eab8ca63ce802d7n, 0x14a195640116f336n, 0x7c0828dd624ec390n, 0xd74bbe77e6116ac7n, 0x804456af10f5fb53n, 0xebe9ea2adf4321c7n, 0x3219a39ee587a30n, 0x49787fef17af9924n, 0xa1e9300cd8520548n, 0x5b45e522e4b1b4efn, 0xb49c3b3995091a36n, 0xd4490ad526f14431n, 0x12a8f216af9418c2n, 0x1f837cc7350524n, 0x1877b51e57a764d5n, 0xa2853b80f17f58een, 0x993e1de72d36d310n, 0xb3598080ce64a656n, 0x252f59cf0d9f04bbn, 0xd23c8e176d113600n, 0x1bda0492e7e4586en, 0x21e0bd5026c619bfn, 0x3b097adaf088f94en, 0x8d14dedb30be846en, 0xf95cffa23af5f6f4n, 0x3871700761b3f743n, 0xca672b91e9e4fa16n, 0x64c8e531bff53b55n, 0x241260ed4ad1e87dn, 0x106c09b972d2e822n, 0x7fba195410e5ca30n, 0x7884d9bc6cb569d8n, 0x647dfedcd894a29n, 0x63573ff03e224774n, 0x4fc8e9560f91b123n, 0x1db956e450275779n, 0xb8d91274b9e9d4fbn, 0xa2ebee47e2fbfce1n, 0xd9f1f30ccd97fb09n, 0xefed53d75fd64e6bn, 0x2e6d02c36017f67fn, 0xa9aa4d20db084e9bn, 0xb64be8d8b25396c1n, 0x70cb6af7c2d5bcf0n, 0x98f076a4f7a2322en, 0xbf84470805e69b5fn, 0x94c3251f06f90cf3n, 0x3e003e616a6591e9n, 0xb925a6cd0421aff3n, 0x61bdd1307c66e300n, 0xbf8d5108e27e0d48n, 0x240ab57a8b888b20n, 0xfc87614baf287e07n, 0xef02cdd06ffdb432n, 0xa1082c0466df6c0an, 0x8215e577001332c8n, 0xd39bb9c3a48db6cfn, 0x2738259634305c14n, 0x61cf4f94c97df93dn, 0x1b6baca2ae4e125bn, 0x758f450c88572e0bn, 0x959f587d507a8359n, 0xb063e962e045f54dn, 0x60e8ed72c0dff5d1n, 0x7b64978555326f9fn, 0xfd080d236da814ban, 0x8c90fd9b083f4558n, 0x106f72fe81e2c590n, 0x7976033a39f7d952n, 0xa4ec0132764ca04bn, 0x733ea705fae4fa77n, 0xb4d8f77bc3e56167n, 0x9e21f4f903b33fd9n, 0x9d765e419fb69f6dn, 0xd30c088ba61ea5efn, 0x5d94337fbfaf7f5bn, 0x1a4e4822eb4d7a59n, 0x6ffe73e81b637fb3n, 0xddf957bc36d8b9can, 0x64d0e29eea8838b3n, 0x8dd9bdfd96b9f63n, 0x87e79e5a57d1d13n, 0xe328e230e3e2b3fbn, 0x1c2559e30f0946ben, 0x720bf5f26f4d2eaan, 0xb0774d261cc609dbn, 0x443f64ec5a371195n, 0x4112cf68649a260en, 0xd813f2fab7f5c5can, 0x660d3257380841een, 0x59ac2c7873f910a3n, 0xe846963877671a17n, 0x93b633abfa3469f8n, 0xc0c0f5a60ef4cdcfn, 0xcaf21ecd4377b28cn, 0x57277707199b8175n, 0x506c11b9d90e8b1dn, 0xd83cc2687a19255fn, 0x4a29c6465a314cd1n, 0xed2df21216235097n, 0xb5635c95ff7296e2n, 0x22af003ab672e811n, 0x52e762596bf68235n, 0x9aeba33ac6ecc6b0n, 0x944f6de09134dfb6n, 0x6c47bec883a7de39n, 0x6ad047c430a12104n, 0xa5b1cfdba0ab4067n, 0x7c45d833aff07862n, 0x5092ef950a16da0bn, 0x9338e69c052b8e7bn, 0x455a4b4cfe30e3f5n, 0x6b02e63195ad0cf8n, 0x6b17b224bad6bf27n, 0xd1e0ccd25bb9c169n, 0xde0c89a556b9ae70n, 0x50065e535a213cf6n, 0x9c1169fa2777b874n, 0x78edefd694af1eedn, 0x6dc93d9526a50e68n, 0xee97f453f06791edn, 0x32ab0edb696703d3n, 0x3a6853c7e70757a7n, 0x31865ced6120f37dn, 0x67fef95d92607890n, 0x1f2b1d1f15f6dc9cn, 0xb69e38a8965c6b65n, 0xaa9119ff184cccf4n, 0xf43c732873f24c13n, 0xfb4a3d794a9a80d2n, 0x3550c2321fd6109cn, 0x371f77e76bb8417en, 0x6bfa9aae5ec05779n, 0xcd04f3ff001a4778n, 0xe3273522064480can, 0x9f91508bffcfc14an, 0x49a7f41061a9e60n, 0xfcb6be43a9f2fe9bn, 0x8de8a1c7797da9bn, 0x8f9887e6078735a1n, 0xb5b4071dbfc73a66n, 0x230e343dfba08d33n, 0x43ed7f5a0fae657dn, 0x3a88a0fbbcb05c63n, 0x21874b8b4d2dbc4fn, 0x1bdea12e35f6a8c9n, 0x53c065c6c8e63528n, 0xe34a1d250e7a8d6bn, 0xd6b04d3b7651dd7en, 0x5e90277e7cb39e2dn, 0x2c046f22062dc67dn, 0xb10bb459132d0a26n, 0x3fa9ddfb67e2f199n, 0xe09b88e1914f7afn, 0x10e8b35af3eeab37n, 0x9eedeca8e272b933n, 0xd4c718bc4ae8ae5fn, 0x81536d601170fc20n, 0x91b534f885818a06n, 0xec8177f83f900978n, 0x190e714fada5156en, 0xb592bf39b0364963n, 0x89c350c893ae7dc1n, 0xac042e70f8b383f2n, 0xb49b52e587a1ee60n, 0xfb152fe3ff26da89n, 0x3e666e6f69ae2c15n, 0x3b544ebe544c19f9n, 0xe805a1e290cf2456n, 0x24b33c9d7ed25117n, 0xe74733427b72f0c1n, 0xa804d18b7097475n, 0x57e3306d881edb4fn, 0x4ae7d6a36eb5dbcbn, 0x2d8d5432157064c8n, 0xd1e649de1e7f268bn, 0x8a328a1cedfe552cn, 0x7a3aec79624c7dan, 0x84547ddc3e203c94n, 0x990a98fd5071d263n, 0x1a4ff12616eefc89n, 0xf6f7fd1431714200n, 0x30c05b1ba332f41cn, 0x8d2636b81555a786n, 0x46c9feb55d120902n, 0xccec0a73b49c9921n, 0x4e9d2827355fc492n, 0x19ebb029435dcb0fn, 0x4659d2b743848a2cn, 0x963ef2c96b33be31n, 0x74f85198b05a2e7dn, 0x5a0f544dd2b1fb18n, 0x3727073c2e134b1n, 0xc7f6aa2de59aea61n, 0x352787baa0d7c22fn, 0x9853eab63b5e0b35n, 0xabbdcdd7ed5c0860n, 0xcf05daf5ac8d77b0n, 0x49cad48cebf4a71en, 0x7a4c10ec2158c4a6n, 0xd9e92aa246bf719en, 0x13ae978d09fe5557n, 0x730499af921549ffn, 0x4e4b705b92903ba4n, 0xff577222c14f0a3an, 0x55b6344cf97aafaen, 0xb862225b055b6960n, 0xcac09afbddd2cdb4n, 0xdaf8e9829fe96b5fn, 0xb5fdfc5d3132c498n, 0x310cb380db6f7503n, 0xe87fbb46217a360en, 0x2102ae466ebb1148n, 0xf8549e1a3aa5e00dn, 0x7a69afdcc42261an, 0xc4c118bfe78feaaen, 0xf9f4892ed96bd438n, 0x1af3dbe25d8f45dan, 0xf5b4b0b0d2deeeb4n, 0x962aceefa82e1c84n, 0x46e3ecaaf453ce9n, 0xf05d129681949a4cn, 0x964781ce734b3c84n, 0x9c2ed44081ce5fbdn, 0x522e23f3925e319en, 0x177e00f9fc32f791n, 0x2bc60a63a6f3b3f2n, 0x222bbfae61725606n, 0x486289ddcc3d6780n, 0x7dc7785b8efdfc80n, 0x8af38731c02ba980n, 0x1fab64ea29a2ddf7n, 0xe4d9429322cd065an, 0x9da058c67844f20cn, 0x24c0e332b70019b0n, 0x233003b5a6cfe6adn, 0xd586bd01c5c217f6n, 0x5e5637885f29bc2bn, 0x7eba726d8c94094bn, 0xa56a5f0bfe39272n, 0xd79476a84ee20d06n, 0x9e4c1269baa4bf37n, 0x17efee45b0dee640n, 0x1d95b0a5fcf90bc6n, 0x93cbe0b699c2585dn, 0x65fa4f227a2b6d79n, 0xd5f9e858292504d5n, 0xc2b5a03f71471a6fn, 0x59300222b4561e00n, 0xce2f8642ca0712dcn, 0x7ca9723fbb2e8988n, 0x2785338347f2ba08n, 0xc61bb3a141e50e8cn, 0x150f361dab9dec26n, 0x9f6a419d382595f4n, 0x64a53dc924fe7ac9n, 0x142de49fff7a7c3dn, 0xc335248857fa9e7n, 0xa9c32d5eae45305n, 0xe6c42178c4bbb92en, 0x71f1ce2490d20b07n, 0xf1bcc3d275afe51an, 0xe728e8c83c334074n, 0x96fbf83a12884624n, 0x81a1549fd6573da5n, 0x5fa7867caf35e149n, 0x56986e2ef3ed091bn, 0x917f1dd5f8886c61n, 0xd20d8c88c8ffe65fn, 0x31d71dce64b2c310n, 0xf165b587df898190n, 0xa57e6339dd2cf3a0n, 0x1ef6e6dbb1961ec9n, 0x70cc73d90bc26e24n, 0xe21a6b35df0c3ad7n, 0x3a93d8b2806962n, 0x1c99ded33cb890a1n, 0xcf3145de0add4289n, 0xd0e4427a5514fb72n, 0x77c621cc9fb3a483n, 0x67a34dac4356550bn, 0xf8d626aaaf278509n], ar = { 'p': 0x0, 'P': 0x1, 'n': 0x2, 'N': 0x3, 'b': 0x4, 'B': 0x5, 'r': 0x6, 'R': 0x7, 'q': 0x8, 'Q': 0x9, 'k': 0xa, 'K': 0xb }, qt = class {
    static ["bufferCache"] = null;
    static ["loadingPromise"] = null;
    static ["polyglotKey"](localVar0195) {
        const localVar0196 = localVar0001, localVar0197 = localVar0195["trim"]()["split"](/\s+/), localVar0198 = localVar0197[0x0], localVar0199 = localVar0197[0x1] || 'w', localVar0200 = localVar0197[0x2] || '-', localVar0201 = localVar0197[0x3] || '-';
        let localVar0202 = 0x0n;
        const localVar0203 = localVar0198["split"]('/');
        for (let localVar0204 = 0x0; localVar0204 < 0x8; localVar0204++) {
            const localVar0205 = 0x7 - localVar0204;
            let localVar0206 = 0x0;
            for (const localVar0207 of localVar0203[localVar0204]) {
                if (/\d/["test"](localVar0207)) {
                    localVar0206 += parseInt(localVar0207, 0xa);
                    continue;
                }
                const localVar0208 = ar[localVar0207];
                localVar0208 !== void 0x0 && (localVar0202 ^= de[0x40 * localVar0208 + 0x8 * localVar0205 + localVar0206]), localVar0206++;
            }
        }
        if (localVar0200 && localVar0200 !== '-' && (localVar0200["includes"]('K') && (localVar0202 ^= de[0x300]), localVar0200["includes"]('Q') && (localVar0202 ^= de[0x301]), localVar0200["includes"]('k') && (localVar0202 ^= de[0x302]), localVar0200["includes"]('q') && (localVar0202 ^= de[0x303])), localVar0201 && localVar0201 !== '-') {
            const localVar0209 = localVar0201["charCodeAt"](0x0) - 0x61, localVar0210 = localVar0199 === 'w', localVar0211 = localVar0210 ? 0x4 : 0x3, localVar0212 = localVar0210 ? 'P' : 'p', localVar0213 = localVar0198["split"]('/'), localVar0214 = Array["from"]({ 'length': 0x8 }, () => Array(0x8)["fill"](null));
            for (let localVar0215 = 0x0; localVar0215 < 0x8; localVar0215++) {
                const localVar0216 = 0x7 - localVar0215;
                let localVar0217 = 0x0;
                for (const localVar0218 of localVar0213[localVar0215]) {
                    if (/\d/['test'](localVar0218)) {
                        localVar0217 += parseInt(localVar0218, 0xa);
                        continue;
                    }
                    localVar0214[localVar0216][localVar0217] = localVar0218, localVar0217++;
                }
            }
            let localVar0219 = !0x1;
            for (const localVar0220 of [-0x1, 0x1]) {
                const localVar0221 = localVar0209 + localVar0220;
                if (localVar0221 >= 0x0 && localVar0221 <= 0x7 && localVar0214[localVar0211][localVar0221] === localVar0212) {
                    localVar0219 = !0x0;
                    break;
                }
            }
            localVar0219 && (localVar0202 ^= de[0x304 + localVar0209]);
        }
        return localVar0199 === 'w' && (localVar0202 ^= de[0x30c]), localVar0202;
    }
    static ["decodeMove"](localVar0222) { const localVar0223 = localVar0001, localVar0224 = localVar0222 & 0x7, localVar0225 = localVar0222 >> 0x3 & 0x7, localVar0226 = localVar0222 >> 0x6 & 0x7, localVar0227 = localVar0222 >> 0x9 & 0x7, localVar0228 = localVar0222 >> 0xc & 0x7; return { 'from': String["fromCharCode"](0x61 + localVar0226) + (localVar0227 + 0x1), 'to': String["fromCharCode"](0x61 + localVar0224) + (localVar0225 + 0x1), 'promo': { 0x0: null, 0x1: 'n', 0x2: 'b', 0x3: 'r', 0x4: 'q' }[localVar0228] || null }; }
    static ['setBuffer'](localVar0229) { const localVar0230 = localVar0001; this["bufferCache"] = localVar0229, this['loadingPromise'] = null; }
    static ['resolveBookUrl'](localVar0231) {
        const localVar0232 = localVar0001;
        if (localVar0231)
            return localVar0231;
        if (typeof chrome < 'u' && chrome['runtime']?.["getURL"])
            return chrome["runtime"]['getURL']('engines/book.bin');
        const localVar0233 = globalThis["browser"];
        return localVar0233?.["runtime"]?.["getURL"] ? localVar0233["runtime"]["getURL"]("engines/book.bin") : "/engines/book.bin";
    }
    static async ["loadBuffer"](localVar0234) {
        const localVar0235 = localVar0001;
        return this["bufferCache"] ? this["bufferCache"] : this["loadingPromise"] ? this["loadingPromise"] : (this['loadingPromise'] = ((async () => {
            const localVar0236 = localVar0235, localVar0237 = this["resolveBookUrl"](localVar0234);
            try {
                const localVar0238 = await fetch(localVar0237);
                if (!localVar0238['ok'])
                    return console['debug']?.('[PolyglotBook]\x20Failed\x20to\x20fetch\x20book.bin:\x20'['concat'](localVar0238["status"])), null;
                const localVar0239 = await localVar0238["arrayBuffer"]();
                return localVar0239["byteLength"] < 0x10 ? (console['debug']?.("[PolyglotBook] Loaded book.bin buffer is smaller than 16 bytes."), null) : (this['bufferCache'] = localVar0239, localVar0239);
            }
            catch (localVar0240) {
                return console["debug"]?.("[PolyglotBook] Error loading book.bin:", localVar0240), null;
            }
            finally {
                this["loadingPromise"] = null;
            }
        })()), this["loadingPromise"]);
    }
    static async ["getBookMoves"](localVar0241, localVar0242 = 0x5) {
        const localVar0243 = localVar0001, localVar0244 = await this['loadBuffer']();
        if (!localVar0244)
            return [];
        const localVar0245 = new DataView(localVar0244), localVar0246 = Math["floor"](localVar0244['byteLength'] / 0x10);
        if (localVar0246 === 0x0)
            return [];
        const localVar0247 = this['polyglotKey'](localVar0241), localVar0248 = localVar0249 => { const localVar0250 = localVar0243, localVar0251 = localVar0245["getUint32"](localVar0249 * 0x10, !0x1), localVar0252 = localVar0245["getUint32"](localVar0249 * 0x10 + 0x4, !0x1); return BigInt(localVar0251) << 0x20n | BigInt(localVar0252); };
        let localVar0253 = 0x0, localVar0254 = localVar0246 - 0x1, localVar0255 = -0x1;
        for (; localVar0253 <= localVar0254;) {
            const localVar0256 = localVar0253 + localVar0254 >> 0x1, localVar0257 = localVar0248(localVar0256);
            localVar0257 === localVar0247 ? (localVar0255 = localVar0256, localVar0254 = localVar0256 - 0x1) : localVar0257 < localVar0247 ? localVar0253 = localVar0256 + 0x1 : localVar0254 = localVar0256 - 0x1;
        }
        if (localVar0255 === -0x1)
            return [];
        const localVar0258 = [];
        let localVar0259 = 0x0;
        for (let localVar0260 = localVar0255; localVar0260 < localVar0246 && localVar0248(localVar0260) === localVar0247; localVar0260++) {
            const localVar0261 = localVar0245["getUint16"](localVar0260 * 0x10 + 0x8, !0x1), localVar0262 = localVar0245['getUint16'](localVar0260 * 0x10 + 0xa, !0x1);
            if (localVar0261 === 0x0)
                continue;
            const { from: localVar0263, to: localVar0264, promo: localVar0265 } = this['decodeMove'](localVar0261), localVar0266 = localVar0263 + localVar0264 + (localVar0265 || '');
            localVar0258["push"]({ 'from': localVar0263, 'to': localVar0264, 'uci': localVar0266, 'weight': localVar0262 }), localVar0259 += localVar0262;
        }
        localVar0258["sort"]((localVar0267, localVar0268) => localVar0268["weight"] - localVar0267["weight"]);
        let localVar0269 = null;
        try {
            localVar0269 = new localVar0023(localVar0241);
        }
        catch { }
        return localVar0258["slice"](0x0, localVar0242)["map"]((localVar0270, localVar0271) => {
            const localVar0272 = localVar0243;
            let localVar0273;
            if (localVar0269)
                try {
                    localVar0273 = localVar0269["move"]({ 'from': localVar0270['from'], 'to': localVar0270['to'], 'promotion': localVar0270['uci']["length"] > 0x4 ? localVar0270["uci"][0x4] : void 0x0 })?.['san'], localVar0269["undo"]();
                }
                catch { }
            const localVar0274 = localVar0259 > 0x0 ? Math['round'](localVar0270["weight"] / localVar0259 * 0x64) : 0x0, localVar0275 = localVar0271 === 0x0 ? 'Main\x20Line' : "Variation "["concat"](localVar0271 + 0x1);
            return { 'from': localVar0270["from"], 'to': localVar0270['to'], 'uci': localVar0270["uci"], 'san': localVar0273, 'weight': localVar0270["weight"], 'frequencyPercent': localVar0274, 'label': localVar0275 };
        });
    }
}, nt = [{ 'eco': "A00", 'name': "Polish Opening", 'moves': ['b4'] }, { 'eco': "A04", 'name': "Réti Opening", 'moves': ["Nf3"] }, { 'eco': 'A10', 'name': "English Opening", 'moves': ['c4'] }, { 'eco': 'A20', 'name': 'English\x20Opening', 'variation': 'King\x27s\x20English\x20Variation', 'moves': ['c4', 'e5'] }, { 'eco': "A40", 'name': "Queen's Pawn Game", 'moves': ['d4'] }, { 'eco': "A80", 'name': "Dutch Defense", 'moves': ['d4', 'f5'] }, { 'eco': "B00", 'name': "King's Pawn Opening", 'moves': ['e4'] }, { 'eco': "B01", 'name': "Scandinavian Defense", 'moves': ['e4', 'd5'] }, { 'eco': "B02", 'name': "Alekhine's Defense", 'moves': ['e4', 'Nf6'] }, { 'eco': 'B07', 'name': "Pirc Defense", 'moves': ['e4', 'd6', 'd4', "Nf6"] }, { 'eco': "B10", 'name': "Caro-Kann Defense", 'moves': ['e4', 'c6'] }, { 'eco': "B12", 'name': "Caro-Kann Defense", 'variation': 'Advance\x20Variation', 'moves': ['e4', 'c6', 'd4', 'd5', 'e5'] }, { 'eco': "B13", 'name': 'Caro-Kann\x20Defense', 'variation': 'Exchange\x20Variation', 'moves': ['e4', 'c6', 'd4', 'd5', "exd5", "cxd5"] }, { 'eco': "B20", 'name': "Sicilian Defense", 'moves': ['e4', 'c5'] }, { 'eco': "B21", 'name': 'Sicilian\x20Defense', 'variation': "Smith-Morra / Grand Prix", 'moves': ['e4', 'c5', 'd4'] }, { 'eco': 'B22', 'name': 'Sicilian\x20Defense', 'variation': "Alapin Variation", 'moves': ['e4', 'c5', 'c3'] }, { 'eco': 'B23', 'name': "Sicilian Defense", 'variation': 'Closed\x20Sicilian', 'moves': ['e4', 'c5', "Nc3"] }, { 'eco': "B27", 'name': "Sicilian Defense", 'variation': "Open Sicilian", 'moves': ['e4', 'c5', "Nf3"] }, { 'eco': 'B30', 'name': "Sicilian Defense", 'variation': "Old Sicilian", 'moves': ['e4', 'c5', "Nf3", "Nc6"] }, { 'eco': "B50", 'name': 'Sicilian\x20Defense', 'variation': "Modern Variation", 'moves': ['e4', 'c5', "Nf3", 'd6'] }, { 'eco': 'B53', 'name': "Sicilian Defense", 'variation': 'Chekhover\x20Variation', 'moves': ['e4', 'c5', "Nf3", 'd6', 'd4', "cxd4", 'Qxd4'] }, { 'eco': "B70", 'name': 'Sicilian\x20Defense', 'variation': "Dragon Variation", 'moves': ['e4', 'c5', "Nf3", 'd6', 'd4', 'cxd4', "Nxd4", "Nf6", "Nc3", 'g6'] }, { 'eco': "B90", 'name': "Sicilian Defense", 'variation': 'Najdorf\x20Variation', 'moves': ['e4', 'c5', 'Nf3', 'd6', 'd4', "cxd4", 'Nxd4', "Nf6", "Nc3", 'a6'] }, { 'eco': "C00", 'name': 'French\x20Defense', 'moves': ['e4', 'e6'] }, { 'eco': 'C02', 'name': "French Defense", 'variation': 'Advance\x20Variation', 'moves': ['e4', 'e6', 'd4', 'd5', 'e5'] }, { 'eco': "C05", 'name': "French Defense", 'variation': "Tarrasch Variation", 'moves': ['e4', 'e6', 'd4', 'd5', "Nd2"] }, { 'eco': "C10", 'name': "French Defense", 'variation': "Paulsen Variation", 'moves': ['e4', 'e6', 'd4', 'd5', 'Nc3'] }, { 'eco': "C20", 'name': "King's Pawn Game", 'moves': ['e4', 'e5'] }, { 'eco': 'C21', 'name': "Center Game", 'moves': ['e4', 'e5', 'd4'] }, { 'eco': "C23", 'name': "Bishop's Opening", 'moves': ['e4', 'e5', "Bc4"] }, { 'eco': 'C30', 'name': "King's Gambit", 'moves': ['e4', 'e5', 'f4'] }, { 'eco': "C40", 'name': "King's Knight Opening", 'moves': ['e4', 'e5', "Nf3"] }, { 'eco': "C41", 'name': "Philidor Defense", 'moves': ['e4', 'e5', "Nf3", 'd6'] }, { 'eco': 'C42', 'name': "Petrov Defense", 'moves': ['e4', 'e5', "Nf3", "Nf6"] }, { 'eco': "C44", 'name': 'Scotch\x20Game', 'moves': ['e4', 'e5', "Nf3", "Nc6", 'd4'] }, { 'eco': "C46", 'name': "Three Knights Opening", 'moves': ['e4', 'e5', 'Nf3', "Nc6", "Nc3"] }, { 'eco': "C47", 'name': "Four Knights Game", 'moves': ['e4', 'e5', "Nf3", 'Nc6', 'Nc3', "Nf6"] }, { 'eco': "C50", 'name': 'Italian\x20Game', 'moves': ['e4', 'e5', 'Nf3', "Nc6", "Bc4"] }, { 'eco': "C51", 'name': "Evans Gambit", 'moves': ['e4', 'e5', "Nf3", "Nc6", "Bc4", "Bc5", 'b4'] }, { 'eco': 'C53', 'name': 'Italian\x20Game', 'variation': "Giuoco Piano", 'moves': ['e4', 'e5', "Nf3", 'Nc6', "Bc4", "Bc5", 'c3'] }, { 'eco': 'C55', 'name': 'Two\x20Knights\x20Defense', 'moves': ['e4', 'e5', 'Nf3', "Nc6", 'Bc4', "Nf6"] }, { 'eco': 'C60', 'name': "Ruy Lopez", 'moves': ['e4', 'e5', "Nf3", "Nc6", "Bb5"] }, { 'eco': 'C65', 'name': 'Ruy\x20Lopez', 'variation': 'Berlin\x20Defense', 'moves': ['e4', 'e5', "Nf3", 'Nc6', "Bb5", 'Nf6'] }, { 'eco': "C68", 'name': "Ruy Lopez", 'variation': "Exchange Variation", 'moves': ['e4', 'e5', 'Nf3', "Nc6", "Bb5", 'a6', "Bxc6"] }, { 'eco': "C84", 'name': "Ruy Lopez", 'variation': "Closed Variation", 'moves': ['e4', 'e5', "Nf3", "Nc6", "Bb5", 'a6', "Ba4", 'Nf6', 'O-O', "Be7"] }, { 'eco': "D00", 'name': "Queen's Pawn Game", 'variation': "London System / Mason", 'moves': ['d4', 'd5'] }, { 'eco': "D02", 'name': 'Queen\x27s\x20Pawn\x20Game', 'variation': "London System", 'moves': ['d4', 'd5', "Nf3", "Nf6", "Bf4"] }, { 'eco': "D06", 'name': "Queen's Gambit", 'moves': ['d4', 'd5', 'c4'] }, { 'eco': "D10", 'name': "Slav Defense", 'moves': ['d4', 'd5', 'c4', 'c6'] }, { 'eco': "D20", 'name': 'Queen\x27s\x20Gambit\x20Accepted', 'moves': ['d4', 'd5', 'c4', "dxc4"] }, { 'eco': "D30", 'name': 'Queen\x27s\x20Gambit\x20Declined', 'moves': ['d4', 'd5', 'c4', 'e6'] }, { 'eco': "D35", 'name': "Queen's Gambit Declined", 'variation': 'Exchange\x20Variation', 'moves': ['d4', 'd5', 'c4', 'e6', "Nc3", "Nf6", "cxd5", "exd5"] }, { 'eco': "D80", 'name': "Grünfeld Defense", 'moves': ['d4', "Nf6", 'c4', 'g6', "Nc3", 'd5'] }, { 'eco': "E00", 'name': "Catalan Opening", 'moves': ['d4', "Nf6", 'c4', 'e6', 'g3'] }, { 'eco': "E10", 'name': "Queen's Indian Defense", 'moves': ['d4', "Nf6", 'c4', 'e6', "Nf3", 'b6'] }, { 'eco': "E20", 'name': "Nimzo-Indian Defense", 'moves': ['d4', "Nf6", 'c4', 'e6', "Nc3", "Bb4"] }, { 'eco': "E60", 'name': 'King\x27s\x20Indian\x20Defense', 'moves': ['d4', "Nf6", 'c4', 'g6'] }, { 'eco': "E70", 'name': "King's Indian Defense", 'variation': "Classical System", 'moves': ['d4', "Nf6", 'c4', 'g6', 'Nc3', "Bg7", 'e4', 'd6', 'Nf3', "O-O"] }], Pn = class {
    static async ['classifyOpening'](localVar0276, localVar0277 = []) {
        const localVar0278 = localVar0001, localVar0279 = localVar0277['length'] > 0x0 ? localVar0277 : this["readMovesFromDom"](), localVar0280 = this["readFromDom"]();
        if (localVar0280) {
            let localVar0281 = [];
            try {
                localVar0281 = await qt["getBookMoves"](localVar0276, 0x5);
            }
            catch { }
            return { ...localVar0280, 'moves': localVar0279, 'isInBook': localVar0281["length"] > 0x0, 'bookMoves': localVar0281 };
        }
        let localVar0282 = { 'eco': "A00", 'name': "Initial Position", 'moves': [] };
        if (localVar0279["length"] > 0x0) {
            let localVar0283 = 0x0;
            for (const localVar0284 of nt)
                localVar0284["moves"]["length"] <= localVar0279['length'] && localVar0284["moves"]["every"]((localVar0285, localVar0286) => localVar0285["toLowerCase"]() === localVar0279[localVar0286]?.["toLowerCase"]()) && localVar0284["moves"]["length"] > localVar0283 && (localVar0283 = localVar0284["moves"]["length"], localVar0282 = localVar0284);
        }
        let localVar0287 = [];
        try {
            localVar0287 = await qt["getBookMoves"](localVar0276, 0x5);
        }
        catch { }
        const localVar0288 = localVar0282["variation"] ? ''["concat"](localVar0282["name"], ':\x20')['concat'](localVar0282['variation']) : localVar0282["name"];
        return { 'eco': localVar0282["eco"], 'name': localVar0288, 'variation': localVar0282["variation"], 'moves': localVar0279, 'isInBook': localVar0287["length"] > 0x0, 'bookMoves': localVar0287 };
    }
    static ['readFromDom']() {
        const localVar0289 = localVar0001;
        if (typeof document > 'u')
            return null;
        for (const localVar0290 of ["wc-eco-opening", ".eco-opening-opening", "[class*=\"eco-opening\"]", ".opening-name-component", "[class*=\"header-opening\"]", '.game-move-list-header', '.move-list-header', "[data-cy=\"opening-name\"]", ".board-layout-sidebar [class*=\"header\"]", ".sidebar-component [class*=\"header\"]", ".game-controls-header"]) {
            const localVar0291 = document["querySelector"](localVar0290);
            if (localVar0291) {
                const localVar0292 = (localVar0291["textContent"] || localVar0291['getAttribute']("title") || '')["trim"]();
                if (localVar0292 && localVar0292['length'] > 0x3 && !localVar0292["toLowerCase"]()["includes"]("moves") && !localVar0292["toLowerCase"]()["includes"]("analysis")) {
                    const localVar0293 = localVar0292["match"](/\b([A-E]\d{2})\b/), localVar0294 = localVar0293 ? localVar0293[0x1] : 'A00', localVar0295 = localVar0292["replace"](/\b[A-E]\d{2}\b/, '')["replace"](/^[-—:\s]+/, '')['trim']();
                    if (localVar0295)
                        return { 'eco': localVar0294, 'name': localVar0295 };
                }
            }
        }
        return null;
    }
    static ["getCommonOpenings"]() { return nt; }
    static ["evaluateTargetOpening"](localVar0296, localVar0297, localVar0298 = []) {
        const localVar0299 = localVar0001;
        if (!localVar0296 || !localVar0297)
            return { 'isMatch': !0x1, 'isOutOfBook': !0x0, 'isCompleted': !0x1, 'currentPly': 0x0 };
        const localVar0300 = localVar0297["split"]('\x20')[0x0], localVar0301 = new localVar0023(), localVar0302 = [localVar0301["fen"]()['split']('\x20')[0x0]], localVar0303 = [];
        for (const localVar0304 of localVar0296["moves"])
            try {
                const localVar0305 = localVar0301['move'](localVar0304);
                localVar0305 && (localVar0303["push"](localVar0305["san"]), localVar0302["push"](localVar0301['fen']()["split"]('\x20')[0x0]));
            }
            catch {
                break;
            }
        const localVar0306 = localVar0302["lastIndexOf"](localVar0300);
        if (localVar0306 >= 0x0) {
            if (localVar0306 >= localVar0303['length'])
                return { 'isMatch': !0x0, 'isOutOfBook': !0x1, 'isCompleted': !0x0, 'currentPly': localVar0306 };
            const localVar0307 = localVar0303[localVar0306];
            let localVar0308;
            try {
                const localVar0309 = new localVar0023(localVar0297)["moves"]({ 'verbose': !0x0 });
                for (const localVar0310 of localVar0309)
                    if (localVar0310["san"] === localVar0307) {
                        localVar0308 = localVar0310["from"] + localVar0310['to'] + (localVar0310["promotion"] || '');
                        break;
                    }
            }
            catch { }
            return { 'isMatch': !0x0, 'isOutOfBook': !0x1, 'isCompleted': !0x1, 'nextMove': localVar0307, 'nextMoveUci': localVar0308, 'currentPly': localVar0306 };
        }
        return { 'isMatch': !0x1, 'isOutOfBook': !0x0, 'isCompleted': !0x1, 'currentPly': localVar0298['length'] };
    }
    static ["readMovesFromDom"]() {
        const localVar0311 = localVar0001;
        if (typeof document > 'u')
            return [];
        try {
            const localVar0312 = document["querySelectorAll"]("wc-move-list .node, .move-list-component .node, .game-move-list-component .node, .move-node, [class*=\"move-list\"] [class*=\"node\"]");
            if (!localVar0312 || localVar0312["length"] === 0x0)
                return [];
            const localVar0313 = [];
            return localVar0312["forEach"](localVar0314 => { const localVar0315 = localVar0311, localVar0316 = (localVar0314["textContent"] || '')["trim"]()["replace"](/^\d+\.+/, '')["trim"](); localVar0316 && !localVar0316["includes"](':') && localVar0316["length"] <= 0x8 && localVar0313["push"](localVar0316); }), localVar0313;
        }
        catch {
            return [];
        }
    }
};
function sr(localVar0317) {
    const localVar0318 = localVar0001;
    return localVar0317["length"] === 0x0 || localVar0317['length'] > 0x14 ? !0x1 : nt["some"](localVar0319 => {
        const localVar0320 = localVar0318;
        if (localVar0319["moves"]['length'] < localVar0317["length"])
            return !0x1;
        for (let localVar0321 = 0x0; localVar0321 < localVar0317['length']; localVar0321++)
            if (localVar0319["moves"][localVar0321] !== localVar0317[localVar0321])
                return !0x1;
        return !0x0;
    });
}
var cr = class {
    ["playedMoves"] = [];
    ["positionRecords"] = new Map();
    ["statCounts"] = { 'best': 0x0, 'brilliant': 0x0, 'great': 0x0, 'excellent': 0x0, 'good': 0x0, 'book': 0x0, 'forced': 0x0, 'inaccuracy': 0x0, 'mistake': 0x0, 'miss': 0x0, 'blunder': 0x0 };
    ["playerColor"] = 'w';
    ["playerRating"];
    ['opponentRating'];
    ["lastFen"] = '';
    ["setPlayerContext"](localVar0322, localVar0323, localVar0324) { const localVar0325 = localVar0001; this["playerColor"] = localVar0322, this['playerRating'] = localVar0323, this["opponentRating"] = localVar0324; }
    ["reset"]() { const localVar0326 = localVar0001; this["playedMoves"] = [], this["positionRecords"]['clear'](), this["statCounts"] = { 'best': 0x0, 'brilliant': 0x0, 'great': 0x0, 'excellent': 0x0, 'good': 0x0, 'book': 0x0, 'forced': 0x0, 'inaccuracy': 0x0, 'mistake': 0x0, 'miss': 0x0, 'blunder': 0x0 }, this['lastFen'] = ''; }
    ['registerEvaluation'](localVar0327, localVar0328) {
        const localVar0329 = localVar0001;
        if (!localVar0327 || !localVar0328 || localVar0328["length"] === 0x0)
            return this['getSnapshot']();
        const localVar0330 = localVar0327["trim"](), localVar0331 = localVar0330["split"]('\x20')[0x1] || 'w', localVar0332 = localVar0328[0x0], localVar0333 = Lt(localVar0332['score']["type"] === "mate" ? { 'type': 'mate', 'value': localVar0332["score"]["moves"] } : { 'type': 'cp', 'value': localVar0332["score"]['value'] }, localVar0331), localVar0334 = Bt(localVar0333);
        let localVar0335;
        localVar0328["length"] > 0x1 && localVar0328[0x1]?.["score"] && (localVar0335 = Bt(Lt(localVar0328[0x1]['score']["type"] === "mate" ? { 'type': "mate", 'value': localVar0328[0x1]["score"]["moves"] } : { 'type': 'cp', 'value': localVar0328[0x1]['score']["value"] }, localVar0331)));
        const localVar0336 = { 'fen': localVar0330, 'turn': localVar0331, 'whiteScore': localVar0333, 'whiteWinPercent': localVar0334, 'bestUci': localVar0332['bestMove'], 'pvLines': localVar0332['pv'], 'altWhiteWinPercent': localVar0335, 'timestamp': Date["now"]() };
        return this["positionRecords"]['set'](localVar0330, localVar0336), this["evaluatePendingMoves"](), this["getSnapshot"]();
    }
    ["recordPlayedMove"](localVar0337, localVar0338, localVar0339, localVar0340) { const localVar0341 = localVar0001, localVar0342 = localVar0337['trim'](), localVar0343 = localVar0338["trim"](), localVar0344 = localVar0342["split"]('\x20')[0x1] || 'w', localVar0345 = this["playedMoves"]["length"] + 0x1; this['playedMoves']["find"](localVar0346 => localVar0346["fromFen"] === localVar0342 && localVar0346["toFen"] === localVar0343) || (this['playedMoves']["push"]({ 'ply': localVar0345, 'fromFen': localVar0342, 'toFen': localVar0343, 'uci': localVar0339, 'san': localVar0340, 'turn': localVar0344, 'isPlayerTurn': localVar0344 === this['playerColor'] }), this["lastFen"] = localVar0343, this["evaluatePendingMoves"]()); }
    ["syncMoveHistory"](localVar0347, localVar0348, localVar0349) {
        const localVar0350 = localVar0001;
        if (!(!localVar0347 || localVar0347["length"] === 0x0)) {
            localVar0349 && (this['playerColor'] = localVar0349);
            try {
                const localVar0351 = new localVar0023();
                for (let localVar0352 = 0x0; localVar0352 < localVar0347['length']; localVar0352++) {
                    const localVar0353 = localVar0347[localVar0352], localVar0354 = localVar0351["fen"](), localVar0355 = localVar0351['move'](localVar0353);
                    if (!localVar0355)
                        break;
                    const localVar0356 = localVar0351["fen"](), localVar0357 = localVar0352 + 0x1, localVar0358 = localVar0355["from"] + localVar0355['to'] + (localVar0355["promotion"] || ''), localVar0359 = localVar0354["split"]('\x20')[0x1] || 'w', localVar0360 = localVar0359 === this["playerColor"];
                    this["playedMoves"]["find"](localVar0361 => localVar0361["ply"] === localVar0357 || localVar0361['fromFen'] === localVar0354 && localVar0361['toFen'] === localVar0356) || this["playedMoves"]['push']({ 'ply': localVar0357, 'fromFen': localVar0354, 'toFen': localVar0356, 'uci': localVar0358, 'san': localVar0353, 'turn': localVar0359, 'isPlayerTurn': localVar0360 });
                }
                localVar0351["fen"]() ? this["lastFen"] = localVar0351["fen"]() : localVar0348 && (this['lastFen'] = localVar0348['trim']()), this["evaluatePendingMoves"]();
            }
            catch { }
        }
    }
    async ["recordPosition"](localVar0362, localVar0363) {
        const localVar0364 = localVar0001;
        let localVar0365 = '', localVar0366 = [];
        if (typeof localVar0362 == 'string' ? (localVar0365 = localVar0362, Array["isArray"](localVar0363) && (localVar0366 = localVar0363)) : (localVar0365 = localVar0362["fen"], localVar0366 = localVar0362["moveHistory"] || [], localVar0362["playerColor"] && (this["playerColor"] = String(localVar0362['playerColor'])["toLowerCase"]()["startsWith"]('b') ? 'b' : 'w')), !localVar0365)
            return this["getSnapshot"]();
        const localVar0367 = localVar0365["trim"]();
        if (localVar0366["length"] > 0x0 && localVar0366["length"] >= this["playedMoves"]["length"] && this["syncMoveHistory"](localVar0366, localVar0367, this['playerColor']), localVar0367 === this["lastFen"] && this["playedMoves"]["length"] > 0x0)
            return this["getSnapshot"]();
        if (!this['lastFen'])
            return this["lastFen"] = localVar0367, this["getSnapshot"]();
        const localVar0368 = this["lastFen"];
        this["lastFen"] = localVar0367;
        let localVar0369 = '', localVar0370 = '';
        try {
            const localVar0371 = new localVar0023(localVar0368)['moves']({ 'verbose': !0x0 });
            for (const localVar0372 of localVar0371) {
                const localVar0373 = new localVar0023(localVar0368);
                if (localVar0373["move"](localVar0372), localVar0373["fen"]()["split"]('\x20')[0x0] === localVar0367["split"]('\x20')[0x0]) {
                    localVar0369 = localVar0372["from"] + localVar0372['to'] + (localVar0372["promotion"] || ''), localVar0370 = localVar0372['san'];
                    break;
                }
            }
        }
        catch { }
        if (localVar0369)
            this["recordPlayedMove"](localVar0368, localVar0367, localVar0369, localVar0370);
        else {
            if (localVar0366["length"] > 0x0) {
                const localVar0374 = localVar0366[localVar0366["length"] - 0x1];
                try {
                    const localVar0375 = new localVar0023(localVar0368)["move"](localVar0374);
                    if (localVar0375) {
                        const localVar0376 = localVar0375["from"] + localVar0375['to'] + (localVar0375["promotion"] || '');
                        this['recordPlayedMove'](localVar0368, localVar0367, localVar0376, localVar0374);
                    }
                }
                catch { }
            }
        }
        return this["getSnapshot"]();
    }
    ["evaluatePendingMoves"]() {
        const localVar0377 = localVar0001;
        for (let localVar0378 = 0x0; localVar0378 < this["playedMoves"]['length']; localVar0378++) {
            const localVar0379 = this["playedMoves"][localVar0378];
            if (localVar0379["evaluatedMove"])
                continue;
            let localVar0380 = this["positionRecords"]['get'](localVar0379["fromFen"]), localVar0381 = this["positionRecords"]["get"](localVar0379['toFen']);
            if (!localVar0380 && localVar0379['fromFen']['startsWith']("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR") && (localVar0380 = { 'fen': localVar0379["fromFen"], 'turn': 'w', 'whiteScore': { 'type': 'cp', 'value': 0x14 }, 'whiteWinPercent': 0x34, 'pvLines': [], 'timestamp': Date["now"]() }, this["positionRecords"]["set"](localVar0379['fromFen'], localVar0380)), !localVar0381)
                try {
                    const localVar0382 = new localVar0023(localVar0379['toFen']);
                    if (localVar0382["isCheckmate"]()) {
                        const localVar0383 = localVar0382["turn"](), localVar0384 = localVar0383 === 'w' ? 0x0 : 0x64;
                        localVar0381 = { 'fen': localVar0379["toFen"], 'turn': localVar0383, 'whiteScore': { 'type': "mate", 'value': localVar0383 === 'w' ? -0x1 : 0x1 }, 'whiteWinPercent': localVar0384, 'pvLines': [], 'timestamp': Date['now']() }, this["positionRecords"]["set"](localVar0379["toFen"], localVar0381);
                    }
                }
                catch { }
            localVar0380 && localVar0380["bestUci"] && localVar0379["uci"] === localVar0380["bestUci"] && (localVar0381 || (localVar0381 = { 'fen': localVar0379["toFen"], 'turn': localVar0379["turn"] === 'w' ? 'b' : 'w', 'whiteScore': localVar0380["whiteScore"], 'whiteWinPercent': localVar0380["whiteWinPercent"], 'pvLines': localVar0380["pvLines"]["slice"](0x1), 'timestamp': Date["now"]() }, this["positionRecords"]["set"](localVar0379["toFen"], localVar0381)));
            let localVar0385;
            try {
                localVar0385 = new localVar0023(localVar0379['fromFen'])["moves"]()["length"];
            }
            catch {
                localVar0385 = void 0x0;
            }
            const localVar0386 = this["playedMoves"]["slice"](0x0, localVar0378 + 0x1)["map"](localVar0387 => localVar0387["san"]), localVar0388 = localVar0378 < 0x8 && sr(localVar0386);
            if (!localVar0380 || !localVar0381) {
                if (localVar0388) {
                    localVar0379["evaluatedMove"] = { 'ply': localVar0379["ply"], 'fromFen': localVar0379["fromFen"], 'toFen': localVar0379["toFen"], 'uci': localVar0379["uci"], 'san': localVar0379['san'], 'turn': localVar0379["turn"], 'classification': "book", 'label': Z["book"], 'color': $["book"], 'winDelta': 0x0, 'moveAccuracy': 0x64, 'isTactical': !0x1, 'attributes': ["BOOK"] }, localVar0379['isPlayerTurn'] && this["statCounts"]["book"]++;
                    continue;
                }
                if (localVar0385 === 0x1) {
                    localVar0379["evaluatedMove"] = { 'ply': localVar0379["ply"], 'fromFen': localVar0379["fromFen"], 'toFen': localVar0379["toFen"], 'uci': localVar0379["uci"], 'san': localVar0379["san"], 'turn': localVar0379["turn"], 'classification': "forced", 'label': Z["forced"], 'color': $["forced"], 'winDelta': 0x0, 'moveAccuracy': 0x64, 'isTactical': !0x1, 'attributes': ["FORCED"] }, localVar0379["isPlayerTurn"] && this["statCounts"]["forced"]++;
                    continue;
                }
                continue;
            }
            let localVar0389, localVar0390;
            localVar0378 > 0x0 && (localVar0389 = this["playedMoves"][localVar0378 - 0x1]?.["uci"], localVar0390 = this['playedMoves'][localVar0378 - 0x1]?.["fromFen"]);
            const localVar0391 = !(localVar0380["bestUci"] && localVar0379['uci'] === localVar0380["bestUci"]) && localVar0388, localVar0392 = ir({ 'fenBefore': localVar0379['fromFen'], 'fenAfter': localVar0379["toFen"], 'playedUci': localVar0379["uci"], 'bestUci': localVar0380["bestUci"], 'pvLines': localVar0380["pvLines"], 'prevWhiteWinPercent': localVar0380["whiteWinPercent"], 'currWhiteWinPercent': localVar0381["whiteWinPercent"], 'altLineWinPercent': localVar0380["altWhiteWinPercent"], 'isBook': localVar0391, 'legalMovesCount': localVar0385, 'previousMoves': { 'opponentUci': localVar0389, 'fenTwoMovesAgo': localVar0390 } }), localVar0393 = io(localVar0379["turn"] === 'w' ? Math["max"](0x0, localVar0380["whiteWinPercent"] - localVar0381["whiteWinPercent"]) : Math['max'](0x0, localVar0381['whiteWinPercent'] - localVar0380["whiteWinPercent"]));
            localVar0379['evaluatedMove'] = { 'ply': localVar0379["ply"], 'fromFen': localVar0379['fromFen'], 'toFen': localVar0379["toFen"], 'uci': localVar0379["uci"], 'san': localVar0379["san"], 'turn': localVar0379["turn"], 'classification': localVar0392["classification"], 'label': localVar0392["label"], 'color': localVar0392["color"], 'winDelta': localVar0392["winDelta"], 'moveAccuracy': localVar0393, 'isTactical': localVar0392["isTactical"], 'attributes': localVar0392['attributes'] }, localVar0379["isPlayerTurn"] && this["statCounts"][localVar0392["classification"]]++;
        }
    }
    ["getReport"]() {
        const localVar0394 = localVar0001, localVar0395 = this["playedMoves"]["map"](localVar0396 => localVar0396["evaluatedMove"])["filter"](localVar0397 => localVar0397 !== void 0x0), localVar0398 = this["playedMoves"]["filter"](localVar0399 => localVar0399["isPlayerTurn"] && localVar0399["evaluatedMove"]), localVar0400 = [], localVar0401 = [];
        if (this['playedMoves']['length'] > 0x0) {
            const localVar0402 = this["playedMoves"][0x0]["fromFen"], localVar0403 = this['positionRecords']["get"](localVar0402);
            localVar0403 ? (localVar0400["push"](localVar0403["whiteWinPercent"]), localVar0401["push"](localVar0403["whiteScore"])) : (localVar0400['push'](0x34), localVar0401["push"]({ 'type': 'cp', 'value': 0x14 }));
        }
        for (const localVar0404 of this['playedMoves']) {
            const localVar0405 = this["positionRecords"]["get"](localVar0404['toFen']);
            localVar0405 && (localVar0400["push"](localVar0405["whiteWinPercent"]), localVar0401["push"](localVar0405["whiteScore"]));
        }
        const localVar0406 = Yo(localVar0400), localVar0407 = tr(localVar0401, this['playerColor'] === 'w' ? this["playerRating"] : this["opponentRating"], this["playerColor"] === 'b' ? this["playerRating"] : this["opponentRating"]);
        let localVar0408 = this["playerColor"] === 'w' ? localVar0406["white"] : localVar0406["black"], localVar0409 = this['playerColor'] === 'w' ? localVar0406['black'] : localVar0406["white"];
        if (localVar0398["length"] > 0x0) {
            const localVar0410 = localVar0398["map"](localVar0411 => localVar0411["evaluatedMove"]["moveAccuracy"]), localVar0412 = localVar0410["reduce"]((localVar0413, localVar0414) => localVar0413 + localVar0414, 0x0) / localVar0410["length"];
            localVar0408 = Math['round'](localVar0412);
        }
        return { 'whiteAccuracy': localVar0406['white'], 'blackAccuracy': localVar0406["black"], 'playerAccuracy': localVar0408, 'opponentAccuracy': localVar0409, 'whiteElo': localVar0407["whiteElo"], 'blackElo': localVar0407["blackElo"], 'whiteAcpl': localVar0407["whiteAcpl"], 'blackAcpl': localVar0407["blackAcpl"], 'statCounts': { ...this["statCounts"] }, 'moves': localVar0395, 'evaluatedMoveCount': localVar0395["length"], 'isComplete': localVar0395['length'] === this["playedMoves"]['length'] && this["playedMoves"]['length'] > 0x0 };
    }
    ['getSnapshot']() { const localVar0415 = localVar0001, localVar0416 = this["getReport"](), localVar0417 = this['playedMoves']["filter"](localVar0418 => localVar0418["isPlayerTurn"] && localVar0418["evaluatedMove"])["length"] >= 0x1, localVar0419 = localVar0417 ? Math["round"](localVar0416["playerAccuracy"]) : 0x0, localVar0420 = localVar0417 ? this['playerColor'] === 'w' ? localVar0416['whiteElo'] : localVar0416["blackElo"] : 0x0; let localVar0421 = "#71717a", localVar0422 = '—', localVar0423 = this['playedMoves']['length'] > 0x0 ? "Calculating..." : "Pending"; return localVar0417 && (localVar0419 >= 0x55 ? (localVar0421 = "#22c55e", localVar0422 = '↗', localVar0423 = 'Superb') : localVar0419 >= 0x46 ? (localVar0421 = "#81b64c", localVar0422 = '→', localVar0423 = 'Solid') : localVar0419 >= 0x32 ? (localVar0421 = "#f7c631", localVar0422 = '↘', localVar0423 = "Inaccurate") : (localVar0421 = "#fa412d", localVar0422 = '↓', localVar0423 = "Struggling")), { 'accuracy': { 'cardVariant': localVar0419 >= 0x50 ? 'UP' : localVar0419 >= 0x3c ? "AVG" : "DOWN", 'cardBgColor': "rgba(34, 197, 94, 0.08)", 'cardBorderColor': "rgba(34, 197, 94, 0.18)", 'accuracy': localVar0419, 'value': localVar0419, 'accuColor': localVar0421, 'status': localVar0417 ? 'Active' : 'pending', 'textColor': localVar0421, 'trendIcon': localVar0422, 'trendText': localVar0423, 'elo': localVar0420 }, 'perfStats': [{ 'label': "BEST", 'value': this["statCounts"]["best"], 'color': $["best"], 'active': this['statCounts']["best"] > 0x0, 'tooltip': "Best engine moves" }, { 'label': "BRILL", 'value': this["statCounts"]['brilliant'], 'color': $["brilliant"], 'active': this['statCounts']['brilliant'] > 0x0, 'tooltip': "Brilliant piece sacrifices" }, { 'label': "GREAT", 'value': this["statCounts"]["great"], 'color': $["great"], 'active': this["statCounts"]["great"] > 0x0, 'tooltip': "Great critical moves" }, { 'label': "EXCE", 'value': this["statCounts"]["excellent"], 'color': $['excellent'], 'active': this['statCounts']["excellent"] > 0x0, 'tooltip': "Excellent moves" }, { 'label': "GOOD", 'value': this["statCounts"]["good"], 'color': $['good'], 'active': this["statCounts"]["good"] > 0x0, 'tooltip': "Good practical moves" }, { 'label': "BOOK", 'value': this["statCounts"]["book"], 'color': $["book"], 'active': this["statCounts"]["book"] > 0x0, 'tooltip': "Opening book moves" }, { 'label': 'FRCD', 'value': this['statCounts']["forced"], 'color': $['forced'], 'active': this['statCounts']["forced"] > 0x0, 'tooltip': "Forced legal moves" }, { 'label': "INACC", 'value': this["statCounts"]["inaccuracy"], 'color': $["inaccuracy"], 'active': this["statCounts"]["inaccuracy"] > 0x0, 'tooltip': "Inaccuracies" }, { 'label': "MIST", 'value': this['statCounts']['mistake'], 'color': $["mistake"], 'active': this["statCounts"]["mistake"] > 0x0, 'tooltip': "Mistakes" }, { 'label': "MISS", 'value': this['statCounts']["miss"], 'color': $["miss"], 'active': this["statCounts"]["miss"] > 0x0, 'tooltip': "Missed opportunities" }, { 'label': 'BLUND', 'value': this["statCounts"]['blunder'], 'color': $['blunder'], 'active': this['statCounts']["blunder"] > 0x0, 'tooltip': "Blunders" }], 'report': localVar0416 }; }
}, De = { 'p': "pawn", 'n': 'knight', 'b': "bishop", 'r': "rook", 'q': 'queen', 'k': 'king' }, Mn = class {
    static ["explainMove"](localVar0424, localVar0425, localVar0426 = [], localVar0427) {
        const localVar0428 = localVar0001;
        if (!localVar0425 || localVar0425["length"] < 0x4)
            return { 'headline': "Engine Recommendation", 'summary': "Top evaluated line by the engine.", 'motifs': ["Best move"] };
        const localVar0429 = localVar0425["slice"](0x0, 0x2), localVar0430 = localVar0425["slice"](0x2, 0x4), localVar0431 = localVar0425["length"] > 0x4 ? localVar0425[0x4] : void 0x0;
        let localVar0432;
        try {
            localVar0432 = new localVar0023(localVar0424);
        }
        catch {
            return { 'headline': "Position Analysis", 'summary': "Plays "["concat"](localVar0425, '.'), 'motifs': ["Candidate Move"] };
        }
        const localVar0433 = localVar0432["get"](localVar0429), localVar0434 = localVar0432["get"](localVar0430);
        let localVar0435 = null;
        try {
            localVar0435 = localVar0432["move"]({ 'from': localVar0429, 'to': localVar0430, 'promotion': localVar0431 });
        }
        catch { }
        const localVar0436 = localVar0433 && De[localVar0433["type"]] || "piece", localVar0437 = [], localVar0438 = [];
        let localVar0439;
        if (localVar0435?.["san"]["includes"]('#') || localVar0432["isCheckmate"]())
            return localVar0437["push"]("Checkmate"), localVar0438["push"]("Delivers checkmate! The opponent king has no legal moves to escape."), { 'headline': "Winning Checkmate", 'summary': localVar0438["join"]('\x20'), 'motifs': localVar0437 };
        if ((localVar0435?.['san']["includes"]('+') || localVar0432['inCheck']()) && (localVar0437["push"]('Check'), localVar0438["push"]("Puts the opponent king in check, seizing the initiative and forcing an immediate defense.")), localVar0434) {
            const localVar0440 = De[localVar0434["type"]] || "piece";
            localVar0437["push"]("Capture"), localVar0438['push']("Captures the opponent's "["concat"](localVar0440, " on ")["concat"](localVar0430, ", gaining material advantage or removing an active piece."));
        }
        (localVar0435?.["san"] === "O-O" || localVar0435?.["san"] === "O-O-O") && (localVar0437["push"]("Castling"), localVar0438['push']("Castles the king into safety and connects the rooks for active open-file operations.")), ['d4', 'e4', 'd5', 'e5', 'c4', 'f4', 'c5', 'f5']["includes"](localVar0430) && (localVar0437["push"]("Center Control"), localVar0438["push"]('Establishes\x20strong\x20central\x20presence\x20on\x20'["concat"](localVar0430, ", restricting opponent piece mobility."))), (localVar0433?.["type"] === 'n' || localVar0433?.["type"] === 'b') && ['1', '8']["includes"](localVar0429[0x1]) && (localVar0437["push"]("Development"), localVar0438['push']("Develops the "["concat"](localVar0436, " from its starting square toward active central squares."))), localVar0431 && (localVar0437["push"]("Promotion"), localVar0438['push']("Promotes the pawn to a "['concat'](De[localVar0431] || 'queen', '!')));
        try {
            localVar0432['moves']({ 'verbose': !0x0 });
            const localVar0441 = [], localVar0442 = localVar0432["moves"]({ 'verbose': !0x0 });
            for (const localVar0443 of localVar0442)
                localVar0443["captured"] && localVar0443["from"] === localVar0430 && localVar0441['push'](De[localVar0443['captured']] || "piece");
            localVar0441['length'] > 0x0 && (localVar0439 = 'Attacks\x20opponent\x20'["concat"](Array["from"](new Set(localVar0441))['join'](" and "), ", creating immediate tactical pressure."), localVar0437["push"]("Attack"));
        }
        catch { }
        let localVar0444;
        return localVar0426['length'] > 0x1 && (localVar0444 = 'Opponent\x27s\x20best\x20resource\x20is\x20'["concat"](localVar0426[0x1], '.')), localVar0438["length"] === 0x0 && localVar0438["push"]("Improves the position of the "['concat'](localVar0436, " and preserves positive evaluation (")["concat"](localVar0427 || "favorable", ').')), { 'headline': localVar0437["length"] > 0x0 ? localVar0437["slice"](0x0, 0x2)["join"]('\x20&\x20') : "Strong "["concat"](localVar0436["toUpperCase"](), '\x20Move'), 'summary': localVar0438["join"]('\x20'), 'motifs': localVar0437["length"] > 0x0 ? localVar0437 : ['Positional\x20Improvement'], 'threat': localVar0439, 'expectedReply': localVar0444, 'alternativeComparison': "Alternatives allow opponent counterplay or concede tactical initiative." };
    }
};
function lr(localVar0445, localVar0446 = !0x1) { const localVar0447 = localVar0001; return localVar0446 ? "review" : !localVar0445 || localVar0445 <= 0x0 ? "blitz" : localVar0445 <= 0x78 ? "bullet" : localVar0445 <= 0x12c ? "blitz" : localVar0445 <= 0x384 ? "rapid" : "classical"; }
function dr(localVar0448 = "blitz", localVar0449 = 0x3, localVar0450) {
    const localVar0451 = localVar0001, localVar0452 = localVar0450 ?? (typeof navigator < 'u' && navigator["hardwareConcurrency"] ? navigator["hardwareConcurrency"] : 0x4), localVar0453 = Math['max'](0x1, Math["min"](0x4, localVar0452 - 0x1));
    switch (localVar0448) {
        case 'bullet': return { 'depth': 0xa, 'movetime': 0x78, 'multiPV': Math["min"](0x2, Math["max"](0x1, localVar0449)), 'debounceMs': 0x28, 'uiThrottleMs': 0x3c, 'hashMb': 0x10, 'threads': localVar0453 };
        case "blitz": return { 'depth': 0xc, 'movetime': 0xfa, 'multiPV': Math["min"](0x3, Math['max'](0x1, localVar0449)), 'debounceMs': 0x46, 'uiThrottleMs': 0x50, 'hashMb': 0x20, 'threads': localVar0453 };
        case "rapid": return { 'depth': 0xf, 'movetime': void 0x0, 'multiPV': Math["max"](0x1, Math['min'](0x5, localVar0449)), 'debounceMs': 0x6e, 'uiThrottleMs': 0x64, 'hashMb': 0x20, 'threads': localVar0453 };
        case "classical": return { 'depth': 0x11, 'movetime': void 0x0, 'multiPV': Math["max"](0x1, Math['min'](0x5, localVar0449)), 'debounceMs': 0x96, 'uiThrottleMs': 0x78, 'hashMb': 0x40, 'threads': localVar0453 };
        case "review": return { 'depth': 0x12, 'movetime': 0x190, 'multiPV': 0x1, 'debounceMs': 0x0, 'uiThrottleMs': 0x64, 'hashMb': 0x40, 'threads': localVar0453 };
        default: return { 'depth': 0xc, 'movetime': 0xfa, 'multiPV': Math["min"](0x3, localVar0449), 'debounceMs': 0x50, 'uiThrottleMs': 0x50, 'hashMb': 0x20, 'threads': localVar0453 };
    }
}
var qe = class {
    static ['categorizeGameSpeed'] = lr;
    static ["getBudget"] = dr;
}, Ge = class extends Error {
    constructor(localVar0454, localVar0455) { const localVar0456 = localVar0001; super(localVar0454), this["engineId"] = localVar0455, this['name'] = "EngineError"; }
}, it = class extends Ge {
    constructor(localVar0457, localVar0458, localVar0459) { const localVar0460 = localVar0001; super('['["concat"](localVar0458 || 'Engine', "] Initialization failed: ")['concat'](localVar0457), localVar0458), this["cause"] = localVar0459, this['name'] = "EngineInitializationError"; }
}, $t = class extends Ge {
    constructor(localVar0461, localVar0462, localVar0463) { const localVar0464 = localVar0001; super('['["concat"](localVar0462 || "Engine", "] Worker error: ")['concat'](localVar0461), localVar0462), this["originalError"] = localVar0463, this["name"] = 'EngineWorkerError'; }
}, pr = class extends Ge {
    constructor(localVar0465, localVar0466) { const localVar0467 = localVar0001; super('['["concat"](localVar0466 || "Engine", ']\x20Protocol\x20violation:\x20')["concat"](localVar0465), localVar0466), this["name"] = "EngineProtocolError"; }
}, Y = class extends Ge {
    constructor(localVar0468) { const localVar0469 = localVar0001; super('['['concat'](localVar0468 || "Engine", "] Provider has been disposed and cannot accept requests"), localVar0468), this["name"] = 'EngineDisposedError'; }
}, $e = class ao {
    static ["formatScore"](localVar0470) {
        const localVar0471 = localVar0001;
        if (localVar0470['type'] === "mate")
            return localVar0470['moves'] >= 0x0 ? 'M'["concat"](localVar0470["moves"]) : '-M'['concat'](Math["abs"](localVar0470["moves"]));
        const localVar0472 = localVar0470["value"] / 0x64, localVar0473 = localVar0472["toFixed"](0x2);
        return localVar0472 > 0x0 ? '+'["concat"](localVar0473) : localVar0472 === 0x0 ? "0.00" : localVar0473;
    }
    static ['parseId'](localVar0474) {
        const localVar0475 = localVar0001, localVar0476 = localVar0474['trim']();
        if (!localVar0476['startsWith']("id "))
            return null;
        const localVar0477 = localVar0476["split"](/\s+/);
        if (localVar0477["length"] < 0x3)
            return null;
        const localVar0478 = localVar0477[0x1];
        return localVar0478 !== 'name' && localVar0478 !== "author" ? null : { 'type': localVar0478, 'value': localVar0477["slice"](0x2)["join"]('\x20'), 'raw': localVar0476 };
    }
    static ['parseOption'](localVar0479) {
        const localVar0480 = localVar0001, localVar0481 = localVar0479['trim']();
        if (!localVar0481['startsWith']("option name "))
            return null;
        const localVar0482 = localVar0481["slice"](0xc), localVar0483 = localVar0482["indexOf"]('\x20type\x20');
        if (localVar0483 === -0x1)
            return null;
        const localVar0484 = localVar0482["slice"](0x0, localVar0483)["trim"](), localVar0485 = localVar0482["slice"](localVar0483 + 0x6)['trim']()["split"](/\s+/);
        if (localVar0485['length'] === 0x0)
            return null;
        const localVar0486 = localVar0485[0x0];
        let localVar0487, localVar0488, localVar0489;
        const localVar0490 = [];
        for (let localVar0491 = 0x1; localVar0491 < localVar0485["length"]; localVar0491++) {
            const localVar0492 = localVar0485[localVar0491];
            if (localVar0492 === 'default' && localVar0491 + 0x1 < localVar0485["length"]) {
                const localVar0493 = localVar0485[localVar0491 + 0x1];
                localVar0486 === "check" ? localVar0487 = localVar0493 === "true" : localVar0486 === 'spin' ? localVar0487 = parseInt(localVar0493, 0xa) : localVar0487 = localVar0493 === "<empty>" ? '' : localVar0493, localVar0491++;
            }
            else
                localVar0492 === "min" && localVar0491 + 0x1 < localVar0485["length"] ? (localVar0488 = parseInt(localVar0485[localVar0491 + 0x1], 0xa), localVar0491++) : localVar0492 === "max" && localVar0491 + 0x1 < localVar0485["length"] ? (localVar0489 = parseInt(localVar0485[localVar0491 + 0x1], 0xa), localVar0491++) : localVar0492 === 'var' && localVar0491 + 0x1 < localVar0485["length"] && (localVar0490["push"](localVar0485[localVar0491 + 0x1]), localVar0491++);
        }
        return { 'name': localVar0484, 'type': localVar0486, 'defaultValue': localVar0487, 'min': localVar0488, 'max': localVar0489, 'vars': localVar0490["length"] > 0x0 ? localVar0490 : void 0x0, 'raw': localVar0481 };
    }
    static ['parseInfo'](localVar0494) {
        const localVar0495 = localVar0001, localVar0496 = localVar0494["trim"]();
        if (!localVar0496["startsWith"]("info"))
            return null;
        const localVar0497 = localVar0496["split"](/\s+/);
        let localVar0498, localVar0499, localVar0500 = 0x1, localVar0501, localVar0502, localVar0503, localVar0504, localVar0505;
        for (let localVar0506 = 0x1; localVar0506 < localVar0497["length"]; localVar0506++) {
            const localVar0507 = localVar0497[localVar0506];
            if (localVar0507 === "depth" && localVar0506 + 0x1 < localVar0497["length"])
                localVar0498 = parseInt(localVar0497[localVar0506 + 0x1], 0xa), localVar0506++;
            else {
                if (localVar0507 === "seldepth" && localVar0506 + 0x1 < localVar0497["length"])
                    localVar0499 = parseInt(localVar0497[localVar0506 + 0x1], 0xa), localVar0506++;
                else {
                    if (localVar0507 === 'multipv' && localVar0506 + 0x1 < localVar0497["length"])
                        localVar0500 = parseInt(localVar0497[localVar0506 + 0x1], 0xa) || 0x1, localVar0506++;
                    else {
                        if (localVar0507 === "nodes" && localVar0506 + 0x1 < localVar0497["length"])
                            localVar0502 = parseInt(localVar0497[localVar0506 + 0x1], 0xa), localVar0506++;
                        else {
                            if (localVar0507 === 'nps' && localVar0506 + 0x1 < localVar0497["length"])
                                localVar0503 = parseInt(localVar0497[localVar0506 + 0x1], 0xa), localVar0506++;
                            else {
                                if (localVar0507 === "time" && localVar0506 + 0x1 < localVar0497["length"])
                                    localVar0504 = parseInt(localVar0497[localVar0506 + 0x1], 0xa), localVar0506++;
                                else {
                                    if (localVar0507 === "score" && localVar0506 + 0x2 < localVar0497['length']) {
                                        const localVar0508 = localVar0497[localVar0506 + 0x1], localVar0509 = parseInt(localVar0497[localVar0506 + 0x2], 0xa);
                                        localVar0508 === 'cp' && !isNaN(localVar0509) ? localVar0501 = { 'type': 'cp', 'value': localVar0509 } : localVar0508 === "mate" && !isNaN(localVar0509) && (localVar0501 = { 'type': "mate", 'moves': localVar0509 }), localVar0506 += 0x2;
                                    }
                                    else {
                                        if (localVar0507 === 'pv') {
                                            localVar0505 = localVar0497["slice"](localVar0506 + 0x1);
                                            break;
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        if (localVar0498 === void 0x0 && localVar0501 === void 0x0 && !localVar0505)
            return null;
        const localVar0510 = localVar0501 ? ao["formatScore"](localVar0501) : void 0x0, localVar0511 = localVar0505 && localVar0505["length"] > 0x0 ? localVar0505[0x0] : void 0x0;
        return { 'depth': localVar0498, 'seldepth': localVar0499, 'multipv': localVar0500, 'score': localVar0501, 'formattedScore': localVar0510, 'pv': localVar0505, 'bestMove': localVar0511, 'nodes': localVar0502, 'nps': localVar0503, 'timeMs': localVar0504, 'raw': localVar0496 };
    }
    static ['parseBestMove'](localVar0512) {
        const localVar0513 = localVar0001, localVar0514 = localVar0512["trim"]();
        if (!localVar0514["startsWith"]("bestmove"))
            return null;
        const localVar0515 = localVar0514['split'](/\s+/);
        if (localVar0515["length"] < 0x2)
            return null;
        const localVar0516 = localVar0515[0x1];
        let localVar0517;
        return localVar0515['length'] >= 0x4 && localVar0515[0x2] === 'ponder' && (localVar0517 = localVar0515[0x3]), { 'bestMove': localVar0516 === '(none)' ? '' : localVar0516, 'ponder': localVar0517, 'raw': localVar0514 };
    }
}, vt = class {
    ['worker'] = null;
    ['isDisposed'] = !0x1;
    ['isInitialized'] = !0x1;
    ["isSearching"] = !0x1;
    ["capabilities"] = { 'name': "Unknown Engine", 'isLocal': !0x0, 'supportsMultiPV': !0x1, 'maxMultiPV': 0x1, 'supportsEloLimit': !0x1, 'supportsThreads': !0x1, 'maxThreads': 0x1, 'supportsHash': !0x1, 'maxHashMb': 0x10, 'supportsDepth': !0x0, 'supportsMoveTime': !0x0, 'options': {} };
    ["lineListeners"] = new Set();
    ['activeInfoCallback'] = null;
    ['activeBestMoveResolver'] = null;
    ["readyOkResolvers"] = [];
    ["createdBlobUrl"] = null;
    constructor(localVar0518) { const localVar0519 = localVar0001; this["options"] = localVar0518; }
    ["getCapabilities"]() { const localVar0520 = localVar0001; return { ...this["capabilities"], 'options': { ...this["capabilities"]["options"] } }; }
    ["isReadyState"]() { const localVar0521 = localVar0001; return this["isInitialized"] && !this["isDisposed"] && this["worker"] !== null; }
    ["getIsSearching"]() { const localVar0522 = localVar0001; return this["isSearching"]; }
    async ['init']() {
        const localVar0523 = localVar0001;
        if (this["isInitialized"])
            return this["capabilities"];
        if (this["isDisposed"])
            throw new Y(this['options']['engineId']);
        const localVar0524 = this["options"]["handshakeTimeoutMs"] || 0x2710;
        return this["worker"] = await this['createWorkerInstance'](), new Promise((localVar0525, localVar0526) => {
            const localVar0527 = localVar0523;
            let localVar0528 = null;
            try {
                this["worker"]["onmessage"] = localVar0529 => { const localVar0530 = localVar0527; this["handleWorkerLine"](typeof localVar0529['data'] == "string" ? localVar0529["data"] : ''); }, this["worker"]['onerror'] = localVar0531 => { const localVar0532 = localVar0527, localVar0533 = new $t(localVar0531["message"] || 'Web\x20Worker\x20threw\x20an\x20unhandled\x20error', this["options"]['engineId'], localVar0531); this["isInitialized"] || (localVar0528 && clearTimeout(localVar0528), localVar0526(localVar0533)); }, localVar0528 = setTimeout(() => { const localVar0534 = localVar0527; localVar0526(new it("Handshake timed out after "["concat"](localVar0524, 'ms\x20waiting\x20for\x20uciok/readyok'), this["options"]["engineId"])); }, localVar0524);
                const localVar0535 = localVar0536 => { const localVar0537 = localVar0527, localVar0538 = $e["parseId"](localVar0536); localVar0538 && (localVar0538["type"] === "name" && (this["capabilities"]['name'] = localVar0538['value']), localVar0538["type"] === "author" && (this["capabilities"]["author"] = localVar0538["value"])); const localVar0539 = $e['parseOption'](localVar0536); localVar0539 && (this["capabilities"]["options"][localVar0539["name"]] = localVar0539, this['updateCapabilityFromOption'](localVar0539)), localVar0536["trim"]() === "uciok" && (this["lineListeners"]["delete"](localVar0535), this['waitForReady']()["then"](() => { const localVar0540 = localVar0537; localVar0528 && clearTimeout(localVar0528), this["isInitialized"] = !0x0, localVar0525(this["getCapabilities"]()); })["catch"](localVar0541 => { localVar0528 && clearTimeout(localVar0528), localVar0526(localVar0541); }), this["send"]("isready")); };
                this["lineListeners"]["add"](localVar0535), this["send"]("uci");
            }
            catch (localVar0542) {
                localVar0528 && clearTimeout(localVar0528), localVar0526(new it(localVar0542 instanceof Error ? localVar0542["message"] : String(localVar0542), this["options"]['engineId'], localVar0542));
            }
        });
    }
    ["updateCapabilityFromOption"](localVar0543) { const localVar0544 = localVar0001; localVar0543['name'] === "MultiPV" ? (this['capabilities']["supportsMultiPV"] = !0x0, localVar0543["max"] !== void 0x0 && (this["capabilities"]["maxMultiPV"] = localVar0543["max"])) : localVar0543["name"] === 'UCI_Elo' || localVar0543['name'] === "UCI_LimitStrength" ? (this["capabilities"]["supportsEloLimit"] = !0x0, localVar0543["min"] !== void 0x0 && (this["capabilities"]["minElo"] = localVar0543["min"]), localVar0543['max'] !== void 0x0 && (this["capabilities"]['maxElo'] = localVar0543["max"])) : localVar0543["name"] === "Threads" ? (this["capabilities"]["supportsThreads"] = !0x0, localVar0543['max'] !== void 0x0 && (this['capabilities']['maxThreads'] = localVar0543["max"])) : localVar0543['name'] === "Hash" && (this["capabilities"]["supportsHash"] = !0x0, localVar0543["max"] !== void 0x0 && (this["capabilities"]["maxHashMb"] = localVar0543["max"])); }
    ['waitForReady'](localVar0545 = 0x1388) {
        const localVar0546 = localVar0001;
        if (this["isDisposed"])
            throw new Y(this['options']["engineId"]);
        return new Promise((localVar0547, localVar0548) => { const localVar0549 = localVar0546, localVar0550 = setTimeout(() => { const localVar0551 = localVar0002, localVar0552 = this['readyOkResolvers']['indexOf'](localVar0553); localVar0552 !== -0x1 && this["readyOkResolvers"]["splice"](localVar0552, 0x1), localVar0548(new pr("Timed out waiting for readyok", this["options"]['engineId'])); }, localVar0545), localVar0553 = () => { clearTimeout(localVar0550), localVar0547(); }; this["readyOkResolvers"]["push"](localVar0553), this['send']("isready"); });
    }
    ["setOption"](localVar0554, localVar0555) { const localVar0556 = localVar0001; this['send']("setoption name "["concat"](localVar0554, '\x20value\x20')["concat"](localVar0555)); }
    ["applyUniversalOptions"](localVar0557) {
        const localVar0558 = localVar0001;
        if (localVar0557["hashMb"] !== void 0x0 && this["capabilities"]["supportsHash"]) {
            const localVar0559 = Math["max"](0x1, Math["min"](this['capabilities']['maxHashMb'] || 0x800, localVar0557["hashMb"]));
            this['setOption']("Hash", localVar0559);
        }
        if (localVar0557["threads"] !== void 0x0 && this["capabilities"]["supportsThreads"]) {
            const localVar0560 = Math["max"](0x1, Math["min"](this["capabilities"]["maxThreads"] || 0x20, localVar0557["threads"]));
            this['setOption']("Threads", localVar0560);
        }
        if (localVar0557["multiPV"] !== void 0x0 && this["capabilities"]['supportsMultiPV']) {
            const localVar0561 = Math['max'](0x1, Math['min'](this["capabilities"]["maxMultiPV"] || 0x100, localVar0557["multiPV"]));
            this["setOption"]("MultiPV", localVar0561);
        }
        if (localVar0557["analyseMode"] && this["capabilities"]["options"]["UCI_AnalyseMode"] && this["setOption"]('UCI_AnalyseMode', "true"), localVar0557["ponder"] === !0x1 && this["capabilities"]['options']['Ponder'] && this['setOption']("Ponder", 'false'), localVar0557["custom"]) {
            for (const [localVar0562, localVar0563] of Object["entries"](localVar0557["custom"]))
                this['setOption'](localVar0562, localVar0563);
        }
    }
    async ["newGame"]() { const localVar0564 = localVar0001; this["send"]("ucinewgame"), await this["waitForReady"](); }
    ["setPosition"](localVar0565, localVar0566) { const localVar0567 = localVar0001; let localVar0568 = "position fen "["concat"](localVar0565); localVar0566 && localVar0566["length"] > 0x0 && (localVar0568 += " moves "["concat"](localVar0566["join"]('\x20'))), this["send"](localVar0568); }
    ['go'](localVar0569, localVar0570) {
        const localVar0571 = localVar0001;
        if (this["isDisposed"])
            throw new Y(this["options"]["engineId"]);
        return this["isSearching"] && this['stop'](), this["isSearching"] = !0x0, this["activeInfoCallback"] = localVar0570 || null, new Promise(localVar0572 => { const localVar0573 = localVar0571; this["activeBestMoveResolver"] = localVar0574 => { const localVar0575 = localVar0573; this["isSearching"] = !0x1, this['activeInfoCallback'] = null, this["activeBestMoveResolver"] = null, localVar0572(localVar0574); }; let localVar0576 = 'go'; localVar0569["depth"] !== void 0x0 ? localVar0576 += " depth "["concat"](localVar0569["depth"]) : localVar0569["movetime"] !== void 0x0 ? localVar0576 += " movetime "["concat"](localVar0569["movetime"]) : localVar0576 += " depth 15", this["send"](localVar0576); });
    }
    ["stop"]() { const localVar0577 = localVar0001; this["worker"] && this["isSearching"] && this["send"]("stop"); }
    ["send"](localVar0578) {
        const localVar0579 = localVar0001;
        if (!(!this["worker"] || this["isDisposed"]))
            try {
                this["worker"]["postMessage"](localVar0578);
            }
            catch (localVar0580) {
                throw new $t("Failed to post command: "["concat"](localVar0578), this['options']["engineId"], localVar0580);
            }
    }
    async ["createWorkerInstance"]() {
        const localVar0581 = localVar0001;
        if (this["options"]["workerFactory"])
            return this["options"]["workerFactory"]();
        if (!this["options"]["workerScriptUrl"])
            throw new Error('Neither\x20workerScriptUrl\x20nor\x20workerFactory\x20provided\x20to\x20UCIClient');
        const localVar0582 = this["options"]["workerScriptUrl"], localVar0583 = typeof window < 'u' && window["location"] && window["location"]['protocol'] === "chrome-extension:", localVar0584 = localVar0582["startsWith"]("chrome-extension://");
        if (!localVar0583 && localVar0584 && typeof fetch < 'u') {
            const [localVar0585, localVar0586] = localVar0582["split"]('#'), localVar0587 = await fetch(localVar0585);
            if (!localVar0587['ok'])
                throw new Error('Failed\x20to\x20fetch\x20engine\x20worker\x20script\x20('["concat"](localVar0587['status'], '):\x20')['concat'](localVar0587["statusText"]));
            const localVar0588 = await localVar0587["text"](), localVar0589 = (localVar0586 ? '(function()\x20{\x0a\x20\x20var\x20targetHash\x20=\x20\x27#'["concat"](localVar0586, '\x27;\x0a\x20\x20try\x20{\x0a\x20\x20\x20\x20Object.defineProperty(self.location,\x20\x27hash\x27,\x20{\x20value:\x20targetHash,\x20configurable:\x20true,\x20writable:\x20true\x20});\x0a\x20\x20}\x20catch(e1)\x20{\x0a\x20\x20\x20\x20try\x20{\x0a\x20\x20\x20\x20\x20\x20if\x20(typeof\x20WorkerLocation\x20!==\x20\x27undefined\x27\x20&&\x20WorkerLocation.prototype)\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20Object.defineProperty(WorkerLocation.prototype,\x20\x27hash\x27,\x20{\x20get:\x20function()\x20{\x20return\x20targetHash;\x20},\x20configurable:\x20true\x20});\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20}\x20catch(e2)\x20{}\x0a\x20\x20}\x0a})();\x0a') : '') + localVar0588, localVar0590 = new Blob([localVar0589], { 'type': 'application/javascript' });
            return this["createdBlobUrl"] = URL['createObjectURL'](localVar0590), new Worker(this['createdBlobUrl']);
        }
        return new Worker(localVar0582);
    }
    async ['dispose']() {
        const localVar0591 = localVar0001;
        if (!this["isDisposed"]) {
            if (this['isDisposed'] = !0x0, this["isSearching"] = !0x1, this['isInitialized'] = !0x1, this["worker"]) {
                try {
                    this["worker"]["postMessage"]("quit"), this["worker"]["terminate"]();
                }
                catch { }
                this["worker"] = null;
            }
            if (this['createdBlobUrl']) {
                try {
                    URL["revokeObjectURL"](this['createdBlobUrl']);
                }
                catch { }
                this["createdBlobUrl"] = null;
            }
            this["lineListeners"]["clear"](), this["readyOkResolvers"]["length"] = 0x0, this["activeInfoCallback"] = null, this['activeBestMoveResolver'] = null;
        }
    }
    ["handleWorkerLine"](localVar0592) {
        const localVar0593 = localVar0001, localVar0594 = localVar0592["split"]('\x0a');
        for (const localVar0595 of localVar0594) {
            const localVar0596 = localVar0595["trim"]();
            if (localVar0596) {
                for (const localVar0597 of [...this['lineListeners']])
                    localVar0597(localVar0596);
                if (localVar0596 === 'readyok') {
                    const localVar0598 = this["readyOkResolvers"]["shift"]();
                    localVar0598 && localVar0598();
                    continue;
                }
                if (localVar0596["startsWith"]('info')) {
                    const localVar0599 = $e["parseInfo"](localVar0596);
                    localVar0599 && this["activeInfoCallback"] && this["activeInfoCallback"](localVar0599);
                    continue;
                }
                if (localVar0596['startsWith']("bestmove")) {
                    const localVar0600 = $e["parseBestMove"](localVar0596);
                    localVar0600 && this["activeBestMoveResolver"] && this["activeBestMoveResolver"](localVar0600);
                    continue;
                }
            }
        }
    }
}, oe = class so {
    static ["calculateWinPercent"](localVar0601) { return ot(localVar0601); }
    static ["toEnginePV"](localVar0602) { const localVar0603 = localVar0001; return !localVar0602["score"] || !localVar0602['bestMove'] ? null : { 'multipv': localVar0602["multipv"] || 0x1, 'depth': localVar0602["depth"] || 0x0, 'seldepth': localVar0602["seldepth"], 'score': localVar0602['score'], 'formattedScore': localVar0602['formattedScore'] || (localVar0602["score"]["type"] === "mate" ? 'M'["concat"](localVar0602['score']["moves"]) : ''['concat']((localVar0602["score"]["value"] / 0x64)['toFixed'](0x2))), 'pv': localVar0602['pv'] || [localVar0602["bestMove"]], 'bestMove': localVar0602['bestMove'], 'nodes': localVar0602["nodes"], 'nps': localVar0602["nps"], 'timeMs': localVar0602['timeMs'], 'winPercent': so['calculateWinPercent'](localVar0602["score"]) }; }
    static ["assembleResult"](localVar0604, localVar0605, localVar0606, localVar0607, localVar0608, localVar0609 = !0x1) { const localVar0610 = localVar0001, localVar0611 = Array['from'](localVar0607['values']())["sort"]((localVar0612, localVar0613) => localVar0612['multipv'] - localVar0613["multipv"]), localVar0614 = localVar0611["reduce"]((localVar0615, localVar0616) => Math['max'](localVar0615, localVar0616["depth"]), 0x0); return { 'requestId': localVar0604, 'position': localVar0605, 'engineId': localVar0606, 'lines': localVar0611, 'bestMove': localVar0608?.["bestMove"] || (localVar0611[0x0]?.["bestMove"] ?? ''), 'ponderMove': localVar0608?.['ponder'], 'isFinal': localVar0609, 'depthReached': localVar0614, 'timestamp': Date["now"]() }; }
    static ["toSuggestions"](localVar0617, localVar0618 = ["#22c55e", "#3b82f6", "#f59e0b", "#a855f7", "#ec4899"]) { const localVar0619 = localVar0001, localVar0620 = localVar0617['lines'][0x0]?.['score']; return localVar0617['lines']["map"]((localVar0621, localVar0622) => { const localVar0623 = localVar0619, localVar0624 = localVar0618[localVar0622 % localVar0618['length']] || "#22c55e", localVar0625 = ''['concat'](localVar0621["winPercent"] ?? 0x32, '%'), localVar0626 = localVar0621['pv']['slice'](0x1, 0x4)["join"]('\x20') + (localVar0621['pv']["length"] > 0x4 ? "..." : ''), localVar0627 = Dt({ 'fen': localVar0617["position"]["fen"], 'move': localVar0621["bestMove"], 'score': localVar0621["score"], 'bestScore': localVar0620, 'rank': localVar0622 + 0x1 }), localVar0628 = localVar0627["label"], localVar0629 = localVar0627['attributes'][0x0]; return { 'rank': '#'['concat'](localVar0621["multipv"]), 'move': localVar0621["bestMove"], 'label': localVar0628, 'extraLabel': localVar0629, 'eval': localVar0621['formattedScore'], 'win': localVar0625, 'winPercent': localVar0625, 'color': localVar0624, 'bestMove': localVar0621["bestMove"], 'nextMove': localVar0626 || void 0x0, 'hasEyeIcon': !0x0, 'pv': localVar0621['pv'], 'fen': localVar0617["position"]["fen"] }; }); }
    static ["toChessArrows"](localVar0630, localVar0631 = ["green", "blue", "orange"], localVar0632 = 0x3, localVar0633 = !0x1, localVar0634 = "#cd0e2b", localVar0635) {
        const localVar0636 = localVar0001, localVar0637 = [], localVar0638 = localVar0630['lines']["slice"](0x0, localVar0632), localVar0639 = localVar0630["lines"][0x0]?.["score"];
        for (let localVar0640 = 0x0; localVar0640 < localVar0638['length']; localVar0640++) {
            const localVar0641 = localVar0638[localVar0640], localVar0642 = localVar0641["bestMove"];
            if (!localVar0642 || localVar0642["length"] < 0x4)
                continue;
            const localVar0643 = localVar0642["slice"](0x0, 0x2), localVar0644 = localVar0642["slice"](0x2, 0x4);
            if (!/^[a-h][1-8]$/["test"](localVar0643) || !/^[a-h][1-8]$/["test"](localVar0644))
                continue;
            const localVar0645 = localVar0631[localVar0640 % localVar0631["length"]] || "green", localVar0646 = Dt({ 'fen': localVar0630["position"]["fen"], 'move': localVar0642, 'score': localVar0641["score"], 'bestScore': localVar0639, 'rank': localVar0640 + 0x1 });
            let localVar0647 = localVar0646["label"];
            localVar0646["isCheckmate"] || localVar0641['score']['type'] === "mate" ? localVar0647 = "MATE" : localVar0646["isCheck"] && (localVar0647 = "CHECK"), localVar0637["push"]({ 'from': localVar0643, 'to': localVar0644, 'color': localVar0645, 'strokeWidth': localVar0640 === 0x0 ? 0x8 : 0x6, 'badge': { 'text': localVar0647 } });
        }
        if (localVar0017(localVar0633, localVar0635) && localVar0630["lines"][0x0]?.['pv'] && localVar0630["lines"][0x0]['pv']["length"] > 0x1) {
            const localVar0648 = localVar0630["lines"][0x0]['pv'][0x1];
            if (localVar0648 && localVar0648["length"] >= 0x4) {
                const localVar0649 = localVar0648["slice"](0x0, 0x2), localVar0650 = localVar0648["slice"](0x2, 0x4);
                /^[a-h][1-8]$/["test"](localVar0649) && /^[a-h][1-8]$/["test"](localVar0650) && localVar0637["push"]({ 'from': localVar0649, 'to': localVar0650, 'color': localVar0634, 'strokeWidth': 0x5, 'badge': { 'text': "OPPONENT", 'background': localVar0634 } });
            }
        }
        return localVar0637;
    }
}, ur = class {
    ['id'] = 'stockfish';
    ["name"] = "Stockfish 18 Lite";
    ["client"];
    ["currentConfig"];
    ["isDisposed"] = !0x1;
    ['activeRequestId'] = 0x0;
    constructor(localVar0651 = {}) { const localVar0652 = localVar0001, localVar0653 = localVar0651["workerScriptUrl"] || this["resolveDefaultScriptUrl"](); this["client"] = new vt({ 'engineId': this['id'], 'workerScriptUrl': localVar0651["workerFactory"] ? void 0x0 : localVar0653, 'workerFactory': localVar0651["workerFactory"] }), this["currentConfig"] = { 'engineId': this['id'], 'depth': localVar0651["defaultDepth"] || 0xf, 'multiPV': localVar0651["defaultMultiPV"] || 0x1 }; }
    ["resolveDefaultScriptUrl"]() {
        const localVar0654 = localVar0001, localVar0655 = "engines/stockfish.js", localVar0656 = "engines/stockfish.wasm";
        if (typeof chrome < 'u' && chrome["runtime"]?.["getURL"]) {
            const localVar0657 = chrome["runtime"]["getURL"](localVar0655), localVar0658 = chrome["runtime"]["getURL"](localVar0656);
            return ''['concat'](localVar0657, '#')["concat"](encodeURIComponent(localVar0658));
        }
        return '/'['concat'](localVar0655, '#')["concat"](encodeURIComponent('/' + localVar0656));
    }
    async ["initialize"]() {
        const localVar0659 = localVar0001;
        if (this["isDisposed"])
            throw new Y(this['id']);
        await this['client']['init'](), this["currentConfig"]["multiPV"] && this["currentConfig"]["multiPV"] > 0x1 && this["client"]["setOption"]("MultiPV", this["currentConfig"]["multiPV"]);
    }
    async ["configure"](localVar0660, localVar0661) {
        const localVar0662 = localVar0001;
        if (this["isDisposed"])
            throw new Y(this['id']);
        const localVar0663 = localVar0018(localVar0660, this['id'], localVar0661);
        if (this["currentConfig"] = { ...this['currentConfig'], ...localVar0663 }, !!this["client"]["isReadyState"]()) {
            if (localVar0663["multiPV"] !== void 0x0) {
                const localVar0664 = this["client"]["getCapabilities"](), localVar0665 = Math["max"](0x1, Math["min"](localVar0664['maxMultiPV'] || 0x100, localVar0663["multiPV"]));
                this["client"]["setOption"]("MultiPV", localVar0665);
            }
            if (localVar0663["elo"] !== void 0x0) {
                const localVar0666 = localVar0021(localVar0663["elo"], localVar0661) ?? localVar0663["elo"], localVar0667 = this["client"]["getCapabilities"]();
                if (localVar0667["supportsEloLimit"]) {
                    this["client"]['setOption']("UCI_LimitStrength", "true");
                    const localVar0668 = Math["max"](localVar0667["minElo"] ?? 0x528, Math["min"](localVar0667["maxElo"] ?? 0xc76, localVar0666));
                    this["client"]["setOption"]("UCI_Elo", localVar0668);
                }
            }
            if (localVar0663["hashMb"] !== void 0x0 && this["client"]["setOption"]("Hash", localVar0663["hashMb"]), localVar0663['threads'] !== void 0x0 && this["client"]["setOption"]('Threads', localVar0663['threads']), localVar0663["options"]) {
                for (const [localVar0669, localVar0670] of Object["entries"](localVar0663["options"]))
                    this["client"]["setOption"](localVar0669, localVar0670);
            }
            await this['client']["waitForReady"]();
        }
    }
    async ["analyze"](localVar0671, localVar0672 = {}, localVar0673) {
        const localVar0674 = localVar0001;
        if (this["isDisposed"])
            throw new Y(this['id']);
        this["client"]["isReadyState"]() || await this['initialize']();
        const localVar0675 = localVar0672["requestId"] || "sf-"["concat"](++this["activeRequestId"], '-')["concat"](localVar0671['revision']), localVar0676 = new Map();
        this["client"]["stop"](), localVar0672['multiPV'] !== void 0x0 && localVar0672["multiPV"] !== this["currentConfig"]["multiPV"] && await this["configure"]({ 'multiPV': localVar0672["multiPV"] }), this["client"]["setPosition"](localVar0671["fen"], localVar0671["moves"]);
        const localVar0677 = localVar0672['depth'] ?? this["currentConfig"]["depth"] ?? 0xf, localVar0678 = { 'depth': localVar0672["movetime"] ? void 0x0 : localVar0677, 'movetime': localVar0672["movetime"] }, localVar0679 = await this["client"]['go'](localVar0678, localVar0680 => { const localVar0681 = localVar0674, localVar0682 = oe["toEnginePV"](localVar0680); localVar0682 && (localVar0676['set'](localVar0682['multipv'], localVar0682), localVar0673 && localVar0673(oe["assembleResult"](localVar0675, localVar0671, this['id'], localVar0676, void 0x0, !0x1))); });
        return oe['assembleResult'](localVar0675, localVar0671, this['id'], localVar0676, localVar0679, !0x0);
    }
    async ["stop"]() { const localVar0683 = localVar0001; this["client"]["stop"](); }
    async ["dispose"]() { const localVar0684 = localVar0001; this["isDisposed"] || (this["isDisposed"] = !0x0, await this['client']["dispose"]()); }
    ["getCapabilities"]() { const localVar0685 = localVar0001; return this["client"]["getCapabilities"](); }
    ['isReady']() { const localVar0686 = localVar0001; return this["client"]["isReadyState"](); }
}, hr = class co {
    ['id'] = "torch";
    ['name'] = "Torch 4 Lite";
    ["client"];
    ["currentConfig"];
    ["isDisposed"] = !0x1;
    ['activeRequestId'] = 0x0;
    constructor(localVar0687 = {}) { const localVar0688 = localVar0001, localVar0689 = localVar0687["workerScriptUrl"] || this['resolveDefaultScriptUrl'](); this['client'] = new vt({ 'engineId': this['id'], 'workerScriptUrl': localVar0687["workerFactory"] ? void 0x0 : localVar0689, 'workerFactory': localVar0687["workerFactory"], 'handshakeTimeoutMs': 0x3a98 }), this['currentConfig'] = { 'engineId': this['id'], 'depth': localVar0687["defaultDepth"] || 0xf, 'multiPV': localVar0687["defaultMultiPV"] || 0x1, 'threads': localVar0687["defaultThreads"] || 0x1 }; }
    static ['isEnvironmentSupported']() { const localVar0690 = localVar0001; return typeof SharedArrayBuffer > 'u' ? !0x1 : typeof window < 'u' && "crossOriginIsolated" in window ? !!window["crossOriginIsolated"] : !0x0; }
    ["resolveDefaultScriptUrl"]() {
        const localVar0691 = localVar0001, localVar0692 = 'engines/torch-4-lite.js', localVar0693 = "engines/torch-4-lite.wasm";
        if (typeof chrome < 'u' && chrome['runtime']?.['getURL']) {
            const localVar0694 = chrome["runtime"]["getURL"](localVar0692), localVar0695 = chrome["runtime"]["getURL"](localVar0693);
            return ''["concat"](localVar0694, '#')['concat'](encodeURIComponent(localVar0695));
        }
        return '/'["concat"](localVar0692, '#')['concat'](encodeURIComponent('/' + localVar0693));
    }
    async ["initialize"]() {
        const localVar0696 = localVar0001;
        if (this["isDisposed"])
            throw new Y(this['id']);
        if (!co["isEnvironmentSupported"]())
            throw new it("Torch 4 Lite requires SharedArrayBuffer and Cross-Origin Isolation (COOP/COEP headers).", this['id']);
        await this['client']["init"]();
        const localVar0697 = this["client"]["getCapabilities"]();
        localVar0697["isNeural"] = !0x0, this["currentConfig"]["multiPV"] && this['currentConfig']["multiPV"] > 0x1 && this['client']['setOption']("MultiPV", this["currentConfig"]['multiPV']), this["currentConfig"]["threads"] && this["currentConfig"]["threads"] > 0x1 && this['client']["setOption"]('Threads', this['currentConfig']["threads"]);
    }
    async ["configure"](localVar0698) {
        const localVar0699 = localVar0001;
        if (this["isDisposed"])
            throw new Y(this['id']);
        if (this["currentConfig"] = { ...this["currentConfig"], ...localVar0698 }, !!this['client']['isReadyState']()) {
            if (localVar0698['multiPV'] !== void 0x0) {
                const localVar0700 = this["client"]["getCapabilities"](), localVar0701 = Math["max"](0x1, Math["min"](localVar0700['maxMultiPV'] || 0x100, localVar0698["multiPV"]));
                this["client"]["setOption"]("MultiPV", localVar0701);
            }
            if (localVar0698['hashMb'] !== void 0x0 && this["client"]["setOption"]("Hash", localVar0698['hashMb']), localVar0698["threads"] !== void 0x0) {
                const localVar0702 = this["client"]["getCapabilities"](), localVar0703 = Math['max'](0x1, Math["min"](localVar0702["maxThreads"] || 0x100, localVar0698["threads"]));
                this["client"]["setOption"]("Threads", localVar0703);
            }
            if (localVar0698["options"]) {
                for (const [localVar0704, localVar0705] of Object["entries"](localVar0698["options"]))
                    this['client']["setOption"](localVar0704, localVar0705);
            }
            await this["client"]['waitForReady']();
        }
    }
    async ['analyze'](localVar0706, localVar0707 = {}, localVar0708) {
        const localVar0709 = localVar0001;
        if (this['isDisposed'])
            throw new Y(this['id']);
        this["client"]["isReadyState"]() || await this["initialize"]();
        const localVar0710 = localVar0707["requestId"] || "torch-"["concat"](++this["activeRequestId"], '-')["concat"](localVar0706["revision"]), localVar0711 = new Map();
        this["client"]["stop"](), localVar0707["multiPV"] !== void 0x0 && localVar0707["multiPV"] !== this["currentConfig"]["multiPV"] && await this['configure']({ 'multiPV': localVar0707["multiPV"] }), this['client']['setPosition'](localVar0706["fen"], localVar0706["moves"]);
        const localVar0712 = localVar0707["depth"] ?? this["currentConfig"]['depth'] ?? 0xf, localVar0713 = { 'depth': localVar0707["movetime"] ? void 0x0 : localVar0712, 'movetime': localVar0707['movetime'] }, localVar0714 = await this["client"]['go'](localVar0713, localVar0715 => { const localVar0716 = localVar0709, localVar0717 = oe["toEnginePV"](localVar0715); localVar0717 && (localVar0711["set"](localVar0717["multipv"], localVar0717), localVar0708 && localVar0708(oe['assembleResult'](localVar0710, localVar0706, this['id'], localVar0711, void 0x0, !0x1))); });
        return oe['assembleResult'](localVar0710, localVar0706, this['id'], localVar0711, localVar0714, !0x0);
    }
    async ["stop"]() { const localVar0718 = localVar0001; this['client']["stop"](); }
    async ["dispose"]() { const localVar0719 = localVar0001; this['isDisposed'] || (this["isDisposed"] = !0x0, await this["client"]["dispose"]()); }
    ["getCapabilities"]() { const localVar0720 = localVar0001, localVar0721 = this["client"]['getCapabilities'](); return localVar0721["isNeural"] = !0x0, localVar0721; }
    ["isReady"]() { const localVar0722 = localVar0001; return this['client']["isReadyState"](); }
}, fr = class {
    ['id'] = 'komodo';
    ["name"] = "Komodo Dragon 3";
    ['client'];
    ["currentConfig"];
    ["isDisposed"] = !0x1;
    ["activeRequestId"] = 0x0;
    constructor(localVar0723 = {}) { const localVar0724 = localVar0001, localVar0725 = localVar0723['workerScriptUrl'] || this["resolveDefaultScriptUrl"](localVar0723["wasmUrl"]); this["client"] = new vt({ 'engineId': this['id'], 'workerScriptUrl': localVar0723["workerFactory"] ? void 0x0 : localVar0725, 'workerFactory': localVar0723["workerFactory"] }), this["currentConfig"] = { 'engineId': this['id'], 'depth': localVar0723['defaultDepth'] || 0xe, 'multiPV': localVar0723["defaultMultiPV"] || 0x1 }; }
    ["resolveDefaultScriptUrl"](localVar0726) {
        const localVar0727 = localVar0001, localVar0728 = "engines/dragon.js", localVar0729 = localVar0726 || "engines/dragon.wasm";
        if (typeof chrome < 'u' && chrome['runtime']?.["getURL"]) {
            const localVar0730 = chrome["runtime"]["getURL"](localVar0728), localVar0731 = chrome['runtime']["getURL"](localVar0729);
            return ''['concat'](localVar0730, '#')['concat'](encodeURIComponent(localVar0731));
        }
        return '/'["concat"](localVar0728, '#')["concat"](encodeURIComponent('/'["concat"](localVar0729)));
    }
    async ['initialize']() {
        const localVar0732 = localVar0001;
        if (this["isDisposed"])
            throw new Y(this['id']);
        await this['client']["init"](), this["currentConfig"]["multiPV"] && this["currentConfig"]['multiPV'] > 0x1 && this["client"]["setOption"]("MultiPV", this["currentConfig"]["multiPV"]);
    }
    async ['configure'](localVar0733, localVar0734) {
        const localVar0735 = localVar0001;
        if (this["isDisposed"])
            throw new Y(this['id']);
        const localVar0736 = localVar0018(localVar0733, this['id'], localVar0734);
        if (this["currentConfig"] = { ...this["currentConfig"], ...localVar0736 }, !this["client"]["isReadyState"]())
            return;
        if (localVar0736["multiPV"] !== void 0x0) {
            const localVar0737 = this["client"]["getCapabilities"](), localVar0738 = Math["max"](0x1, Math["min"](localVar0737["maxMultiPV"] || 0x100, localVar0736['multiPV']));
            this["client"]["setOption"]("MultiPV", localVar0738);
        }
        localVar0736["hashMb"] !== void 0x0 && this["client"]["setOption"]("Hash", localVar0736['hashMb']), localVar0736["threads"] !== void 0x0 && this['client']["setOption"]('Threads', localVar0736["threads"]);
        const localVar0739 = localVar0736, localVar0740 = localVar0739["personality"] ?? (localVar0736["options"]?.["Personality"] || localVar0736["options"]?.["personality"]), localVar0741 = localVar0020(typeof localVar0740 == "string" ? localVar0740 : void 0x0, this['id'], localVar0734);
        localVar0741 && localVar0741 !== "None" && (localVar0741 === "Premium 1" ? (this["client"]["setOption"]('Personality', "Active"), this["client"]["setOption"]("Dynamism", 0x8c)) : localVar0741 === 'Premium\x202' ? (this["client"]["setOption"]("Personality", 'Aggressive'), this['client']['setOption']("Dynamism", 0xa0)) : this["client"]['setOption']("Personality", String(localVar0741)));
        const localVar0742 = localVar0739["dynamism"] ?? (localVar0736['options']?.['Dynamism'] || localVar0736['options']?.["dynamism"]);
        localVar0742 !== void 0x0 && this['client']["setOption"]("Dynamism", Number(localVar0742));
        const localVar0743 = localVar0739['kingSafety'] ?? (localVar0736["options"]?.['King\x20Safety'] || localVar0736["options"]?.['kingSafety']);
        if (localVar0743 !== void 0x0 && this["client"]["setOption"]("King Safety", Number(localVar0743)), localVar0736['options']) {
            for (const [localVar0744, localVar0745] of Object["entries"](localVar0736['options']))
                ["Personality", "personality", "Dynamism", 'dynamism', 'King\x20Safety', "kingSafety"]['includes'](localVar0744) || this['client']["setOption"](localVar0744, localVar0745);
        }
        await this["client"]["waitForReady"]();
    }
    async ["analyze"](localVar0746, localVar0747 = {}, localVar0748) {
        const localVar0749 = localVar0001;
        if (this['isDisposed'])
            throw new Y(this['id']);
        this["client"]["isReadyState"]() || await this["initialize"]();
        const localVar0750 = localVar0747['requestId'] || "komodo-"["concat"](++this["activeRequestId"], '-')['concat'](localVar0746['revision']), localVar0751 = new Map();
        this["client"]['stop'](), localVar0747["multiPV"] !== void 0x0 && localVar0747['multiPV'] !== this["currentConfig"]["multiPV"] && await this['configure']({ 'multiPV': localVar0747["multiPV"] }), this["client"]["setPosition"](localVar0746["fen"], localVar0746["moves"]);
        const localVar0752 = localVar0747['depth'] ?? this['currentConfig']["depth"] ?? 0xe, localVar0753 = { 'depth': localVar0747["movetime"] ? void 0x0 : localVar0752, 'movetime': localVar0747["movetime"] }, localVar0754 = await this["client"]['go'](localVar0753, localVar0755 => { const localVar0756 = localVar0749, localVar0757 = oe['toEnginePV'](localVar0755); localVar0757 && (localVar0751["set"](localVar0757["multipv"], localVar0757), localVar0748 && localVar0748(oe['assembleResult'](localVar0750, localVar0746, this['id'], localVar0751, void 0x0, !0x1))); });
        return oe["assembleResult"](localVar0750, localVar0746, this['id'], localVar0751, localVar0754, !0x0);
    }
    async ["stop"]() { const localVar0758 = localVar0001; this["client"]["stop"](); }
    async ["dispose"]() { const localVar0759 = localVar0001; this["isDisposed"] || (this["isDisposed"] = !0x0, await this["client"]["dispose"]()); }
    ["getCapabilities"]() { const localVar0760 = localVar0001; return this["client"]['getCapabilities'](); }
    ["isReady"]() { return this['client']['isReadyState'](); }
    ["isEnvironmentSupported"]() { return typeof WebAssembly < 'u'; }
}, gr = { 'p': 0x1, 'n': 0x2, 'b': 0x3, 'r': 0x4, 'q': 0x5, 'k': 0x6 };
function Ft(localVar0761) { return localVar0761[0x0] + (0x9 - parseInt(localVar0761[0x1], 0xa)); }
function lo(localVar0762) { const localVar0763 = localVar0001, localVar0764 = localVar0762["length"] > 0x4 ? localVar0762["slice"](0x4) : ''; return Ft(localVar0762["slice"](0x0, 0x2)) + Ft(localVar0762['slice'](0x2, 0x4)) + localVar0764; }
function mr(localVar0765) {
    const localVar0766 = localVar0001, localVar0767 = new Float32Array(0x300), localVar0768 = localVar0765["split"]('\x20'), localVar0769 = localVar0768[0x1] || 'w', localVar0770 = localVar0768[0x0]["split"]('/');
    if (localVar0770["length"] !== 0x8)
        return localVar0767;
    const localVar0771 = localVar0769 === 'w' ? localVar0770 : [...localVar0770]['reverse']();
    for (let localVar0772 = 0x0; localVar0772 < 0x8; localVar0772++) {
        const localVar0773 = localVar0771[0x7 - localVar0772];
        let localVar0774 = 0x0;
        for (const localVar0775 of localVar0773)
            if (localVar0775 >= '1' && localVar0775 <= '8')
                localVar0774 += parseInt(localVar0775, 0xa);
            else {
                if (localVar0774 >= 0x8)
                    break;
                const localVar0776 = localVar0772 * 0x8 + localVar0774, localVar0777 = localVar0775 === localVar0775["toUpperCase"](), localVar0778 = localVar0769 === 'w' ? localVar0777 : !localVar0777, localVar0779 = gr[localVar0775['toLowerCase']()];
                if (localVar0779) {
                    const localVar0780 = localVar0778 ? localVar0779 - 0x1 : localVar0779 + 0x5;
                    localVar0767[localVar0776 * 0xc + localVar0780] = 0x1;
                }
                localVar0774++;
            }
    }
    return localVar0767;
}
function vr(localVar0781, localVar0782) {
    const localVar0783 = localVar0001, localVar0784 = localVar0782["history"], localVar0785 = localVar0784 * 0xc + 0x1, localVar0786 = new Float32Array(0x40 * localVar0785);
    if (localVar0781["length"] === 0x0)
        return localVar0786;
    const localVar0787 = [];
    for (; localVar0787["length"] < localVar0784;)
        localVar0787["push"](localVar0781[0x0]);
    for (const localVar0788 of localVar0781)
        localVar0787['push'](localVar0788);
    const localVar0789 = localVar0787["slice"](localVar0787["length"] - localVar0784);
    for (let localVar0790 = 0x0; localVar0790 < 0x40; localVar0790++) {
        for (let localVar0791 = 0x0; localVar0791 < localVar0784; localVar0791++) {
            const localVar0792 = localVar0789[localVar0791];
            for (let localVar0793 = 0x0; localVar0793 < 0xc; localVar0793++)
                localVar0786[localVar0790 * localVar0785 + localVar0791 * 0xc + localVar0793] = localVar0792[localVar0790 * 0xc + localVar0793];
        }
        localVar0786[localVar0790 * localVar0785 + localVar0784 * 0xc] = 0x0;
    }
    return localVar0786;
}
function wr(localVar0794, localVar0795, localVar0796) {
    const localVar0797 = localVar0001, localVar0798 = new Uint8Array(0x1100);
    let localVar0799;
    try {
        localVar0799 = new localVar0023(localVar0794);
    }
    catch {
        return localVar0798;
    }
    const localVar0800 = localVar0799["moves"]({ 'verbose': !0x0 });
    for (const localVar0801 of localVar0800) {
        let localVar0802 = localVar0801["from"] + localVar0801['to'] + (localVar0801["promotion"] || '');
        localVar0796 === 'b' && (localVar0802 = lo(localVar0802));
        const localVar0803 = localVar0795[localVar0802];
        localVar0803 !== void 0x0 && localVar0803 < 0x1100 && (localVar0798[localVar0803] = 0x1);
    }
    return localVar0798;
}
function br(localVar0804, localVar0805, localVar0806) {
    const localVar0807 = localVar0001;
    if (localVar0804 < 0x0 || localVar0804 >= localVar0805["length"])
        return '0000';
    let localVar0808 = localVar0805[localVar0804];
    return localVar0806 === 'b' && (localVar0808 = lo(localVar0808)), localVar0808;
}
var yr = class {
    ['id'] = "maia";
    ["name"] = "Maia 3 (Neural)";
    ['worker'] = null;
    ["isDisposed"] = !0x1;
    ["isReadyState"] = !0x1;
    ["allMoves"] = [];
    ["allMovesDict"] = {};
    ['currentElo'] = 0x5dc;
    ['multiPV'] = 0x3;
    ['currentRequestId'] = 0x0;
    ['activeResolvers'] = new Map();
    constructor(localVar0809 = {}) { const localVar0810 = localVar0001; this['options'] = localVar0809, localVar0809["defaultElo"] && (this["currentElo"] = localVar0809["defaultElo"]); }
    ["resolveUrl"](localVar0811) { const localVar0812 = localVar0001; return typeof chrome < 'u' && chrome["runtime"]?.["getURL"] ? chrome["runtime"]["getURL"](localVar0811) : '/'["concat"](localVar0811); }
    async ['initialize']() {
        const localVar0813 = localVar0001;
        if (this["isDisposed"])
            throw new Y(this['id']);
        if (this['isReadyState'])
            return;
        const localVar0814 = this["resolveUrl"]("engines/maia3/all_moves.json");
        try {
            const localVar0815 = await fetch(localVar0814);
            localVar0815['ok'] && (this['allMoves'] = await localVar0815["json"](), this["allMovesDict"] = {}, this["allMoves"]["forEach"]((localVar0816, localVar0817) => { const localVar0818 = localVar0813; this["allMovesDict"][localVar0816] = localVar0817; }));
        }
        catch (localVar0819) {
            console["debug"]?.('[Maia3Provider]\x20Failed\x20to\x20fetch\x20all_moves.json:', localVar0819);
        }
        if (this["options"]["workerFactory"])
            this["worker"] = this['options']['workerFactory']();
        else {
            const localVar0820 = this['resolveUrl']("engines/maia3/maia3-worker.js");
            this["worker"] = new Worker(localVar0820);
        }
        return this["worker"]["onmessage"] = localVar0821 => {
            const localVar0822 = localVar0813, localVar0823 = localVar0821["data"];
            if (localVar0823["type"] === 'inference-result') {
                const localVar0824 = this['activeResolvers']["get"](localVar0823['id']);
                localVar0824 && (localVar0824(new Float32Array(localVar0823["logitsMove"])), this["activeResolvers"]['delete'](localVar0823['id']));
            }
            else {
                if (localVar0823['type'] === 'error' && localVar0823['id'] != null) {
                    const localVar0825 = this["activeResolvers"]["get"](localVar0823['id']);
                    localVar0825 && (localVar0825(null), this["activeResolvers"]["delete"](localVar0823['id']));
                }
            }
        }, new Promise((localVar0826, localVar0827) => {
            const localVar0828 = localVar0813;
            if (!this["worker"])
                return localVar0827(new Error("Worker could not be created"));
            const localVar0829 = localVar0830 => { const localVar0831 = localVar0828; localVar0830["data"]["type"] === "status" && localVar0830["data"]['status'] === "ready" ? (this["worker"]?.['removeEventListener']("message", localVar0829), this['isReadyState'] = !0x0, localVar0826()) : localVar0830["data"]["type"] === "error" && localVar0830['data']['id'] == null && (this["worker"]?.["removeEventListener"]("message", localVar0829), localVar0827(new Error(localVar0830["data"]["message"] || "Failed to initialize Maia 3"))); };
            this["worker"]["addEventListener"]('message', localVar0829), this["worker"]["postMessage"]({ 'type': "init", 'modelUrl': this['resolveUrl']("engines/maia3/maia3-5m.onnx"), 'ortBaseUrl': this["resolveUrl"]("engines/ort/"), 'ortRuntimeUrl': this["resolveUrl"]('engines/ort/ort.min.js') });
        });
    }
    async ["configure"](localVar0832) {
        const localVar0833 = localVar0001;
        if (this["isDisposed"])
            throw new Y(this['id']);
        localVar0832["elo"] !== void 0x0 && (this["currentElo"] = localVar0832["elo"]), localVar0832["multiPV"] !== void 0x0 && (this['multiPV'] = Math["max"](0x1, Math["min"](0x5, localVar0832["multiPV"])));
    }
    async ["analyze"](localVar0834, localVar0835 = {}, localVar0836) {
        const localVar0837 = localVar0001;
        if (this["isDisposed"])
            throw new Y(this['id']);
        this['isReadyState'] || await this["initialize"]();
        const localVar0838 = ++this["currentRequestId"], localVar0839 = localVar0834["fen"]["split"]('\x20')[0x1] || 'w', localVar0840 = vr([mr(localVar0834["fen"])], { 'history': 0x8 })['buffer']["slice"](0x0), localVar0841 = localVar0835["multiPV"] ?? this["multiPV"], localVar0842 = await new Promise(localVar0843 => { const localVar0844 = localVar0837; this["activeResolvers"]["set"](localVar0838, localVar0843), this["worker"]?.["postMessage"]({ 'type': "inference", 'id': localVar0838, 'tokens': localVar0840, 'eloSelfs': [this["currentElo"]], 'eloOppos': [this["currentElo"]], 'batchSize': 0x1 }, [localVar0840]); });
        if (!localVar0842)
            throw new Error("Maia 3 inference failed for position revision "["concat"](localVar0834["revision"]));
        const localVar0845 = wr(localVar0834["fen"], this["allMovesDict"], localVar0839), localVar0846 = new Float32Array(0x1100);
        for (let localVar0847 = 0x0; localVar0847 < 0x1100; localVar0847++)
            localVar0846[localVar0847] = localVar0845[localVar0847] ? localVar0842[localVar0847] : -0x1 / 0x0;
        const localVar0848 = localVar0846['filter'](localVar0849 => isFinite(localVar0849)), localVar0850 = localVar0848['length'] > 0x0 ? Math["max"](...localVar0848) : 0x0;
        let localVar0851 = 0x0;
        const localVar0852 = new Float32Array(0x1100);
        for (let localVar0853 = 0x0; localVar0853 < 0x1100; localVar0853++)
            localVar0845[localVar0853] && (localVar0852[localVar0853] = Math["exp"](localVar0846[localVar0853] - localVar0850), localVar0851 += localVar0852[localVar0853]);
        if (localVar0851 > 0x0) {
            for (let localVar0854 = 0x0; localVar0854 < 0x1100; localVar0854++)
                localVar0852[localVar0854] /= localVar0851;
        }
        const localVar0855 = [];
        for (let localVar0856 = 0x0; localVar0856 < 0x1100; localVar0856++)
            localVar0845[localVar0856] && localVar0855["push"]({ 'idx': localVar0856, 'prob': localVar0852[localVar0856] });
        localVar0855["sort"]((localVar0857, localVar0858) => localVar0858["prob"] - localVar0857["prob"]);
        const localVar0859 = localVar0855["slice"](0x0, localVar0841)["map"](({ idx: localVar0860, prob: localVar0861 }, localVar0862) => { const localVar0863 = localVar0837, localVar0864 = br(localVar0860, this["allMoves"], localVar0839), localVar0865 = Math["round"](localVar0861 * 0x64), localVar0866 = Math['round'](Math["log"](Math["max"](0.001, localVar0861)) * 0x32); return { 'multipv': localVar0862 + 0x1, 'depth': 0x1, 'score': { 'type': 'cp', 'value': localVar0866 }, 'formattedScore': ''["concat"](localVar0865, '%\x20human'), 'pv': [localVar0864], 'bestMove': localVar0864, 'winPercent': Math["max"](0x1, Math["min"](0x63, localVar0865)) }; }), localVar0867 = { 'requestId': "maia-"["concat"](localVar0838, '-')["concat"](localVar0834["revision"]), 'position': localVar0834, 'engineId': this['id'], 'depthReached': 0x1, 'lines': localVar0859, 'bestMove': localVar0859[0x0]?.["bestMove"], 'isFinal': !0x0, 'timestamp': Date["now"]() };
        return localVar0836 && localVar0836(localVar0867), localVar0867;
    }
    async ['stop']() { const localVar0868 = localVar0001; this["activeResolvers"]["clear"](); }
    async ["dispose"]() { const localVar0869 = localVar0001; this["isDisposed"] || (this["isDisposed"] = !0x0, this["activeResolvers"]["clear"](), this['worker'] && (this["worker"]['terminate'](), this["worker"] = null), this["isReadyState"] = !0x1); }
    ["getCapabilities"]() { return { 'name': 'Maia\x203\x20(Neural\x20Human\x20Predictor)', 'isLocal': !0x0, 'isNeural': !0x0, 'supportsMultiPV': !0x0, 'maxMultiPV': 0x5, 'supportsEloLimit': !0x0, 'minElo': 0x44c, 'maxElo': 0x7d0, 'supportsThreads': !0x1, 'maxThreads': 0x1, 'supportsHash': !0x1, 'maxHashMb': 0x0, 'supportsDepth': !0x1, 'supportsMoveTime': !0x1, 'options': {} }; }
    ["isReady"]() { return this['isReadyState']; }
}, xr = class ye {
    static ["instance"];
    ["factories"] = new Map();
    ["activeInstances"] = new Map();
    static ["getInstance"]() { const localVar0870 = localVar0001; return ye['instance'] || (ye["instance"] = new ye(), ye['instance']["registerDefaultProviders"]()), ye["instance"]; }
    ['registerDefaultProviders']() { const localVar0871 = localVar0001; this['factories']["has"]('stockfish') || this["register"]("stockfish", () => new ur()), this["factories"]["has"]("torch") || this["register"]("torch", () => new hr()), this["factories"]["has"]("komodo") || this["register"]('komodo', () => new fr()), this["factories"]['has']("maia") || this['register']("maia", () => new yr()); }
    ['register'](localVar0872, localVar0873) { const localVar0874 = localVar0001; this["factories"]["set"](localVar0872, localVar0873); }
    ["unregister"](localVar0875) { const localVar0876 = localVar0001; this["factories"]["delete"](localVar0875); const localVar0877 = this["activeInstances"]["get"](localVar0875); localVar0877 && (localVar0877['dispose']()['catch'](() => { }), this["activeInstances"]["delete"](localVar0875)); }
    ["get"](localVar0878) {
        const localVar0879 = localVar0001;
        let localVar0880 = this["activeInstances"]["get"](localVar0878);
        if (!localVar0880) {
            const localVar0881 = this["factories"]["get"](localVar0878);
            if (!localVar0881)
                throw new Error('Engine\x20provider\x20\x27'['concat'](localVar0878, "' is not registered"));
            localVar0880 = localVar0881(), this["activeInstances"]['set'](localVar0878, localVar0880);
        }
        return localVar0880;
    }
    ["has"](localVar0882) { const localVar0883 = localVar0001; return this['factories']["has"](localVar0882); }
    ['getRegisteredIds']() { const localVar0884 = localVar0001; return Array['from'](this["factories"]["keys"]()); }
    ['selectEngineId'](localVar0885 = {}, localVar0886 = this["getRegisteredIds"]()) {
        const localVar0887 = localVar0001;
        if (localVar0885["selectedEngineId"]) {
            if (localVar0886["includes"](localVar0885["selectedEngineId"]))
                return localVar0885['selectedEngineId'];
            throw new Error("Selected engine '"["concat"](localVar0885["selectedEngineId"], '\x27\x20is\x20not\x20available\x20in\x20registered\x20providers\x20[')["concat"](localVar0886["join"](',\x20'), ']'));
        }
        if (localVar0885["requiresNeural"] && localVar0886["includes"]("torch"))
            return "torch";
        if (localVar0886['includes']("stockfish"))
            return "stockfish";
        if (localVar0886["length"] > 0x0)
            return localVar0886[0x0];
        throw new Error("No chess engine providers available");
    }
    async ['disposeAll']() {
        const localVar0888 = localVar0001;
        for (const localVar0889 of this["activeInstances"]["values"]())
            try {
                await localVar0889["dispose"]();
            }
            catch { }
        this["activeInstances"]["clear"]();
    }
}, Ut = class {
    ["activeProvider"] = null;
    ["registry"];
    ["currentRevision"] = -0x1;
    ["currentRequestId"] = 0x0;
    ['activeSessionId'] = null;
    ["resultListeners"] = new Set();
    ["errorListeners"] = new Set();
    constructor(localVar0890) { const localVar0891 = localVar0001; this["registry"] = localVar0890 || xr["getInstance"](); }
    ["getActiveProvider"]() { const localVar0892 = localVar0001; return this["activeProvider"]; }
    ["getCapabilities"]() { const localVar0893 = localVar0001; return this['activeProvider'] ? this["activeProvider"]["getCapabilities"]() : null; }
    ['onResult'](localVar0894) { const localVar0895 = localVar0001; return this["resultListeners"]["add"](localVar0894), () => this["resultListeners"]["delete"](localVar0894); }
    ["onError"](localVar0896) { const localVar0897 = localVar0001; return this["errorListeners"]['add'](localVar0896), () => this["errorListeners"]["delete"](localVar0896); }
    async ["setActiveEngine"](localVar0898, localVar0899, localVar0900) {
        const localVar0901 = localVar0001, localVar0902 = localVar0899 ? localVar0018(localVar0899, localVar0898, localVar0900) : void 0x0;
        if (this["activeProvider"] && this['activeProvider']['id'] === localVar0898) {
            localVar0902 && (localVar0900 !== void 0x0 ? await this["activeProvider"]["configure"](localVar0902, localVar0900) : await this['activeProvider']['configure'](localVar0902));
            return;
        }
        this["activeProvider"] && await this["activeProvider"]["stop"]();
        const localVar0903 = this["registry"]["get"](localVar0898);
        await localVar0903["initialize"](), localVar0902 && (localVar0900 !== void 0x0 ? await localVar0903["configure"](localVar0902, localVar0900) : await localVar0903["configure"](localVar0902)), this["activeProvider"] = localVar0903;
    }
    async ["configure"](localVar0904, localVar0905) {
        const localVar0906 = localVar0001;
        if (!this["activeProvider"])
            return;
        const localVar0907 = localVar0018(localVar0904, this["activeProvider"]['id'], localVar0905);
        localVar0905 !== void 0x0 ? await this['activeProvider']['configure'](localVar0907, localVar0905) : await this["activeProvider"]["configure"](localVar0907);
    }
    async ["submitPosition"](localVar0908, localVar0909 = {}) {
        const localVar0910 = localVar0001;
        if (!this["activeProvider"])
            throw new Error("No active engine provider selected in EngineOrchestrator");
        const localVar0911 = localVar0908["sessionId"] ? localVar0908["sessionId"] === this["activeSessionId"] : !this["activeSessionId"];
        if (localVar0908["revision"] < this['currentRevision'] && localVar0911)
            return null;
        this["currentRevision"] = localVar0908["revision"], this["activeSessionId"] = localVar0908["sessionId"] || null;
        const localVar0912 = "req-"['concat'](++this['currentRequestId'], "-rev-")["concat"](localVar0908['revision']), localVar0913 = { ...localVar0909, 'requestId': localVar0912 };
        try {
            const localVar0914 = await this["activeProvider"]["analyze"](localVar0908, localVar0913, localVar0915 => { const localVar0916 = localVar0910; localVar0915["position"]["revision"] === this['currentRevision'] && (!this["activeSessionId"] || localVar0915["position"]["sessionId"] === this["activeSessionId"]) && this["broadcastResult"](localVar0915); });
            return localVar0914["position"]['revision'] === this['currentRevision'] && (!this["activeSessionId"] || localVar0914["position"]['sessionId'] === this["activeSessionId"]) ? (this["broadcastResult"](localVar0914), localVar0914) : null;
        }
        catch (localVar0917) {
            const localVar0918 = localVar0917 instanceof Error ? localVar0917 : new Error(String(localVar0917));
            throw this["broadcastError"](localVar0918), localVar0918;
        }
    }
    async ['stop']() { const localVar0919 = localVar0001; this['activeProvider'] && await this['activeProvider']["stop"](); }
    async ["dispose"]() { const localVar0920 = localVar0001; this["activeProvider"] && (await this['activeProvider']['stop'](), this['activeProvider'] = null), this['resultListeners']["clear"](), this["errorListeners"]["clear"](); }
    ['broadcastResult'](localVar0921) {
        const localVar0922 = localVar0001;
        for (const localVar0923 of [...this["resultListeners"]])
            localVar0923(localVar0921);
    }
    ["broadcastError"](localVar0924) {
        const localVar0925 = localVar0001;
        for (const localVar0926 of [...this["errorListeners"]])
            localVar0926(localVar0924);
    }
};
function Fe(localVar0927) {
    const localVar0928 = localVar0001;
    if (typeof localVar0927 != 'string' || !localVar0927['trim']())
        return !0x1;
    const localVar0929 = localVar0927["trim"]()['split'](/\s+/);
    if (localVar0929["length"] < 0x6)
        return !0x1;
    const [localVar0930, localVar0931, localVar0932, localVar0933, localVar0934, localVar0935] = localVar0929;
    return !(localVar0930["split"]('/')["length"] !== 0x8 || !localVar0930["includes"]('K') || !localVar0930["includes"]('k') || localVar0931 !== 'w' && localVar0931 !== 'b' || !/^([KQkq]+|-)$/['test'](localVar0932) || !/^([a-h][36]|-)$/["test"](localVar0933) || !/^\d+$/["test"](localVar0934) || !/^\d+$/["test"](localVar0935));
}
function wt(localVar0936) { const localVar0937 = localVar0001; return localVar0936["map"](({ color: localVar0938, type: localVar0939, square: localVar0940 }) => ''['concat'](localVar0938)['concat'](localVar0939, '@')["concat"](localVar0940))["join"](';'); }
function localVar0002(localVar0941, localVar0942) { localVar0941 = localVar0941 - 0x176; const localVar0943 = localVar0009(); let localVar0944 = localVar0943[localVar0941]; return localVar0944; }
var po = [..."rnbqkbnr"['split']('')['map']((localVar0945, localVar0946) => ({ 'color': 'b', 'type': localVar0945, 'square': ''["concat"]('abcdefgh'[localVar0946], '8') })), ..."pppppppp"['split']('')['map']((localVar0947, localVar0948) => ({ 'color': 'b', 'type': 'p', 'square': ''["concat"]("abcdefgh"[localVar0948], '7') })), ..."pppppppp"["split"]('')["map"]((localVar0949, localVar0950) => ({ 'color': 'w', 'type': 'p', 'square': ''["concat"]('abcdefgh'[localVar0950], '2') })), ..."rnbqkbnr"["split"]('')['map']((localVar0951, localVar0952) => ({ 'color': 'w', 'type': localVar0951, 'square': ''['concat']('abcdefgh'[localVar0952], '1') }))];
po["sort"]((localVar0953, localVar0954) => localVar0953["square"]["localeCompare"](localVar0954["square"]) || localVar0953['color']['localeCompare'](localVar0954["color"]) || localVar0953['type']['localeCompare'](localVar0954["type"]));
var kr = wt(po);
function bt(localVar0955) { const localVar0956 = localVar0001; return localVar0955["positionSignature"] === kr; }
function yt(localVar0957, localVar0958, localVar0959) {
    const localVar0960 = localVar0001, localVar0961 = new Map();
    for (const localVar0962 of localVar0957["pieces"])
        localVar0961['set'](localVar0962['square'], localVar0962);
    const localVar0963 = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], localVar0964 = [];
    for (let localVar0965 = 0x8; localVar0965 >= 0x1; localVar0965--) {
        let localVar0966 = 0x0, localVar0967 = '';
        for (const localVar0968 of localVar0963) {
            const localVar0969 = ''["concat"](localVar0968)['concat'](localVar0965), localVar0970 = localVar0961['get'](localVar0969);
            localVar0970 ? (localVar0966 > 0x0 && (localVar0967 += localVar0966["toString"](), localVar0966 = 0x0), localVar0967 += localVar0970["color"] === 'w' ? localVar0970["type"]['toUpperCase']() : localVar0970["type"]['toLowerCase']()) : localVar0966++;
        }
        localVar0966 > 0x0 && (localVar0967 += localVar0966['toString']()), localVar0964["push"](localVar0967);
    }
    const localVar0971 = localVar0964["join"]('/'), localVar0972 = (localVar0959 ?? "White") === "Black" ? 'b' : 'w';
    let localVar0973 = '';
    const localVar0974 = localVar0961['get']('e1'), localVar0975 = localVar0961["get"]('h1'), localVar0976 = localVar0961["get"]('a1');
    localVar0974?.["color"] === 'w' && localVar0974["type"] === 'k' && (localVar0975?.["color"] === 'w' && localVar0975["type"] === 'r' && (localVar0973 += 'K'), localVar0976?.['color'] === 'w' && localVar0976["type"] === 'r' && (localVar0973 += 'Q'));
    const localVar0977 = localVar0961["get"]('e8'), localVar0978 = localVar0961["get"]('h8'), localVar0979 = localVar0961["get"]('a8');
    localVar0977?.["color"] === 'b' && localVar0977["type"] === 'k' && (localVar0978?.["color"] === 'b' && localVar0978["type"] === 'r' && (localVar0973 += 'k'), localVar0979?.['color'] === 'b' && localVar0979["type"] === 'r' && (localVar0973 += 'q')), localVar0973 === '' && (localVar0973 = '-');
    const localVar0980 = '-', localVar0981 = '0', localVar0982 = localVar0957['history']?.["notationCount"] ?? 0x0, localVar0983 = Math["max"](0x1, Math["floor"](localVar0982 / 0x2) + 0x1)["toString"]();
    return ''["concat"](localVar0971, '\x20')["concat"](localVar0972, '\x20')["concat"](localVar0973, '\x20')["concat"](localVar0980, '\x20')['concat'](localVar0981, '\x20')["concat"](localVar0983);
}
var Cr = ["wc-chess-board", "chess-board", '#board-single', "#board-layout-main .board", '.board-layout-main\x20.board', '.board-layout-component\x20.board', "#chess_board", '#board', ".board"];
function Ce() {
    const localVar0984 = localVar0001;
    let localVar0985 = null;
    for (const localVar0986 of Cr) {
        const localVar0987 = document["querySelectorAll"](localVar0986);
        for (const localVar0988 of localVar0987) {
            if (!localVar0988["isConnected"])
                continue;
            const localVar0989 = localVar0988["getBoundingClientRect"]();
            if (localVar0989["width"] > 0x0 && localVar0989["height"] > 0x0)
                return localVar0988;
            localVar0985 || (localVar0985 = localVar0988);
        }
    }
    return localVar0985 && typeof document < 'u' && document["hidden"] ? localVar0985 : null;
}
function Sr(localVar0990) {
    const localVar0991 = localVar0001, localVar0992 = localVar0990["getAttribute"]("class") ?? '';
    if (!/\bpiece\b/["test"](localVar0992))
        return null;
    const localVar0993 = localVar0992['match'](/\b([wb])([pnbrqk])\b/), localVar0994 = localVar0992["match"](/\bsquare-([1-8])([1-8])\b/);
    if (!localVar0993 || !localVar0994)
        return null;
    const [, localVar0995, localVar0996] = localVar0993, [, localVar0997, localVar0998] = localVar0994;
    return { 'color': localVar0995, 'type': localVar0996, 'square': ''["concat"]("abcdefgh"[Number(localVar0997) - 0x1])["concat"](localVar0998) };
}
function Er(localVar0999) { const localVar1000 = localVar0001, localVar1001 = Array["from"](localVar0999["querySelectorAll"](".piece"), Sr)["filter"](localVar1002 => localVar1002 !== null); return localVar1001["sort"]((localVar1003, localVar1004) => localVar1003['square']["localeCompare"](localVar1004['square']) || localVar1003["color"]["localeCompare"](localVar1004['color']) || localVar1003["type"]["localeCompare"](localVar1004["type"])), localVar1001; }
function je(localVar1005) { const localVar1006 = localVar0001; return localVar1005?.["closest"](".board-layout, #board-layout-container, .board-layout-component") ?? document["querySelector"](".board-layout, #board-layout-container, .board-layout-component") ?? document; }
function he(localVar1007) { const localVar1008 = localVar0001, localVar1009 = localVar1007["getBoundingClientRect"](); return localVar1007["isConnected"] && localVar1009['width'] > 0x0 && localVar1009['height'] > 0x0 && getComputedStyle(localVar1007)["visibility"] !== "hidden" && getComputedStyle(localVar1007)["display"] !== "none"; }
function localVar0009() { const localVar1010 = ['score', 'horde', 'positionRecords', 'animating', '/puzzle', '#a855f7', 'toString', 'useContext', '.animated-effect.checkmatewhite,\x20.animated-effect.resignedwhite', 'SET_SELECTED_PV_INDEX', 'replaceState', 'true', '#3b82f6', 'defaultDepth', 'chesscom', 'STREAMER_STATE_UPDATE', 'createdBlobUrl', 'Nf6', 'useCallback', 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR\x20w\x20KQkq\x20-\x200\x201', 'registerDefaultProviders', 'UPDATE_CONFIG', 'every', 'isPercentage', ',\x20creating\x20immediate\x20tactical\x20pressure.', '.animated-effect.draw,\x20.animated-effect.stalemate', 'node,\x20u8t,\x20kwdb,\x20m2,\x20san,\x20.move', 'send', '.selected', 'push', 'init', 'http://', 'GOOD', 'opponentRating', 'Ba4', 'rgba(0,\x200,\x200,\x200.2)', '52842860hLzMLF', '0.04em', 'logitsMove', '2iNcVIn', 'main.round,\x20.round__app', 'workerFactory', 'book', 'Catalan\x20Opening', 'resultListeners', 'drawn', 'Komodo\x20Dragon\x203', 'sqrt', '.selection-menu-main,\x20.selection-menu-component,\x20[data-cy=\x22selection-menu\x22]', 'Center\x20Game', 'capabilities', 'readMovesFromDom', 'C00', 'bestUci', 'key', 'postMessage', 'white\x20is\x20victorious', 'B12', 'FORCED', 'cause', 'ceil', '_canvas', 'not-lichess-domain', 'game_3', 'option\x20name\x20', 'King\x27s\x20Indian\x20Defense', 'SET_ACCURACY', 'chessassist-lichess-arrow-overlay-root', '[data-test-element=\x22game-over\x22]', 'wasmUrl', 'wc-simple-move-list,\x20vertical-move-list,\x20.move-list,\x20.chessboard-pkg-move-list-component', 'captured', 'apply', 'flipped', 'elo', 'supportsThreads', 'C20', '.round__app__top\x20.ruser.active,\x20.round__app__top\x20.ruser.turn,\x20.ruser-top.running,\x20.ruser-top.active,\x20.round__app__top.active', '/coach', 'then', '.game-result,\x20.result-row\x20.game-result,\x20[class*=\x22game-result-component\x22],\x20.move-list-result', 'B21', 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R\x20w\x20KQkq\x20-\x206\x205', '/games', '0\x201px\x201px\x20rgba(255,255,255,0.4)', 'MATE', 'D80', 'button[aria-label=\x22Rematch\x22]', 'tagName', 'Nc6', 'threads', 'is-spectator', 'MISTAKE', 'split', 'C46', 'French\x20Defense', 'Stockfish\x2018\x20Lite', 'engines/dragon.js', 'localeCompare', 'submitPosition', 'none', 'Engine', 'Alternatives\x20allow\x20opponent\x20counterplay\x20or\x20concede\x20tactical\x20initiative.', '/openings', 'movetime', 'removeListener', 'rgba(34,\x20197,\x2094,\x200.08)', 'now', 'registry', 'closest', 'GarryKasparov', 'dispatchEvent', 'resigned', '.variant-link,\x20.game__meta__infos\x20.variant,\x20[data-variant]', 'getElementById', 'playerColor', 'perfStats', 'SET_SUGGESTIONS', 'registerEvaluation', 'offsetTop', 'chess-arrows-layer', 'Fuse\x20K', 'workerScriptUrl', 'scroll', 'C10', '[OpenChess\x20Streamer]\x20Error\x20requesting\x20initial\x20state:', '/opening', 'moveNumber', 'stop', '#game-over-modal', 'currentRequestId', 'engines/ort/', 'win', 'TURNING\x20POINT', '/practice', '.animated-effect.resignedblack', '/engines/book.bin', 'config', 'GREAT', 'winPercent', '1-0', 'jsx', 'Waiting', '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20pointer-events-none\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20absolute\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20left-[-30px]\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20top-0\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20z-[100]\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20flex\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20h-full\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20w-[22px]\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20flex-col\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20justify-end\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20overflow-hidden\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20rounded-[4px]\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20bg-[#272522]\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20shadow-[0_2px_8px_rgba(0,0,0,0.5)]\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-white/10\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20', '#ff7769', 'board-undersized', 'maia-', 'data-square', '#f4f4f5', 'setPosition', 'B50', 'configure', 'lineListeners', 'Réti\x20Opening', 'Initial\x20Position', 'B00', '.animated-effect.stalemate', '.user-link', 'numberOfArrows', 'moveCount', '#f7c631', 'Black', 'target', '[EngineContext]\x20Error\x20switching\x20engine:', 'excluded-board-context', 'BEST', '.opening-name-component', 'Inaccuracies', 'formatScore', 'blue', 'Bg7', '[class*=\x22eco-opening\x22]', 'system-ui,\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif', 'findIndex', 'analyze', 'wc-move-list\x20.node,\x20.move-list-component\x20.node,\x20.game-move-list-component\x20.node,\x20.move-node,\x20[class*=\x22move-list\x22]\x20[class*=\x22node\x22]', 'middle', 'FRCD', 'max', 'min', '.game-over-modal-shell-container', '.round__app\x20app,\x20app', 'draw', 'Missed\x20opportunities', 'Paulsen\x20Variation', 'torch-', 'torch', 'forEach', 'prob', 'green', '/blog', 'get', 'toChessArrows', 'Opening\x20book\x20moves', 'Calculating...', 'onmessage', 'user-not-participant', 'relative', '#board-layout-sidebar', '.animated-effect.resignedwhite', 'BLUND', 'bishop', 'offsetLeft', 'createRoot', 'formattedScore', '.new-game-index-component,\x20.custom-challenge-component,\x20.seek-graph-component,\x20[data-tab=\x22new-game\x22],\x20[data-cy=\x22new-game-play-button\x22],\x20[data-cy=\x22start-game-button\x22],\x20.new-game-index-play-button', '[PolyglotBook]\x20Loaded\x20book.bin\x20buffer\x20is\x20smaller\x20than\x2016\x20bytes.', 'Nimzo-Indian\x20Defense', 'arrows', 'King\x20Safety', 'label', 'assign', '140%', 'lichess', 'O-O', 'running', 'Maia\x203\x20(Neural)', '50%', 'onError', 'class', '.game-over-dialog-component', '100%', 'chess-board,\x20wc-chess-board,\x20.board,\x20cg-board,\x20#board-single,\x20#board-layout-main,\x20.round__app', 'onMessage', 'game-ended', 'debug', 'D02', 'Promotes\x20the\x20pawn\x20to\x20a\x20', 'zIndex', '/editor', 'Giuoco\x20Piano', 'Forced\x20legal\x20moves', '.game-controls-header', 'maxHashMb', 'isNeural', 'Fuse\x20S', '#board-layout-main\x20.board', 'Timed\x20out\x20waiting\x20for\x20readyok', 'promotion', 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R\x20w\x20KQkq\x20-\x202\x203', 'AVG', 'kingSafetyAuto', 'blackPlayer', '.animated-effect.winner', 'D35', '.round__app\x20app,\x20main.round\x20app,\x20app', 'EngineInitializationError', 'orientation-white', '#ffa459', 'Nxd4', 'newGame', '#f59e0b', 'Maia\x203\x20(Human\x20Predictor)', 'categorizeGameSpeed', 'Unknown\x20Engine', 'Pirc\x20Defense', 'BRILLIANT', '.bot-selection-component', 'depthReached', 'fill', 'wc-chess-board', 'Top\x20evaluated\x20line\x20by\x20the\x20engine.', 'Be7', 'cg-board', 'assembleResult', '.rclock-top,\x20.rclock.top', 'Strong\x20', 'useRef', 'value', '.round__app', 'orange', 'defaultMultiPV', 'positionRevision', 'isConnected', 'No\x20active\x20engine\x20provider\x20selected\x20in\x20EngineOrchestrator', 'hidden', '#ffffff', 'Open\x20Sicilian', 'readyOkResolvers', 'Checkmate', '4792529fiZDao', 'you\x20lost', 'C40', 'san', 'CASTLE', 'Threads', 'STREAMER_DISABLE_REQUEST', 'node,\x20u8t,\x20kwdb,\x20m2,\x20san,\x20.move,\x20.node,\x20index-ply,\x20[data-ply]', 'targetElo', 'nps', 'Inaccurate', 'top', 'abcdefgh', 'Mistakes', '1.5', 'C05', 'recordPosition', 'waiting\x20for\x20opponent', 'inaccuracy', 'D10', 'Torch\x204\x20Lite', '.cg-wrap,\x20.round__app,\x20main.round', 'type', '100', 'sf-', 'stalemate', 'isPlayerTurn', ']\x20Initialization\x20failed:\x20', 'playedMoves', 'getContext', 'easeOut', 'isCheck', 'terminate', 'frt-()[]\x20', 'Development', 'style', 'black\x20is\x20victorious', 'bullet', 'find', 'weight', 'good', 'DEMO\x202', 'browser', 'defs', 'react.memo_cache_sentinel', 'other', 'mouseup', 'Provider', 'mock_game_2', 'Nd2', '.game-result,\x20.result-row\x20.game-result,\x20[class*=\x22game-result-component\x22],\x20.move-list-result,\x20[data-cy=\x22game-result\x22]', '971591MYiZfh', 'toLowerCase', 'Nc3', 'button[aria-label=\x22Resign\x22],\x20[data-cy=\x22resign-button\x22],\x20.resign-button-component,\x20button[aria-label=\x22Abort\x22],\x20[data-cy=\x22abort-button\x22],\x20.abort-button-component,\x20button[aria-label=\x22Draw\x22],\x20[data-cy=\x22draw-button\x22],\x20button[aria-label=\x22Undo\x22],\x20[data-cy=\x22undo-button\x22]', 'setActiveEngine', 'message', 'loss', 'offsetParent', 'factories', 'Improves\x20the\x20position\x20of\x20the\x20', 'dynamism', '2403804cCwnka', 'auto', '.round__app__bottom\x20.user-link,\x20.ruser-bottom\x20.user-link,\x20.round__app__bottom\x20.ruser,\x20.ruser.bottom', '.spectator-controls,\x20.tv-channel', 'rapid', 'King\x27s\x20Pawn\x20Opening', 'not-in-round-container', 'revokeObjectURL', 'mwMW@%', 'Hikaru', 'maxMultiPV', '.board-layout,\x20#board-layout-container,\x20.board-layout-component', '\x20L\x20', 'turn', 'useState', 'set', 'rook', 'errorListeners', '1381696pAzdML', 'white\x20left', 'author', 'chessassist-arrow-overlay-root', 'you\x20won', 'Bb5', 'you\x20beat', '1/2-1/2', 'Maia\x203\x20inference\x20failed\x20for\x20position\x20revision\x20', 'originalError', 'kingSafety', 'Classical\x20System', '[data-cy=\x22opening-name\x22]', '.cg-wrap.dragging', 'time', 'remove', 'Exchange\x20Variation', '.round__app__board', 'clear', 'getURL', '/puzzles', 'C68', '10272KchgaM', 'uci', 'A40', 'B13', 'text', 'C47', '1.\x20e4\x20c5', 'activeInfoCallback', 'Dutch\x20Defense', 'racing\x20kings', '...', '3px', 'toEnginePV', 'fading', 'Alekhine\x27s\x20Defense', 'E60', 'getInstance', 'undo', 'div', 'initializing', 'London\x20System', 'for', 'pieces', 'whiteElo', '.board-modal-component\x20.game-over-modal-shell-container', 'isFinal', 'calculateWinPercent', 'Petrov\x20Defense', 'English\x20Opening', 'white\x20won', 'updateCapabilityFromOption', 'setPlayerContext', 'isSearching', '.game-over-modal-title-component', 'engineDriven', 'D00', '\x20from\x20its\x20starting\x20square\x20toward\x20active\x20central\x20squares.', '[OpenChess\x20Streamer]\x20Error\x20requesting\x20disable\x20from\x20page:', ']\x20Worker\x20error:\x20', 'broadcastResult', 'winner', 'getBookMoves', 'square.last-move,\x20.last-move', 'Center\x20Control', 'transform', 'Puts\x20the\x20opponent\x20king\x20in\x20check,\x20seizing\x20the\x20initiative\x20and\x20forcing\x20an\x20immediate\x20defense.', 'UCI_Elo', 'ponder', 'Selected\x20engine\x20\x27', 'Queen\x27s\x20Gambit', 'defaultElo', 'revision', 'Dragon\x20Variation', 'board-hidden', 'name', 'Ruy\x20Lopez', 'O-O-O', 'Closed\x20Variation', 'getAttribute', 'onResult', 'open', '/broadcast', 'checkmate', 'match', 'lichess.org', '.cg-wrap.dragging,\x20cg-board.dragging', '/lessons', 'pvLines', 'SET_DEPTH', '\x20movetime\x20', 'offsetHeight', 'catch', '.rating,\x20rating', 'inference', 'dragging', '/mini', 'cxd5', 'engines/maia3/all_moves.json', 'floor', '.round__app.turn-white,\x20.cg-wrap.turn-white', 'loadingPromise', '/engines/chesscom-page-bridge.js', 'blitz', 'chess-board', 'overflow', 'A04', 'time\x20out', 'exp', 'Bf4', 'includes', 'appendChild', 'pawn', '/tv', '-20%', '#95b776', '#71717a', 'Candidate\x20Move', '/class', 'Queen\x27s\x20Gambit\x20Declined', 'popstate', 'turn-black', 'opponentUci', 'white\x20resigned', 'current', 'game_2', 'B02', 'engines/maia3/maia3-worker.js', 'great', ',\x20gaining\x20material\x20advantage\x20or\x20removing\x20an\x20active\x20piece.', '2620aTsrYK', 'DOWN', 'engines/stockfish.wasm', 'opponent_best_move', 'antichess', 'applyUniversalOptions', 'PROMO\x20(', 'function', 'add', 'activeResolvers', '#ec4899', 'aborted', 'pagehide', 'getComputedStyle', 'moveAccuracy', 'active', 'path', 'entries', 'BRILL', 'B20', 'altWhiteWinPercent', '#81b64c', 'game', 'analysis', 'sessionId', 'Smith-Morra\x20/\x20Grand\x20Prix', 'Best\x20engine\x20moves', 'opacity', 'url(#', 'update', 'miss', 'startsWith', 'EngineProtocolError', 'decodeMove', 'toFen', 'Caro-Kann\x20Defense', 'maxElo', '.game-over-modal-header-component,\x20.game-over-modal-title-component,\x20.game-over-message,\x20.animated-effect\x20.text', 'some', 'excellent', 'location', 'orientation-black', 'string', '#96af8b', 'Bishop\x27s\x20Opening', 'heartbeat', 'button.game-over-button-component', 'from', 'absolute', 'worker', 'engines/book.bin', 'komodo-', 'replace', 'charCodeAt', 'linear-gradient(145deg,\x20rgba(255,\x20255,\x20255,\x200.03),\x20rgba(255,\x20255,\x20255,\x200.01))', '.mini-board,\x20.crosstable,\x20.pocket,\x20.tv-channel,\x20.thumbnails,\x20.user-tv,\x20.analyse,\x20.study,\x20.puzzle,\x20.training,\x20.preview,\x20.practice,\x20.embedded,\x20.board-preview', 'client', 'fen', 'lastIndexOf', 'readFromDom', 'allMoves', 'createWorkerInstance', '.game-over-modal-header-component', 'payload', 'data-key', 'useEffect', '.main-line-ply,\x20.node.white-move,\x20.node.black-move,\x20[data-node]', '-rev-', 'filter', 'endsWith', '.clock-player-turn', 'isTactical', 'isNaN', 'selectedEngineId', 'error', 'B90', 'splice', '.eco-opening-opening', 'classification', 'color', 'pointerEvents', '.round__app.turn-black,\x20.cg-wrap.turn-black', 'mock_game_3', 'toSuggestions', 'z7yx', 'jsxs', 'Worker\x20could\x20not\x20be\x20created', 'allMovesDict', 'hash', 'Philidor\x20Defense', 'handleWorkerLine', 'resolveDefaultScriptUrl', 'activeBestMoveResolver', 'isReady', 'supportsMultiPV', 'requestId', 'Winning\x20Checkmate', 'multipv', 'parseInfo', 'chess.com', 'Personality', 'defaultThreads', '#000000', 'positionSignature', 'Torch\x204\x20Lite\x20requires\x20SharedArrayBuffer\x20and\x20Cross-Origin\x20Isolation\x20(COOP/COEP\x20headers).', 'resize', 'suggestions', '.new-game-buttons-buttons\x20button', 'hostname', 'parseBestMove', 'C84', '.board', 'badge-', 'Old\x20Sicilian', 'EXCE', 'position\x20fen\x20', 'Bxc6', 'Slav\x20Defense', '[data-chessassist=\x22eval-bar-root\x22]', 'engines/maia3/maia3-5m.onnx', 'reset', 'custom', 'pppppppp', 'chrome-extension:', '.tview2,\x20.lstatement,\x20.moves,\x20rm6,\x20l4x,\x20.round__app__sidebar\x20.moves,\x20[class*=\x22moves-container\x22]', 'blunder', 'Attack', 'script', 'Failed\x20to\x20post\x20command:\x20', 'unmount', 'uciok', 'London\x20System\x20/\x20Mason', 'test', 'json', 'head', 'keys', 'unsupported-variant', '#22c55e', 'autoNextGame', 'currentConfig', 'accuracy', 'Ponder', 'currentElo', 'setTimeout', '/tournament', 'size', 'Handshake\x20timed\x20out\x20after\x20', 'engineId', 'children', 'Scandinavian\x20Defense', 'depth', 'moveHistory', 'dispose', 'game\x20aborted', 'SACRIFICE', 'fromFen', 'qzm,\x20z7yx', 'slice', '\x20and\x20preserves\x20positive\x20evaluation\x20(', 'hgfedcba', 'object', 'Sicilian\x20Defense', 'INACC', 'currentRevision', 'analyseMode', 'E10', 'C51', 'title', '.status,\x20.result', 'King\x27s\x20Pawn\x20Game', 'getBoundingClientRect', 'sort', 'Hash', 'piece,\x20.piece', 'Fuse\x20Stockfish', 'atomic', '\x20depth\x20', '/video', 'isReadyState', 'maxThreads', 'White', 'log', 'Position\x20Analysis', 'rgba(255,\x20255,\x20255,\x200.45)', 'Delivers\x20checkmate!\x20The\x20opponent\x20king\x20has\x20no\x20legal\x20moves\x20to\x20escape.', 'setAttribute', '/play', 'textContent', '[data-cy=\x22game-over-modal\x22]', 'resolveBookUrl', ']\x20Provider\x20has\x20been\x20disposed\x20and\x20cannot\x20accept\x20requests', 'standard', 'getIsSearching', 'isInitialized', 'MIST', 'info', '[PolyglotBook]\x20Error\x20loading\x20book.bin:', '/embed', '#cd0e2b', 'king\x20of\x20the\x20hill', 'bestMove', 'resolveUrl', 'exd5', 'offsetWidth', 'seldepth', 'unregister', '.round__app__top\x20.user-link,\x20.ruser-top\x20.user-link,\x20.round__app__top\x20.ruser,\x20.ruser.top', 'pushState', 'Four\x20Knights\x20Game', 'crossOriginIsolated', 'King\x27s\x20Knight\x20Opening', '[class*=\x22game-over-message\x22]', '2147483647', 'trim', 'history', 'chessassist-shadow-', '/forum', 'https://', 'None', 'Good\x20practical\x20moves', '/*!\x20tailwindcss\x20v4.3.0\x20|\x20MIT\x20License\x20|\x20https://tailwindcss.com\x20*/\x0a@layer\x20properties{@supports\x20(((-webkit-hyphens:none))\x20and\x20(not\x20(margin-trim:inline)))\x20or\x20((-moz-orient:inline)\x20and\x20(not\x20(color:rgb(from\x20red\x20r\x20g\x20b)))){*,:before,:after,::backdrop{--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0\x200\x20#0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0\x200\x20#0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0\x200\x20#0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0\x200\x20#0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0\x200\x20#0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-duration:initial;--tw-ease:initial;--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0}}}@layer\x20theme{:root,:host{--font-sans:ui-sans-serif,\x20system-ui,\x20sans-serif,\x20\x22Apple\x20Color\x20Emoji\x22,\x20\x22Segoe\x20UI\x20Emoji\x22,\x20\x22Segoe\x20UI\x20Symbol\x22,\x20\x22Noto\x20Color\x20Emoji\x22;--font-mono:ui-monospace,\x20SFMono-Regular,\x20Menlo,\x20Monaco,\x20Consolas,\x20\x22Liberation\x20Mono\x22,\x20\x22Courier\x20New\x22,\x20monospace;--color-red-300:oklch(80.8%\x20.114\x2019.571);--color-red-400:oklch(70.4%\x20.191\x2022.216);--color-red-500:oklch(63.7%\x20.237\x2025.331);--color-amber-300:oklch(87.9%\x20.169\x2091.605);--color-amber-400:oklch(82.8%\x20.189\x2084.429);--color-amber-500:oklch(76.9%\x20.188\x2070.08);--color-yellow-200:oklch(94.5%\x20.129\x20101.54);--color-yellow-300:oklch(90.5%\x20.182\x2098.111);--color-yellow-400:oklch(85.2%\x20.199\x2091.936);--color-yellow-500:oklch(79.5%\x20.184\x2086.047);--color-yellow-950:oklch(28.6%\x20.066\x2053.813);--color-emerald-300:oklch(84.5%\x20.143\x20164.978);--color-emerald-400:oklch(76.5%\x20.177\x20163.223);--color-emerald-500:oklch(69.6%\x20.17\x20162.48);--color-emerald-950:oklch(26.2%\x20.051\x20172.552);--color-blue-500:oklch(62.3%\x20.214\x20259.815);--color-indigo-300:oklch(78.5%\x20.115\x20274.713);--color-indigo-400:oklch(67.3%\x20.182\x20276.935);--color-indigo-500:oklch(58.5%\x20.233\x20277.117);--color-indigo-600:oklch(51.1%\x20.262\x20276.966);--color-purple-200:oklch(90.2%\x20.063\x20306.703);--color-purple-300:oklch(82.7%\x20.119\x20306.383);--color-purple-400:oklch(71.4%\x20.203\x20305.504);--color-purple-500:oklch(62.7%\x20.265\x20303.9);--color-purple-950:oklch(29.1%\x20.149\x20302.717);--color-rose-200:oklch(89.2%\x20.058\x2010.001);--color-rose-300:oklch(81%\x20.117\x2011.638);--color-rose-400:oklch(71.2%\x20.194\x2013.428);--color-rose-500:oklch(64.5%\x20.246\x2016.439);--color-rose-950:oklch(27.1%\x20.105\x2012.094);--color-zinc-100:oklch(96.7%\x20.001\x20286.375);--color-zinc-200:oklch(92%\x20.004\x20286.32);--color-zinc-300:oklch(87.1%\x20.006\x20286.286);--color-zinc-400:oklch(70.5%\x20.015\x20286.067);--color-zinc-500:oklch(55.2%\x20.016\x20285.938);--color-zinc-600:oklch(44.2%\x20.017\x20285.786);--color-zinc-700:oklch(37%\x20.013\x20285.805);--color-zinc-800:oklch(27.4%\x20.006\x20286.033);--color-zinc-900:oklch(21%\x20.006\x20285.885);--color-zinc-950:oklch(14.1%\x20.005\x20285.823);--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-sm:24rem;--container-2xl:42rem;--container-7xl:80rem;--text-xs:.75rem;--text-xs--line-height:calc(1\x20/\x20.75);--text-sm:.875rem;--text-sm--line-height:calc(1.25\x20/\x20.875);--text-lg:1.125rem;--text-lg--line-height:calc(1.75\x20/\x201.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75\x20/\x201.25);--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-extrabold:800;--font-weight-black:900;--tracking-tight:-.025em;--tracking-wide:.025em;--tracking-wider:.05em;--leading-tight:1.25;--leading-snug:1.375;--leading-relaxed:1.625;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--radius-2xl:1rem;--ease-in:cubic-bezier(.4,\x200,\x201,\x201);--ease-out:cubic-bezier(0,\x200,\x20.2,\x201);--ease-in-out:cubic-bezier(.4,\x200,\x20.2,\x201);--animate-spin:spin\x201s\x20linear\x20infinite;--animate-pulse:pulse\x202s\x20cubic-bezier(.4,\x200,\x20.6,\x201)\x20infinite;--blur-md:12px;--blur-xl:24px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4,\x200,\x20.2,\x201);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer\x20base{*,:after,:before,::backdrop{box-sizing:border-box;border:0\x20solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0\x20solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,ui-sans-serif,\x20system-ui,\x20sans-serif,\x20\x22Apple\x20Color\x20Emoji\x22,\x20\x22Segoe\x20UI\x20Emoji\x22,\x20\x22Segoe\x20UI\x20Symbol\x22,\x20\x22Noto\x20Color\x20Emoji\x22);font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline\x20dotted;text-decoration:underline\x20dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace,\x20SFMono-Regular,\x20Menlo,\x20Monaco,\x20Consolas,\x20\x22Liberation\x20Mono\x22,\x20\x22Courier\x20New\x22,\x20monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring{outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size]))\x20optgroup{font-weight:bolder}:where(select:is([multiple],[size]))\x20optgroup\x20option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports\x20(not\x20((-webkit-appearance:-apple-pay-button)))\x20or\x20(contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){::placeholder{color:color-mix(in\x20oklab,\x20currentcolor\x2050%,\x20transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer\x20components;@layer\x20utilities{.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.invisible{visibility:hidden}.visible{visibility:visible}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.sticky{position:sticky}.inset-0{inset:calc(var(--spacing)\x20*\x200)}.inset-\x5c[-3px\x5c]{inset:-3px}.inset-\x5c[-12px\x5c]{inset:-12px}.top-0{top:calc(var(--spacing)\x20*\x200)}.top-1{top:calc(var(--spacing)\x20*\x201)}.top-1\x5c/2{top:50%}.top-2{top:calc(var(--spacing)\x20*\x202)}.top-2\x5c.5{top:calc(var(--spacing)\x20*\x202.5)}.top-4{top:calc(var(--spacing)\x20*\x204)}.top-\x5c[7px\x5c]{top:7px}.top-\x5c[12px\x5c]{top:12px}.-right-1{right:calc(var(--spacing)\x20*\x20-1)}.right-0{right:calc(var(--spacing)\x20*\x200)}.right-1{right:calc(var(--spacing)\x20*\x201)}.right-3{right:calc(var(--spacing)\x20*\x203)}.right-3\x5c.5{right:calc(var(--spacing)\x20*\x203.5)}.right-\x5c[12px\x5c]{right:12px}.-bottom-1{bottom:calc(var(--spacing)\x20*\x20-1)}.bottom-0{bottom:calc(var(--spacing)\x20*\x200)}.bottom-1{bottom:calc(var(--spacing)\x20*\x201)}.bottom-\x5c[7px\x5c]{bottom:7px}.left-0{left:calc(var(--spacing)\x20*\x200)}.left-1{left:calc(var(--spacing)\x20*\x201)}.left-3{left:calc(var(--spacing)\x20*\x203)}.left-\x5c[-30px\x5c]{left:-30px}.isolate{isolation:isolate}.z-10{z-index:10}.z-50{z-index:50}.z-\x5c[100\x5c]{z-index:100}.z-\x5c[2147483647\x5c]{z-index:2147483647}.container{width:100%}@media\x20(width>=40rem){.container{max-width:40rem}}@media\x20(width>=48rem){.container{max-width:48rem}}@media\x20(width>=64rem){.container{max-width:64rem}}@media\x20(width>=80rem){.container{max-width:80rem}}@media\x20(width>=96rem){.container{max-width:96rem}}.m-0{margin:calc(var(--spacing)\x20*\x200)}.mx-3{margin-inline:calc(var(--spacing)\x20*\x203)}.mx-3\x5c.5{margin-inline:calc(var(--spacing)\x20*\x203.5)}.mx-auto{margin-inline:auto}.my-\x5c[14px\x5c]{margin-block:14px}.-mt-1{margin-top:calc(var(--spacing)\x20*\x20-1)}.mt-0{margin-top:calc(var(--spacing)\x20*\x200)}.mt-0\x5c.5{margin-top:calc(var(--spacing)\x20*\x20.5)}.mt-1{margin-top:calc(var(--spacing)\x20*\x201)}.mt-1\x5c.5{margin-top:calc(var(--spacing)\x20*\x201.5)}.mt-2{margin-top:calc(var(--spacing)\x20*\x202)}.mt-2\x5c.5{margin-top:calc(var(--spacing)\x20*\x202.5)}.mt-3{margin-top:calc(var(--spacing)\x20*\x203)}.mt-3\x5c.5{margin-top:calc(var(--spacing)\x20*\x203.5)}.mt-4{margin-top:calc(var(--spacing)\x20*\x204)}.mt-5{margin-top:calc(var(--spacing)\x20*\x205)}.mt-\x5c[2px\x5c]{margin-top:2px}.mt-\x5c[4px\x5c]{margin-top:4px}.mt-\x5c[5px\x5c]{margin-top:5px}.mt-\x5c[6px\x5c]{margin-top:6px}.mt-\x5c[7px\x5c]{margin-top:7px}.mt-\x5c[10px\x5c]{margin-top:10px}.mt-\x5c[12px\x5c]{margin-top:12px}.mt-\x5c[16px\x5c]{margin-top:16px}.mt-\x5c[18px\x5c]{margin-top:18px}.-mr-1{margin-right:calc(var(--spacing)\x20*\x20-1)}.mr-1{margin-right:calc(var(--spacing)\x20*\x201)}.mr-1\x5c.5{margin-right:calc(var(--spacing)\x20*\x201.5)}.mb-1{margin-bottom:calc(var(--spacing)\x20*\x201)}.mb-1\x5c.5{margin-bottom:calc(var(--spacing)\x20*\x201.5)}.mb-2{margin-bottom:calc(var(--spacing)\x20*\x202)}.mb-2\x5c.5{margin-bottom:calc(var(--spacing)\x20*\x202.5)}.mb-3{margin-bottom:calc(var(--spacing)\x20*\x203)}.mb-3\x5c.5{margin-bottom:calc(var(--spacing)\x20*\x203.5)}.mb-4{margin-bottom:calc(var(--spacing)\x20*\x204)}.mb-5{margin-bottom:calc(var(--spacing)\x20*\x205)}.mb-6{margin-bottom:calc(var(--spacing)\x20*\x206)}.mb-\x5c[8px\x5c]{margin-bottom:8px}.mb-\x5c[14px\x5c]{margin-bottom:14px}.mb-\x5c[16px\x5c]{margin-bottom:16px}.mb-\x5c[20px\x5c]{margin-bottom:20px}.mb-\x5c[22px\x5c]{margin-bottom:22px}.ml-4{margin-left:calc(var(--spacing)\x20*\x204)}.ml-\x5c[1px\x5c]{margin-left:1px}.ml-\x5c[2px\x5c]{margin-left:2px}.line-clamp-2{-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}.block{display:block}.contents{display:contents}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-block{display:inline-block}.inline-flex{display:inline-flex}.table{display:table}.h-1{height:calc(var(--spacing)\x20*\x201)}.h-1\x5c.5{height:calc(var(--spacing)\x20*\x201.5)}.h-2{height:calc(var(--spacing)\x20*\x202)}.h-3{height:calc(var(--spacing)\x20*\x203)}.h-4{height:calc(var(--spacing)\x20*\x204)}.h-5{height:calc(var(--spacing)\x20*\x205)}.h-6{height:calc(var(--spacing)\x20*\x206)}.h-7{height:calc(var(--spacing)\x20*\x207)}.h-8{height:calc(var(--spacing)\x20*\x208)}.h-9{height:calc(var(--spacing)\x20*\x209)}.h-10{height:calc(var(--spacing)\x20*\x2010)}.h-11{height:calc(var(--spacing)\x20*\x2011)}.h-12{height:calc(var(--spacing)\x20*\x2012)}.h-14{height:calc(var(--spacing)\x20*\x2014)}.h-20{height:calc(var(--spacing)\x20*\x2020)}.h-\x5c[6px\x5c]{height:6px}.h-\x5c[10px\x5c]{height:10px}.h-\x5c[14px\x5c]{height:14px}.h-\x5c[16px\x5c]{height:16px}.h-\x5c[18px\x5c]{height:18px}.h-\x5c[22px\x5c]{height:22px}.h-\x5c[26px\x5c]{height:26px}.h-\x5c[28px\x5c]{height:28px}.h-\x5c[30px\x5c]{height:30px}.h-\x5c[32px\x5c]{height:32px}.h-\x5c[34px\x5c]{height:34px}.h-\x5c[38px\x5c]{height:38px}.h-\x5c[40px\x5c]{height:40px}.h-\x5c[42px\x5c]{height:42px}.h-\x5c[44px\x5c]{height:44px}.h-\x5c[46px\x5c]{height:46px}.h-\x5c[48px\x5c]{height:48px}.h-\x5c[52px\x5c]{height:52px}.h-\x5c[54px\x5c]{height:54px}.h-\x5c[56px\x5c]{height:56px}.h-\x5c[60px\x5c]{height:60px}.h-\x5c[68px\x5c]{height:68px}.h-\x5c[72px\x5c]{height:72px}.h-\x5c[560px\x5c]{height:560px}.h-\x5c[650px\x5c]{height:650px}.h-\x5c[calc\x5c(100vh-92px\x5c)\x5c]{height:calc(100vh\x20-\x2092px)}.h-full{height:100%}.h-px{height:1px}.max-h-\x5c[32px\x5c]{max-height:32px}.max-h-\x5c[90vh\x5c]{max-height:90vh}.max-h-\x5c[180px\x5c]{max-height:180px}.min-h-\x5c[41px\x5c]{min-height:41px}.min-h-\x5c[55px\x5c]{min-height:55px}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-1{width:calc(var(--spacing)\x20*\x201)}.w-1\x5c.5{width:calc(var(--spacing)\x20*\x201.5)}.w-2{width:calc(var(--spacing)\x20*\x202)}.w-3{width:calc(var(--spacing)\x20*\x203)}.w-4{width:calc(var(--spacing)\x20*\x204)}.w-5{width:calc(var(--spacing)\x20*\x205)}.w-6{width:calc(var(--spacing)\x20*\x206)}.w-7{width:calc(var(--spacing)\x20*\x207)}.w-8{width:calc(var(--spacing)\x20*\x208)}.w-9{width:calc(var(--spacing)\x20*\x209)}.w-10{width:calc(var(--spacing)\x20*\x2010)}.w-11{width:calc(var(--spacing)\x20*\x2011)}.w-12{width:calc(var(--spacing)\x20*\x2012)}.w-14{width:calc(var(--spacing)\x20*\x2014)}.w-20{width:calc(var(--spacing)\x20*\x2020)}.w-\x5c[1\x5c.5px\x5c]{width:1.5px}.w-\x5c[3px\x5c]{width:3px}.w-\x5c[6px\x5c]{width:6px}.w-\x5c[14px\x5c]{width:14px}.w-\x5c[16px\x5c]{width:16px}.w-\x5c[18px\x5c]{width:18px}.w-\x5c[22px\x5c]{width:22px}.w-\x5c[26px\x5c]{width:26px}.w-\x5c[27px\x5c]{width:27px}.w-\x5c[28px\x5c]{width:28px}.w-\x5c[30px\x5c]{width:30px}.w-\x5c[32px\x5c]{width:32px}.w-\x5c[44px\x5c]{width:44px}.w-\x5c[46px\x5c]{width:46px}.w-\x5c[48px\x5c]{width:48px}.w-\x5c[52px\x5c]{width:52px}.w-\x5c[54px\x5c]{width:54px}.w-\x5c[68px\x5c]{width:68px}.w-\x5c[108px\x5c]{width:108px}.w-\x5c[320px\x5c]{width:320px}.w-\x5c[400px\x5c]{width:400px}.w-\x5c[560px\x5c]{width:560px}.w-fit{width:fit-content}.w-full{width:100%}.max-w-2xl{max-width:var(--container-2xl)}.max-w-7xl{max-width:var(--container-7xl)}.max-w-\x5c[85\x5c%\x5c]{max-width:85%}.max-w-\x5c[200px\x5c]{max-width:200px}.max-w-\x5c[240px\x5c]{max-width:240px}.max-w-\x5c[320px\x5c]{max-width:320px}.max-w-\x5c[328px\x5c]{max-width:328px}.max-w-\x5c[356px\x5c]{max-width:356px}.max-w-\x5c[380px\x5c]{max-width:380px}.max-w-\x5c[480px\x5c]{max-width:480px}.max-w-\x5c[560px\x5c]{max-width:560px}.max-w-sm{max-width:var(--container-sm)}.min-w-0{min-width:calc(var(--spacing)\x20*\x200)}.min-w-\x5c[72px\x5c]{min-width:72px}.min-w-\x5c[108px\x5c]{min-width:108px}.flex-1{flex:1}.flex-shrink-0,.shrink-0{flex-shrink:0}.grow{flex-grow:1}.scale-110{--tw-scale-x:110%;--tw-scale-y:110%;--tw-scale-z:110%;scale:var(--tw-scale-x)\x20var(--tw-scale-y)}.rotate-180{rotate:180deg}.transform{transform:var(--tw-rotate-x,)\x20var(--tw-rotate-y,)\x20var(--tw-rotate-z,)\x20var(--tw-skew-x,)\x20var(--tw-skew-y,)}.animate-pulse{animation:var(--animate-pulse)}.animate-spin{animation:var(--animate-spin)}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.resize{resize:both}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-8{grid-template-columns:repeat(8,minmax(0,1fr))}.grid-rows-8{grid-template-rows:repeat(8,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-baseline{align-items:baseline}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-0{gap:calc(var(--spacing)\x20*\x200)}.gap-0\x5c.5{gap:calc(var(--spacing)\x20*\x20.5)}.gap-1{gap:calc(var(--spacing)\x20*\x201)}.gap-1\x5c.5{gap:calc(var(--spacing)\x20*\x201.5)}.gap-2{gap:calc(var(--spacing)\x20*\x202)}.gap-2\x5c.5{gap:calc(var(--spacing)\x20*\x202.5)}.gap-3{gap:calc(var(--spacing)\x20*\x203)}.gap-3\x5c.5{gap:calc(var(--spacing)\x20*\x203.5)}.gap-4{gap:calc(var(--spacing)\x20*\x204)}.gap-10{gap:calc(var(--spacing)\x20*\x2010)}.gap-\x5c[3px\x5c]{gap:3px}.gap-\x5c[4px\x5c]{gap:4px}.gap-\x5c[5px\x5c]{gap:5px}.gap-\x5c[6px\x5c]{gap:6px}.gap-\x5c[7px\x5c]{gap:7px}.gap-\x5c[8px\x5c]{gap:8px}.gap-\x5c[10px\x5c]{gap:10px}.gap-\x5c[11px\x5c]{gap:11px}.gap-\x5c[12px\x5c]{gap:12px}.gap-\x5c[13px\x5c]{gap:13px}.gap-\x5c[14px\x5c]{gap:14px}.gap-\x5c[20px\x5c]{gap:20px}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)\x20*\x201)\x20*\x20var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)\x20*\x201)\x20*\x20calc(1\x20-\x20var(--tw-space-y-reverse)))}:where(.space-y-1\x5c.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)\x20*\x201.5)\x20*\x20var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)\x20*\x201.5)\x20*\x20calc(1\x20-\x20var(--tw-space-y-reverse)))}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)\x20*\x202)\x20*\x20var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)\x20*\x202)\x20*\x20calc(1\x20-\x20var(--tw-space-y-reverse)))}:where(.space-y-2\x5c.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)\x20*\x202.5)\x20*\x20var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)\x20*\x202.5)\x20*\x20calc(1\x20-\x20var(--tw-space-y-reverse)))}:where(.space-y-3>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)\x20*\x203)\x20*\x20var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)\x20*\x203)\x20*\x20calc(1\x20-\x20var(--tw-space-y-reverse)))}:where(.space-y-3\x5c.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)\x20*\x203.5)\x20*\x20var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)\x20*\x203.5)\x20*\x20calc(1\x20-\x20var(--tw-space-y-reverse)))}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)\x20*\x204)\x20*\x20var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)\x20*\x204)\x20*\x20calc(1\x20-\x20var(--tw-space-y-reverse)))}:where(.space-y-\x5c[7px\x5c]>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(7px\x20*\x20var(--tw-space-y-reverse));margin-block-end:calc(7px\x20*\x20calc(1\x20-\x20var(--tw-space-y-reverse)))}:where(.space-y-\x5c[12px\x5c]>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(12px\x20*\x20var(--tw-space-y-reverse));margin-block-end:calc(12px\x20*\x20calc(1\x20-\x20var(--tw-space-y-reverse)))}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:var(--radius-2xl)}.rounded-\x5c[4px\x5c]{border-radius:4px}.rounded-\x5c[5px\x5c]{border-radius:5px}.rounded-\x5c[6px\x5c]{border-radius:6px}.rounded-\x5c[7px\x5c]{border-radius:7px}.rounded-\x5c[8px\x5c]{border-radius:8px}.rounded-\x5c[9px\x5c]{border-radius:9px}.rounded-\x5c[10px\x5c]{border-radius:10px}.rounded-\x5c[11px\x5c]{border-radius:11px}.rounded-\x5c[12px\x5c]{border-radius:12px}.rounded-\x5c[14px\x5c]{border-radius:14px}.rounded-\x5c[16px\x5c]{border-radius:16px}.rounded-full{border-radius:3.40282e38px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.rounded-xl{border-radius:var(--radius-xl)}.rounded-r-\x5c[4px\x5c]{border-top-right-radius:4px;border-bottom-right-radius:4px}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-none{--tw-border-style:none;border-style:none}.border-\x5c[\x5c#2A2B3D\x5c]{border-color:#2a2b3d}.border-\x5c[\x5c#2D3170\x5c]{border-color:#2d3170}.border-\x5c[\x5c#22c55e\x5c]\x5c/20{border-color:oklab(72.2746%\x20-.165574\x20.0972219/.2)}.border-\x5c[\x5c#22c55e\x5c]\x5c/25{border-color:oklab(72.2746%\x20-.165574\x20.0972219/.25)}.border-\x5c[\x5c#22c55e\x5c]\x5c/30{border-color:oklab(72.2746%\x20-.165574\x20.0972219/.3)}.border-\x5c[\x5c#26c2a3\x5c]\x5c/30{border-color:oklab(73.0306%\x20-.130016\x20.0114784/.3)}.border-\x5c[\x5c#93b8ff\x5c]\x5c/25{border-color:oklab(78.2932%\x20-.0135243\x20-.108862/.25)}.border-\x5c[\x5c#93b8ff\x5c]\x5c/30{border-color:oklab(78.2932%\x20-.0135243\x20-.108862/.3)}.border-\x5c[\x5c#93b8ff\x5c]\x5c/35{border-color:oklab(78.2932%\x20-.0135243\x20-.108862/.35)}.border-\x5c[\x5c#894e40\x5c]{border-color:#894e40}.border-\x5c[\x5c#894e40\x5c]\x5c/25{border-color:oklab(48.9937%\x20.0687896\x20.0468269/.25)}.border-\x5c[\x5c#894e40\x5c]\x5c/30{border-color:oklab(48.9937%\x20.0687896\x20.0468269/.3)}.border-\x5c[\x5c#894e40\x5c]\x5c/40{border-color:oklab(48.9937%\x20.0687896\x20.0468269/.4)}.border-\x5c[\x5c#894e40\x5c]\x5c/50{border-color:oklab(48.9937%\x20.0687896\x20.0468269/.5)}.border-\x5c[\x5c#894e40\x5c]\x5c/\x5c[0\x5c.22\x5c]{border-color:oklab(48.9937%\x20.0687896\x20.0468269/.22)}.border-\x5c[\x5c#894e40\x5c]\x5c/\x5c[0\x5c.30\x5c]{border-color:oklab(48.9937%\x20.0687896\x20.0468269/.3)}.border-\x5c[\x5c#894e40\x5c]\x5c/\x5c[0\x5c.65\x5c]{border-color:oklab(48.9937%\x20.0687896\x20.0468269/.65)}.border-\x5c[\x5c#5865F2\x5c]\x5c/35{border-color:oklab(57.7436%\x20.0140405\x20-.208618/.35)}.border-\x5c[\x5c#232538\x5c]{border-color:#232538}.border-\x5c[\x5c#e8b86a\x5c]\x5c/80{border-color:oklab(80.9707%\x20.0224904\x20.108739/.8)}.border-\x5c[\x5c#f7c631\x5c]\x5c/20{border-color:oklab(84.6835%\x20.00296777\x20.160941/.2)}.border-\x5c[\x5c#fed39a\x5c]{border-color:#fed39a}.border-\x5c[\x5c#fed39a\x5c]\x5c/20{border-color:oklab(89.075%\x20.0239006\x20.0840762/.2)}.border-\x5c[\x5c#fed39a\x5c]\x5c/25{border-color:oklab(89.075%\x20.0239006\x20.0840762/.25)}.border-\x5c[\x5c#fed39a\x5c]\x5c/30{border-color:oklab(89.075%\x20.0239006\x20.0840762/.3)}.border-\x5c[\x5c#fed39a\x5c]\x5c/35{border-color:oklab(89.075%\x20.0239006\x20.0840762/.35)}.border-\x5c[\x5c#ff7769\x5c]\x5c/20{border-color:oklab(72.7265%\x20.148971\x20.0788977/.2)}.border-\x5c[rgba\x5c(34\x5c,197\x5c,94\x5c,0\x5c.3\x5c)\x5c]{border-color:#22c55e4d}.border-\x5c[rgba\x5c(34\x5c,197\x5c,94\x5c,0\x5c.25\x5c)\x5c]{border-color:#22c55e40}.border-\x5c[rgba\x5c(239\x5c,68\x5c,68\x5c,0\x5c.3\x5c)\x5c]{border-color:#ef44444d}.border-\x5c[rgba\x5c(245\x5c,158\x5c,11\x5c,0\x5c.3\x5c)\x5c]{border-color:#f59e0b4d}.border-amber-500{border-color:var(--color-amber-500)}.border-amber-500\x5c/20{border-color:#f99c0033}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-amber-500\x5c/20{border-color:color-mix(in\x20oklab,\x20var(--color-amber-500)\x2020%,\x20transparent)}}.border-amber-500\x5c/30{border-color:#f99c004d}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-amber-500\x5c/30{border-color:color-mix(in\x20oklab,\x20var(--color-amber-500)\x2030%,\x20transparent)}}.border-amber-500\x5c/35{border-color:#f99c0059}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-amber-500\x5c/35{border-color:color-mix(in\x20oklab,\x20var(--color-amber-500)\x2035%,\x20transparent)}}.border-amber-500\x5c/40{border-color:#f99c0066}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-amber-500\x5c/40{border-color:color-mix(in\x20oklab,\x20var(--color-amber-500)\x2040%,\x20transparent)}}.border-emerald-500{border-color:var(--color-emerald-500)}.border-emerald-500\x5c/20{border-color:#00bb7f33}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-emerald-500\x5c/20{border-color:color-mix(in\x20oklab,\x20var(--color-emerald-500)\x2020%,\x20transparent)}}.border-emerald-500\x5c/30{border-color:#00bb7f4d}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-emerald-500\x5c/30{border-color:color-mix(in\x20oklab,\x20var(--color-emerald-500)\x2030%,\x20transparent)}}.border-indigo-400{border-color:var(--color-indigo-400)}.border-indigo-400\x5c/30{border-color:#7d87ff4d}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-indigo-400\x5c/30{border-color:color-mix(in\x20oklab,\x20var(--color-indigo-400)\x2030%,\x20transparent)}}.border-indigo-500{border-color:var(--color-indigo-500)}.border-indigo-500\x5c/30{border-color:#625fff4d}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-indigo-500\x5c/30{border-color:color-mix(in\x20oklab,\x20var(--color-indigo-500)\x2030%,\x20transparent)}}.border-purple-500{border-color:var(--color-purple-500)}.border-purple-500\x5c/30{border-color:#ac4bff4d}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-purple-500\x5c/30{border-color:color-mix(in\x20oklab,\x20var(--color-purple-500)\x2030%,\x20transparent)}}.border-red-500{border-color:var(--color-red-500)}.border-red-500\x5c/20{border-color:#fb2c3633}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-red-500\x5c/20{border-color:color-mix(in\x20oklab,\x20var(--color-red-500)\x2020%,\x20transparent)}}.border-red-500\x5c/25{border-color:#fb2c3640}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-red-500\x5c/25{border-color:color-mix(in\x20oklab,\x20var(--color-red-500)\x2025%,\x20transparent)}}.border-rose-500{border-color:var(--color-rose-500)}.border-rose-500\x5c/20{border-color:#ff235733}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-rose-500\x5c/20{border-color:color-mix(in\x20oklab,\x20var(--color-rose-500)\x2020%,\x20transparent)}}.border-rose-500\x5c/30{border-color:#ff23574d}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-rose-500\x5c/30{border-color:color-mix(in\x20oklab,\x20var(--color-rose-500)\x2030%,\x20transparent)}}.border-rose-500\x5c/40{border-color:#ff235766}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-rose-500\x5c/40{border-color:color-mix(in\x20oklab,\x20var(--color-rose-500)\x2040%,\x20transparent)}}.border-white{border-color:var(--color-white)}.border-white\x5c/5{border-color:#ffffff0d}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-white\x5c/5{border-color:color-mix(in\x20oklab,\x20var(--color-white)\x205%,\x20transparent)}}.border-white\x5c/10{border-color:#ffffff1a}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-white\x5c/10{border-color:color-mix(in\x20oklab,\x20var(--color-white)\x2010%,\x20transparent)}}.border-white\x5c/12{border-color:#ffffff1f}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-white\x5c/12{border-color:color-mix(in\x20oklab,\x20var(--color-white)\x2012%,\x20transparent)}}.border-white\x5c/20{border-color:#fff3}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-white\x5c/20{border-color:color-mix(in\x20oklab,\x20var(--color-white)\x2020%,\x20transparent)}}.border-white\x5c/\x5c[0\x5c.04\x5c]{border-color:#ffffff0a}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-white\x5c/\x5c[0\x5c.04\x5c]{border-color:color-mix(in\x20oklab,\x20var(--color-white)\x204%,\x20transparent)}}.border-white\x5c/\x5c[0\x5c.06\x5c]{border-color:#ffffff0f}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-white\x5c/\x5c[0\x5c.06\x5c]{border-color:color-mix(in\x20oklab,\x20var(--color-white)\x206%,\x20transparent)}}.border-white\x5c/\x5c[0\x5c.07\x5c]{border-color:#ffffff12}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-white\x5c/\x5c[0\x5c.07\x5c]{border-color:color-mix(in\x20oklab,\x20var(--color-white)\x207.0%,\x20transparent)}}.border-white\x5c/\x5c[0\x5c.08\x5c]{border-color:#ffffff14}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-white\x5c/\x5c[0\x5c.08\x5c]{border-color:color-mix(in\x20oklab,\x20var(--color-white)\x208%,\x20transparent)}}.border-white\x5c/\x5c[0\x5c.09\x5c]{border-color:#ffffff17}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-white\x5c/\x5c[0\x5c.09\x5c]{border-color:color-mix(in\x20oklab,\x20var(--color-white)\x209%,\x20transparent)}}.border-white\x5c/\x5c[0\x5c.16\x5c]{border-color:#ffffff29}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-white\x5c/\x5c[0\x5c.16\x5c]{border-color:color-mix(in\x20oklab,\x20var(--color-white)\x2016%,\x20transparent)}}.border-white\x5c/\x5c[0\x5c.035\x5c]{border-color:#ffffff09}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-white\x5c/\x5c[0\x5c.035\x5c]{border-color:color-mix(in\x20oklab,\x20var(--color-white)\x203.5%,\x20transparent)}}.border-white\x5c/\x5c[0\x5c.045\x5c]{border-color:#ffffff0b}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-white\x5c/\x5c[0\x5c.045\x5c]{border-color:color-mix(in\x20oklab,\x20var(--color-white)\x204.5%,\x20transparent)}}.border-white\x5c/\x5c[0\x5c.055\x5c]{border-color:#ffffff0e}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-white\x5c/\x5c[0\x5c.055\x5c]{border-color:color-mix(in\x20oklab,\x20var(--color-white)\x205.5%,\x20transparent)}}.border-yellow-500{border-color:var(--color-yellow-500)}.border-yellow-500\x5c/30{border-color:#edb2004d}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.border-yellow-500\x5c/30{border-color:color-mix(in\x20oklab,\x20var(--color-yellow-500)\x2030%,\x20transparent)}}.border-t-transparent{border-top-color:#0000}.bg-\x5c[\x5c#0A0A0F\x5c]{background-color:#0a0a0f}.bg-\x5c[\x5c#0A0A14\x5c],.bg-\x5c[\x5c#0a0a14\x5c]{background-color:#0a0a14}.bg-\x5c[\x5c#0c0d16\x5c]{background-color:#0c0d16}.bg-\x5c[\x5c#0e0e1a\x5c]\x5c/95{background-color:oklab(17.0396%\x20.00577968\x20-.0241728/.95)}.bg-\x5c[\x5c#0f0f1c\x5c]{background-color:#0f0f1c}.bg-\x5c[\x5c#1A1B26\x5c]{background-color:#1a1b26}.bg-\x5c[\x5c#1A1B29\x5c]{background-color:#1a1b29}.bg-\x5c[\x5c#1A1D45\x5c]{background-color:#1a1d45}.bg-\x5c[\x5c#2A2B3D\x5c]{background-color:#2a2b3d}.bg-\x5c[\x5c#22c55e\x5c]{background-color:#22c55e}.bg-\x5c[\x5c#22c55e\x5c]\x5c/10{background-color:oklab(72.2746%\x20-.165574\x20.0972219/.1)}.bg-\x5c[\x5c#22c55e\x5c]\x5c/20{background-color:oklab(72.2746%\x20-.165574\x20.0972219/.2)}.bg-\x5c[\x5c#26c2a3\x5c]\x5c/15{background-color:oklab(73.0306%\x20-.130016\x20.0114784/.15)}.bg-\x5c[\x5c#93b8ff\x5c]{background-color:#93b8ff}.bg-\x5c[\x5c#93b8ff\x5c]\x5c/15{background-color:oklab(78.2932%\x20-.0135243\x20-.108862/.15)}.bg-\x5c[\x5c#894e40\x5c]{background-color:#894e40}.bg-\x5c[\x5c#894e40\x5c]\x5c/10{background-color:oklab(48.9937%\x20.0687896\x20.0468269/.1)}.bg-\x5c[\x5c#894e40\x5c]\x5c/15{background-color:oklab(48.9937%\x20.0687896\x20.0468269/.15)}.bg-\x5c[\x5c#894e40\x5c]\x5c/20{background-color:oklab(48.9937%\x20.0687896\x20.0468269/.2)}.bg-\x5c[\x5c#894e40\x5c]\x5c/25{background-color:oklab(48.9937%\x20.0687896\x20.0468269/.25)}.bg-\x5c[\x5c#894e40\x5c]\x5c/30{background-color:oklab(48.9937%\x20.0687896\x20.0468269/.3)}.bg-\x5c[\x5c#894e40\x5c]\x5c/\x5c[0\x5c.09\x5c]{background-color:oklab(48.9937%\x20.0687896\x20.0468269/.09)}.bg-\x5c[\x5c#894e40\x5c]\x5c/\x5c[0\x5c.10\x5c]{background-color:oklab(48.9937%\x20.0687896\x20.0468269/.1)}.bg-\x5c[\x5c#894e40\x5c]\x5c/\x5c[0\x5c.14\x5c]{background-color:oklab(48.9937%\x20.0687896\x20.0468269/.14)}.bg-\x5c[\x5c#05060D\x5c]{background-color:#05060d}.bg-\x5c[\x5c#5865F2\x5c]\x5c/15{background-color:oklab(57.7436%\x20.0140405\x20-.208618/.15)}.bg-\x5c[\x5c#06060b\x5c]{background-color:#06060b}.bg-\x5c[\x5c#11121C\x5c]{background-color:#11121c}.bg-\x5c[\x5c#13141F\x5c]{background-color:#13141f}.bg-\x5c[\x5c#080912\x5c]{background-color:#080912}.bg-\x5c[\x5c#121222\x5c]{background-color:#121222}.bg-\x5c[\x5c#131320\x5c]{background-color:#131320}.bg-\x5c[\x5c#272522\x5c]{background-color:#272522}.bg-\x5c[\x5c#769656\x5c]{background-color:#769656}.bg-\x5c[\x5c#c084fc\x5c]\x5c/20{background-color:oklab(72.1685%\x20.102613\x20-.143838/.2)}.bg-\x5c[\x5c#f7c631\x5c]\x5c/10{background-color:oklab(84.6835%\x20.00296777\x20.160941/.1)}.bg-\x5c[\x5c#fed39a\x5c]{background-color:#fed39a}.bg-\x5c[\x5c#fed39a\x5c]\x5c/10{background-color:oklab(89.075%\x20.0239006\x20.0840762/.1)}.bg-\x5c[\x5c#fed39a\x5c]\x5c/12{background-color:oklab(89.075%\x20.0239006\x20.0840762/.12)}.bg-\x5c[\x5c#fed39a\x5c]\x5c/15{background-color:oklab(89.075%\x20.0239006\x20.0840762/.15)}.bg-\x5c[\x5c#fed39a\x5c]\x5c/20{background-color:oklab(89.075%\x20.0239006\x20.0840762/.2)}.bg-\x5c[\x5c#fed39a\x5c]\x5c/\x5c[0\x5c.06\x5c]{background-color:oklab(89.075%\x20.0239006\x20.0840762/.06)}.bg-\x5c[\x5c#ff7769\x5c]\x5c/10{background-color:oklab(72.7265%\x20.148971\x20.0788977/.1)}.bg-\x5c[\x5c#ffffff\x5c]{background-color:#fff}.bg-\x5c[hsl\x5c(235_21\x5c%_13\x5c%\x5c)\x5c]{background-color:#1a1b28}.bg-\x5c[hsl\x5c(240_20\x5c%_5\x5c%_\x5c/_0\x5c.78\x5c)\x5c]{background-color:#0a0a0fc7}.bg-\x5c[rgba\x5c(34\x5c,197\x5c,94\x5c,0\x5c.07\x5c)\x5c]{background-color:#22c55e12}.bg-\x5c[rgba\x5c(34\x5c,197\x5c,94\x5c,0\x5c.08\x5c)\x5c]{background-color:#22c55e14}.bg-\x5c[rgba\x5c(239\x5c,68\x5c,68\x5c,0\x5c.08\x5c)\x5c]{background-color:#ef444414}.bg-\x5c[rgba\x5c(245\x5c,158\x5c,11\x5c,0\x5c.08\x5c)\x5c]{background-color:#f59e0b14}.bg-amber-500{background-color:var(--color-amber-500)}.bg-amber-500\x5c/10{background-color:#f99c001a}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-amber-500\x5c/10{background-color:color-mix(in\x20oklab,\x20var(--color-amber-500)\x2010%,\x20transparent)}}.bg-amber-500\x5c/15{background-color:#f99c0026}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-amber-500\x5c/15{background-color:color-mix(in\x20oklab,\x20var(--color-amber-500)\x2015%,\x20transparent)}}.bg-amber-500\x5c/20{background-color:#f99c0033}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-amber-500\x5c/20{background-color:color-mix(in\x20oklab,\x20var(--color-amber-500)\x2020%,\x20transparent)}}.bg-black{background-color:var(--color-black)}.bg-black\x5c/30{background-color:#0000004d}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-black\x5c/30{background-color:color-mix(in\x20oklab,\x20var(--color-black)\x2030%,\x20transparent)}}.bg-black\x5c/35{background-color:#00000059}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-black\x5c/35{background-color:color-mix(in\x20oklab,\x20var(--color-black)\x2035%,\x20transparent)}}.bg-black\x5c/75{background-color:#000000bf}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-black\x5c/75{background-color:color-mix(in\x20oklab,\x20var(--color-black)\x2075%,\x20transparent)}}.bg-blue-500{background-color:var(--color-blue-500)}.bg-emerald-500{background-color:var(--color-emerald-500)}.bg-emerald-500\x5c/10{background-color:#00bb7f1a}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-emerald-500\x5c/10{background-color:color-mix(in\x20oklab,\x20var(--color-emerald-500)\x2010%,\x20transparent)}}.bg-emerald-500\x5c/15{background-color:#00bb7f26}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-emerald-500\x5c/15{background-color:color-mix(in\x20oklab,\x20var(--color-emerald-500)\x2015%,\x20transparent)}}.bg-emerald-950{background-color:var(--color-emerald-950)}.bg-emerald-950\x5c/40{background-color:#002c2266}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-emerald-950\x5c/40{background-color:color-mix(in\x20oklab,\x20var(--color-emerald-950)\x2040%,\x20transparent)}}.bg-indigo-500{background-color:var(--color-indigo-500)}.bg-indigo-500\x5c/20{background-color:#625fff33}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-indigo-500\x5c/20{background-color:color-mix(in\x20oklab,\x20var(--color-indigo-500)\x2020%,\x20transparent)}}.bg-indigo-600{background-color:var(--color-indigo-600)}.bg-purple-500{background-color:var(--color-purple-500)}.bg-purple-500\x5c/15{background-color:#ac4bff26}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-purple-500\x5c/15{background-color:color-mix(in\x20oklab,\x20var(--color-purple-500)\x2015%,\x20transparent)}}.bg-purple-950{background-color:var(--color-purple-950)}.bg-purple-950\x5c/30{background-color:#3c03664d}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-purple-950\x5c/30{background-color:color-mix(in\x20oklab,\x20var(--color-purple-950)\x2030%,\x20transparent)}}.bg-red-500{background-color:var(--color-red-500)}.bg-red-500\x5c/10{background-color:#fb2c361a}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-red-500\x5c/10{background-color:color-mix(in\x20oklab,\x20var(--color-red-500)\x2010%,\x20transparent)}}.bg-rose-500{background-color:var(--color-rose-500)}.bg-rose-500\x5c/15{background-color:#ff235726}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-rose-500\x5c/15{background-color:color-mix(in\x20oklab,\x20var(--color-rose-500)\x2015%,\x20transparent)}}.bg-rose-500\x5c/20{background-color:#ff235733}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-rose-500\x5c/20{background-color:color-mix(in\x20oklab,\x20var(--color-rose-500)\x2020%,\x20transparent)}}.bg-rose-950{background-color:var(--color-rose-950)}.bg-rose-950\x5c/30{background-color:#4d02184d}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-rose-950\x5c/30{background-color:color-mix(in\x20oklab,\x20var(--color-rose-950)\x2030%,\x20transparent)}}.bg-rose-950\x5c/40{background-color:#4d021866}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-rose-950\x5c/40{background-color:color-mix(in\x20oklab,\x20var(--color-rose-950)\x2040%,\x20transparent)}}.bg-transparent{background-color:#0000}.bg-white{background-color:var(--color-white)}.bg-white\x5c/5{background-color:#ffffff0d}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-white\x5c/5{background-color:color-mix(in\x20oklab,\x20var(--color-white)\x205%,\x20transparent)}}.bg-white\x5c/10{background-color:#ffffff1a}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-white\x5c/10{background-color:color-mix(in\x20oklab,\x20var(--color-white)\x2010%,\x20transparent)}}.bg-white\x5c/20{background-color:#fff3}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-white\x5c/20{background-color:color-mix(in\x20oklab,\x20var(--color-white)\x2020%,\x20transparent)}}.bg-white\x5c/\x5c[0\x5c.02\x5c]{background-color:#ffffff05}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-white\x5c/\x5c[0\x5c.02\x5c]{background-color:color-mix(in\x20oklab,\x20var(--color-white)\x202%,\x20transparent)}}.bg-white\x5c/\x5c[0\x5c.03\x5c]{background-color:#ffffff08}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-white\x5c/\x5c[0\x5c.03\x5c]{background-color:color-mix(in\x20oklab,\x20var(--color-white)\x203%,\x20transparent)}}.bg-white\x5c/\x5c[0\x5c.04\x5c]{background-color:#ffffff0a}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-white\x5c/\x5c[0\x5c.04\x5c]{background-color:color-mix(in\x20oklab,\x20var(--color-white)\x204%,\x20transparent)}}.bg-white\x5c/\x5c[0\x5c.05\x5c]{background-color:#ffffff0d}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-white\x5c/\x5c[0\x5c.05\x5c]{background-color:color-mix(in\x20oklab,\x20var(--color-white)\x205%,\x20transparent)}}.bg-white\x5c/\x5c[0\x5c.08\x5c]{background-color:#ffffff14}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-white\x5c/\x5c[0\x5c.08\x5c]{background-color:color-mix(in\x20oklab,\x20var(--color-white)\x208%,\x20transparent)}}.bg-white\x5c/\x5c[0\x5c.015\x5c]{background-color:#ffffff04}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-white\x5c/\x5c[0\x5c.015\x5c]{background-color:color-mix(in\x20oklab,\x20var(--color-white)\x201.5%,\x20transparent)}}.bg-white\x5c/\x5c[0\x5c.018\x5c]{background-color:#ffffff05}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-white\x5c/\x5c[0\x5c.018\x5c]{background-color:color-mix(in\x20oklab,\x20var(--color-white)\x201.8%,\x20transparent)}}.bg-white\x5c/\x5c[0\x5c.025\x5c]{background-color:#ffffff06}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-white\x5c/\x5c[0\x5c.025\x5c]{background-color:color-mix(in\x20oklab,\x20var(--color-white)\x202.5%,\x20transparent)}}.bg-white\x5c/\x5c[0\x5c.035\x5c]{background-color:#ffffff09}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-white\x5c/\x5c[0\x5c.035\x5c]{background-color:color-mix(in\x20oklab,\x20var(--color-white)\x203.5%,\x20transparent)}}.bg-yellow-500{background-color:var(--color-yellow-500)}.bg-yellow-500\x5c/15{background-color:#edb20026}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-yellow-500\x5c/15{background-color:color-mix(in\x20oklab,\x20var(--color-yellow-500)\x2015%,\x20transparent)}}.bg-yellow-950{background-color:var(--color-yellow-950)}.bg-yellow-950\x5c/40{background-color:#43200466}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-yellow-950\x5c/40{background-color:color-mix(in\x20oklab,\x20var(--color-yellow-950)\x2040%,\x20transparent)}}.bg-zinc-700{background-color:var(--color-zinc-700)}.bg-zinc-800{background-color:var(--color-zinc-800)}.bg-zinc-800\x5c/80{background-color:#27272acc}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-zinc-800\x5c/80{background-color:color-mix(in\x20oklab,\x20var(--color-zinc-800)\x2080%,\x20transparent)}}.bg-zinc-800\x5c/90{background-color:#27272ae6}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-zinc-800\x5c/90{background-color:color-mix(in\x20oklab,\x20var(--color-zinc-800)\x2090%,\x20transparent)}}.bg-zinc-900{background-color:var(--color-zinc-900)}.bg-zinc-900\x5c/60{background-color:#18181b99}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.bg-zinc-900\x5c/60{background-color:color-mix(in\x20oklab,\x20var(--color-zinc-900)\x2060%,\x20transparent)}}.bg-zinc-950{background-color:var(--color-zinc-950)}.bg-gradient-to-b{--tw-gradient-position:to\x20bottom\x20in\x20oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-br{--tw-gradient-position:to\x20bottom\x20right\x20in\x20oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-r{--tw-gradient-position:to\x20right\x20in\x20oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.from-\x5c[\x5c#93b8ff\x5c]\x5c/\x5c[0\x5c.09\x5c]{--tw-gradient-from:oklab(78.2932%\x20-.0135243\x20-.108862/.09);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position))}.from-\x5c[\x5c#894e40\x5c]{--tw-gradient-from:#894e40;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position))}.from-\x5c[\x5c#894e40\x5c]\x5c/15{--tw-gradient-from:oklab(48.9937%\x20.0687896\x20.0468269/.15);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position))}.from-\x5c[\x5c#894e40\x5c]\x5c/30{--tw-gradient-from:oklab(48.9937%\x20.0687896\x20.0468269/.3);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position))}.from-\x5c[\x5c#fed39a\x5c]\x5c/\x5c[0\x5c.09\x5c]{--tw-gradient-from:oklab(89.075%\x20.0239006\x20.0840762/.09);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position))}.from-white{--tw-gradient-from:var(--color-white);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position))}.from-white\x5c/\x5c[0\x5c.04\x5c]{--tw-gradient-from:#ffffff0a}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.from-white\x5c/\x5c[0\x5c.04\x5c]{--tw-gradient-from:color-mix(in\x20oklab,\x20var(--color-white)\x204%,\x20transparent)}}.from-white\x5c/\x5c[0\x5c.04\x5c]{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position))}.from-white\x5c/\x5c[0\x5c.08\x5c]{--tw-gradient-from:#ffffff14}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.from-white\x5c/\x5c[0\x5c.08\x5c]{--tw-gradient-from:color-mix(in\x20oklab,\x20var(--color-white)\x208%,\x20transparent)}}.from-white\x5c/\x5c[0\x5c.08\x5c]{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position))}.via-white{--tw-gradient-via:var(--color-white);--tw-gradient-via-stops:var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-via)\x20var(--tw-gradient-via-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.via-white\x5c/\x5c[0\x5c.03\x5c]{--tw-gradient-via:#ffffff08}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.via-white\x5c/\x5c[0\x5c.03\x5c]{--tw-gradient-via:color-mix(in\x20oklab,\x20var(--color-white)\x203%,\x20transparent)}}.via-white\x5c/\x5c[0\x5c.03\x5c]{--tw-gradient-via-stops:var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-via)\x20var(--tw-gradient-via-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.to-\x5c[\x5c#0d0d18\x5c]{--tw-gradient-to:#0d0d18;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position))}.to-\x5c[\x5c#93b8ff\x5c]\x5c/\x5c[0\x5c.05\x5c]{--tw-gradient-to:oklab(78.2932%\x20-.0135243\x20-.108862/.05);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position))}.to-\x5c[\x5c#894e40\x5c]\x5c/15{--tw-gradient-to:oklab(48.9937%\x20.0687896\x20.0468269/.15);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position))}.to-\x5c[\x5c#a86250\x5c]{--tw-gradient-to:#a86250;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position))}.to-\x5c[\x5c#fed39a\x5c]\x5c/\x5c[0\x5c.05\x5c]{--tw-gradient-to:oklab(89.075%\x20.0239006\x20.0840762/.05);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position))}.to-transparent{--tw-gradient-to:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position))}.to-white{--tw-gradient-to:var(--color-white);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position))}.to-white\x5c/\x5c[0\x5c.02\x5c]{--tw-gradient-to:#ffffff05}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.to-white\x5c/\x5c[0\x5c.02\x5c]{--tw-gradient-to:color-mix(in\x20oklab,\x20var(--color-white)\x202%,\x20transparent)}}.to-white\x5c/\x5c[0\x5c.02\x5c]{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position))}.object-contain{object-fit:contain}.object-cover{object-fit:cover}.p-0{padding:calc(var(--spacing)\x20*\x200)}.p-0\x5c.5{padding:calc(var(--spacing)\x20*\x20.5)}.p-1{padding:calc(var(--spacing)\x20*\x201)}.p-2{padding:calc(var(--spacing)\x20*\x202)}.p-2\x5c.5{padding:calc(var(--spacing)\x20*\x202.5)}.p-3{padding:calc(var(--spacing)\x20*\x203)}.p-3\x5c.5{padding:calc(var(--spacing)\x20*\x203.5)}.p-4{padding:calc(var(--spacing)\x20*\x204)}.p-5{padding:calc(var(--spacing)\x20*\x205)}.p-6{padding:calc(var(--spacing)\x20*\x206)}.p-\x5c[3px\x5c]{padding:3px}.p-\x5c[7px\x5c]{padding:7px}.p-\x5c[12px\x5c]{padding:12px}.p-\x5c[15px\x5c]{padding:15px}.p-\x5c[16px\x5c]{padding:16px}.p-\x5c[18px_16px_16px\x5c]{padding:18px\x2016px\x2016px}.p-\x5c[22px_18px_18px\x5c]{padding:22px\x2018px\x2018px}.p-\x5c[24px\x5c]{padding:24px}.px-1{padding-inline:calc(var(--spacing)\x20*\x201)}.px-1\x5c.5{padding-inline:calc(var(--spacing)\x20*\x201.5)}.px-2{padding-inline:calc(var(--spacing)\x20*\x202)}.px-2\x5c.5{padding-inline:calc(var(--spacing)\x20*\x202.5)}.px-3{padding-inline:calc(var(--spacing)\x20*\x203)}.px-4{padding-inline:calc(var(--spacing)\x20*\x204)}.px-5{padding-inline:calc(var(--spacing)\x20*\x205)}.px-6{padding-inline:calc(var(--spacing)\x20*\x206)}.px-\x5c[5px\x5c]{padding-inline:5px}.px-\x5c[6px\x5c]{padding-inline:6px}.px-\x5c[8px\x5c]{padding-inline:8px}.px-\x5c[10px\x5c]{padding-inline:10px}.px-\x5c[14px\x5c]{padding-inline:14px}.px-\x5c[20px\x5c]{padding-inline:20px}.py-0{padding-block:calc(var(--spacing)\x20*\x200)}.py-0\x5c.5{padding-block:calc(var(--spacing)\x20*\x20.5)}.py-1{padding-block:calc(var(--spacing)\x20*\x201)}.py-1\x5c.5{padding-block:calc(var(--spacing)\x20*\x201.5)}.py-2{padding-block:calc(var(--spacing)\x20*\x202)}.py-2\x5c.5{padding-block:calc(var(--spacing)\x20*\x202.5)}.py-3{padding-block:calc(var(--spacing)\x20*\x203)}.py-6{padding-block:calc(var(--spacing)\x20*\x206)}.py-8{padding-block:calc(var(--spacing)\x20*\x208)}.py-12{padding-block:calc(var(--spacing)\x20*\x2012)}.py-\x5c[2px\x5c]{padding-block:2px}.py-\x5c[3px\x5c]{padding-block:3px}.py-\x5c[6px\x5c]{padding-block:6px}.py-\x5c[8px\x5c]{padding-block:8px}.py-\x5c[11px\x5c]{padding-block:11px}.py-\x5c[12px\x5c]{padding-block:12px}.py-\x5c[14px\x5c]{padding-block:14px}.pt-1{padding-top:calc(var(--spacing)\x20*\x201)}.pt-2{padding-top:calc(var(--spacing)\x20*\x202)}.pt-2\x5c.5{padding-top:calc(var(--spacing)\x20*\x202.5)}.pt-3{padding-top:calc(var(--spacing)\x20*\x203)}.pt-\x5c[2px\x5c]{padding-top:2px}.pt-\x5c[7px\x5c]{padding-top:7px}.pt-\x5c[8px\x5c]{padding-top:8px}.pt-\x5c[14px\x5c]{padding-top:14px}.pt-\x5c[16px\x5c]{padding-top:16px}.pt-\x5c[20px\x5c]{padding-top:20px}.pr-1{padding-right:calc(var(--spacing)\x20*\x201)}.pr-3{padding-right:calc(var(--spacing)\x20*\x203)}.pr-8{padding-right:calc(var(--spacing)\x20*\x208)}.pb-0{padding-bottom:calc(var(--spacing)\x20*\x200)}.pb-0\x5c.5{padding-bottom:calc(var(--spacing)\x20*\x20.5)}.pb-2{padding-bottom:calc(var(--spacing)\x20*\x202)}.pb-2\x5c.5{padding-bottom:calc(var(--spacing)\x20*\x202.5)}.pb-\x5c[14px\x5c]{padding-bottom:14px}.pb-\x5c[18px\x5c]{padding-bottom:18px}.pl-8{padding-left:calc(var(--spacing)\x20*\x208)}.pl-\x5c[26px\x5c]{padding-left:26px}.pl-\x5c[36px\x5c]{padding-left:36px}.text-center{text-align:center}.text-left{text-align:left}.text-right{text-align:right}.align-middle{vertical-align:middle}.font-\x5c[-apple-system\x5c,BlinkMacSystemFont\x5c,\x5c\x27Segoe_UI\x5c\x27\x5c,sans-serif\x5c]{font-family:-apple-system,BlinkMacSystemFont,Segoe\x20UI,sans-serif}.font-mono{font-family:var(--font-mono)}.font-sans{font-family:var(--font-sans)}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\x5c[8px\x5c]{font-size:8px}.text-\x5c[9px\x5c]{font-size:9px}.text-\x5c[10px\x5c]{font-size:10px}.text-\x5c[11\x5c.5px\x5c]{font-size:11.5px}.text-\x5c[11px\x5c]{font-size:11px}.text-\x5c[12\x5c.5px\x5c]{font-size:12.5px}.text-\x5c[12px\x5c]{font-size:12px}.text-\x5c[13px\x5c]{font-size:13px}.text-\x5c[14px\x5c]{font-size:14px}.text-\x5c[15px\x5c]{font-size:15px}.text-\x5c[16px\x5c]{font-size:16px}.text-\x5c[17px\x5c]{font-size:17px}.text-\x5c[18px\x5c]{font-size:18px}.text-\x5c[19px\x5c]{font-size:19px}.text-\x5c[20px\x5c]{font-size:20px}.text-\x5c[21px\x5c]{font-size:21px}.text-\x5c[28px\x5c]{font-size:28px}.text-\x5c[32px\x5c]{font-size:32px}.text-\x5c[36px\x5c]{font-size:36px}.leading-5{--tw-leading:calc(var(--spacing)\x20*\x205);line-height:calc(var(--spacing)\x20*\x205)}.leading-\x5c[1\x5c.5\x5c]{--tw-leading:1.5;line-height:1.5}.leading-\x5c[1\x5c.35\x5c]{--tw-leading:1.35;line-height:1.35}.leading-\x5c[1\x5c.45\x5c]{--tw-leading:1.45;line-height:1.45}.leading-\x5c[16px\x5c]{--tw-leading:16px;line-height:16px}.leading-\x5c[17px\x5c]{--tw-leading:17px;line-height:17px}.leading-\x5c[18px\x5c]{--tw-leading:18px;line-height:18px}.leading-\x5c[19px\x5c]{--tw-leading:19px;line-height:19px}.leading-\x5c[20px\x5c]{--tw-leading:20px;line-height:20px}.leading-\x5c[21px\x5c]{--tw-leading:21px;line-height:21px}.leading-\x5c[22px\x5c]{--tw-leading:22px;line-height:22px}.leading-\x5c[26px\x5c]{--tw-leading:26px;line-height:26px}.leading-none{--tw-leading:1;line-height:1}.leading-relaxed{--tw-leading:var(--leading-relaxed);line-height:var(--leading-relaxed)}.leading-snug{--tw-leading:var(--leading-snug);line-height:var(--leading-snug)}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-black{--tw-font-weight:var(--font-weight-black);font-weight:var(--font-weight-black)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-extrabold{--tw-font-weight:var(--font-weight-extrabold);font-weight:var(--font-weight-extrabold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-\x5c[-0\x5c.2px\x5c]{--tw-tracking:-.2px;letter-spacing:-.2px}.tracking-\x5c[-0\x5c.3px\x5c]{--tw-tracking:-.3px;letter-spacing:-.3px}.tracking-\x5c[-0\x5c.8px\x5c]{--tw-tracking:-.8px;letter-spacing:-.8px}.tracking-\x5c[-0\x5c.25px\x5c]{--tw-tracking:-.25px;letter-spacing:-.25px}.tracking-\x5c[0\x5c.01em\x5c]{--tw-tracking:.01em;letter-spacing:.01em}.tracking-\x5c[0\x5c.2em\x5c]{--tw-tracking:.2em;letter-spacing:.2em}.tracking-\x5c[0\x5c.2px\x5c]{--tw-tracking:.2px;letter-spacing:.2px}.tracking-\x5c[0\x5c.04em\x5c]{--tw-tracking:.04em;letter-spacing:.04em}.tracking-\x5c[0\x5c.06em\x5c]{--tw-tracking:.06em;letter-spacing:.06em}.tracking-\x5c[0\x5c.08em\x5c]{--tw-tracking:.08em;letter-spacing:.08em}.tracking-\x5c[0\x5c.10em\x5c]{--tw-tracking:.1em;letter-spacing:.1em}.tracking-\x5c[0\x5c.12em\x5c]{--tw-tracking:.12em;letter-spacing:.12em}.tracking-\x5c[0\x5c.13em\x5c]{--tw-tracking:.13em;letter-spacing:.13em}.tracking-\x5c[0\x5c.15em\x5c]{--tw-tracking:.15em;letter-spacing:.15em}.tracking-\x5c[0\x5c.16em\x5c]{--tw-tracking:.16em;letter-spacing:.16em}.tracking-\x5c[0\x5c.20em\x5c]{--tw-tracking:.2em;letter-spacing:.2em}.tracking-tight{--tw-tracking:var(--tracking-tight);letter-spacing:var(--tracking-tight)}.tracking-wide{--tw-tracking:var(--tracking-wide);letter-spacing:var(--tracking-wide)}.tracking-wider{--tw-tracking:var(--tracking-wider);letter-spacing:var(--tracking-wider)}.break-words{overflow-wrap:break-word}.text-\x5c[\x5c#6f594c\x5c]{color:#6f594c}.text-\x5c[\x5c#22c55e\x5c]{color:#22c55e}.text-\x5c[\x5c#26c2a3\x5c]{color:#26c2a3}.text-\x5c[\x5c#86efac\x5c]{color:#86efac}.text-\x5c[\x5c#93b8ff\x5c]{color:#93b8ff}.text-\x5c[\x5c#749bbf\x5c]{color:#749bbf}.text-\x5c[\x5c#5865F2\x5c]{color:#5865f2}.text-\x5c[\x5c#44444c\x5c]{color:#44444c}.text-\x5c[\x5c#52525b\x5c]{color:#52525b}.text-\x5c[\x5c#71717a\x5c]{color:#71717a}.text-\x5c[\x5c#E4E4E7\x5c]{color:#e4e4e7}.text-\x5c[\x5c#a1a1aa\x5c]{color:#a1a1aa}.text-\x5c[\x5c#a66150\x5c]{color:#a66150}.text-\x5c[\x5c#c7d2fe\x5c]{color:#c7d2fe}.text-\x5c[\x5c#cd0e2b\x5c]{color:#cd0e2b}.text-\x5c[\x5c#d6d6d6\x5c]{color:#d6d6d6}.text-\x5c[\x5c#e4e4e7\x5c]{color:#e4e4e7}.text-\x5c[\x5c#f7c631\x5c]{color:#f7c631}.text-\x5c[\x5c#f7d86b\x5c]{color:#f7d86b}.text-\x5c[\x5c#fca5a5\x5c]{color:#fca5a5}.text-\x5c[\x5c#fde68a\x5c]{color:#fde68a}.text-\x5c[\x5c#fed39a\x5c]{color:#fed39a}.text-\x5c[\x5c#ff9b91\x5c]{color:#ff9b91}.text-\x5c[hsl\x5c(142_76\x5c%_36\x5c%\x5c)\x5c]{color:#16a249}.text-\x5c[hsl\x5c(240_5\x5c%_35\x5c%\x5c)\x5c]{color:#55555e}.text-\x5c[hsl\x5c(240_5\x5c%_45\x5c%\x5c)\x5c]{color:#6d6d78}.text-\x5c[hsl\x5c(240_5\x5c%_50\x5c%\x5c)\x5c]{color:#797986}.text-\x5c[hsl\x5c(240_5\x5c%_65\x5c%\x5c)\x5c]{color:#a1a1aa}.text-\x5c[hsl\x5c(240_6\x5c%_90\x5c%\x5c)\x5c]{color:#e4e4e7}.text-amber-300{color:var(--color-amber-300)}.text-amber-400{color:var(--color-amber-400)}.text-black{color:var(--color-black)}.text-emerald-300{color:var(--color-emerald-300)}.text-emerald-400{color:var(--color-emerald-400)}.text-indigo-300{color:var(--color-indigo-300)}.text-indigo-400{color:var(--color-indigo-400)}.text-purple-200{color:var(--color-purple-200)}.text-purple-300{color:var(--color-purple-300)}.text-purple-400{color:var(--color-purple-400)}.text-red-300{color:var(--color-red-300)}.text-red-400{color:var(--color-red-400)}.text-rose-200{color:var(--color-rose-200)}.text-rose-300{color:var(--color-rose-300)}.text-rose-300\x5c/90{color:#ffa2aee6}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.text-rose-300\x5c/90{color:color-mix(in\x20oklab,\x20var(--color-rose-300)\x2090%,\x20transparent)}}.text-rose-400{color:var(--color-rose-400)}.text-white{color:var(--color-white)}.text-white\x5c/60{color:#fff9}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.text-white\x5c/60{color:color-mix(in\x20oklab,\x20var(--color-white)\x2060%,\x20transparent)}}.text-yellow-200{color:var(--color-yellow-200)}.text-yellow-300{color:var(--color-yellow-300)}.text-yellow-400{color:var(--color-yellow-400)}.text-zinc-100{color:var(--color-zinc-100)}.text-zinc-200{color:var(--color-zinc-200)}.text-zinc-300{color:var(--color-zinc-300)}.text-zinc-400{color:var(--color-zinc-400)}.text-zinc-500{color:var(--color-zinc-500)}.text-zinc-600{color:var(--color-zinc-600)}.capitalize{text-transform:capitalize}.lowercase{text-transform:lowercase}.uppercase{text-transform:uppercase}.italic{font-style:italic}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal,)\x20var(--tw-slashed-zero,)\x20var(--tw-numeric-figure,)\x20var(--tw-numeric-spacing,)\x20var(--tw-numeric-fraction,)}.underline{text-decoration-line:underline}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.placeholder-zinc-500::placeholder{color:var(--color-zinc-500)}.opacity-0{opacity:0}.opacity-25{opacity:.25}.opacity-35{opacity:.35}.opacity-40{opacity:.4}.opacity-60{opacity:.6}.opacity-65{opacity:.65}.opacity-70{opacity:.7}.opacity-85{opacity:.85}.opacity-100{opacity:1}.mix-blend-luminosity{mix-blend-mode:luminosity}.shadow{--tw-shadow:0\x201px\x203px\x200\x20var(--tw-shadow-color,#0000001a),\x200\x201px\x202px\x20-1px\x20var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-2xl{--tw-shadow:0\x2025px\x2050px\x20-12px\x20var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-\x5c[0_0_0_1px_rgba\x5c(137\x5c,78\x5c,64\x5c,0\x5c.08\x5c)\x5c,0_6px_20px_rgba\x5c(137\x5c,78\x5c,64\x5c,0\x5c.10\x5c)\x5c]{--tw-shadow:0\x200\x200\x201px\x20var(--tw-shadow-color,#894e4014),\x200\x206px\x2020px\x20var(--tw-shadow-color,#894e401a);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-\x5c[0_0_0_1px_rgba\x5c(232\x5c,184\x5c,106\x5c,0\x5c.15\x5c)\x5c,0_0_14px_rgba\x5c(232\x5c,184\x5c,106\x5c,0\x5c.18\x5c)\x5c]{--tw-shadow:0\x200\x200\x201px\x20var(--tw-shadow-color,#e8b86a26),\x200\x200\x2014px\x20var(--tw-shadow-color,#e8b86a2e);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-\x5c[0_0_8px_rgba\x5c(34\x5c,197\x5c,94\x5c,0\x5c.45\x5c)\x5c]{--tw-shadow:0\x200\x208px\x20var(--tw-shadow-color,#22c55e73);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-\x5c[0_0_8px_rgba\x5c(254\x5c,211\x5c,154\x5c,0\x5c.45\x5c)\x5c]{--tw-shadow:0\x200\x208px\x20var(--tw-shadow-color,#fed39a73);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-\x5c[0_0_12px_rgba\x5c(254\x5c,211\x5c,154\x5c,0\x5c.06\x5c)\x5c]{--tw-shadow:0\x200\x2012px\x20var(--tw-shadow-color,#fed39a0f);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-\x5c[0_0_20px_rgba\x5c(147\x5c,184\x5c,255\x5c,0\x5c.08\x5c)\x5c]{--tw-shadow:0\x200\x2020px\x20var(--tw-shadow-color,#93b8ff14);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-\x5c[0_0_20px_rgba\x5c(254\x5c,211\x5c,154\x5c,0\x5c.08\x5c)\x5c]{--tw-shadow:0\x200\x2020px\x20var(--tw-shadow-color,#fed39a14);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-\x5c[0_2px_8px_rgba\x5c(0\x5c,0\x5c,0\x5c,0\x5c.5\x5c)\x5c]{--tw-shadow:0\x202px\x208px\x20var(--tw-shadow-color,#00000080);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-\x5c[0_2px_8px_rgba\x5c(0\x5c,0\x5c,0\x5c,0\x5c.6\x5c)\x5c]{--tw-shadow:0\x202px\x208px\x20var(--tw-shadow-color,#0009);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-\x5c[0_4px_20px_rgba\x5c(137\x5c,78\x5c,64\x5c,0\x5c.22\x5c)\x5c]{--tw-shadow:0\x204px\x2020px\x20var(--tw-shadow-color,#894e4038);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-\x5c[0_6px_20px_rgba\x5c(137\x5c,78\x5c,64\x5c,0\x5c.35\x5c)\x5c]{--tw-shadow:0\x206px\x2020px\x20var(--tw-shadow-color,#894e4059);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-\x5c[0_8px_32px_rgba\x5c(0\x5c,0\x5c,0\x5c,0\x5c.4\x5c)\x5c]{--tw-shadow:0\x208px\x2032px\x20var(--tw-shadow-color,#0006);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-\x5c[0_8px_32px_rgba\x5c(0\x5c,0\x5c,0\x5c,0\x5c.45\x5c)\x5c]{--tw-shadow:0\x208px\x2032px\x20var(--tw-shadow-color,#00000073);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-\x5c[0_8px_32px_rgba\x5c(0\x5c,0\x5c,0\x5c,0\x5c.60\x5c)\x5c]{--tw-shadow:0\x208px\x2032px\x20var(--tw-shadow-color,#0009);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-\x5c[0_12px_40px_rgba\x5c(0\x5c,0\x5c,0\x5c,0\x5c.7\x5c)\x5c]{--tw-shadow:0\x2012px\x2040px\x20var(--tw-shadow-color,#000000b3);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-\x5c[0_24px_60px_rgba\x5c(0\x5c,0\x5c,0\x5c,0\x5c.85\x5c)\x5c]{--tw-shadow:0\x2024px\x2060px\x20var(--tw-shadow-color,#000000d9);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-\x5c[0_24px_80px_rgba\x5c(0\x5c,0\x5c,0\x5c,0\x5c.55\x5c)\x5c]{--tw-shadow:0\x2024px\x2080px\x20var(--tw-shadow-color,#0000008c);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-\x5c[inset_0_1px_0_rgba\x5c(255\x5c,255\x5c,255\x5c,0\x5c.04\x5c)\x5c,0_4px_18px_-8px_rgba\x5c(0\x5c,0\x5c,0\x5c,0\x5c.35\x5c)\x5c]{--tw-shadow:inset\x200\x201px\x200\x20var(--tw-shadow-color,#ffffff0a),\x200\x204px\x2018px\x20-8px\x20var(--tw-shadow-color,#00000059);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-\x5c[inset_0_1px_0_rgba\x5c(255\x5c,255\x5c,255\x5c,0\x5c.015\x5c)\x5c]{--tw-shadow:inset\x200\x201px\x200\x20var(--tw-shadow-color,#ffffff04);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-inner{--tw-shadow:inset\x200\x202px\x204px\x200\x20var(--tw-shadow-color,#0000000d);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-lg{--tw-shadow:0\x2010px\x2015px\x20-3px\x20var(--tw-shadow-color,#0000001a),\x200\x204px\x206px\x20-4px\x20var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-md{--tw-shadow:0\x204px\x206px\x20-1px\x20var(--tw-shadow-color,#0000001a),\x200\x202px\x204px\x20-2px\x20var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.shadow-sm{--tw-shadow:0\x201px\x203px\x200\x20var(--tw-shadow-color,#0000001a),\x200\x201px\x202px\x20-1px\x20var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.ring-1{--tw-ring-shadow:var(--tw-ring-inset,)\x200\x200\x200\x20calc(1px\x20+\x20var(--tw-ring-offset-width))\x20var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.ring-\x5c[\x5c#fed39a\x5c]\x5c/40{--tw-ring-color:oklab(89.075%\x20.0239006\x20.0840762/.4)}.blur{--tw-blur:blur(8px);filter:var(--tw-blur,)\x20var(--tw-brightness,)\x20var(--tw-contrast,)\x20var(--tw-grayscale,)\x20var(--tw-hue-rotate,)\x20var(--tw-invert,)\x20var(--tw-saturate,)\x20var(--tw-sepia,)\x20var(--tw-drop-shadow,)}.blur-xl{--tw-blur:blur(var(--blur-xl));filter:var(--tw-blur,)\x20var(--tw-brightness,)\x20var(--tw-contrast,)\x20var(--tw-grayscale,)\x20var(--tw-hue-rotate,)\x20var(--tw-invert,)\x20var(--tw-saturate,)\x20var(--tw-sepia,)\x20var(--tw-drop-shadow,)}.drop-shadow{--tw-drop-shadow-size:drop-shadow(0\x201px\x202px\x20var(--tw-drop-shadow-color,#0000001a))\x20drop-shadow(0\x201px\x201px\x20var(--tw-drop-shadow-color,#0000000f));--tw-drop-shadow:drop-shadow(0\x201px\x202px\x20#0000001a)\x20drop-shadow(0\x201px\x201px\x20#0000000f);filter:var(--tw-blur,)\x20var(--tw-brightness,)\x20var(--tw-contrast,)\x20var(--tw-grayscale,)\x20var(--tw-hue-rotate,)\x20var(--tw-invert,)\x20var(--tw-saturate,)\x20var(--tw-sepia,)\x20var(--tw-drop-shadow,)}.drop-shadow-\x5c[0_2px_4px_rgba\x5c(0\x5c,0\x5c,0\x5c,0\x5c.35\x5c)\x5c]{--tw-drop-shadow-size:drop-shadow(0\x202px\x204px\x20var(--tw-drop-shadow-color,#00000059));--tw-drop-shadow:var(--tw-drop-shadow-size);filter:var(--tw-blur,)\x20var(--tw-brightness,)\x20var(--tw-contrast,)\x20var(--tw-grayscale,)\x20var(--tw-hue-rotate,)\x20var(--tw-invert,)\x20var(--tw-saturate,)\x20var(--tw-sepia,)\x20var(--tw-drop-shadow,)}.invert{--tw-invert:invert(100%);filter:var(--tw-blur,)\x20var(--tw-brightness,)\x20var(--tw-contrast,)\x20var(--tw-grayscale,)\x20var(--tw-hue-rotate,)\x20var(--tw-invert,)\x20var(--tw-saturate,)\x20var(--tw-sepia,)\x20var(--tw-drop-shadow,)}.filter{filter:var(--tw-blur,)\x20var(--tw-brightness,)\x20var(--tw-contrast,)\x20var(--tw-grayscale,)\x20var(--tw-hue-rotate,)\x20var(--tw-invert,)\x20var(--tw-saturate,)\x20var(--tw-sepia,)\x20var(--tw-drop-shadow,)}.backdrop-blur-\x5c[2px\x5c]{--tw-backdrop-blur:blur(2px);-webkit-backdrop-filter:var(--tw-backdrop-blur,)\x20var(--tw-backdrop-brightness,)\x20var(--tw-backdrop-contrast,)\x20var(--tw-backdrop-grayscale,)\x20var(--tw-backdrop-hue-rotate,)\x20var(--tw-backdrop-invert,)\x20var(--tw-backdrop-opacity,)\x20var(--tw-backdrop-saturate,)\x20var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,)\x20var(--tw-backdrop-brightness,)\x20var(--tw-backdrop-contrast,)\x20var(--tw-backdrop-grayscale,)\x20var(--tw-backdrop-hue-rotate,)\x20var(--tw-backdrop-invert,)\x20var(--tw-backdrop-opacity,)\x20var(--tw-backdrop-saturate,)\x20var(--tw-backdrop-sepia,)}.backdrop-blur-\x5c[3px\x5c]{--tw-backdrop-blur:blur(3px);-webkit-backdrop-filter:var(--tw-backdrop-blur,)\x20var(--tw-backdrop-brightness,)\x20var(--tw-backdrop-contrast,)\x20var(--tw-backdrop-grayscale,)\x20var(--tw-backdrop-hue-rotate,)\x20var(--tw-backdrop-invert,)\x20var(--tw-backdrop-opacity,)\x20var(--tw-backdrop-saturate,)\x20var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,)\x20var(--tw-backdrop-brightness,)\x20var(--tw-backdrop-contrast,)\x20var(--tw-backdrop-grayscale,)\x20var(--tw-backdrop-hue-rotate,)\x20var(--tw-backdrop-invert,)\x20var(--tw-backdrop-opacity,)\x20var(--tw-backdrop-saturate,)\x20var(--tw-backdrop-sepia,)}.backdrop-blur-md{--tw-backdrop-blur:blur(var(--blur-md));-webkit-backdrop-filter:var(--tw-backdrop-blur,)\x20var(--tw-backdrop-brightness,)\x20var(--tw-backdrop-contrast,)\x20var(--tw-backdrop-grayscale,)\x20var(--tw-backdrop-hue-rotate,)\x20var(--tw-backdrop-invert,)\x20var(--tw-backdrop-opacity,)\x20var(--tw-backdrop-saturate,)\x20var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,)\x20var(--tw-backdrop-brightness,)\x20var(--tw-backdrop-contrast,)\x20var(--tw-backdrop-grayscale,)\x20var(--tw-backdrop-hue-rotate,)\x20var(--tw-backdrop-invert,)\x20var(--tw-backdrop-opacity,)\x20var(--tw-backdrop-saturate,)\x20var(--tw-backdrop-sepia,)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\x5c[background-color\x5c,border-color\x5c,box-shadow\x5c]{transition-property:background-color,border-color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\x5c[background-color\x5c,box-shadow\x5c]{transition-property:background-color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-75{--tw-duration:75ms;transition-duration:75ms}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-180{--tw-duration:.18s;transition-duration:.18s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-250{--tw-duration:.25s;transition-duration:.25s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.ease-in{--tw-ease:var(--ease-in);transition-timing-function:var(--ease-in)}.ease-in-out{--tw-ease:var(--ease-in-out);transition-timing-function:var(--ease-in-out)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}@media\x20(hover:hover){.group-hover\x5c:border-\x5c[\x5c#894e40\x5c]\x5c/\x5c[0\x5c.75\x5c]:is(:where(.group):hover\x20*){border-color:oklab(48.9937%\x20.0687896\x20.0468269/.75)}.group-hover\x5c:bg-white\x5c/\x5c[0\x5c.08\x5c]:is(:where(.group):hover\x20*){background-color:#ffffff14}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.group-hover\x5c:bg-white\x5c/\x5c[0\x5c.08\x5c]:is(:where(.group):hover\x20*){background-color:color-mix(in\x20oklab,\x20var(--color-white)\x208%,\x20transparent)}}}.placeholder\x5c:text-zinc-500::placeholder{color:var(--color-zinc-500)}@media\x20(hover:hover){.hover\x5c:-translate-y-\x5c[1px\x5c]:hover{--tw-translate-y:calc(1px\x20*\x20-1);translate:var(--tw-translate-x)\x20var(--tw-translate-y)}.hover\x5c:scale-110:hover{--tw-scale-x:110%;--tw-scale-y:110%;--tw-scale-z:110%;scale:var(--tw-scale-x)\x20var(--tw-scale-y)}.hover\x5c:scale-\x5c[1\x5c.02\x5c]:hover{scale:1.02}.hover\x5c:scale-\x5c[1\x5c.05\x5c]:hover{scale:1.05}.hover\x5c:border-\x5c[\x5c#4C63FF\x5c]:hover{border-color:#4c63ff}.hover\x5c:border-\x5c[\x5c#894e40\x5c]\x5c/50:hover{border-color:oklab(48.9937%\x20.0687896\x20.0468269/.5)}.hover\x5c:border-\x5c[\x5c#894e40\x5c]\x5c/\x5c[0\x5c.55\x5c]:hover{border-color:oklab(48.9937%\x20.0687896\x20.0468269/.55)}.hover\x5c:border-indigo-400\x5c/50:hover{border-color:#7d87ff80}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:border-indigo-400\x5c/50:hover{border-color:color-mix(in\x20oklab,\x20var(--color-indigo-400)\x2050%,\x20transparent)}}.hover\x5c:border-red-500\x5c/20:hover{border-color:#fb2c3633}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:border-red-500\x5c/20:hover{border-color:color-mix(in\x20oklab,\x20var(--color-red-500)\x2020%,\x20transparent)}}.hover\x5c:border-white\x5c/10:hover{border-color:#ffffff1a}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:border-white\x5c/10:hover{border-color:color-mix(in\x20oklab,\x20var(--color-white)\x2010%,\x20transparent)}}.hover\x5c:border-white\x5c/15:hover{border-color:#ffffff26}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:border-white\x5c/15:hover{border-color:color-mix(in\x20oklab,\x20var(--color-white)\x2015%,\x20transparent)}}.hover\x5c:border-white\x5c/20:hover{border-color:#fff3}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:border-white\x5c/20:hover{border-color:color-mix(in\x20oklab,\x20var(--color-white)\x2020%,\x20transparent)}}.hover\x5c:border-white\x5c/\x5c[0\x5c.07\x5c]:hover{border-color:#ffffff12}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:border-white\x5c/\x5c[0\x5c.07\x5c]:hover{border-color:color-mix(in\x20oklab,\x20var(--color-white)\x207.0%,\x20transparent)}}.hover\x5c:border-white\x5c/\x5c[0\x5c.09\x5c]:hover{border-color:#ffffff17}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:border-white\x5c/\x5c[0\x5c.09\x5c]:hover{border-color:color-mix(in\x20oklab,\x20var(--color-white)\x209%,\x20transparent)}}.hover\x5c:border-zinc-500:hover{border-color:var(--color-zinc-500)}.hover\x5c:bg-\x5c[\x5c#894e40\x5c]:hover{background-color:#894e40}.hover\x5c:bg-\x5c[\x5c#894e40\x5c]\x5c/\x5c[0\x5c.045\x5c]:hover{background-color:oklab(48.9937%\x20.0687896\x20.0468269/.045)}.hover\x5c:bg-\x5c[\x5c#5865F2\x5c]\x5c/25:hover{background-color:oklab(57.7436%\x20.0140405\x20-.208618/.25)}.hover\x5c:bg-\x5c[\x5c#181926\x5c]:hover{background-color:#181926}.hover\x5c:bg-\x5c[\x5c#232436\x5c]:hover{background-color:#232436}.hover\x5c:bg-\x5c[\x5c#232866\x5c]:hover{background-color:#232866}.hover\x5c:bg-\x5c[\x5c#a05c4d\x5c]:hover{background-color:#a05c4d}.hover\x5c:bg-\x5c[\x5c#a15c4c\x5c]:hover{background-color:#a15c4c}.hover\x5c:bg-\x5c[\x5c#a66150\x5c]:hover{background-color:#a66150}.hover\x5c:bg-amber-500\x5c/25:hover{background-color:#f99c0040}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:bg-amber-500\x5c/25:hover{background-color:color-mix(in\x20oklab,\x20var(--color-amber-500)\x2025%,\x20transparent)}}.hover\x5c:bg-amber-500\x5c/30:hover{background-color:#f99c004d}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:bg-amber-500\x5c/30:hover{background-color:color-mix(in\x20oklab,\x20var(--color-amber-500)\x2030%,\x20transparent)}}.hover\x5c:bg-emerald-400:hover{background-color:var(--color-emerald-400)}.hover\x5c:bg-indigo-500:hover{background-color:var(--color-indigo-500)}.hover\x5c:bg-indigo-500\x5c/30:hover{background-color:#625fff4d}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:bg-indigo-500\x5c/30:hover{background-color:color-mix(in\x20oklab,\x20var(--color-indigo-500)\x2030%,\x20transparent)}}.hover\x5c:bg-red-500\x5c/10:hover{background-color:#fb2c361a}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:bg-red-500\x5c/10:hover{background-color:color-mix(in\x20oklab,\x20var(--color-red-500)\x2010%,\x20transparent)}}.hover\x5c:bg-red-500\x5c/15:hover{background-color:#fb2c3626}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:bg-red-500\x5c/15:hover{background-color:color-mix(in\x20oklab,\x20var(--color-red-500)\x2015%,\x20transparent)}}.hover\x5c:bg-white\x5c/5:hover{background-color:#ffffff0d}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:bg-white\x5c/5:hover{background-color:color-mix(in\x20oklab,\x20var(--color-white)\x205%,\x20transparent)}}.hover\x5c:bg-white\x5c/10:hover{background-color:#ffffff1a}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:bg-white\x5c/10:hover{background-color:color-mix(in\x20oklab,\x20var(--color-white)\x2010%,\x20transparent)}}.hover\x5c:bg-white\x5c/15:hover{background-color:#ffffff26}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:bg-white\x5c/15:hover{background-color:color-mix(in\x20oklab,\x20var(--color-white)\x2015%,\x20transparent)}}.hover\x5c:bg-white\x5c/40:hover{background-color:#fff6}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:bg-white\x5c/40:hover{background-color:color-mix(in\x20oklab,\x20var(--color-white)\x2040%,\x20transparent)}}.hover\x5c:bg-white\x5c/\x5c[0\x5c.04\x5c]:hover{background-color:#ffffff0a}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:bg-white\x5c/\x5c[0\x5c.04\x5c]:hover{background-color:color-mix(in\x20oklab,\x20var(--color-white)\x204%,\x20transparent)}}.hover\x5c:bg-white\x5c/\x5c[0\x5c.06\x5c]:hover{background-color:#ffffff0f}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:bg-white\x5c/\x5c[0\x5c.06\x5c]:hover{background-color:color-mix(in\x20oklab,\x20var(--color-white)\x206%,\x20transparent)}}.hover\x5c:bg-white\x5c/\x5c[0\x5c.08\x5c]:hover{background-color:#ffffff14}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:bg-white\x5c/\x5c[0\x5c.08\x5c]:hover{background-color:color-mix(in\x20oklab,\x20var(--color-white)\x208%,\x20transparent)}}.hover\x5c:bg-zinc-700:hover{background-color:var(--color-zinc-700)}.hover\x5c:bg-zinc-700\x5c/80:hover{background-color:#3f3f46cc}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.hover\x5c:bg-zinc-700\x5c/80:hover{background-color:color-mix(in\x20oklab,\x20var(--color-zinc-700)\x2080%,\x20transparent)}}.hover\x5c:from-\x5c[\x5c#9d5949\x5c]:hover{--tw-gradient-from:#9d5949;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position))}.hover\x5c:to-\x5c[\x5c#ba6f5c\x5c]:hover{--tw-gradient-to:#ba6f5c;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),\x20var(--tw-gradient-from)\x20var(--tw-gradient-from-position),\x20var(--tw-gradient-to)\x20var(--tw-gradient-to-position))}.hover\x5c:text-\x5c[\x5c#d4d4d8\x5c]:hover{color:#d4d4d8}.hover\x5c:text-\x5c[\x5c#fed39a\x5c]:hover{color:#fed39a}.hover\x5c:text-indigo-300:hover{color:var(--color-indigo-300)}.hover\x5c:text-red-300:hover{color:var(--color-red-300)}.hover\x5c:text-red-400:hover{color:var(--color-red-400)}.hover\x5c:text-white:hover{color:var(--color-white)}.hover\x5c:text-zinc-200:hover{color:var(--color-zinc-200)}.hover\x5c:underline:hover{text-decoration-line:underline}.hover\x5c:shadow-\x5c[0_0_0_1px_rgba\x5c(76\x5c,99\x5c,255\x5c,0\x5c.25\x5c)\x5c,0_8px_24px_rgba\x5c(76\x5c,99\x5c,255\x5c,0\x5c.22\x5c)\x5c]:hover{--tw-shadow:0\x200\x200\x201px\x20var(--tw-shadow-color,#4c63ff40),\x200\x208px\x2024px\x20var(--tw-shadow-color,#4c63ff38);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.hover\x5c:shadow-\x5c[0_6px_22px_rgba\x5c(0\x5c,0\x5c,0\x5c,0\x5c.18\x5c)\x5c]:hover{--tw-shadow:0\x206px\x2022px\x20var(--tw-shadow-color,#0000002e);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.hover\x5c:shadow-\x5c[0_6px_26px_rgba\x5c(137\x5c,78\x5c,64\x5c,0\x5c.30\x5c)\x5c]:hover{--tw-shadow:0\x206px\x2026px\x20var(--tw-shadow-color,#894e404d);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}}.focus\x5c:border-\x5c[\x5c#894e40\x5c]:focus{border-color:#894e40}.focus\x5c:ring-2:focus{--tw-ring-shadow:var(--tw-ring-inset,)\x200\x200\x200\x20calc(2px\x20+\x20var(--tw-ring-offset-width))\x20var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.focus\x5c:ring-\x5c[\x5c#894e40\x5c]\x5c/25:focus{--tw-ring-color:oklab(48.9937%\x20.0687896\x20.0468269/.25)}.focus\x5c:ring-emerald-400\x5c/50:focus{--tw-ring-color:#00d29480}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.focus\x5c:ring-emerald-400\x5c/50:focus{--tw-ring-color:color-mix(in\x20oklab,\x20var(--color-emerald-400)\x2050%,\x20transparent)}}.focus\x5c:ring-emerald-500\x5c/40:focus{--tw-ring-color:#00bb7f66}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.focus\x5c:ring-emerald-500\x5c/40:focus{--tw-ring-color:color-mix(in\x20oklab,\x20var(--color-emerald-500)\x2040%,\x20transparent)}}.focus\x5c:outline-none:focus{--tw-outline-style:none;outline-style:none}.focus-visible\x5c:ring-1:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,)\x200\x200\x200\x20calc(1px\x20+\x20var(--tw-ring-offset-width))\x20var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.focus-visible\x5c:ring-2:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,)\x200\x200\x200\x20calc(2px\x20+\x20var(--tw-ring-offset-width))\x20var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),\x20var(--tw-inset-ring-shadow),\x20var(--tw-ring-offset-shadow),\x20var(--tw-ring-shadow),\x20var(--tw-shadow)}.focus-visible\x5c:ring-\x5c[\x5c#894e40\x5c]\x5c/\x5c[0\x5c.55\x5c]:focus-visible{--tw-ring-color:oklab(48.9937%\x20.0687896\x20.0468269/.55)}.focus-visible\x5c:ring-\x5c[\x5c#894e40\x5c]\x5c/\x5c[0\x5c.60\x5c]:focus-visible{--tw-ring-color:oklab(48.9937%\x20.0687896\x20.0468269/.6)}.focus-visible\x5c:ring-white\x5c/20:focus-visible{--tw-ring-color:#fff3}@supports\x20(color:color-mix(in\x20lab,\x20red,\x20red)){.focus-visible\x5c:ring-white\x5c/20:focus-visible{--tw-ring-color:color-mix(in\x20oklab,\x20var(--color-white)\x2020%,\x20transparent)}}.focus-visible\x5c:ring-offset-2:focus-visible{--tw-ring-offset-width:2px;--tw-ring-offset-shadow:var(--tw-ring-inset,)\x200\x200\x200\x20var(--tw-ring-offset-width)\x20var(--tw-ring-offset-color)}.focus-visible\x5c:ring-offset-\x5c[\x5c#0A0A14\x5c]:focus-visible{--tw-ring-offset-color:#0a0a14}.focus-visible\x5c:outline-none:focus-visible{--tw-outline-style:none;outline-style:none}.active\x5c:scale-95:active{--tw-scale-x:95%;--tw-scale-y:95%;--tw-scale-z:95%;scale:var(--tw-scale-x)\x20var(--tw-scale-y)}.active\x5c:scale-\x5c[0\x5c.94\x5c]:active{scale:.94}.active\x5c:scale-\x5c[0\x5c.98\x5c]:active{scale:.98}.active\x5c:scale-\x5c[0\x5c.985\x5c]:active{scale:.985}.disabled\x5c:opacity-40:disabled{opacity:.4}.disabled\x5c:opacity-50:disabled{opacity:.5}.disabled\x5c:opacity-60:disabled{opacity:.6}@media\x20(width>=40rem){.sm\x5c:w-8{width:calc(var(--spacing)\x20*\x208)}}@media\x20(width>=64rem){.lg\x5c:flex-row{flex-direction:row}.lg\x5c:items-start{align-items:flex-start}}}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe\x20UI,Roboto,sans-serif}::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:0\x200}::-webkit-scrollbar-thumb{background:#ffffff14;border-radius:4px}::-webkit-scrollbar-thumb:hover{background:#ffffff26}::selection{color:#e4e4e7;background:#6366f14d}@property\x20--tw-scale-x{syntax:\x22*\x22;inherits:false;initial-value:1}@property\x20--tw-scale-y{syntax:\x22*\x22;inherits:false;initial-value:1}@property\x20--tw-scale-z{syntax:\x22*\x22;inherits:false;initial-value:1}@property\x20--tw-rotate-x{syntax:\x22*\x22;inherits:false}@property\x20--tw-rotate-y{syntax:\x22*\x22;inherits:false}@property\x20--tw-rotate-z{syntax:\x22*\x22;inherits:false}@property\x20--tw-skew-x{syntax:\x22*\x22;inherits:false}@property\x20--tw-skew-y{syntax:\x22*\x22;inherits:false}@property\x20--tw-space-y-reverse{syntax:\x22*\x22;inherits:false;initial-value:0}@property\x20--tw-border-style{syntax:\x22*\x22;inherits:false;initial-value:solid}@property\x20--tw-gradient-position{syntax:\x22*\x22;inherits:false}@property\x20--tw-gradient-from{syntax:\x22<color>\x22;inherits:false;initial-value:#0000}@property\x20--tw-gradient-via{syntax:\x22<color>\x22;inherits:false;initial-value:#0000}@property\x20--tw-gradient-to{syntax:\x22<color>\x22;inherits:false;initial-value:#0000}@property\x20--tw-gradient-stops{syntax:\x22*\x22;inherits:false}@property\x20--tw-gradient-via-stops{syntax:\x22*\x22;inherits:false}@property\x20--tw-gradient-from-position{syntax:\x22<length-percentage>\x22;inherits:false;initial-value:0%}@property\x20--tw-gradient-via-position{syntax:\x22<length-percentage>\x22;inherits:false;initial-value:50%}@property\x20--tw-gradient-to-position{syntax:\x22<length-percentage>\x22;inherits:false;initial-value:100%}@property\x20--tw-leading{syntax:\x22*\x22;inherits:false}@property\x20--tw-font-weight{syntax:\x22*\x22;inherits:false}@property\x20--tw-tracking{syntax:\x22*\x22;inherits:false}@property\x20--tw-ordinal{syntax:\x22*\x22;inherits:false}@property\x20--tw-slashed-zero{syntax:\x22*\x22;inherits:false}@property\x20--tw-numeric-figure{syntax:\x22*\x22;inherits:false}@property\x20--tw-numeric-spacing{syntax:\x22*\x22;inherits:false}@property\x20--tw-numeric-fraction{syntax:\x22*\x22;inherits:false}@property\x20--tw-shadow{syntax:\x22*\x22;inherits:false;initial-value:0\x200\x20#0000}@property\x20--tw-shadow-color{syntax:\x22*\x22;inherits:false}@property\x20--tw-shadow-alpha{syntax:\x22<percentage>\x22;inherits:false;initial-value:100%}@property\x20--tw-inset-shadow{syntax:\x22*\x22;inherits:false;initial-value:0\x200\x20#0000}@property\x20--tw-inset-shadow-color{syntax:\x22*\x22;inherits:false}@property\x20--tw-inset-shadow-alpha{syntax:\x22<percentage>\x22;inherits:false;initial-value:100%}@property\x20--tw-ring-color{syntax:\x22*\x22;inherits:false}@property\x20--tw-ring-shadow{syntax:\x22*\x22;inherits:false;initial-value:0\x200\x20#0000}@property\x20--tw-inset-ring-color{syntax:\x22*\x22;inherits:false}@property\x20--tw-inset-ring-shadow{syntax:\x22*\x22;inherits:false;initial-value:0\x200\x20#0000}@property\x20--tw-ring-inset{syntax:\x22*\x22;inherits:false}@property\x20--tw-ring-offset-width{syntax:\x22<length>\x22;inherits:false;initial-value:0}@property\x20--tw-ring-offset-color{syntax:\x22*\x22;inherits:false;initial-value:#fff}@property\x20--tw-ring-offset-shadow{syntax:\x22*\x22;inherits:false;initial-value:0\x200\x20#0000}@property\x20--tw-blur{syntax:\x22*\x22;inherits:false}@property\x20--tw-brightness{syntax:\x22*\x22;inherits:false}@property\x20--tw-contrast{syntax:\x22*\x22;inherits:false}@property\x20--tw-grayscale{syntax:\x22*\x22;inherits:false}@property\x20--tw-hue-rotate{syntax:\x22*\x22;inherits:false}@property\x20--tw-invert{syntax:\x22*\x22;inherits:false}@property\x20--tw-opacity{syntax:\x22*\x22;inherits:false}@property\x20--tw-saturate{syntax:\x22*\x22;inherits:false}@property\x20--tw-sepia{syntax:\x22*\x22;inherits:false}@property\x20--tw-drop-shadow{syntax:\x22*\x22;inherits:false}@property\x20--tw-drop-shadow-color{syntax:\x22*\x22;inherits:false}@property\x20--tw-drop-shadow-alpha{syntax:\x22<percentage>\x22;inherits:false;initial-value:100%}@property\x20--tw-drop-shadow-size{syntax:\x22*\x22;inherits:false}@property\x20--tw-backdrop-blur{syntax:\x22*\x22;inherits:false}@property\x20--tw-backdrop-brightness{syntax:\x22*\x22;inherits:false}@property\x20--tw-backdrop-contrast{syntax:\x22*\x22;inherits:false}@property\x20--tw-backdrop-grayscale{syntax:\x22*\x22;inherits:false}@property\x20--tw-backdrop-hue-rotate{syntax:\x22*\x22;inherits:false}@property\x20--tw-backdrop-invert{syntax:\x22*\x22;inherits:false}@property\x20--tw-backdrop-opacity{syntax:\x22*\x22;inherits:false}@property\x20--tw-backdrop-saturate{syntax:\x22*\x22;inherits:false}@property\x20--tw-backdrop-sepia{syntax:\x22*\x22;inherits:false}@property\x20--tw-duration{syntax:\x22*\x22;inherits:false}@property\x20--tw-ease{syntax:\x22*\x22;inherits:false}@property\x20--tw-translate-x{syntax:\x22*\x22;inherits:false;initial-value:0}@property\x20--tw-translate-y{syntax:\x22*\x22;inherits:false;initial-value:0}@property\x20--tw-translate-z{syntax:\x22*\x22;inherits:false;initial-value:0}@keyframes\x20spin{to{transform:rotate(360deg)}}@keyframes\x20pulse{50%{opacity:.5}}', '\x20moves\x20', 'black\x20left', 'visible', '/game', 'move', 'whiteScore', 'missing-game-id', 'autoPlay', 'data', 'best', 'you\x20play\x20the', 'activeRequestId', 'Evans\x20Gambit', 'round', 'three-check', '.round__app,\x20main.round', 'eco', 'Default', 'stockfish', 'evaluateTargetOpening', 'strokeWidth', 'font', 'minElo', 'createElement', '\x20on\x20', 'SET_EVALUATING', 'supportsEloLimit', 'C23', 'piece.dragging,\x20.piece.dragging', 'engines/torch-4-lite.wasm', '/settings', 'Alapin\x20Variation', 'Capture', 'CHESSASSIST_MOVE', 'blackElo', 'isCheckmate', 'Variation\x20', 'width', 'komodo', '#5c8bb0', 'classList', 'measureText', '1.\x20e4\x20e5\x202.\x20Nf3\x20Nc6\x203.\x20Bc4\x20Nf6\x204.\x20Nc3\x20Bc5', 'isready', 'isEnvironmentSupported', '#26c2a3', 'activeSessionId', 'Dynamism', 'ended', 'review', 'displayMoves', 'destroy', 'bufferCache', 'reduce', '\x20depth\x2015', 'position', 'indexOf', 'length', 'activeProvider', 'join', 'No\x20chess\x20engine\x20providers\x20available', 'concat', '0-1', 'spring', 'C44', '.piece', 'DEMO\x201', 'delete', 'MISSED\x20WIN', 'D06', 'clock-white', '.board-layout-sidebar\x20[class*=\x22header\x22]', '.active,\x20.selected', 'parseId', 'pathname', 'red', '2706408aeBYHu', 'rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR\x20w\x20KQkq\x20c6\x200\x202', 'setoption\x20name\x20', 'SET_PERF_STATS', 'pow', 'Queen\x27s\x20Pawn\x20Game', 'documentElement', 'favorable', ',\x20restricting\x20opponent\x20piece\x20mobility.', 'D20', 'personality', 'forced', 'B10', 'Engine\x20Recommendation', 'brilliant', 'Pending', '.game-over-secondary-actions-row-component\x20button', 'arrayBuffer', 'moves', 'clearTimeout', 'Three\x20Knights\x20Opening', 'whiteAcpl', '[class*=\x22header-opening\x22]', '#chess_board', 'Polish\x20Opening', 'STREAMER_REQUEST_INITIAL_STATE', 'Queen\x27s\x20Indian\x20Defense', 'forceDepth', 'hashMb', '.round__app,\x20main.round,\x20.round__app__sidebar', 'black', 'EngineError', 'flat', 'data-chessassist', 'maia', 'outcome', 'E20', 'Nf3', 'quit', 'contains', 'fenTwoMovesAgo', 'Best\x20move', 'CHECK', 'evaluatePendingMoves', 'lines', 'isDisposed', 'board', 'SET_ENGINE_NAME', 'polyglotKey', '.sidebar-component\x20[class*=\x22header\x22]', 'eval-bar-root', '.result,\x20.status,\x20.game__meta__infos', 'whitePlayer', 'render', 'cg-key', 'register', 'setOption', 'chrome-extension://', 'rgba(34,\x20197,\x2094,\x200.18)', 'handshakeTimeoutMs', 'loadBuffer', 'winDelta', 'px\x20', 'hardwareConcurrency', 'general', '\x27\x20is\x20not\x20registered', 'whiteWinPercent', '.game-over-component', '.animated-effect.draw', '0.30', 'eligible', 'crazyhouse', '0.00', '/account', 'from\x20position', 'shift', 'hypot', 'Bb4', '/analysis', 'Castling', 'byteLength', 'UCI_LimitStrength', 'values', 'piece', 'engine', '.animated-effect.checkmatewhite', 'spectator', 'King\x27s\x20Gambit', '.fbt.resign,\x20.fbt.abort,\x20.fbt.draw,\x20button.resign,\x20button.abort,\x20button.draw,\x20[data-icon=\x22\x22],\x20[data-icon=\x22\x22],\x20button[title*=\x22Resign\x22\x20i],\x20button[title*=\x22Abort\x22\x20i],\x20button[title*=\x22draw\x22\x20i]', 'B70', 'Struggling', 'dynamismAuto', 'background', 'Active', 'activeTurn', 'toFixed', 'toUpperCase', 'Premium\x201', 'map', 'getUint32', 'engines/chesscom-page-bridge.js', 'CHESSASSIST_APP_LOCKED', 'abs', 'id\x20', 'runtime', 'notationCount', '#fa412d', 'Develops\x20the\x20', 'fromCharCode', 'E00', 'SET_GAME', 'square', 'isArray', 'removeEventListener', 'wc-eco-opening', 'data-variant', 'fixed', 'options', 'visibility', 'Bc4', '.round__app\x20.cg-wrap\x20cg-board', 'bestmove', 'getBudget', 'left', 'querySelector', 'blackAcpl', 'rnbqkbnr', '.notification,\x20.game__meta__infos', 'getReport', 'E70', 'A80', 'MultiPV', 'evaluatedMove', 'rgba(255,\x20255,\x20255,\x200.08)', '<empty>', 'no-primary-board', 'Grünfeld\x20Defense', 'Excellent\x20moves', 'dxc4', 'UCI_AnalyseMode', 'ready', 'getCommonOpenings', 'addEventListener', 'height', 'requiresNeural', 'layout', 'B01', 'Blunders', '.coach-skill-level-list-component,\x20.coach-selection-component,\x20[class*=\x22coach-skill\x22],\x20.play-controller-side-selector,\x20.play-side-selector-option', 'explainMove', 'parentElement', 'Promotion', 'check', 'Brilliant\x20piece\x20sacrifices', 'ucinewgame', '/export', '.animated-effect.checkmateblack,\x20.animated-effect.resignedblack', 'initialize', '.fbt.resign,\x20.fbt.abort,\x20button.resign,\x20button.abort,\x20[data-icon=\x22\x22],\x20[data-icon=\x22\x22]', '36QJmiVm', 'ply', '\x20and\x20', 'chess-badges-layer', '1.\x20e4\x20e5\x202.\x20Nf3\x20Nc6', 'cxd4', 'BLUNDER', 'supportsHash', 'statCounts', 'sendMessage', '.matchmaking-spinner', '.arena-footer-component\x20button', 'legend11', 'Failed\x20to\x20initialize\x20Maia\x203', 'touchend', '.rclock-bottom,\x20.rclock.bottom', 'isFinite', 'getRegisteredIds', 'opponent', 'multiPV', 'D30', 'activityType', 'A00', 'has', 'attachShadow', 'syncMoveHistory', 'OPPONENT', 'activeInstances', 'getSnapshot', 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR', 'engines/dragon.wasm', 'Captures\x20the\x20opponent\x27s\x20', 'waiting', 'getActiveProvider', 'instance', 'C41', 'getUint16', 'useReducer', 'mock_game_1', 'Tarrasch\x20Variation', 'Bc5', 'classical', '.round__app\x20cg-board', 'your\x20turn', 'BOOK', 'getCapabilities', 'status', 'req-', 'Plays\x20', 'display', 'turn-white', 'nodes', '#user_tag,\x20.site-buttons\x20a.user-link,\x20header\x20.user-link', 'statusText', 'mate', 'lastFen', 'showOpponentMove', 'playerRating', 'CAPTURE', 'variation', 'engines/stockfish.js', 'Great\x20critical\x20moves', 'mistake', 'broadcastError', 'Castles\x20the\x20king\x20into\x20safety\x20and\x20connects\x20the\x20rooks\x20for\x20active\x20open-file\x20operations.', 'B27', 'Modern\x20Variation', 'recordPlayedMove', '.round__app,\x20.cg-wrap,\x20main.round', 'C50', 'cheat\x20detected', 'waitForReady', 'playerAccuracy', 'white', 'observe', 'querySelectorAll', 'MISS', 'disconnect', 'badge']; localVar0009 = function () { return localVar1010; }; return localVar0009(); }
function uo(localVar1011) { const localVar1012 = localVar0001, localVar1013 = je(localVar1011["board"]), localVar1014 = Array["from"](localVar1013['querySelectorAll']('.player-component\x20.user-username-component,\x20.board-layout-player\x20.user-username-component,\x20.player-component\x20[data-cy=\x22user-tagline-username\x22],\x20.board-layout-player\x20[data-cy=\x22user-tagline-username\x22],\x20[data-test-element=\x22user-tagline-username\x22],\x20.cc-user-username-component'))["map"](localVar1015 => (localVar1015['textContent'] ?? '')["trim"]())['filter'](Boolean)["join"]('|'); return ''["concat"](location['pathname'], '|')["concat"](localVar1014); }
function xt(localVar1016) {
    const localVar1017 = localVar0001, localVar1018 = localVar1016["board"];
    if (!he(localVar1018))
        return !0x1;
    const localVar1019 = location["pathname"];
    if (localVar1019['startsWith']('/analysis') || localVar1019['startsWith']("/openings") || localVar1019["startsWith"]("/puzzles") || localVar1019["startsWith"]("/lessons") || localVar1019["startsWith"]('/settings'))
        return !0x1;
    if ((localVar1016["history"]?.["notationCount"] ?? 0x0) > 0x0)
        return !0x0;
    const localVar1020 = document["querySelector"]("#board-layout-sidebar"), localVar1021 = !!(localVar1020?.["querySelector"](".selection-menu-main, .selection-menu-component, [data-cy=\"selection-menu\"]") || document["querySelector"](".bot-selection-component")), localVar1022 = !!localVar1020?.['querySelector'](".coach-skill-level-list-component, .coach-selection-component, [class*=\"coach-skill\"], .play-controller-side-selector, .play-side-selector-option"), localVar1023 = !!(localVar1020?.["querySelector"](".new-game-index-component, .custom-challenge-component, .seek-graph-component, [data-tab=\"new-game\"], [data-cy=\"new-game-play-button\"], [data-cy=\"start-game-button\"], .new-game-index-play-button") || document["querySelector"](".matchmaking-spinner")), localVar1024 = !!localVar1020?.['querySelector']('.bot-selection-cta-button-button,\x20.new-game-index-play-button,\x20button.custom-game-button-button'), localVar1025 = je(localVar1018)["querySelector"]('#board-layout-player-top\x20[data-test-element=\x22user-tagline-username\x22],\x20#board-layout-player-top\x20.user-username-component,\x20#board-layout-player-top\x20.cc-user-username-component,\x20#player-top\x20[data-test-element=\x22user-tagline-username\x22],\x20#player-top\x20.user-username-component')?.["textContent"]?.["trim"]()["toLowerCase"]() === "opponent", localVar1026 = !!document["querySelector"]("button[aria-label=\"Resign\"], [data-cy=\"resign-button\"], .resign-button-component, button[aria-label=\"Abort\"], [data-cy=\"abort-button\"], .abort-button-component, button[aria-label=\"Draw\"], [data-cy=\"draw-button\"], button[aria-label=\"Undo\"], [data-cy=\"undo-button\"]");
    return (localVar1021 || localVar1022 || localVar1023 || localVar1024 || localVar1025) && !localVar1026 ? !0x1 : localVar1026;
}
function Pr(localVar1027) {
    const localVar1028 = localVar0001, localVar1029 = localVar1027["querySelectorAll"](".clock-player-turn");
    for (const localVar1030 of localVar1029) {
        if (localVar1030["classList"]["contains"]("clock-white"))
            return "white";
        if (localVar1030["classList"]["contains"]('clock-black'))
            return 'black';
    }
    return null;
}
function ho(localVar1031) {
    const localVar1032 = localVar0001, localVar1033 = je(localVar1031)["querySelector"]("wc-simple-move-list, vertical-move-list, .move-list, .chessboard-pkg-move-list-component");
    if (!localVar1033)
        return null;
    const localVar1034 = Array['from'](localVar1033["querySelectorAll"](".main-line-ply, .node.white-move, .node.black-move, [data-node]")), localVar1035 = localVar1034["find"](localVar1036 => localVar1036['querySelector'](".selected") || localVar1036['classList']['contains']('selected')), localVar1037 = [];
    for (const localVar1038 of localVar1034) {
        const localVar1039 = (localVar1038["textContent"] ?? '')['trim']()['replace'](/^\d+\.+/, '')["replace"](/^\.+/, '')['trim']();
        if (localVar1039 && !localVar1039["includes"](':') && !localVar1039["match"](/^(1-0|0-1|1\/2-1\/2|\*)$/)) {
            const localVar1040 = localVar1039["split"](/\s+/)[0x0];
            localVar1040 && /^[a-hKQRNBPO-x+#=0-9]+$/i['test'](localVar1040) && localVar1037["push"](localVar1040);
        }
    }
    return { 'text': (localVar1033["textContent"] ?? '')['replace'](/\s+/g, '\x20')["trim"](), 'notationCount': localVar1034['length'], 'selectedMove': localVar1035?.["textContent"]?.['trim']() || null, 'moves': localVar1037 };
}
function Te(localVar1041) {
    const localVar1042 = localVar0001;
    if (!(localVar1041?.['board'] ?? Ce())?.["isConnected"])
        return !0x1;
    for (const localVar1043 of [".game-over-modal-shell-container", '.game-over-modal-shell-content', ".game-over-modal-header-component", ".game-over-modal-title-component", ".game-over-dialog-component", "[data-cy=\"game-over-modal\"]", ".board-modal-component .game-over-modal-shell-container"]) {
        const localVar1044 = document['querySelector'](localVar1043);
        if (localVar1044 && he(localVar1044))
            return !0x0;
    }
    const localVar1045 = document["querySelector"]("#game-over-modal");
    if (localVar1045 && localVar1045["children"]["length"] > 0x0 && he(localVar1045))
        return !0x0;
    if (localVar1041 && bt(localVar1041) && (localVar1041["history"]?.["notationCount"] ?? 0x0) === 0x0)
        return !0x1;
    for (const localVar1046 of [".animated-effect.checkmatewhite", '.animated-effect.checkmateblack', ".animated-effect.winner", ".animated-effect.draw", ".animated-effect.resignedwhite", ".animated-effect.resignedblack", ".animated-effect.stalemate"]) {
        const localVar1047 = document["querySelector"](localVar1046);
        if (localVar1047 && he(localVar1047))
            return !0x0;
    }
    const localVar1048 = document["querySelectorAll"]('.animated-effect\x20.text');
    for (const localVar1049 of localVar1048)
        if (he(localVar1049)) {
            const localVar1050 = (localVar1049["textContent"] ?? '')["trim"]()['toLowerCase']();
            if (localVar1050 === "checkmate" || localVar1050 === "winner" || localVar1050 === "draw" || localVar1050 === "resigned" || localVar1050 === 'stalemate' || localVar1050 === 'game\x20aborted')
                return !0x0;
        }
    const localVar1051 = document["querySelectorAll"](".game-result, .result-row .game-result, [class*=\"game-result-component\"], .move-list-result, [data-cy=\"game-result\"]"), localVar1052 = /^(1-0|0-1|1\/2-1\/2|0\s*-\s*1|1\s*-\s*0|1\/2\s*-\s*1\/2)$/;
    for (const localVar1053 of localVar1051) {
        if (!he(localVar1053))
            continue;
        const localVar1054 = (localVar1053["textContent"] ?? '')['replace'](/\s+/g, '')["trim"]();
        if (localVar1052["test"](localVar1054))
            return !0x0;
    }
    for (const localVar1055 of ['.game-over-message', ".game-over-component", "[data-test-element=\"game-over\"]", "[class*=\"game-over-message\"]", '.game-over-modal-subtitle-component', ".game-over-modal-title-component"]) {
        const localVar1056 = document['querySelectorAll'](localVar1055);
        for (const localVar1057 of localVar1056)
            if (he(localVar1057)) {
                const localVar1058 = (localVar1057['textContent'] ?? '')["trim"]()["toLowerCase"]();
                if (localVar1058['includes']('game\x20over') || localVar1058['includes']('checkmate') || localVar1058["includes"]("game aborted") || localVar1058 === "aborted" || localVar1058["includes"]("you beat") || localVar1058['includes']("you won") || localVar1058["includes"]("you lost") || localVar1058['includes']("drawn"))
                    return !0x0;
            }
    }
    return !!document["querySelector"]('.game-over-primary-cta-game-over-primary-cta,\x20.game-over-secondary-actions-row-component');
}
function kt(localVar1059) {
    const localVar1060 = localVar0001, localVar1061 = localVar1059 ?? ((() => { const localVar1062 = Ce(); return localVar1062 ? Ct(localVar1062) : null; })());
    if (!localVar1061 || !localVar1061['board']['isConnected'] || !xt(localVar1061) || Te(localVar1061))
        return null;
    const localVar1063 = Pr(je(localVar1061["board"]));
    if (localVar1063)
        return localVar1063;
    const localVar1064 = localVar1061['history'] ?? ho(localVar1061["board"]);
    return localVar1064 ? localVar1064["notationCount"] % 0x2 === 0x0 ? "white" : 'black' : null;
}
function Ct(localVar1065) {
    const localVar1066 = localVar0001, localVar1067 = localVar1065 === void 0x0 ? Ce() : localVar1065;
    if (!localVar1067?.["isConnected"])
        return null;
    const localVar1068 = Er(localVar1067);
    return { 'board': localVar1067, 'pieces': localVar1068, 'positionSignature': wt(localVar1068), 'history': ho(localVar1067), 'observedAt': Date["now"]() };
}
function fo(localVar1069) {
    const localVar1070 = localVar0001;
    let localVar1071 = localVar1069;
    for (; localVar1071;) {
        if (localVar1071["classList"]["contains"]("flipped"))
            return !0x0;
        localVar1071 = localVar1071['parentElement'];
    }
    return !0x1;
}
function We(localVar1072) { const localVar1073 = localVar0001; return fo(localVar1072) ? "Black" : 'White'; }
function go(localVar1074, localVar1075, localVar1076) { const localVar1077 = localVar0001; return yt(localVar1074, localVar1075, localVar1076 ?? (kt(localVar1074) === "black" ? "Black" : "White")); }
function at(localVar1078, localVar1079 = 'White') {
    const localVar1080 = localVar0001;
    if (!Te(localVar1078))
        return;
    const localVar1081 = !!document['querySelector'](".animated-effect.draw, .animated-effect.stalemate"), localVar1082 = !!document["querySelector"](".animated-effect.checkmatewhite, .animated-effect.resignedwhite"), localVar1083 = !!document["querySelector"](".animated-effect.checkmateblack, .animated-effect.resignedblack");
    if (localVar1081)
        return "draw";
    if (localVar1082)
        return localVar1079 === "White" ? "loss" : "win";
    if (localVar1083)
        return localVar1079 === "Black" ? 'loss' : "win";
    const localVar1084 = Array["from"](document["querySelectorAll"](".game-over-modal-header-component, .game-over-modal-title-component, .game-over-message, .animated-effect .text"))["map"](localVar1085 => (localVar1085["textContent"] ?? '')["toLowerCase"]())['join']('\x20');
    if (localVar1084["includes"]("you won") || localVar1084["includes"]("you beat") || localVar1084["includes"]('won\x20by'))
        return "win";
    if (localVar1084["includes"]("you lost"))
        return "loss";
    if (localVar1084["includes"]("draw") || localVar1084["includes"]("stalemate") || localVar1084["includes"]('drawn') || localVar1084['includes']("aborted"))
        return "draw";
    const localVar1086 = document["querySelector"](".game-result, .result-row .game-result, [class*=\"game-result-component\"], .move-list-result");
    if (localVar1086) {
        const localVar1087 = (localVar1086["textContent"] ?? '')["replace"](/\s+/g, '');
        if (localVar1087 === "1-0")
            return localVar1079 === "White" ? "win" : "loss";
        if (localVar1087 === "0-1")
            return localVar1079 === "Black" ? "win" : "loss";
        if (localVar1087 === "1/2-1/2")
            return "draw";
    }
}
function Mr(localVar1088, localVar1089 = 0x0) {
    const localVar1090 = localVar0001, localVar1091 = localVar1088 === void 0x0 ? Ce() : localVar1088;
    if (!localVar1091?.["isConnected"])
        return { 'status': "waiting", 'sessionId': typeof location < 'u' ? location["pathname"] : "/play", 'playerColor': "White", 'activeTurn': "White", 'fen': "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", 'moveCount': 0x0, 'positionRevision': localVar1089 };
    const localVar1092 = Ct(localVar1091);
    if (!localVar1092)
        return { 'status': "waiting", 'sessionId': typeof location < 'u' ? location["pathname"] : "/play", 'playerColor': "White", 'activeTurn': "White", 'fen': "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", 'moveCount': 0x0, 'positionRevision': localVar1089 };
    const localVar1093 = We(localVar1091), localVar1094 = kt(localVar1092) === "black" ? 'Black' : 'White', localVar1095 = localVar1092["history"]?.["notationCount"] ?? 0x0, localVar1096 = go(localVar1092, localVar1093, localVar1094), localVar1097 = uo(localVar1092), localVar1098 = Te(localVar1092), localVar1099 = xt(localVar1092);
    let localVar1100 = 'waiting', localVar1101;
    return localVar1098 ? (localVar1100 = "ended", localVar1101 = at(localVar1092, localVar1093)) : localVar1099 ? localVar1100 = "active" : localVar1100 = "waiting", { 'status': localVar1100, 'sessionId': localVar1097, 'playerColor': localVar1093, 'activeTurn': localVar1094, 'fen': localVar1096, 'moveCount': localVar1095, 'positionRevision': localVar1089, 'outcome': localVar1101, 'moveHistory': localVar1092["history"]?.["moves"] ?? [] };
}
var _r = ["/analysis", '/study', "/tv", "/broadcast", "/tournament", '/training', "/practice", "/puzzle", '/learn', '/team', '/streamer', "/video", '/inbox', "/settings", "/account", '/@', "/games", "/export", "/editor", "/opening", "/mini", "/embed", '/insights', "/coach", "/class", "/forum", "/blog"], mo = /^(?:\/game)?\/([a-zA-Z0-9]{8}|[a-zA-Z0-9]{12})(?:\/(white|black))?\/?$/;
function St(localVar1102) {
    const localVar1103 = localVar0001;
    let localVar1104 = localVar1102 ?? (typeof location < 'u' ? location["pathname"] : '');
    if (!localVar1104)
        return !0x1;
    if (localVar1104["startsWith"]('http://') || localVar1104["startsWith"]("https://"))
        try {
            localVar1104 = new URL(localVar1104)['pathname'];
        }
        catch {
            return !0x1;
        }
    const localVar1105 = localVar1104['split']('?')[0x0]["split"]('#')[0x0]["trim"]();
    if (!localVar1105 || localVar1105 === '/')
        return !0x1;
    for (const localVar1106 of _r)
        if (localVar1105 === localVar1106 || localVar1105["startsWith"](''["concat"](localVar1106, '/')) || localVar1105["startsWith"](localVar1106))
            return !0x1;
    return mo["test"](localVar1105);
}
function Et(localVar1107) {
    const localVar1108 = localVar0001, localVar1109 = localVar1107 ?? (typeof location < 'u' ? location["pathname"] : '');
    if (!St(localVar1109))
        return null;
    let localVar1110 = localVar1109["split"]('?')[0x0]["split"]('#')[0x0]["trim"]();
    if (localVar1110["startsWith"]("http://") || localVar1110["startsWith"]("https://"))
        try {
            localVar1110 = new URL(localVar1110)["pathname"];
        }
        catch {
            return null;
        }
    const localVar1111 = localVar1110['match'](mo);
    return localVar1111 ? localVar1111[0x1] : null;
}
function Rr(localVar1112) {
    const localVar1113 = localVar0001, localVar1114 = (localVar1112 ?? document)["querySelector"](".variant-link, .game__meta__infos .variant, [data-variant]");
    if (!localVar1114)
        return !0x0;
    const localVar1115 = (localVar1114["textContent"] ?? '')["trim"]()['toLowerCase'](), localVar1116 = (localVar1114["getAttribute"]("data-variant") ?? '')["toLowerCase"](), localVar1117 = localVar1115 || localVar1116;
    return !localVar1117 || localVar1117 === "standard" ? !0x0 : !['chess960', "crazyhouse", "antichess", "atomic", "horde", "king of the hill", "racing kings", "three-check", "from position"]["some"](localVar1118 => localVar1117["includes"](localVar1118));
}
var vo = ".mini-board, .crosstable, .pocket, .tv-channel, .thumbnails, .user-tv, .analyse, .study, .puzzle, .training, .preview, .practice, .embedded, .board-preview", Ir = ['main.round\x20.round__app__board\x20cg-board', '.round__app\x20.round__app__board\x20cg-board', 'main.round\x20.cg-wrap\x20cg-board', ".round__app .cg-wrap cg-board", 'main.round\x20cg-board', ".round__app cg-board"];
function wo(localVar1119) {
    const localVar1120 = localVar0001;
    if (!localVar1119["isConnected"])
        return !0x1;
    const localVar1121 = localVar1119['getBoundingClientRect'](), localVar1122 = localVar1121['width'] > 0x0 ? localVar1121["width"] : localVar1119["offsetWidth"], localVar1123 = localVar1121["height"] > 0x0 ? localVar1121["height"] : localVar1119["offsetHeight"];
    if (localVar1122 < 0xf0 || localVar1123 < 0xf0)
        return !0x1;
    if (typeof window < 'u' && window["getComputedStyle"]) {
        const localVar1124 = window["getComputedStyle"](localVar1119);
        if (localVar1124['display'] === "none" || localVar1124["visibility"] === "hidden")
            return !0x1;
    }
    return !0x0;
}
function bo(localVar1125) {
    const localVar1126 = localVar0001;
    if (!localVar1125['isConnected'])
        return !0x1;
    if (typeof window < 'u' && window["getComputedStyle"]) {
        const localVar1127 = window["getComputedStyle"](localVar1125);
        if (localVar1127["display"] === "none" || localVar1127["visibility"] === "hidden")
            return !0x1;
    }
    return !0x0;
}
function Se() {
    const localVar1128 = localVar0001, localVar1129 = [];
    for (const localVar1130 of Ir) {
        const localVar1131 = document["querySelectorAll"](localVar1130);
        for (const localVar1132 of localVar1131)
            localVar1132['closest'](vo) || localVar1132["closest"](".round__app, main.round") && wo(localVar1132) && !localVar1129["includes"](localVar1132) && localVar1129["push"](localVar1132);
    }
    if (localVar1129['length'] === 0x1)
        return localVar1129[0x0];
    if (localVar1129["length"] > 0x1) {
        const localVar1133 = localVar1129["find"](localVar1134 => !!localVar1134["closest"](".round__app__board"));
        return localVar1133 || null;
    }
    return null;
}
function Ar(localVar1135) {
    const localVar1136 = localVar0001, localVar1137 = localVar1135?.['closest'](".round__app, main.round") ?? document["querySelector"](".round__app, main.round");
    if (!localVar1137 || localVar1137['classList']["contains"]("spectator") || localVar1137["classList"]['contains']("is-spectator") || document['body']["classList"]["contains"]("spectator") || document["querySelector"](".spectator-controls, .tv-channel") || ce())
        return !0x1;
    if (localVar1137["querySelector"](".fbt.resign, .fbt.abort, .fbt.draw, button.resign, button.abort, button.draw, [data-icon=\"\"], [data-icon=\"\"], button[title*=\"Resign\" i], button[title*=\"Abort\" i], button[title*=\"draw\" i]"))
        return !0x0;
    const localVar1138 = document["querySelector"]("#user_tag, .site-buttons a.user-link, header .user-link")?.["textContent"]?.["trim"]()['toLowerCase']();
    if (localVar1138) {
        const localVar1139 = _t(localVar1137), localVar1140 = localVar1139["whitePlayer"]?.["name"]?.["toLowerCase"](), localVar1141 = localVar1139["blackPlayer"]?.['name']?.['toLowerCase']();
        if (localVar1140 && localVar1140 === localVar1138 || localVar1141 && localVar1141 === localVar1138)
            return !0x0;
    }
    if (typeof document < 'u') {
        const localVar1142 = (document["title"] ?? '')["toLowerCase"]();
        if (localVar1142["includes"]("your turn") || localVar1142["includes"]("waiting for opponent"))
            return !0x0;
        const localVar1143 = (localVar1137['querySelector'](".notification, .game__meta__infos")?.["textContent"] ?? '')['toLowerCase']();
        if (localVar1143["includes"]("you play the") || localVar1143["includes"]("your turn"))
            return !0x0;
    }
    return !0x1;
}
function Pt(localVar1144) {
    const localVar1145 = localVar0001;
    if (typeof window < 'u' && window["location"]["hostname"] && !window["location"]["hostname"]["includes"]("lichess.org"))
        return { 'eligible': !0x1, 'reason': "not-lichess-domain", 'board': null, 'gameId': null };
    const localVar1146 = typeof location < 'u' ? location["pathname"] : '';
    if (!St(localVar1146))
        return { 'eligible': !0x1, 'reason': 'unsupported-route', 'board': null, 'gameId': null };
    const localVar1147 = Et(localVar1146);
    if (!localVar1147)
        return { 'eligible': !0x1, 'reason': "missing-game-id", 'board': null, 'gameId': null };
    if (!Rr())
        return { 'eligible': !0x1, 'reason': "unsupported-variant", 'board': null, 'gameId': localVar1147 };
    const localVar1148 = localVar1144 ?? Se();
    if (!localVar1148 || !localVar1148["isConnected"])
        return { 'eligible': !0x1, 'reason': "no-primary-board", 'board': null, 'gameId': localVar1147 };
    if (!localVar1148["closest"]('.round__app,\x20main.round'))
        return { 'eligible': !0x1, 'reason': "not-in-round-container", 'board': localVar1148, 'gameId': localVar1147 };
    if (localVar1148["closest"](vo))
        return { 'eligible': !0x1, 'reason': "excluded-board-context", 'board': localVar1148, 'gameId': localVar1147 };
    const localVar1149 = localVar1148["getBoundingClientRect"](), localVar1150 = localVar1149["width"] > 0x0 ? localVar1149["width"] : localVar1148["offsetWidth"], localVar1151 = localVar1149["height"] > 0x0 ? localVar1149["height"] : localVar1148['offsetHeight'];
    return localVar1150 < 0xf0 || localVar1151 < 0xf0 ? { 'eligible': !0x1, 'reason': "board-undersized", 'board': localVar1148, 'gameId': localVar1147 } : bo(localVar1148) ? ce() ? { 'eligible': !0x1, 'reason': "game-ended", 'board': localVar1148, 'gameId': localVar1147 } : Ar(localVar1148) ? { 'eligible': !0x0, 'board': localVar1148, 'gameId': localVar1147, 'playerColor': xe(localVar1148) } : { 'eligible': !0x1, 'reason': "user-not-participant", 'board': localVar1148, 'gameId': localVar1147 } : { 'eligible': !0x1, 'reason': "board-hidden", 'board': localVar1148, 'gameId': localVar1147 };
}
function Tr(localVar1152) { const localVar1153 = localVar0001; return Pt(localVar1152)["eligible"]; }
function Le(localVar1154) {
    const localVar1155 = localVar0001, localVar1156 = localVar1154["closest"](".cg-wrap, .round__app, main.round");
    if (localVar1156) {
        if (localVar1156["classList"]["contains"]("orientation-black"))
            return "black";
        if (localVar1156["classList"]["contains"]("orientation-white"))
            return 'white';
    }
    const localVar1157 = localVar1154["parentElement"];
    if (localVar1157?.['classList']["contains"]("orientation-black"))
        return "black";
    if (localVar1157?.['classList']["contains"]("orientation-white"))
        return "white";
    if (typeof location < 'u') {
        const localVar1158 = location["pathname"]["toLowerCase"]();
        if (localVar1158["endsWith"]('/black'))
            return "black";
        if (localVar1158["endsWith"]('/white'))
            return "white";
    }
    return null;
}
function Mt(localVar1159) { const localVar1160 = localVar0001; return Le(localVar1159) === "black"; }
function xe(localVar1161) { const localVar1162 = localVar0001; return Mt(localVar1161) ? "Black" : "White"; }
function Je(localVar1163, localVar1164, localVar1165) { const localVar1166 = localVar0001, localVar1167 = Math["max"](0x0, Math["min"](0x7, localVar1163)), localVar1168 = Math["max"](0x0, Math['min'](0x7, localVar1164)); return localVar1165 === 'black' ? ''["concat"]("hgfedcba"[localVar1167])["concat"]((0x1 + localVar1168)["toString"]()) : ''["concat"]("abcdefgh"[localVar1167])["concat"]((0x8 - localVar1168)['toString']()); }
function Wt(localVar1169) { const localVar1170 = localVar0001; return /\b(pawn|wp|bp)\b/["test"](localVar1169) ? 'p' : /\b(knight|wn|bn)\b/["test"](localVar1169) ? 'n' : /\b(bishop|wb|bb)\b/["test"](localVar1169) ? 'b' : /\b(rook|wr|br)\b/["test"](localVar1169) ? 'r' : /\b(queen|wq|bq)\b/["test"](localVar1169) ? 'q' : /\b(king|wk|bk)\b/["test"](localVar1169) ? 'k' : null; }
function Vt(localVar1171) { const localVar1172 = localVar0001; return /\b(white|w[pnbrqk])\b/["test"](localVar1171) ? 'w' : /\b(black|b[pnbrqk])\b/['test'](localVar1171) ? 'b' : null; }
function Lr(localVar1173) {
    const localVar1174 = localVar0001, localVar1175 = localVar1173["style"]["transform"] || (typeof window < 'u' && window["getComputedStyle"] ? window["getComputedStyle"](localVar1173)['transform'] : '');
    if (!localVar1175 || localVar1175 === 'none')
        return null;
    const localVar1176 = localVar1175["match"](/translate(?:3d)?\(\s*(-?[\d.]+)px\s*,\s*(-?[\d.]+)px/i);
    if (localVar1176)
        return { 'x': parseFloat(localVar1176[0x1]), 'y': parseFloat(localVar1176[0x2]), 'isPercentage': !0x1 };
    const localVar1177 = localVar1175["match"](/translate\(\s*(-?[\d.]+)%\s*,\s*(-?[\d.]+)%/i);
    if (localVar1177)
        return { 'x': parseFloat(localVar1177[0x1]), 'y': parseFloat(localVar1177[0x2]), 'isPercentage': !0x0 };
    const localVar1178 = localVar1175["match"](/matrix\([^,]+,[^,]+,[^,]+,[^,]+,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)/i);
    return localVar1178 ? { 'x': parseFloat(localVar1178[0x1]), 'y': parseFloat(localVar1178[0x2]), 'isPercentage': !0x1 } : null;
}
function Br(localVar1179, localVar1180, localVar1181) {
    const localVar1182 = localVar0001;
    if (localVar1179["classList"]['contains']('ghost') || localVar1179["classList"]["contains"]("fading") || localVar1179["classList"]["contains"]("animating"))
        return null;
    if (localVar1179["classList"]["contains"]("dragging")) {
        const localVar1183 = localVar1179["getAttribute"]("cg-key") || localVar1179["getAttribute"]("data-square") || localVar1179["getAttribute"]("data-key");
        if (localVar1183 && /^[a-h][1-8]$/['test'](localVar1183)) {
            const localVar1184 = localVar1179['getAttribute']("class") ?? '', localVar1185 = Wt(localVar1184), localVar1186 = Vt(localVar1184);
            if (localVar1185 && localVar1186)
                return { 'color': localVar1186, 'type': localVar1185, 'square': localVar1183 };
        }
        return null;
    }
    const localVar1187 = localVar1179['getAttribute']("class") ?? '', localVar1188 = Wt(localVar1187), localVar1189 = Vt(localVar1187);
    if (!localVar1188 || !localVar1189)
        return null;
    const localVar1190 = localVar1179["getAttribute"]("cg-key") || localVar1179['getAttribute']('data-square') || localVar1179["getAttribute"]("data-key");
    if (localVar1190 && /^[a-h][1-8]$/['test'](localVar1190))
        return { 'color': localVar1189, 'type': localVar1188, 'square': localVar1190 };
    const localVar1191 = localVar1187['match'](/\bsquare-([a-h][1-8])\b/);
    if (localVar1191)
        return { 'color': localVar1189, 'type': localVar1188, 'square': localVar1191[0x1] };
    const localVar1192 = Lr(localVar1179);
    if (localVar1192) {
        if (localVar1192["isPercentage"])
            return { 'color': localVar1189, 'type': localVar1188, 'square': Je(Math['round'](localVar1192['x'] / 12.5), Math["round"](localVar1192['y'] / 12.5), localVar1181) };
        const localVar1193 = localVar1180['getBoundingClientRect'](), localVar1194 = localVar1193["width"] > 0x0 ? localVar1193["width"] : localVar1180['offsetWidth'], localVar1195 = localVar1193["height"] > 0x0 ? localVar1193["height"] : localVar1180["offsetHeight"];
        if (localVar1194 > 0x0 && localVar1195 > 0x0) {
            const localVar1196 = localVar1194 / 0x8, localVar1197 = localVar1195 / 0x8;
            return { 'color': localVar1189, 'type': localVar1188, 'square': Je(Math["round"](localVar1192['x'] / localVar1196), Math["round"](localVar1192['y'] / localVar1197), localVar1181) };
        }
    }
    if (localVar1179["offsetLeft"] !== void 0x0 && localVar1180["offsetWidth"] > 0x0) {
        const localVar1198 = localVar1180["offsetWidth"] / 0x8;
        if (localVar1198 > 0x0)
            return { 'color': localVar1189, 'type': localVar1188, 'square': Je(Math["round"](localVar1179["offsetLeft"] / localVar1198), Math["round"](localVar1179["offsetTop"] / localVar1198), localVar1181) };
    }
    return null;
}
function Nr(localVar1199) {
    const localVar1200 = localVar0001, localVar1201 = Le(localVar1199) ?? "white", localVar1202 = localVar1199["querySelectorAll"]("piece, .piece"), localVar1203 = [], localVar1204 = new Set();
    for (const localVar1205 of localVar1202) {
        const localVar1206 = Br(localVar1205, localVar1199, localVar1201);
        localVar1206 && !localVar1204["has"](localVar1206["square"]) && (localVar1204["add"](localVar1206["square"]), localVar1203["push"](localVar1206));
    }
    return localVar1203["sort"]((localVar1207, localVar1208) => localVar1207['square']['localeCompare'](localVar1208['square']) || localVar1207["color"]['localeCompare'](localVar1208["color"]) || localVar1207['type']["localeCompare"](localVar1208["type"])), localVar1203;
}
function zr(localVar1209) {
    const localVar1210 = localVar0001, localVar1211 = localVar1209?.['closest'](".round__app, main.round") ?? document, localVar1212 = localVar1211["querySelector"](".round__app app, app") ?? document["querySelector"](".round__app app, main.round app, app");
    if (localVar1212 && (localVar1212["querySelector"]("qzm, z7yx") || localVar1212["closest"](".round__app, main.round, .round__app__sidebar"))) {
        const localVar1213 = [];
        let localVar1214 = null, localVar1215 = null, localVar1216 = null, localVar1217 = null;
        for (const localVar1218 of Array['from'](localVar1212["children"])) {
            const localVar1219 = localVar1218["tagName"]["toLowerCase"]();
            if (localVar1219 === 'qzm') {
                localVar1214 !== null && (localVar1215 || localVar1216) && localVar1213["push"]({ 'moveNumber': localVar1214, 'white': localVar1215 ?? void 0x0, 'black': localVar1216 ?? void 0x0 });
                const localVar1220 = parseInt(localVar1218["textContent"]?.["trim"]() ?? '', 0xa);
                localVar1214 = Number["isNaN"](localVar1220) ? localVar1213["length"] + 0x1 : localVar1220, localVar1215 = null, localVar1216 = null;
            }
            else {
                if (localVar1219 === "z7yx") {
                    const localVar1221 = localVar1218["textContent"]?.["trim"]();
                    if (!localVar1221)
                        continue;
                    localVar1217 = localVar1221, localVar1215 ? localVar1216 = localVar1221 : localVar1215 = localVar1221;
                }
            }
        }
        if (localVar1214 !== null && (localVar1215 || localVar1216) && localVar1213['push']({ 'moveNumber': localVar1214, 'white': localVar1215 ?? void 0x0, 'black': localVar1216 ?? void 0x0 }), localVar1213["length"] > 0x0 || localVar1212["querySelector"]("qzm, z7yx")) {
            const localVar1222 = localVar1213['reduce']((localVar1223, localVar1224) => localVar1223 + +!!localVar1224['white'] + +!!localVar1224["black"], 0x0), localVar1225 = Array['from'](localVar1212["querySelectorAll"]("z7yx"))["find"](localVar1226 => localVar1226["classList"]["contains"]('active') || localVar1226['classList']['contains']('selected') || !!localVar1226["querySelector"](".active, .selected"))?.["textContent"]?.['trim']() || localVar1217, localVar1227 = localVar1213["map"](localVar1228 => localVar1228["black"] ? ''["concat"](localVar1228["moveNumber"], '.\x20')["concat"](localVar1228['white'], '\x20')["concat"](localVar1228["black"]) : ''["concat"](localVar1228["moveNumber"], '.\x20')['concat'](localVar1228['white']))["join"]('\x20'), localVar1229 = [];
            for (const localVar1230 of localVar1213)
                localVar1230['white'] && localVar1229["push"](localVar1230["white"]), localVar1230["black"] && localVar1229["push"](localVar1230["black"]);
            return { 'text': localVar1227 || (localVar1212['textContent'] ?? '')["replace"](/\s+/g, '\x20')["trim"](), 'notationCount': localVar1222, 'selectedMove': localVar1225, 'moves': localVar1229 };
        }
    }
    const localVar1231 = localVar1211["querySelector"](".tview2, .lstatement, .moves, rm6, l4x, .round__app__sidebar .moves, [class*=\"moves-container\"]") ?? document["querySelector"]('.round__app__sidebar,\x20.tview2,\x20.lstatement,\x20.moves,\x20rm6,\x20l4x');
    if (!localVar1231)
        return null;
    const localVar1232 = Array["from"](localVar1231["querySelectorAll"]("node, u8t, kwdb, m2, san, .move, .node, index-ply, [data-ply]"))["filter"](localVar1233 => {
        const localVar1234 = localVar1210;
        if (localVar1233["querySelector"]("node, u8t, kwdb, m2, san, .move"))
            return !0x1;
        const localVar1235 = (localVar1233["textContent"] ?? '')['trim']();
        return localVar1235 && !/^\d+\.?\.*$/["test"](localVar1235) && !/^[+-]\d/['test'](localVar1235) && !/^\d+:\d+$/["test"](localVar1235);
    });
    let localVar1236 = localVar1232["length"], localVar1237 = null;
    const localVar1238 = localVar1232['find'](localVar1239 => localVar1239["classList"]["contains"]("active") || localVar1239['classList']["contains"]('selected') || !!localVar1239["querySelector"]('.active,\x20.selected'));
    if (localVar1238 ? localVar1237 = localVar1238['textContent']?.["trim"]() || null : localVar1232["length"] > 0x0 && (localVar1237 = localVar1232[localVar1232["length"] - 0x1]["textContent"]?.["trim"]() || null), localVar1236 === 0x0) {
        const localVar1240 = (localVar1231["textContent"] ?? '')["replace"](/\s+/g, '\x20')["trim"]();
        if (localVar1240) {
            const localVar1241 = localVar1240["replace"](/\d+\.+/g, '\x20')['split'](/\s+/)["map"](localVar1242 => localVar1242['trim']())["filter"](localVar1243 => localVar1243 && !/^[+-]\d/["test"](localVar1243) && !/^\d+:\d+$/['test'](localVar1243) && !/^(1-0|0-1|1\/2-1\/2|½-½|\*)$/["test"](localVar1243) && /^[a-hKQRBNPOx1-8+#=\-!]{2,7}$/["test"](localVar1243));
            localVar1241["length"] > 0x0 && (localVar1236 = localVar1241["length"], localVar1237 = localVar1241[localVar1241['length'] - 0x1]);
        }
    }
    let localVar1244 = [];
    return localVar1236 > 0x0 && localVar1232['length'] > 0x0 && (localVar1244 = localVar1232["map"](localVar1245 => (localVar1245["textContent"] ?? '')["trim"]()['replace'](/^\d+\.+/, '')['trim']())['filter'](localVar1246 => localVar1246 && !/^[+-]\d/["test"](localVar1246) && !/^\d+:\d+$/['test'](localVar1246))), { 'text': (localVar1231['textContent'] ?? '')["replace"](/\s+/g, '\x20')["trim"](), 'notationCount': localVar1236, 'selectedMove': localVar1237, 'moves': localVar1244 };
}
function _t(localVar1247) {
    const localVar1248 = localVar0001, localVar1249 = localVar1247 ?? document, localVar1250 = localVar1249["querySelector"]("cg-board"), localVar1251 = localVar1250 ? Le(localVar1250) ?? "white" : 'white', localVar1252 = localVar1249["querySelector"](".round__app__top .user-link, .ruser-top .user-link, .round__app__top .ruser, .ruser.top"), localVar1253 = localVar1249["querySelector"](".round__app__bottom .user-link, .ruser-bottom .user-link, .round__app__bottom .ruser, .ruser.bottom");
    function localVar1254(localVar1255) {
        const localVar1256 = localVar1248;
        if (!localVar1255)
            return;
        const localVar1257 = ((localVar1255["querySelector"](".user-link") ?? localVar1255)["textContent"] ?? '')['trim']();
        if (!localVar1257 || localVar1257["toLowerCase"]()["includes"]('anonymous'))
            return;
        const localVar1258 = localVar1255["querySelector"]('.title,\x20.utitle')?.["textContent"]?.["trim"]() || void 0x0, localVar1259 = localVar1255["querySelector"](".rating, rating");
        let localVar1260;
        if (localVar1259) {
            const localVar1261 = localVar1259["textContent"]?.["match"](/\d{3,4}/);
            localVar1261 && (localVar1260 = parseInt(localVar1261[0x0], 0xa));
        }
        return { 'name': localVar1258 ? localVar1257['replace'](localVar1258, '')["trim"]() : localVar1257, 'rating': localVar1260, 'title': localVar1258 };
    }
    const localVar1262 = localVar1254(localVar1252), localVar1263 = localVar1254(localVar1253);
    return localVar1251 === 'black' ? { 'whitePlayer': localVar1262, 'blackPlayer': localVar1263 } : { 'whitePlayer': localVar1263, 'blackPlayer': localVar1262 };
}
function Or(localVar1264) { const localVar1265 = localVar0001, localVar1266 = localVar1264 ?? document, localVar1267 = localVar1266["querySelector"]("cg-board"), localVar1268 = localVar1267 ? Le(localVar1267) ?? 'white' : 'white', localVar1269 = localVar1266["querySelector"](".rclock-top, .rclock.top"), localVar1270 = localVar1266["querySelector"](".rclock-bottom, .rclock.bottom"), localVar1271 = localVar1269?.["textContent"]?.["trim"](), localVar1272 = localVar1270?.["textContent"]?.['trim'](); let localVar1273 = null; const localVar1274 = localVar1269?.["classList"]['contains']("running"), localVar1275 = localVar1270?.["classList"]["contains"]("running"); return localVar1274 ? localVar1273 = localVar1268 === "black" ? "white" : "black" : localVar1275 && (localVar1273 = localVar1268 === "black" ? "black" : "white"), localVar1268 === 'black' ? { 'whiteClock': localVar1271, 'blackClock': localVar1272, 'activeClock': localVar1273 } : { 'whiteClock': localVar1272, 'blackClock': localVar1271, 'activeClock': localVar1273 }; }
function Rt(localVar1276) {
    const localVar1277 = localVar0001;
    if (!localVar1276["board"]['isConnected'] || !wo(localVar1276["board"]))
        return !0x1;
    if ((localVar1276["history"]?.['notationCount'] ?? 0x0) > 0x0 || localVar1276['board']["querySelector"]("square.last-move, .last-move"))
        return !0x0;
    const localVar1278 = localVar1276["board"]['closest'](".round__app, .cg-wrap, main.round");
    if (localVar1278?.["classList"]['contains']('turn-white') || localVar1278?.['classList']['contains']("turn-black") || document["querySelector"]('.round__app.turn-white,\x20.round__app.turn-black,\x20.cg-wrap.turn-white,\x20.cg-wrap.turn-black') || document['querySelector']('.rclock.running,\x20.ruser.active,\x20.ruser.turn,\x20.ruser-top.running,\x20.ruser-bottom.running'))
        return !0x0;
    if (typeof document < 'u') {
        const localVar1279 = (document["title"] ?? '')["toLowerCase"]();
        if (localVar1279["includes"]('your\x20turn') || localVar1279["includes"]("waiting for opponent"))
            return !0x0;
    }
    return !!document["querySelector"](".fbt.resign, .fbt.abort, button.resign, button.abort, [data-icon=\"\"], [data-icon=\"\"]");
}
function ce(localVar1280) {
    const localVar1281 = localVar0001, localVar1282 = localVar1280?.["board"]['closest']('.round__app,\x20main.round') ?? document, localVar1283 = localVar1282["querySelector"]('.status,\x20.result,\x20.game__meta__infos\x20.result,\x20.game-result');
    if (localVar1283 && bo(localVar1283)) {
        const localVar1284 = (localVar1283["textContent"] ?? '')['trim']()["toLowerCase"]();
        if (localVar1284["includes"]("checkmate") || localVar1284["includes"]("stalemate") || localVar1284["includes"]("resigned") || localVar1284["includes"]("time out") || localVar1284['includes']('draw') || localVar1284["includes"]('aborted') || localVar1284["includes"]("cheat detected") || /^(1-0|0-1|½-½|1\/2-1\/2)$/['test'](localVar1284['replace'](/\s+/g, '')))
            return !0x0;
    }
    const localVar1285 = localVar1282["querySelectorAll"](".result, .status, .game__meta__infos");
    for (const localVar1286 of localVar1285) {
        const localVar1287 = (localVar1286["textContent"] ?? '')["replace"](/\s+/g, '');
        if (/^(1-0|0-1|½-½|1\/2-1\/2)$/["test"](localVar1287))
            return !0x0;
    }
    return !0x1;
}
function yo(localVar1288) {
    const localVar1289 = localVar0001, localVar1290 = localVar1288?.["board"] ?? Se();
    if (!localVar1290?.["isConnected"])
        return null;
    const localVar1291 = localVar1288 ?? It(localVar1290);
    if (!localVar1291 || !Rt(localVar1291) || ce(localVar1291))
        return null;
    const localVar1292 = localVar1291["board"]['closest'](".round__app, main.round"), localVar1293 = localVar1291['board']['closest']('.cg-wrap');
    if (localVar1292?.['classList']["contains"]("turn-white") || localVar1293?.['classList']['contains']("turn-white") || document["querySelector"](".round__app.turn-white, .cg-wrap.turn-white"))
        return 'white';
    if (localVar1292?.['classList']["contains"]("turn-black") || localVar1293?.["classList"]["contains"]("turn-black") || document["querySelector"](".round__app.turn-black, .cg-wrap.turn-black"))
        return 'black';
    const { activeClock: localVar1294 } = Or(localVar1292 ?? document);
    if (localVar1294)
        return localVar1294;
    const localVar1295 = Le(localVar1291["board"]) ?? "white", localVar1296 = !!(localVar1292 ?? document)["querySelector"](".round__app__top .ruser.active, .round__app__top .ruser.turn, .ruser-top.running, .ruser-top.active, .round__app__top.active"), localVar1297 = !!(localVar1292 ?? document)["querySelector"]('.round__app__bottom\x20.ruser.active,\x20.round__app__bottom\x20.ruser.turn,\x20.ruser-bottom.running,\x20.ruser-bottom.active,\x20.round__app__bottom.active');
    if (localVar1296 && !localVar1297)
        return localVar1295 === "black" ? "white" : "black";
    if (localVar1297 && !localVar1296)
        return localVar1295 === "black" ? 'black' : 'white';
    if (typeof document < 'u') {
        const localVar1298 = (document["title"] ?? '')['toLowerCase'](), localVar1299 = xe(localVar1291["board"]);
        if (localVar1298["includes"]('your\x20turn'))
            return localVar1299 === "White" ? "white" : "black";
        if (localVar1298["includes"]("waiting for opponent"))
            return localVar1299 === "White" ? "black" : "white";
    }
    return (localVar1291['history']?.["notationCount"] ?? 0x0) % 0x2 === 0x0 ? "white" : "black";
}
function st(localVar1300, localVar1301 = "White") {
    const localVar1302 = localVar0001;
    if (!ce(localVar1300))
        return;
    const localVar1303 = ((localVar1300?.['board']["closest"](".round__app, main.round") ?? document)['querySelector'](".status, .result")?.['textContent'] ?? '')["toLowerCase"]()["trim"]();
    if (localVar1303["includes"]('draw') || localVar1303["includes"]("stalemate") || localVar1303["includes"]('½-½') || localVar1303["includes"]('1/2-1/2') || localVar1303["includes"]("aborted"))
        return "draw";
    if (localVar1303["includes"]("white is victorious") || localVar1303['includes']("white won"))
        return localVar1301 === "White" ? 'win' : "loss";
    if (localVar1303["includes"]("black is victorious") || localVar1303["includes"]('black\x20won'))
        return localVar1301 === "Black" ? "win" : "loss";
    if (localVar1303["includes"]('checkmate') || localVar1303['includes']("resigned") || localVar1303["includes"]("time out")) {
        if (localVar1303['includes']("white resigned") || localVar1303['includes']("white left"))
            return localVar1301 === "White" ? "loss" : 'win';
        if (localVar1303['includes']('black\x20resigned') || localVar1303['includes']("black left"))
            return localVar1301 === 'Black' ? "loss" : "win";
    }
    const localVar1304 = localVar1303['replace'](/\s+/g, '');
    if (localVar1304['includes']("1-0"))
        return localVar1301 === 'White' ? "win" : "loss";
    if (localVar1304["includes"]("0-1"))
        return localVar1301 === "Black" ? "win" : "loss";
}
function It(localVar1305) {
    const localVar1306 = localVar0001, localVar1307 = localVar1305 === void 0x0 ? Se() : localVar1305;
    if (!localVar1307?.['isConnected'])
        return null;
    const localVar1308 = Nr(localVar1307);
    return { 'board': localVar1307, 'pieces': localVar1308, 'positionSignature': wt(localVar1308), 'history': zr(localVar1307), 'observedAt': Date["now"]() };
}
function xo(localVar1309) { const localVar1310 = localVar0001, localVar1311 = Et() ?? (typeof location < 'u' ? location['pathname'] : '/'), localVar1312 = _t(localVar1309["board"]["closest"](".round__app") ?? document); return ''["concat"](localVar1311, '|')['concat'](localVar1312["whitePlayer"]?.['name'] ?? '', '|')["concat"](localVar1312['blackPlayer']?.['name'] ?? ''); }
function Dr(localVar1313, localVar1314 = 0x0) {
    const localVar1315 = localVar0001, localVar1316 = typeof location < 'u' ? location["pathname"] : '/', localVar1317 = Et(localVar1316) ?? localVar1316, localVar1318 = Pt(localVar1313);
    if (!localVar1318["eligible"] && !ce())
        return { 'status': "waiting", 'sessionId': localVar1317, 'playerColor': "White", 'activeTurn': 'White', 'fen': "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", 'moveCount': 0x0, 'positionRevision': localVar1314 };
    const localVar1319 = localVar1318['board'] ?? (localVar1313 === void 0x0 ? Se() : localVar1313);
    if (!localVar1319?.["isConnected"])
        return { 'status': 'waiting', 'sessionId': localVar1317, 'playerColor': "White", 'activeTurn': 'White', 'fen': 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR\x20w\x20KQkq\x20-\x200\x201', 'moveCount': 0x0, 'positionRevision': localVar1314 };
    const localVar1320 = It(localVar1319);
    if (!localVar1320)
        return { 'status': "waiting", 'sessionId': localVar1317, 'playerColor': "White", 'activeTurn': "White", 'fen': "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", 'moveCount': 0x0, 'positionRevision': localVar1314 };
    const localVar1321 = xe(localVar1319), localVar1322 = yo(localVar1320) === 'black' ? 'Black' : "White", localVar1323 = localVar1320["history"]?.["notationCount"] ?? 0x0, localVar1324 = yt(localVar1320, localVar1321, localVar1322), localVar1325 = xo(localVar1320), localVar1326 = ce(localVar1320), localVar1327 = Rt(localVar1320), localVar1328 = _t(localVar1320["board"]["closest"](".round__app") ?? document);
    let localVar1329 = "waiting", localVar1330;
    return localVar1326 ? (localVar1329 = "ended", localVar1330 = st(localVar1320, localVar1321)) : localVar1327 && localVar1318["eligible"] ? localVar1329 = "active" : localVar1329 = 'waiting', { 'status': localVar1329, 'sessionId': localVar1325, 'playerColor': localVar1321, 'activeTurn': localVar1322, 'fen': localVar1324, 'moveCount': localVar1323, 'positionRevision': localVar1314, 'outcome': localVar1330, 'whitePlayer': localVar1328["whitePlayer"]?.['name'], 'blackPlayer': localVar1328["blackPlayer"]?.['name'], 'moveHistory': localVar1320["history"]?.['moves'] ?? [] };
}
var ko = { 'status': "waiting", 'sessionId': typeof location < 'u' ? location['pathname'] : '/play', 'playerColor': "White", 'activeTurn': "White", 'fen': "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", 'moveCount': 0x0, 'positionRevision': 0x0 }, W = { ...ko }, ct = new Set();
function ke() { return W; }
function qr(localVar1331) { const localVar1332 = localVar0001; return ct["add"](localVar1331), () => { const localVar1333 = localVar1332; ct["delete"](localVar1331); }; }
function $r(localVar1334, localVar1335) { const localVar1336 = localVar0001; return localVar1334["status"] === localVar1335["status"] && localVar1334["sessionId"] === localVar1335["sessionId"] && localVar1334['playerColor'] === localVar1335["playerColor"] && localVar1334['activeTurn'] === localVar1335["activeTurn"] && localVar1334["fen"] === localVar1335["fen"] && localVar1334["moveCount"] === localVar1335['moveCount'] && (localVar1334["moveHistory"]?.["length"] ?? 0x0) === (localVar1335["moveHistory"]?.["length"] ?? 0x0) && localVar1334["positionRevision"] === localVar1335['positionRevision'] && localVar1334['outcome'] === localVar1335['outcome'] && localVar1334["whitePlayer"] === localVar1335["whitePlayer"] && localVar1334['blackPlayer'] === localVar1335["blackPlayer"]; }
function te(localVar1337) {
    const localVar1338 = localVar0001, localVar1339 = typeof localVar1337 == "function" ? localVar1337(W) : localVar1337;
    if (!$r(W, localVar1339)) {
        W = localVar1339;
        for (const localVar1340 of [...ct])
            localVar1340(W);
    }
}
function Ue(localVar1341) {
    const localVar1342 = localVar0001, localVar1343 = typeof document < 'u' && !!(localVar1341 ?? document['querySelector']("chess-board, wc-chess-board, .board, cg-board, #board-single, #board-layout-main, .round__app"));
    if (!localVar1343 && W["status"] === "active")
        return W;
    const localVar1344 = typeof window < 'u' && window['location']["hostname"]["includes"]("lichess.org") ? Dr(localVar1341, W["positionRevision"] + 0x1) : Mr(localVar1341, W["positionRevision"] + 0x1);
    return !localVar1343 && localVar1344['status'] === "waiting" && W["status"] !== "waiting" ? W : localVar1344["fen"] !== W["fen"] || localVar1344["status"] !== W["status"] || localVar1344['activeTurn'] !== W["activeTurn"] || localVar1344["sessionId"] !== W["sessionId"] || localVar1344['outcome'] !== W["outcome"] || localVar1344["moveCount"] !== W["moveCount"] || (localVar1344["moveHistory"]?.["length"] ?? 0x0) !== (W["moveHistory"]?.["length"] ?? 0x0) ? (te(localVar1344), localVar1344) : W;
}
function Co(localVar1345 = !0x1) { const localVar1346 = localVar0001; te({ ...ko, 'positionRevision': localVar1345 ? 0x0 : W["positionRevision"] + 0x1 }); }
var Ke = localVar0014(), He = localVar0015(), D = localVar0012(), Fr = "abcdefgh", Ur = { 'green': "#22c55e", 'blue': "#3b82f6", 'orange': "#f59e0b", 'red': "#cd0e2b" };
function Wr(localVar1347) { return Ur[localVar1347] || localVar1347 || '#22c55e'; }
function lt(localVar1348) { const localVar1349 = localVar0001; return typeof localVar1348 == "string" && /^[a-h][1-8]$/["test"](localVar1348); }
function So(localVar1350, localVar1351, localVar1352) {
    const localVar1353 = localVar0001;
    if (!lt(localVar1350))
        return null;
    const localVar1354 = Fr["indexOf"](localVar1350[0x0]), localVar1355 = Number(localVar1350[0x1]) - 0x1, localVar1356 = localVar1351 / 0x8, localVar1357 = localVar1352 ? 0x7 - localVar1354 : localVar1354, localVar1358 = localVar1352 ? localVar1355 : 0x7 - localVar1355;
    return { 'x': (localVar1357 + 0.5) * localVar1356, 'y': (localVar1358 + 0.5) * localVar1356 };
}
var Gt = new Map();
function Ie(localVar1359, localVar1360, localVar1361 = 0x2bc, localVar1362 = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif") {
    const localVar1363 = localVar0001;
    if (!localVar1359)
        return 0x0;
    const localVar1364 = ''["concat"](localVar1359, ':')["concat"](localVar1360, ':')["concat"](localVar1361, ':')["concat"](localVar1362), localVar1365 = Gt["get"](localVar1364);
    if (localVar1365 !== void 0x0)
        return localVar1365;
    let localVar1366 = 0x0;
    if (typeof document < 'u')
        try {
            let localVar1367 = Ie["_canvas"];
            localVar1367 || (localVar1367 = document["createElement"]('canvas'), Ie["_canvas"] = localVar1367);
            const localVar1368 = localVar1367["getContext"]('2d');
            localVar1368 && (localVar1368["font"] = ''['concat'](localVar1361, '\x20')["concat"](localVar1360, "px ")['concat'](localVar1362), localVar1366 = localVar1368["measureText"](localVar1359)["width"]);
        }
        catch { }
    if (localVar1366 === 0x0) {
        let localVar1369 = 0x0;
        for (let localVar1370 = 0x0; localVar1370 < localVar1359['length']; localVar1370++) {
            const localVar1371 = localVar1359[localVar1370];
            'ijl1I!|:;.,\x27'["includes"](localVar1371) ? localVar1369 += 0.32 : "frt-()[] "["includes"](localVar1371) ? localVar1369 += 0.44 : "mwMW@%"["includes"](localVar1371) ? localVar1369 += 0.88 : localVar1371 >= 'A' && localVar1371 <= 'Z' ? localVar1369 += 0.68 : localVar1369 += 0.58;
        }
        localVar1366 = localVar1369 * localVar1360;
    }
    const localVar1372 = Math["ceil"](localVar1366 + 0x1);
    return Gt["set"](localVar1364, localVar1372), localVar1372;
}
function Vr(localVar1373, localVar1374, localVar1375, localVar1376) {
    const localVar1377 = localVar0001, localVar1378 = So(localVar1374, localVar1375, localVar1376);
    if (!localVar1378)
        return null;
    const localVar1379 = localVar1375 / 0x8, localVar1380 = localVar1373["text"] ? String(localVar1373["text"])['trim']() : '';
    if (!localVar1380)
        return null;
    const localVar1381 = /^\d{1,2}$/["test"](localVar1380);
    let localVar1382, localVar1383, localVar1384, localVar1385, localVar1386 = localVar1380;
    if (localVar1381) {
        localVar1382 = Math["max"](0x9, localVar1379 * 0.17);
        const localVar1387 = Ie(localVar1386, localVar1382, 0x320), localVar1388 = Math['max'](localVar1379 * 0.28, localVar1387 + localVar1379 * 0.11);
        localVar1383 = localVar1388, localVar1384 = localVar1388, localVar1385 = localVar1388 / 0x2;
    }
    else {
        localVar1382 = Math["max"](8.5, localVar1379 * 0.13);
        const localVar1389 = Math["max"](0x6, localVar1379 * 0.085);
        localVar1384 = Math["max"](0xf, localVar1379 * 0.21), localVar1385 = Math["min"](localVar1384 / 0x2, 0x5);
        const localVar1390 = localVar1379 * 1.65;
        let localVar1391 = Ie(localVar1386, localVar1382, 0x2bc);
        if (localVar1391 + localVar1389 * 0x2 > localVar1390) {
            for (; localVar1386["length"] > 0x2 && localVar1391 + localVar1389 * 0x2 > localVar1390;)
                localVar1386 = localVar1386["slice"](0x0, -0x1), localVar1391 = Ie(localVar1386 + "...", localVar1382, 0x2bc);
            localVar1386 = localVar1386 + "...";
        }
        localVar1383 = Math["min"](localVar1390, Math['max'](localVar1379 * 0.35, localVar1391 + localVar1389 * 0x2));
    }
    const localVar1392 = localVar1378['x'] + localVar1379 * 0.27, localVar1393 = localVar1378['y'] - localVar1379 * 0.27, localVar1394 = Math["max"](0x3, localVar1379 * 0.04), localVar1395 = localVar1394 + localVar1383 / 0x2, localVar1396 = localVar1375 - localVar1394 - localVar1383 / 0x2, localVar1397 = localVar1394 + localVar1384 / 0x2, localVar1398 = localVar1375 - localVar1394 - localVar1384 / 0x2;
    return { 'x': Math['max'](localVar1395, Math["min"](localVar1396, localVar1392)), 'y': Math["max"](localVar1397, Math["min"](localVar1398, localVar1393)), 'width': localVar1383, 'height': localVar1384, 'rx': localVar1385, 'fontSize': localVar1382, 'displayText': localVar1386, 'isNumeric': localVar1381 };
}
function Gr(localVar1399, localVar1400, localVar1401) {
    const localVar1402 = localVar0001;
    if (localVar1399['from'] === localVar1399['to'])
        return null;
    const localVar1403 = [localVar1399['from'], ...localVar1399['via'] ?? [], localVar1399['to']], localVar1404 = localVar1403['filter']((localVar1405, localVar1406) => localVar1406 === 0x0 || localVar1405 !== localVar1403[localVar1406 - 0x1]), localVar1407 = [];
    for (const localVar1408 of localVar1404) {
        const localVar1409 = So(localVar1408, localVar1400, localVar1401);
        if (!localVar1409)
            return null;
        localVar1407["push"](localVar1409);
    }
    if (localVar1407['length'] < 0x2)
        return null;
    const localVar1410 = localVar1400 / 0x8, localVar1411 = Math["max"](4.5, localVar1410 * 0.175), localVar1412 = localVar1399['strokeWidth'] !== void 0x0 ? Math["max"](0x3, localVar1399["strokeWidth"] / 0x8 * localVar1411) : localVar1411, localVar1413 = localVar1407["length"] - 0x1, localVar1414 = localVar1407[localVar1413 - 0x1], localVar1415 = localVar1407[localVar1413], localVar1416 = localVar1415['x'] - localVar1414['x'], localVar1417 = localVar1415['y'] - localVar1414['y'], localVar1418 = Math["hypot"](localVar1416, localVar1417);
    if (localVar1418 < 0x1)
        return null;
    const localVar1419 = localVar1416 / localVar1418, localVar1420 = localVar1417 / localVar1418, localVar1421 = -localVar1420, localVar1422 = localVar1419, localVar1423 = Math['max'](0xa, Math["min"](localVar1410 * 0.38, localVar1418 * 0.6)), localVar1424 = Math["max"](localVar1412 * 2.1, localVar1410 * 0.4), localVar1425 = Math["min"](localVar1410 * 0.13, localVar1418 * 0.2), localVar1426 = localVar1415['x'] - localVar1419 * localVar1425, localVar1427 = localVar1415['y'] - localVar1420 * localVar1425, localVar1428 = localVar1426 - localVar1419 * localVar1423, localVar1429 = localVar1427 - localVar1420 * localVar1423, localVar1430 = localVar1428 + localVar1421 * (localVar1424 / 0x2), localVar1431 = localVar1429 + localVar1422 * (localVar1424 / 0x2), localVar1432 = localVar1428 - localVar1421 * (localVar1424 / 0x2), localVar1433 = localVar1429 - localVar1422 * (localVar1424 / 0x2), localVar1434 = localVar1428 + localVar1419 * (localVar1423 * 0.22), localVar1435 = localVar1429 + localVar1420 * (localVar1423 * 0.22), localVar1436 = 'M\x20'["concat"](localVar1426["toFixed"](0x2), '\x20')["concat"](localVar1427["toFixed"](0x2), " L ")["concat"](localVar1430['toFixed'](0x2), '\x20')['concat'](localVar1431["toFixed"](0x2), " L ")['concat'](localVar1434["toFixed"](0x2), '\x20')["concat"](localVar1435["toFixed"](0x2), " L ")["concat"](localVar1432["toFixed"](0x2), '\x20')["concat"](localVar1433["toFixed"](0x2), '\x20Z'), localVar1437 = localVar1434 + localVar1419 * 2.5, localVar1438 = localVar1435 + localVar1420 * 2.5, localVar1439 = localVar1407['slice'](0x0, -0x1);
    localVar1439["push"]({ 'x': localVar1437, 'y': localVar1438 });
    const localVar1440 = localVar1439["map"]((localVar1441, localVar1442) => ''["concat"](localVar1442 === 0x0 ? 'M' : 'L', '\x20')["concat"](localVar1441['x']["toFixed"](0x2), '\x20')["concat"](localVar1441['y']["toFixed"](0x2)))["join"]('\x20'), localVar1443 = localVar1399['opacity'] ?? (localVar1399["color"] === "red" ? 0.65 : 0.85);
    return { 'shaftPath': localVar1440, 'headPath': localVar1436, 'headTip': { 'x': localVar1426, 'y': localVar1427 }, 'strokeWidth': localVar1412, 'color': Wr(localVar1399["color"]), 'opacity': localVar1443, 'from': localVar1399["from"], 'to': localVar1399['to'] };
}
function jr(localVar1444) { const localVar1445 = localVar0001, localVar1446 = (0x0, He['c'])(0x16), { geometry: localVar1447, filterId: localVar1448 } = localVar1444, { shaftPath: localVar1449, headPath: localVar1450, headTip: localVar1451, strokeWidth: localVar1452, color: localVar1453, opacity: localVar1454 } = localVar1447, localVar1455 = localVar1448 ? 'url(#'["concat"](localVar1448, ')') : void 0x0; let localVar1456; localVar1446[0x0] === Symbol["for"]("react.memo_cache_sentinel") ? (localVar1456 = { 'pointerEvents': "none" }, localVar1446[0x0] = localVar1456) : localVar1456 = localVar1446[0x0]; let localVar1457, localVar1458; localVar1446[0x1] === Symbol["for"]("react.memo_cache_sentinel") ? (localVar1457 = { 'pathLength': 0x0, 'opacity': 0x0 }, localVar1458 = { 'pathLength': 0x1, 'opacity': 0x1 }, localVar1446[0x1] = localVar1457, localVar1446[0x2] = localVar1458) : (localVar1457 = localVar1446[0x1], localVar1458 = localVar1446[0x2]); let localVar1459; localVar1446[0x3] === Symbol["for"]("react.memo_cache_sentinel") ? (localVar1459 = { 'duration': 0.22, 'ease': [0.16, 0x1, 0.3, 0x1] }, localVar1446[0x3] = localVar1459) : localVar1459 = localVar1446[0x3]; let localVar1460; localVar1446[0x4] !== localVar1453 || localVar1446[0x5] !== localVar1449 || localVar1446[0x6] !== localVar1452 ? (localVar1460 = (0x0, D["jsx"])(localVar0013['path'], { 'd': localVar1449, 'stroke': localVar1453, 'strokeWidth': localVar1452, 'strokeLinecap': "round", 'strokeLinejoin': "round", 'fill': 'none', 'initial': localVar1457, 'animate': localVar1458, 'transition': localVar1459 }), localVar1446[0x4] = localVar1453, localVar1446[0x5] = localVar1449, localVar1446[0x6] = localVar1452, localVar1446[0x7] = localVar1460) : localVar1460 = localVar1446[0x7]; let localVar1461, localVar1462, localVar1463; localVar1446[0x8] === Symbol['for']("react.memo_cache_sentinel") ? (localVar1461 = { 'opacity': 0x0, 'scale': 0.7 }, localVar1462 = { 'opacity': 0x1, 'scale': 0x1 }, localVar1463 = { 'duration': 0.18, 'delay': 0.06, 'ease': "easeOut" }, localVar1446[0x8] = localVar1461, localVar1446[0x9] = localVar1462, localVar1446[0xa] = localVar1463) : (localVar1461 = localVar1446[0x8], localVar1462 = localVar1446[0x9], localVar1463 = localVar1446[0xa]); const localVar1464 = ''['concat'](localVar1451['x'], "px ")["concat"](localVar1451['y'], 'px'); let localVar1465; localVar1446[0xb] !== localVar1464 ? (localVar1465 = { 'transformOrigin': localVar1464 }, localVar1446[0xb] = localVar1464, localVar1446[0xc] = localVar1465) : localVar1465 = localVar1446[0xc]; let localVar1466; localVar1446[0xd] !== localVar1453 || localVar1446[0xe] !== localVar1450 || localVar1446[0xf] !== localVar1465 ? (localVar1466 = (0x0, D["jsx"])(localVar0013["path"], { 'd': localVar1450, 'fill': localVar1453, 'stroke': localVar1453, 'strokeWidth': 0x1, 'strokeLinejoin': 'round', 'initial': localVar1461, 'animate': localVar1462, 'transition': localVar1463, 'style': localVar1465 }), localVar1446[0xd] = localVar1453, localVar1446[0xe] = localVar1450, localVar1446[0xf] = localVar1465, localVar1446[0x10] = localVar1466) : localVar1466 = localVar1446[0x10]; let localVar1467; return localVar1446[0x11] !== localVar1454 || localVar1446[0x12] !== localVar1455 || localVar1446[0x13] !== localVar1466 || localVar1446[0x14] !== localVar1460 ? (localVar1467 = (0x0, D['jsxs'])('g', { 'opacity': localVar1454, 'filter': localVar1455, 'style': localVar1456, 'children': [localVar1460, localVar1466] }), localVar1446[0x11] = localVar1454, localVar1446[0x12] = localVar1455, localVar1446[0x13] = localVar1466, localVar1446[0x14] = localVar1460, localVar1446[0x15] = localVar1467) : localVar1467 = localVar1446[0x15], localVar1467; }
function Kr(localVar1468) { const localVar1469 = localVar0001, localVar1470 = (0x0, He['c'])(0x1b), { layout: localVar1471, badge: localVar1472, filterId: localVar1473 } = localVar1468, { x: localVar1474, y: localVar1475, width: localVar1476, height: localVar1477, rx: localVar1478, fontSize: localVar1479, displayText: localVar1480, isNumeric: localVar1481 } = localVar1471, localVar1482 = localVar1472["background"] ?? (localVar1481 ? '#0f172a' : 'rgba(213,\x20164,\x20125,\x200.95)'), localVar1483 = localVar1472['color'] ?? "#ffffff", localVar1484 = localVar1481 ? "rgba(255, 255, 255, 0.45)" : 'rgba(255,\x20255,\x20255,\x200.25)', localVar1485 = localVar1481 ? 1.5 : 0x1; let localVar1486, localVar1487, localVar1488; localVar1470[0x0] === Symbol["for"]("react.memo_cache_sentinel") ? (localVar1486 = { 'opacity': 0x0, 'scale': 0.75 }, localVar1487 = { 'opacity': 0x1, 'scale': 0x1 }, localVar1488 = { 'duration': 0.18, 'delay': 0.08, 'ease': "easeOut" }, localVar1470[0x0] = localVar1486, localVar1470[0x1] = localVar1487, localVar1470[0x2] = localVar1488) : (localVar1486 = localVar1470[0x0], localVar1487 = localVar1470[0x1], localVar1488 = localVar1470[0x2]); const localVar1489 = ''["concat"](localVar1474, "px ")["concat"](localVar1475, 'px'); let localVar1490; localVar1470[0x3] !== localVar1489 ? (localVar1490 = { 'transformOrigin': localVar1489, 'pointerEvents': 'none' }, localVar1470[0x3] = localVar1489, localVar1470[0x4] = localVar1490) : localVar1490 = localVar1470[0x4]; const localVar1491 = localVar1473 ? "url(#"["concat"](localVar1473, ')') : void 0x0, localVar1492 = localVar1474 - localVar1476 / 0x2, localVar1493 = localVar1475 - localVar1477 / 0x2; let localVar1494; localVar1470[0x5] !== localVar1482 || localVar1470[0x6] !== localVar1477 || localVar1470[0x7] !== localVar1478 || localVar1470[0x8] !== localVar1484 || localVar1470[0x9] !== localVar1485 || localVar1470[0xa] !== localVar1492 || localVar1470[0xb] !== localVar1493 || localVar1470[0xc] !== localVar1476 ? (localVar1494 = (0x0, D["jsx"])('rect', { 'x': localVar1492, 'y': localVar1493, 'width': localVar1476, 'height': localVar1477, 'rx': localVar1478, 'fill': localVar1482, 'stroke': localVar1484, 'strokeWidth': localVar1485 }), localVar1470[0x5] = localVar1482, localVar1470[0x6] = localVar1477, localVar1470[0x7] = localVar1478, localVar1470[0x8] = localVar1484, localVar1470[0x9] = localVar1485, localVar1470[0xa] = localVar1492, localVar1470[0xb] = localVar1493, localVar1470[0xc] = localVar1476, localVar1470[0xd] = localVar1494) : localVar1494 = localVar1470[0xd]; const localVar1495 = localVar1481 ? 0x320 : 0x2bc, localVar1496 = localVar1481 ? '0' : "0.04em"; let localVar1497; localVar1470[0xe] !== localVar1480 || localVar1470[0xf] !== localVar1479 || localVar1470[0x10] !== localVar1495 || localVar1470[0x11] !== localVar1496 || localVar1470[0x12] !== localVar1483 || localVar1470[0x13] !== localVar1474 || localVar1470[0x14] !== localVar1475 ? (localVar1497 = (0x0, D["jsx"])("text", { 'x': localVar1474, 'y': localVar1475, 'textAnchor': "middle", 'dominantBaseline': 'central', 'fontSize': localVar1479, 'fontWeight': localVar1495, 'fontFamily': "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", 'letterSpacing': localVar1496, 'fill': localVar1483, 'textRendering': 'geometricPrecision', 'children': localVar1480 }), localVar1470[0xe] = localVar1480, localVar1470[0xf] = localVar1479, localVar1470[0x10] = localVar1495, localVar1470[0x11] = localVar1496, localVar1470[0x12] = localVar1483, localVar1470[0x13] = localVar1474, localVar1470[0x14] = localVar1475, localVar1470[0x15] = localVar1497) : localVar1497 = localVar1470[0x15]; let localVar1498; return localVar1470[0x16] !== localVar1497 || localVar1470[0x17] !== localVar1490 || localVar1470[0x18] !== localVar1491 || localVar1470[0x19] !== localVar1494 ? (localVar1498 = (0x0, D["jsxs"])(localVar0013['g'], { 'initial': localVar1486, 'animate': localVar1487, 'transition': localVar1488, 'style': localVar1490, 'filter': localVar1491, 'children': [localVar1494, localVar1497] }), localVar1470[0x16] = localVar1497, localVar1470[0x17] = localVar1490, localVar1470[0x18] = localVar1491, localVar1470[0x19] = localVar1494, localVar1470[0x1a] = localVar1498) : localVar1498 = localVar1470[0x1a], localVar1498; }
function jt(localVar1499, localVar1500 = 0x6) {
    const localVar1501 = localVar0001;
    if (!localVar1499 || !Array["isArray"](localVar1499) || localVar1499["length"] === 0x0)
        return [];
    const localVar1502 = [], localVar1503 = Math["min"](localVar1499["length"], localVar1500);
    for (let localVar1504 = 0x0; localVar1504 < localVar1503; localVar1504++) {
        const localVar1505 = localVar1499[localVar1504];
        if (!localVar1505 || localVar1505['length'] < 0x4)
            continue;
        const localVar1506 = localVar1505['slice'](0x0, 0x2), localVar1507 = localVar1505['slice'](0x2, 0x4);
        if (!lt(localVar1506) || !lt(localVar1507))
            continue;
        const localVar1508 = localVar1502["length"], localVar1509 = Math["max"](0.4, Number((0.9 - localVar1508 * 0.1)["toFixed"](0x2))), localVar1510 = localVar1508 + 0x1;
        localVar1502['push']({ 'from': localVar1506, 'to': localVar1507, 'color': "#000000", 'opacity': localVar1509, 'strokeWidth': Math['max'](0x5, 0x8 - localVar1504 * 0.5), 'badge': { 'text': String(localVar1510), 'color': "#ffffff", 'background': '#000000', 'square': localVar1507 } });
    }
    return localVar1502;
}
function Eo(localVar1511) {
    const localVar1512 = localVar0001, localVar1513 = (0x0, He['c'])(0x28), { boardSize: localVar1514, arrows: localVar1515, showBookBadges: localVar1516, flipped: localVar1517, enableShadow: localVar1518, style: localVar1519, className: localVar1520 } = localVar1511;
    let localVar1521;
    localVar1513[0x0] !== localVar1515 ? (localVar1521 = localVar1515 === void 0x0 ? [] : localVar1515, localVar1513[0x0] = localVar1515, localVar1513[0x1] = localVar1521) : localVar1521 = localVar1513[0x1];
    const localVar1522 = localVar1521, localVar1523 = localVar1516 === void 0x0 ? !0x0 : localVar1516, localVar1524 = localVar1517 === void 0x0 ? !0x1 : localVar1517, localVar1525 = localVar1518 === void 0x0 ? !0x0 : localVar1518, localVar1526 = (0x0, A['useId'])();
    let localVar1527;
    if (localVar1513[0x2] !== localVar1526) {
        let localVar1528;
        localVar1513[0x4] === Symbol["for"]("react.memo_cache_sentinel") ? (localVar1528 = /[^a-zA-Z0-9_-]/g, localVar1513[0x4] = localVar1528) : localVar1528 = localVar1513[0x4], localVar1527 = localVar1526["replace"](localVar1528, ''), localVar1513[0x2] = localVar1526, localVar1513[0x3] = localVar1527;
    }
    else
        localVar1527 = localVar1513[0x3];
    const localVar1529 = localVar1525 ? "chessassist-shadow-"["concat"](localVar1527) : void 0x0;
    let localVar1530;
    localVar1531: {
        if (!Number["isFinite"](localVar1514) || localVar1514 <= 0x0 || !localVar1522 || localVar1522["length"] === 0x0) {
            let localVar1532;
            localVar1513[0x5] === Symbol["for"]("react.memo_cache_sentinel") ? (localVar1532 = { 'arrowGeometries': [], 'badgeItems': [] }, localVar1513[0x5] = localVar1532) : localVar1532 = localVar1513[0x5], localVar1530 = localVar1532;
            break localVar1531;
        }
        let localVar1533;
        if (localVar1513[0x6] !== localVar1522 || localVar1513[0x7] !== localVar1514 || localVar1513[0x8] !== localVar1524 || localVar1513[0x9] !== localVar1523) {
            const localVar1534 = [], localVar1535 = [];
            localVar1522["forEach"]((localVar1536, localVar1537) => {
                const localVar1538 = localVar1512, localVar1539 = Gr(localVar1536, localVar1514, localVar1524);
                localVar1539 && localVar1534['push'](localVar1539);
                const localVar1540 = localVar1536["badge"] ?? (localVar1523 ? { 'text': "BOOK", 'square': localVar1536["from"] } : void 0x0);
                if (localVar1540 && localVar1540['text']) {
                    const localVar1541 = localVar1540["square"] ?? localVar1536['to'], localVar1542 = Vr(localVar1540, localVar1541, localVar1514, localVar1524);
                    localVar1542 && localVar1535['push']({ 'badge': localVar1540, 'square': localVar1541, 'layout': localVar1542, 'key': "badge-"['concat'](localVar1536['from'], '-')["concat"](localVar1536['to'], '-')["concat"](localVar1537) });
                }
            }), localVar1534['sort'](Hr), localVar1533 = { 'arrowGeometries': localVar1534, 'badgeItems': localVar1535 }, localVar1513[0x6] = localVar1522, localVar1513[0x7] = localVar1514, localVar1513[0x8] = localVar1524, localVar1513[0x9] = localVar1523, localVar1513[0xa] = localVar1533;
        }
        else
            localVar1533 = localVar1513[0xa];
        localVar1530 = localVar1533;
    }
    const { arrowGeometries: localVar1543, badgeItems: localVar1544 } = localVar1530;
    if (!Number["isFinite"](localVar1514) || localVar1514 <= 0x0)
        return null;
    const localVar1545 = '0\x200\x20'["concat"](localVar1514, '\x20')["concat"](localVar1514);
    let localVar1546;
    localVar1513[0xb] !== localVar1519 ? (localVar1546 = { 'position': "absolute", 'inset': 0x0, 'display': 'block', 'overflow': 'visible', 'pointerEvents': "none", ...localVar1519 }, localVar1513[0xb] = localVar1519, localVar1513[0xc] = localVar1546) : localVar1546 = localVar1513[0xc];
    let localVar1547;
    localVar1513[0xd] !== localVar1525 || localVar1513[0xe] !== localVar1529 ? (localVar1547 = localVar1525 && (0x0, D["jsx"])('filter', { 'id': localVar1529, 'x': "-20%", 'y': '-20%', 'width': "140%", 'height': "140%", 'children': (0x0, D["jsx"])('feDropShadow', { 'dx': '0', 'dy': "1.5", 'stdDeviation': '2', 'floodColor': "#000000", 'floodOpacity': "0.30" }) }), localVar1513[0xd] = localVar1525, localVar1513[0xe] = localVar1529, localVar1513[0xf] = localVar1547) : localVar1547 = localVar1513[0xf];
    let localVar1548;
    localVar1513[0x10] !== localVar1547 ? (localVar1548 = (0x0, D["jsx"])("defs", { 'children': localVar1547 }), localVar1513[0x10] = localVar1547, localVar1513[0x11] = localVar1548) : localVar1548 = localVar1513[0x11];
    let localVar1549;
    if (localVar1513[0x12] !== localVar1543 || localVar1513[0x13] !== localVar1529) {
        let localVar1550;
        localVar1513[0x15] !== localVar1529 ? (localVar1550 = (localVar1551, localVar1552) => (0x0, D['jsx'])(jr, { 'geometry': localVar1551, 'filterId': localVar1529 }, 'arrow-'["concat"](localVar1551["from"], '-')["concat"](localVar1551['to'], '-')['concat'](localVar1552)), localVar1513[0x15] = localVar1529, localVar1513[0x16] = localVar1550) : localVar1550 = localVar1513[0x16], localVar1549 = localVar1543["map"](localVar1550), localVar1513[0x12] = localVar1543, localVar1513[0x13] = localVar1529, localVar1513[0x14] = localVar1549;
    }
    else
        localVar1549 = localVar1513[0x14];
    let localVar1553;
    localVar1513[0x17] !== localVar1549 ? (localVar1553 = (0x0, D["jsx"])('g', { 'className': "chess-arrows-layer", 'children': localVar1549 }), localVar1513[0x17] = localVar1549, localVar1513[0x18] = localVar1553) : localVar1553 = localVar1513[0x18];
    let localVar1554;
    if (localVar1513[0x19] !== localVar1544 || localVar1513[0x1a] !== localVar1529) {
        let localVar1555;
        localVar1513[0x1c] !== localVar1529 ? (localVar1555 = localVar1556 => (0x0, D["jsx"])(Kr, { 'layout': localVar1556["layout"], 'badge': localVar1556["badge"], 'filterId': localVar1529 }, localVar1556["key"]), localVar1513[0x1c] = localVar1529, localVar1513[0x1d] = localVar1555) : localVar1555 = localVar1513[0x1d], localVar1554 = localVar1544['map'](localVar1555), localVar1513[0x19] = localVar1544, localVar1513[0x1a] = localVar1529, localVar1513[0x1b] = localVar1554;
    }
    else
        localVar1554 = localVar1513[0x1b];
    let localVar1557;
    localVar1513[0x1e] !== localVar1554 ? (localVar1557 = (0x0, D['jsx'])('g', { 'className': "chess-badges-layer", 'children': localVar1554 }), localVar1513[0x1e] = localVar1554, localVar1513[0x1f] = localVar1557) : localVar1557 = localVar1513[0x1f];
    let localVar1558;
    return localVar1513[0x20] !== localVar1514 || localVar1513[0x21] !== localVar1520 || localVar1513[0x22] !== localVar1546 || localVar1513[0x23] !== localVar1548 || localVar1513[0x24] !== localVar1553 || localVar1513[0x25] !== localVar1557 || localVar1513[0x26] !== localVar1545 ? (localVar1558 = (0x0, D['jsxs'])('svg', { 'width': localVar1514, 'height': localVar1514, 'viewBox': localVar1545, 'aria-hidden': "true", 'className': localVar1520, 'style': localVar1546, 'children': [localVar1548, localVar1553, localVar1557] }), localVar1513[0x20] = localVar1514, localVar1513[0x21] = localVar1520, localVar1513[0x22] = localVar1546, localVar1513[0x23] = localVar1548, localVar1513[0x24] = localVar1553, localVar1513[0x25] = localVar1557, localVar1513[0x26] = localVar1545, localVar1513[0x27] = localVar1558) : localVar1558 = localVar1513[0x27], localVar1558;
}
function Hr(localVar1559, localVar1560) { const localVar1561 = localVar0001; return localVar1559["opacity"] - localVar1560["opacity"]; }
var Qr = !0x1, Kt = new Set();
function se() { return Qr; }
function Be(localVar1562) { const localVar1563 = localVar0001; return Kt["add"](localVar1562), () => { const localVar1564 = localVar1563; Kt["delete"](localVar1562); }; }
function Xr({ getArrows: localVar1565, subscribeToArrows: localVar1566, clearArrows: localVar1567, updateArrows: localVar1568, getDemoArrows: localVar1569, engineDriven: localVar1570 = !0x1 }) {
    const localVar1571 = localVar0001, [localVar1572, localVar1573] = (0x0, A["useState"])(localVar1565), [localVar1574, localVar1575] = (0x0, A["useState"])(null), [localVar1576, localVar1577] = (0x0, A['useState'])(() => se());
    return (0x0, A["useEffect"])(() => localVar1566(localVar1573), [localVar1566]), (0x0, A["useEffect"])(() => Be(localVar1577), []), (0x0, A["useEffect"])(() => {
        const localVar1578 = localVar1571;
        let localVar1579 = null, localVar1580 = null, localVar1581 = 0x0, localVar1582 = null, localVar1583 = 0x0, localVar1584 = 'initializing', localVar1585 = null, localVar1586 = null, localVar1587 = null;
        function localVar1588() { localVar1585 = null, localVar1586 = null, localVar1587 = null; }
        function localVar1589(localVar1590) {
            const localVar1591 = localVar0002;
            localVar1582 !== null && window["clearTimeout"](localVar1582);
            const localVar1592 = localVar1583;
            localVar1582 = window["setTimeout"](() => {
                const localVar1593 = localVar1591;
                if (localVar1582 = null, localVar1592 !== localVar1583 || !localVar1590["isConnected"])
                    return;
                const localVar1594 = Ct(localVar1590);
                if (!localVar1594 || localVar1594["board"] !== localVar1590)
                    return;
                if (Te(localVar1594)) {
                    localVar1584 = "ended", localVar1567();
                    const localVar1595 = We(localVar1590);
                    te(localVar1596 => ({ ...localVar1596, 'status': "ended", 'outcome': at(localVar1594, localVar1595), 'positionRevision': localVar1596["positionRevision"] + 0x1 }));
                    return;
                }
                if (!xt(localVar1594)) {
                    localVar1584 === "active" && (localVar1584 = "initializing", localVar1567()), te(localVar1597 => localVar1597["status"] === "waiting" ? localVar1597 : { ...localVar1597, 'status': 'waiting', 'positionRevision': localVar1597["positionRevision"] + 0x1 });
                    return;
                }
                const localVar1598 = uo(localVar1594), localVar1599 = localVar1594["history"]?.["notationCount"] ?? 0x0, localVar1600 = localVar1586 !== null && localVar1586 !== localVar1598, localVar1601 = localVar1584 === "ended", localVar1602 = bt(localVar1594) && localVar1599 <= 0x1 && localVar1587 !== null && localVar1587 > 0x1, localVar1603 = localVar1587 !== null && localVar1599 < localVar1587 - 0x2, localVar1604 = localVar1601 || localVar1600 || localVar1602 || localVar1603, localVar1605 = We(localVar1590), localVar1606 = kt(localVar1594) === "black" ? "Black" : "White", localVar1607 = go(localVar1594, localVar1605, localVar1606);
                if (localVar1604) {
                    localVar1588(), localVar1584 = "active", localVar1583++, localVar1586 = localVar1598, localVar1585 = localVar1594["positionSignature"], localVar1587 = localVar1599, te(localVar1608 => ({ 'status': "active", 'sessionId': localVar1598, 'playerColor': localVar1605, 'activeTurn': localVar1606, 'fen': localVar1607, 'moveCount': localVar1599, 'positionRevision': localVar1608["positionRevision"] + 0x1 })), localVar1570 || localVar1568(localVar1569(localVar1594));
                    return;
                }
                const localVar1609 = ke(), localVar1610 = localVar1594["positionSignature"] !== localVar1585, localVar1611 = localVar1599 !== localVar1587, localVar1612 = localVar1584 !== "active", localVar1613 = localVar1606 !== localVar1609["activeTurn"];
                (localVar1610 || localVar1611 || localVar1612 || localVar1613) && (localVar1584 = "active", localVar1586 = localVar1598, localVar1585 = localVar1594['positionSignature'], localVar1587 = localVar1599, te(localVar1614 => ({ 'status': 'active', 'sessionId': localVar1598, 'playerColor': localVar1605, 'activeTurn': localVar1606, 'fen': localVar1607, 'moveCount': localVar1599, 'positionRevision': localVar1614['positionRevision'] + 0x1 })), (localVar1610 || localVar1612) && (localVar1570 || localVar1568(localVar1569(localVar1594))));
            }, 0x28);
        }
        function localVar1615() {
            const localVar1616 = localVar0002;
            let localVar1617 = Ce();
            if (!localVar1617 && localVar1580 && localVar1580['isConnected'] && (localVar1617 = localVar1580), localVar1617 !== localVar1580 && (localVar1579?.["disconnect"](), localVar1579 = null, localVar1580 = localVar1617, localVar1583++, localVar1588(), localVar1584 = "initializing", localVar1567(), localVar1617 && typeof ResizeObserver < 'u' && (localVar1579 = new ResizeObserver(localVar1618), localVar1579["observe"](localVar1617))), !localVar1617 || !localVar1617["isConnected"]) {
                localVar1583++, localVar1588(), localVar1584 = 'initializing', localVar1567(), localVar1575(null), Co();
                return;
            }
            if (Te()) {
                localVar1583++, localVar1582 !== null && (window["clearTimeout"](localVar1582), localVar1582 = null), localVar1584 = 'ended', localVar1567();
                const localVar1619 = We(localVar1617);
                te(localVar1620 => ({ ...localVar1620, 'status': "ended", 'outcome': at(null, localVar1619), 'positionRevision': localVar1620["positionRevision"] + 0x1 }));
            }
            else
                localVar1589(localVar1617);
            const localVar1621 = localVar1617['getBoundingClientRect'](), localVar1622 = Math["min"](localVar1621["width"], localVar1621["height"]);
            if (localVar1622 <= 0x0) {
                localVar1575(null);
                return;
            }
            localVar1575({ 'left': localVar1621["left"] + (localVar1621["width"] - localVar1622) / 0x2, 'top': localVar1621["top"] + (localVar1621['height'] - localVar1622) / 0x2, 'size': localVar1622, 'flipped': fo(localVar1617) });
        }
        function localVar1618() { cancelAnimationFrame(localVar1581), localVar1581 = requestAnimationFrame(localVar1615); }
        localVar1615(), window["addEventListener"]('resize', localVar1618), window["addEventListener"]('scroll', localVar1618, !0x0), window["addEventListener"]("pagehide", localVar1618);
        const localVar1623 = new MutationObserver(localVar1624 => { const localVar1625 = localVar1578, localVar1626 = document["getElementById"]("chessassist-arrow-overlay-root"); localVar1624["some"](localVar1627 => { const localVar1628 = localVar1625, localVar1629 = localVar1627["target"]; return !(localVar1626 && (localVar1629 === localVar1626 || localVar1626["contains"](localVar1629))); }) && localVar1618(); });
        return localVar1623["observe"](document["documentElement"], { 'childList': !0x0, 'subtree': !0x0, 'attributes': !0x0, 'attributeFilter': ["class"], 'characterData': !0x0 }), () => { const localVar1630 = localVar1578; cancelAnimationFrame(localVar1581), localVar1582 !== null && window['clearTimeout'](localVar1582), localVar1579?.["disconnect"](), localVar1623['disconnect'](), window["removeEventListener"]('resize', localVar1618), window['removeEventListener']("scroll", localVar1618, !0x0), window['removeEventListener']("pagehide", localVar1618); };
    }, [localVar1567, localVar1565, localVar1569, localVar1568]), localVar1576 || !localVar1574 ? null : (0x0, D['jsx'])('div', { 'aria-hidden': "true", 'style': { 'position': "fixed", 'left': localVar1574["left"], 'top': localVar1574["top"], 'width': localVar1574["size"], 'height': localVar1574['size'], 'pointerEvents': "none", 'zIndex': 0x7fffffff }, 'children': (0x0, D["jsx"])(Eo, { 'boardSize': localVar1574['size'], 'arrows': localVar1572, 'flipped': localVar1574["flipped"], 'showBookBadges': !0x1 }) });
}
function Yr(localVar1631 = {}) {
    const localVar1632 = localVar0001, localVar1633 = localVar1631["engineDriven"] ?? !0x1;
    let localVar1634 = [];
    const localVar1635 = new Set();
    let localVar1636 = null, localVar1637 = null, localVar1638 = 0x0;
    const localVar1639 = () => [...localVar1634], localVar1640 = localVar1641 => (localVar1635["add"](localVar1641), () => { const localVar1642 = localVar1632; localVar1635["delete"](localVar1641); }), localVar1643 = localVar1644 => {
        localVar1634 = [...localVar1644];
        for (const localVar1645 of [...localVar1635])
            localVar1645([...localVar1634]);
    }, localVar1646 = () => { const localVar1647 = localVar1632; localVar1634["length"] > 0x0 && localVar1643([]); }, localVar1648 = localVar1649 => (localVar1638++, localVar1638 % 0x2 === 0x1 ? [{ 'from': 'e2', 'to': 'e4', 'color': "green", 'strokeWidth': 0x8, 'badge': { 'text': "DEMO 1" } }] : [{ 'from': 'd2', 'to': 'd4', 'color': 'blue', 'strokeWidth': 0x8, 'badge': { 'text': "DEMO 2" } }]);
    function localVar1650() { const localVar1651 = localVar1632; localVar1636 || (localVar1637 = document["createElement"]("div"), localVar1637['id'] = 'chessassist-arrow-overlay-root', Object["assign"](localVar1637['style'], { 'position': "fixed", 'inset': '0', 'pointerEvents': "none", 'zIndex': "2147483647" }), document["documentElement"]["appendChild"](localVar1637), localVar1636 = (0x0, Ke["createRoot"])(localVar1637), localVar1636["render"]((0x0, D["jsx"])(Xr, { 'getArrows': localVar1639, 'subscribeToArrows': localVar1640, 'clearArrows': localVar1646, 'updateArrows': localVar1643, 'getDemoArrows': localVar1648, 'engineDriven': localVar1633 }))); }
    function localVar1652() { const localVar1653 = localVar1632; localVar1636?.['unmount'](), localVar1636 = null, localVar1637?.["remove"](), localVar1637 = null; }
    return { 'init': localVar1650, 'update': localVar1643, 'clear': localVar1646, 'get': localVar1639, 'destroy': localVar1652 };
}
var Ne = Yr({ 'engineDriven': !0x0 }), _n = Ne['init'], we = Ne['update'], ne = Ne["clear"], Zr = Ne["get"], Rn = Ne["destroy"];
function Jr({ getArrows: localVar1654, subscribeToArrows: localVar1655, clearArrows: localVar1656, updateArrows: localVar1657, getDemoArrows: localVar1658 }) {
    const localVar1659 = localVar0001, [localVar1660, localVar1661] = (0x0, A["useState"])(localVar1654), [localVar1662, localVar1663] = (0x0, A["useState"])(null), [localVar1664, localVar1665] = (0x0, A["useState"])(() => se());
    return (0x0, A["useEffect"])(() => localVar1655(localVar1661), [localVar1655]), (0x0, A["useEffect"])(() => Be(localVar1665), []), (0x0, A["useEffect"])(() => {
        const localVar1666 = localVar1659;
        let localVar1667 = null, localVar1668 = null, localVar1669 = 0x0, localVar1670 = null, localVar1671 = 0x0, localVar1672 = "initializing", localVar1673 = null, localVar1674 = null, localVar1675 = null;
        function localVar1676() { localVar1673 = null, localVar1674 = null, localVar1675 = null; }
        function localVar1677(localVar1678) {
            const localVar1679 = localVar1666;
            localVar1670 !== null && window["clearTimeout"](localVar1670);
            const localVar1680 = localVar1671;
            localVar1670 = window["setTimeout"](() => {
                const localVar1681 = localVar1679;
                if (localVar1670 = null, localVar1680 !== localVar1671 || !localVar1678["isConnected"] || !Tr(localVar1678)) {
                    localVar1656();
                    return;
                }
                const localVar1682 = It(localVar1678);
                if (!localVar1682 || localVar1682['board'] !== localVar1678 || localVar1678["classList"]['contains']('dragging') || localVar1678['closest'](".cg-wrap.dragging") || localVar1678["querySelector"]("piece.dragging, .piece.dragging") || document["querySelector"](".cg-wrap.dragging, cg-board.dragging"))
                    return;
                if (ce(localVar1682)) {
                    localVar1672 = "ended", localVar1656();
                    const localVar1683 = xe(localVar1678);
                    te(localVar1684 => ({ ...localVar1684, 'status': "ended", 'outcome': st(localVar1682, localVar1683), 'positionRevision': localVar1684['positionRevision'] + 0x1 }));
                    return;
                }
                if (!Rt(localVar1682)) {
                    localVar1672 === 'active' && (localVar1672 = "initializing", localVar1656()), te(localVar1685 => localVar1685["status"] === "waiting" ? localVar1685 : { ...localVar1685, 'status': "waiting", 'positionRevision': localVar1685["positionRevision"] + 0x1 });
                    return;
                }
                const localVar1686 = xo(localVar1682), localVar1687 = localVar1682["history"]?.["notationCount"] ?? 0x0, localVar1688 = localVar1674 !== null && localVar1674 !== localVar1686, localVar1689 = localVar1672 === 'ended', localVar1690 = bt(localVar1682) && localVar1687 <= 0x1 && localVar1675 !== null && localVar1675 > 0x1, localVar1691 = localVar1675 !== null && localVar1687 < localVar1675 - 0x2, localVar1692 = localVar1689 || localVar1688 || localVar1690 || localVar1691, localVar1693 = xe(localVar1678), localVar1694 = yo(localVar1682) === 'black' ? "Black" : 'White', localVar1695 = yt(localVar1682, localVar1693, localVar1694);
                if (localVar1692) {
                    localVar1676(), localVar1672 = 'active', localVar1671++, localVar1674 = localVar1686, localVar1673 = localVar1682['positionSignature'], localVar1675 = localVar1687, te(localVar1696 => ({ 'status': 'active', 'sessionId': localVar1686, 'playerColor': localVar1693, 'activeTurn': localVar1694, 'fen': localVar1695, 'moveCount': localVar1687, 'positionRevision': localVar1696["positionRevision"] + 0x1 })), localVar1657(localVar1658(localVar1682));
                    return;
                }
                const localVar1697 = localVar1682['positionSignature'] !== localVar1673, localVar1698 = localVar1687 !== localVar1675, localVar1699 = localVar1672 !== "active", localVar1700 = localVar1694 !== ke()["activeTurn"];
                (localVar1697 || localVar1698 || localVar1699 || localVar1700) && (localVar1672 = "active", localVar1674 = localVar1686, localVar1673 = localVar1682["positionSignature"], localVar1675 = localVar1687, te(localVar1701 => ({ 'status': "active", 'sessionId': localVar1686, 'playerColor': localVar1693, 'activeTurn': localVar1694, 'fen': localVar1695, 'moveCount': localVar1687, 'positionRevision': localVar1701['positionRevision'] + 0x1 })), (localVar1697 || localVar1699) && localVar1657(localVar1658(localVar1682)));
            }, 0x28);
        }
        function localVar1702() {
            const localVar1703 = localVar1666;
            if (ce()) {
                localVar1671++, localVar1670 !== null && (window["clearTimeout"](localVar1670), localVar1670 = null), localVar1672 = "ended", localVar1656(), localVar1663(null);
                const localVar1704 = Se(), localVar1705 = localVar1704 ? xe(localVar1704) : "White";
                te(localVar1706 => ({ ...localVar1706, 'status': 'ended', 'outcome': st(null, localVar1705), 'positionRevision': localVar1706["positionRevision"] + 0x1 }));
                return;
            }
            const localVar1707 = Pt();
            if (!localVar1707["eligible"] || !localVar1707["board"]) {
                localVar1670 !== null && (window["clearTimeout"](localVar1670), localVar1670 = null), localVar1671++, localVar1676(), localVar1656(), localVar1663(null), localVar1668 && (localVar1667?.["disconnect"](), localVar1667 = null, localVar1668 = null), localVar1672 === "active" && (localVar1672 = 'initializing', Co());
                return;
            }
            const localVar1708 = localVar1707["board"];
            localVar1708 !== localVar1668 && (localVar1667?.["disconnect"](), localVar1667 = null, localVar1668 = localVar1708, localVar1671++, localVar1676(), localVar1672 = 'initializing', localVar1656(), localVar1708 && typeof ResizeObserver < 'u' && (localVar1667 = new ResizeObserver(localVar1709), localVar1667["observe"](localVar1708)));
            const localVar1710 = localVar1708["getBoundingClientRect"](), localVar1711 = localVar1710["width"] > 0x0 ? localVar1710["width"] : localVar1708["offsetWidth"], localVar1712 = localVar1710["height"] > 0x0 ? localVar1710["height"] : localVar1708["offsetHeight"], localVar1713 = Math['min'](localVar1711, localVar1712);
            if (localVar1713 < 0xf0) {
                localVar1663(null), localVar1656();
                return;
            }
            localVar1663({ 'left': localVar1710["left"] + (localVar1711 - localVar1713) / 0x2, 'top': localVar1710["top"] + (localVar1712 - localVar1713) / 0x2, 'size': localVar1713, 'flipped': Mt(localVar1708) }), localVar1677(localVar1708);
        }
        function localVar1709() { cancelAnimationFrame(localVar1669), localVar1669 = requestAnimationFrame(localVar1702); }
        localVar1702();
        const localVar1714 = () => { localVar1709(); };
        window['addEventListener']("popstate", localVar1714), window["addEventListener"]("resize", localVar1709), window["addEventListener"]("scroll", localVar1709, !0x0), window['addEventListener']("pagehide", localVar1709), window["addEventListener"]("mouseup", localVar1709), window['addEventListener']("touchend", localVar1709);
        const localVar1715 = window['history']['pushState'], localVar1716 = window["history"]["replaceState"];
        window["history"]["pushState"] = function (...localVar1717) { const localVar1718 = localVar1666, localVar1719 = localVar1715["apply"](this, localVar1717); return window["dispatchEvent"](new Event("popstate")), localVar1719; }, window["history"]["replaceState"] = function (...localVar1720) { const localVar1721 = localVar1666, localVar1722 = localVar1716["apply"](this, localVar1720); return window["dispatchEvent"](new Event("popstate")), localVar1722; };
        const localVar1723 = document['querySelector']("main.round, .round__app") ?? document["documentElement"], localVar1724 = new MutationObserver(localVar1725 => { const localVar1726 = localVar1666, localVar1727 = document["getElementById"]('chessassist-lichess-arrow-overlay-root'); localVar1725["some"](localVar1728 => { const localVar1729 = localVar1726, localVar1730 = localVar1728["target"]; return !(localVar1727 && (localVar1730 === localVar1727 || localVar1727["contains"](localVar1730))); }) && localVar1709(); });
        return localVar1724["observe"](localVar1723, { 'childList': !0x0, 'subtree': !0x0, 'attributes': !0x0, 'attributeFilter': ["class"], 'characterData': !0x0 }), () => { const localVar1731 = localVar1666; cancelAnimationFrame(localVar1669), localVar1670 !== null && window["clearTimeout"](localVar1670), localVar1667?.["disconnect"](), localVar1724['disconnect'](), window["history"]["pushState"] = localVar1715, window["history"]['replaceState'] = localVar1716, window["removeEventListener"]("popstate", localVar1714), window["removeEventListener"]('resize', localVar1709), window["removeEventListener"]("scroll", localVar1709, !0x0), window["removeEventListener"]('pagehide', localVar1709), window["removeEventListener"]("mouseup", localVar1709), window['removeEventListener']("touchend", localVar1709); };
    }, [localVar1656, localVar1654, localVar1658, localVar1657]), localVar1664 || !localVar1662 ? null : (0x0, D["jsx"])("div", { 'aria-hidden': 'true', 'style': { 'position': "fixed", 'left': localVar1662["left"], 'top': localVar1662["top"], 'width': localVar1662["size"], 'height': localVar1662['size'], 'pointerEvents': "none", 'zIndex': 0x7fffffff }, 'children': (0x0, D["jsx"])(Eo, { 'boardSize': localVar1662["size"], 'arrows': localVar1660, 'flipped': localVar1662["flipped"], 'showBookBadges': !0x1 }) });
}
function en() {
    const localVar1732 = localVar0001;
    let localVar1733 = [];
    const localVar1734 = new Set();
    let localVar1735 = null, localVar1736 = null, localVar1737 = 0x0;
    const localVar1738 = () => [...localVar1733], localVar1739 = localVar1740 => (localVar1734["add"](localVar1740), () => { const localVar1741 = localVar1732; localVar1734["delete"](localVar1740); }), localVar1742 = localVar1743 => {
        localVar1733 = [...localVar1743];
        for (const localVar1744 of [...localVar1734])
            localVar1744([...localVar1733]);
    }, localVar1745 = () => { const localVar1746 = localVar1732; localVar1733["length"] > 0x0 && localVar1742([]); }, localVar1747 = localVar1748 => (localVar1737++, localVar1737 % 0x2 === 0x1 ? [{ 'from': 'e2', 'to': 'e4', 'color': "green", 'strokeWidth': 0x8, 'badge': { 'text': "DEMO 1" } }] : [{ 'from': 'd2', 'to': 'd4', 'color': 'blue', 'strokeWidth': 0x8, 'badge': { 'text': "DEMO 2" } }]);
    function localVar1749() {
        const localVar1750 = localVar1732;
        if (localVar1735)
            return;
        const localVar1751 = document["getElementById"]("chessassist-lichess-arrow-overlay-root");
        if (localVar1751) {
            localVar1736 = localVar1751;
            return;
        }
        localVar1736 = document["createElement"]("div"), localVar1736['id'] = "chessassist-lichess-arrow-overlay-root", Object['assign'](localVar1736['style'], { 'position': "fixed", 'inset': '0', 'pointerEvents': "none", 'zIndex': "2147483647" }), document["documentElement"]["appendChild"](localVar1736), localVar1735 = (0x0, Ke["createRoot"])(localVar1736), localVar1735["render"]((0x0, D["jsx"])(Jr, { 'getArrows': localVar1738, 'subscribeToArrows': localVar1739, 'clearArrows': localVar1745, 'updateArrows': localVar1742, 'getDemoArrows': localVar1747 }));
    }
    function localVar1752() { const localVar1753 = localVar1732; localVar1735?.["unmount"](), localVar1735 = null, localVar1736?.["remove"](), localVar1736 = null, document["getElementById"]("chessassist-lichess-arrow-overlay-root")?.['remove'](); }
    return { 'init': localVar1749, 'update': localVar1742, 'clear': localVar1745, 'get': localVar1738, 'destroy': localVar1752 };
}
var ze = en(), In = ze["init"], be = ze["update"], ie = ze["clear"], tn = ze['get'], An = ze["destroy"];
function on(localVar1754, localVar1755) {
    const localVar1756 = localVar0001;
    if (localVar1755 != null)
        return localVar1755 > 0x0 ? 0x62 : 0x2;
    const localVar1757 = 0x32 + 0x32 * (0x2 / (0x1 + Math['exp'](-localVar1754 / 0x2)) - 0x1);
    return Math['max'](0x2, Math["min"](0x62, localVar1757));
}
function Qe(localVar1758) {
    const localVar1759 = localVar0001, localVar1760 = (0x0, He['c'])(0x1b), { evaluation: localVar1761, mate: localVar1762, flipped: localVar1763 } = localVar1758, localVar1764 = localVar1761 === void 0x0 ? 0x0 : localVar1761, localVar1765 = localVar1762 === void 0x0 ? null : localVar1762, localVar1766 = localVar1763 === void 0x0 ? !0x1 : localVar1763, localVar1767 = on(localVar1764, localVar1765), localVar1768 = localVar1765 != null ? localVar1765 > 0x0 : localVar1764 >= 0x0;
    let localVar1769 = '0.0';
    if (localVar1765 != null) {
        let localVar1770;
        localVar1760[0x0] !== localVar1765 ? (localVar1770 = localVar1765 > 0x0 ? '+M'["concat"](localVar1765) : '-M'["concat"](Math['abs'](localVar1765)), localVar1760[0x0] = localVar1765, localVar1760[0x1] = localVar1770) : localVar1770 = localVar1760[0x1], localVar1769 = localVar1770;
    }
    else {
        if (localVar1764 > 0x0) {
            let localVar1771;
            localVar1760[0x2] !== localVar1764 ? (localVar1771 = localVar1764['toFixed'](0x1), localVar1760[0x2] = localVar1764, localVar1760[0x3] = localVar1771) : localVar1771 = localVar1760[0x3], localVar1769 = '+'["concat"](localVar1771);
        }
        else {
            if (localVar1764 < 0x0) {
                let localVar1772;
                localVar1760[0x4] !== localVar1764 ? (localVar1772 = localVar1764["toFixed"](0x1), localVar1760[0x4] = localVar1764, localVar1760[0x5] = localVar1772) : localVar1772 = localVar1760[0x5], localVar1769 = ''['concat'](localVar1772);
            }
        }
    }
    const localVar1773 = ''['concat'](localVar1767, '%'), localVar1774 = !localVar1766 && localVar1767 > 0x4b || localVar1766 && localVar1767 < 0x19, localVar1775 = localVar1774 ? '#18181b' : "#f4f4f5";
    let localVar1776;
    localVar1760[0x6] !== localVar1766 || localVar1760[0x7] !== localVar1773 ? (localVar1776 = localVar1766 ? { 'top': 0x0, 'height': localVar1773 } : { 'bottom': 0x0, 'height': localVar1773 }, localVar1760[0x6] = localVar1766, localVar1760[0x7] = localVar1773, localVar1760[0x8] = localVar1776) : localVar1776 = localVar1760[0x8];
    let localVar1777;
    localVar1760[0x9] === Symbol["for"]("react.memo_cache_sentinel") ? (localVar1777 = { 'height': "50%" }, localVar1760[0x9] = localVar1777) : localVar1777 = localVar1760[0x9];
    let localVar1778;
    localVar1760[0xa] !== localVar1773 ? (localVar1778 = { 'height': localVar1773 }, localVar1760[0xa] = localVar1773, localVar1760[0xb] = localVar1778) : localVar1778 = localVar1760[0xb];
    let localVar1779;
    localVar1760[0xc] === Symbol['for']('react.memo_cache_sentinel') ? (localVar1779 = { 'type': "spring", 'stiffness': 0x12c, 'damping': 0x1e }, localVar1760[0xc] = localVar1779) : localVar1779 = localVar1760[0xc];
    let localVar1780;
    localVar1760[0xd] !== localVar1776 || localVar1760[0xe] !== localVar1778 ? (localVar1780 = (0x0, D["jsx"])(localVar0013["div"], { 'className': '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20absolute\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20left-0\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20w-full\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20bg-[#ffffff]\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20transition-all\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20', 'style': localVar1776, 'initial': localVar1777, 'animate': localVar1778, 'transition': localVar1779 }), localVar1760[0xd] = localVar1776, localVar1760[0xe] = localVar1778, localVar1760[0xf] = localVar1780) : localVar1780 = localVar1760[0xf];
    const localVar1781 = localVar1768 && !localVar1766 ? void 0x0 : "3px", localVar1782 = localVar1768 && !localVar1766 ? '3px' : void 0x0, localVar1783 = localVar1774 ? "0 1px 1px rgba(255,255,255,0.4)" : '0\x201px\x202px\x20rgba(0,0,0,0.8)';
    let localVar1784;
    localVar1760[0x10] !== localVar1782 || localVar1760[0x11] !== localVar1783 || localVar1760[0x12] !== localVar1781 || localVar1760[0x13] !== localVar1775 ? (localVar1784 = { 'color': localVar1775, 'top': localVar1781, 'bottom': localVar1782, 'textShadow': localVar1783 }, localVar1760[0x10] = localVar1782, localVar1760[0x11] = localVar1783, localVar1760[0x12] = localVar1781, localVar1760[0x13] = localVar1775, localVar1760[0x14] = localVar1784) : localVar1784 = localVar1760[0x14];
    let localVar1785;
    localVar1760[0x15] !== localVar1769 || localVar1760[0x16] !== localVar1784 ? (localVar1785 = (0x0, D['jsx'])('span', { 'className': '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20absolute\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20left-0\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20right-0\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20z-10\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20select-none\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20text-center\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20font-mono\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20text-[9px]\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20font-black\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20tabular-nums\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20tracking-tight\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20', 'style': localVar1784, 'children': localVar1769 }), localVar1760[0x15] = localVar1769, localVar1760[0x16] = localVar1784, localVar1760[0x17] = localVar1785) : localVar1785 = localVar1760[0x17];
    let localVar1786;
    return localVar1760[0x18] !== localVar1785 || localVar1760[0x19] !== localVar1780 ? (localVar1786 = (0x0, D["jsxs"])("div", { 'className': "\n                pointer-events-none\n                absolute\n                left-[-30px]\n                top-0\n                z-[100]\n                flex\n                h-full\n                w-[22px]\n                flex-col\n                justify-end\n                overflow-hidden\n                rounded-[4px]\n                bg-[#272522]\n                shadow-[0_2px_8px_rgba(0,0,0,0.5)]\n                border\n                border-white/10\n            ", 'children': [localVar1780, localVar1785] }), localVar1760[0x18] = localVar1785, localVar1760[0x19] = localVar1780, localVar1760[0x1a] = localVar1786) : localVar1786 = localVar1760[0x1a], localVar1786;
}
var Po = "/*! tailwindcss v4.3.0 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-duration:initial;--tw-ease:initial;--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0}}}@layer theme{:root,:host{--font-sans:ui-sans-serif, system-ui, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace;--color-red-300:oklch(80.8% .114 19.571);--color-red-400:oklch(70.4% .191 22.216);--color-red-500:oklch(63.7% .237 25.331);--color-amber-300:oklch(87.9% .169 91.605);--color-amber-400:oklch(82.8% .189 84.429);--color-amber-500:oklch(76.9% .188 70.08);--color-yellow-200:oklch(94.5% .129 101.54);--color-yellow-300:oklch(90.5% .182 98.111);--color-yellow-400:oklch(85.2% .199 91.936);--color-yellow-500:oklch(79.5% .184 86.047);--color-yellow-950:oklch(28.6% .066 53.813);--color-emerald-300:oklch(84.5% .143 164.978);--color-emerald-400:oklch(76.5% .177 163.223);--color-emerald-500:oklch(69.6% .17 162.48);--color-emerald-950:oklch(26.2% .051 172.552);--color-blue-500:oklch(62.3% .214 259.815);--color-indigo-300:oklch(78.5% .115 274.713);--color-indigo-400:oklch(67.3% .182 276.935);--color-indigo-500:oklch(58.5% .233 277.117);--color-indigo-600:oklch(51.1% .262 276.966);--color-purple-200:oklch(90.2% .063 306.703);--color-purple-300:oklch(82.7% .119 306.383);--color-purple-400:oklch(71.4% .203 305.504);--color-purple-500:oklch(62.7% .265 303.9);--color-purple-950:oklch(29.1% .149 302.717);--color-rose-200:oklch(89.2% .058 10.001);--color-rose-300:oklch(81% .117 11.638);--color-rose-400:oklch(71.2% .194 13.428);--color-rose-500:oklch(64.5% .246 16.439);--color-rose-950:oklch(27.1% .105 12.094);--color-zinc-100:oklch(96.7% .001 286.375);--color-zinc-200:oklch(92% .004 286.32);--color-zinc-300:oklch(87.1% .006 286.286);--color-zinc-400:oklch(70.5% .015 286.067);--color-zinc-500:oklch(55.2% .016 285.938);--color-zinc-600:oklch(44.2% .017 285.786);--color-zinc-700:oklch(37% .013 285.805);--color-zinc-800:oklch(27.4% .006 286.033);--color-zinc-900:oklch(21% .006 285.885);--color-zinc-950:oklch(14.1% .005 285.823);--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-sm:24rem;--container-2xl:42rem;--container-7xl:80rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-extrabold:800;--font-weight-black:900;--tracking-tight:-.025em;--tracking-wide:.025em;--tracking-wider:.05em;--leading-tight:1.25;--leading-snug:1.375;--leading-relaxed:1.625;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--radius-2xl:1rem;--ease-in:cubic-bezier(.4, 0, 1, 1);--ease-out:cubic-bezier(0, 0, .2, 1);--ease-in-out:cubic-bezier(.4, 0, .2, 1);--animate-spin:spin 1s linear infinite;--animate-pulse:pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;--blur-md:12px;--blur-xl:24px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,ui-sans-serif, system-ui, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring{outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.invisible{visibility:hidden}.visible{visibility:visible}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.sticky{position:sticky}.inset-0{inset:calc(var(--spacing) * 0)}.inset-\\[-3px\\]{inset:-3px}.inset-\\[-12px\\]{inset:-12px}.top-0{top:calc(var(--spacing) * 0)}.top-1{top:calc(var(--spacing) * 1)}.top-1\\/2{top:50%}.top-2{top:calc(var(--spacing) * 2)}.top-2\\.5{top:calc(var(--spacing) * 2.5)}.top-4{top:calc(var(--spacing) * 4)}.top-\\[7px\\]{top:7px}.top-\\[12px\\]{top:12px}.-right-1{right:calc(var(--spacing) * -1)}.right-0{right:calc(var(--spacing) * 0)}.right-1{right:calc(var(--spacing) * 1)}.right-3{right:calc(var(--spacing) * 3)}.right-3\\.5{right:calc(var(--spacing) * 3.5)}.right-\\[12px\\]{right:12px}.-bottom-1{bottom:calc(var(--spacing) * -1)}.bottom-0{bottom:calc(var(--spacing) * 0)}.bottom-1{bottom:calc(var(--spacing) * 1)}.bottom-\\[7px\\]{bottom:7px}.left-0{left:calc(var(--spacing) * 0)}.left-1{left:calc(var(--spacing) * 1)}.left-3{left:calc(var(--spacing) * 3)}.left-\\[-30px\\]{left:-30px}.isolate{isolation:isolate}.z-10{z-index:10}.z-50{z-index:50}.z-\\[100\\]{z-index:100}.z-\\[2147483647\\]{z-index:2147483647}.container{width:100%}@media (width>=40rem){.container{max-width:40rem}}@media (width>=48rem){.container{max-width:48rem}}@media (width>=64rem){.container{max-width:64rem}}@media (width>=80rem){.container{max-width:80rem}}@media (width>=96rem){.container{max-width:96rem}}.m-0{margin:calc(var(--spacing) * 0)}.mx-3{margin-inline:calc(var(--spacing) * 3)}.mx-3\\.5{margin-inline:calc(var(--spacing) * 3.5)}.mx-auto{margin-inline:auto}.my-\\[14px\\]{margin-block:14px}.-mt-1{margin-top:calc(var(--spacing) * -1)}.mt-0{margin-top:calc(var(--spacing) * 0)}.mt-0\\.5{margin-top:calc(var(--spacing) * .5)}.mt-1{margin-top:calc(var(--spacing) * 1)}.mt-1\\.5{margin-top:calc(var(--spacing) * 1.5)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-2\\.5{margin-top:calc(var(--spacing) * 2.5)}.mt-3{margin-top:calc(var(--spacing) * 3)}.mt-3\\.5{margin-top:calc(var(--spacing) * 3.5)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-5{margin-top:calc(var(--spacing) * 5)}.mt-\\[2px\\]{margin-top:2px}.mt-\\[4px\\]{margin-top:4px}.mt-\\[5px\\]{margin-top:5px}.mt-\\[6px\\]{margin-top:6px}.mt-\\[7px\\]{margin-top:7px}.mt-\\[10px\\]{margin-top:10px}.mt-\\[12px\\]{margin-top:12px}.mt-\\[16px\\]{margin-top:16px}.mt-\\[18px\\]{margin-top:18px}.-mr-1{margin-right:calc(var(--spacing) * -1)}.mr-1{margin-right:calc(var(--spacing) * 1)}.mr-1\\.5{margin-right:calc(var(--spacing) * 1.5)}.mb-1{margin-bottom:calc(var(--spacing) * 1)}.mb-1\\.5{margin-bottom:calc(var(--spacing) * 1.5)}.mb-2{margin-bottom:calc(var(--spacing) * 2)}.mb-2\\.5{margin-bottom:calc(var(--spacing) * 2.5)}.mb-3{margin-bottom:calc(var(--spacing) * 3)}.mb-3\\.5{margin-bottom:calc(var(--spacing) * 3.5)}.mb-4{margin-bottom:calc(var(--spacing) * 4)}.mb-5{margin-bottom:calc(var(--spacing) * 5)}.mb-6{margin-bottom:calc(var(--spacing) * 6)}.mb-\\[8px\\]{margin-bottom:8px}.mb-\\[14px\\]{margin-bottom:14px}.mb-\\[16px\\]{margin-bottom:16px}.mb-\\[20px\\]{margin-bottom:20px}.mb-\\[22px\\]{margin-bottom:22px}.ml-4{margin-left:calc(var(--spacing) * 4)}.ml-\\[1px\\]{margin-left:1px}.ml-\\[2px\\]{margin-left:2px}.line-clamp-2{-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}.block{display:block}.contents{display:contents}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-block{display:inline-block}.inline-flex{display:inline-flex}.table{display:table}.h-1{height:calc(var(--spacing) * 1)}.h-1\\.5{height:calc(var(--spacing) * 1.5)}.h-2{height:calc(var(--spacing) * 2)}.h-3{height:calc(var(--spacing) * 3)}.h-4{height:calc(var(--spacing) * 4)}.h-5{height:calc(var(--spacing) * 5)}.h-6{height:calc(var(--spacing) * 6)}.h-7{height:calc(var(--spacing) * 7)}.h-8{height:calc(var(--spacing) * 8)}.h-9{height:calc(var(--spacing) * 9)}.h-10{height:calc(var(--spacing) * 10)}.h-11{height:calc(var(--spacing) * 11)}.h-12{height:calc(var(--spacing) * 12)}.h-14{height:calc(var(--spacing) * 14)}.h-20{height:calc(var(--spacing) * 20)}.h-\\[6px\\]{height:6px}.h-\\[10px\\]{height:10px}.h-\\[14px\\]{height:14px}.h-\\[16px\\]{height:16px}.h-\\[18px\\]{height:18px}.h-\\[22px\\]{height:22px}.h-\\[26px\\]{height:26px}.h-\\[28px\\]{height:28px}.h-\\[30px\\]{height:30px}.h-\\[32px\\]{height:32px}.h-\\[34px\\]{height:34px}.h-\\[38px\\]{height:38px}.h-\\[40px\\]{height:40px}.h-\\[42px\\]{height:42px}.h-\\[44px\\]{height:44px}.h-\\[46px\\]{height:46px}.h-\\[48px\\]{height:48px}.h-\\[52px\\]{height:52px}.h-\\[54px\\]{height:54px}.h-\\[56px\\]{height:56px}.h-\\[60px\\]{height:60px}.h-\\[68px\\]{height:68px}.h-\\[72px\\]{height:72px}.h-\\[560px\\]{height:560px}.h-\\[650px\\]{height:650px}.h-\\[calc\\(100vh-92px\\)\\]{height:calc(100vh - 92px)}.h-full{height:100%}.h-px{height:1px}.max-h-\\[32px\\]{max-height:32px}.max-h-\\[90vh\\]{max-height:90vh}.max-h-\\[180px\\]{max-height:180px}.min-h-\\[41px\\]{min-height:41px}.min-h-\\[55px\\]{min-height:55px}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-1{width:calc(var(--spacing) * 1)}.w-1\\.5{width:calc(var(--spacing) * 1.5)}.w-2{width:calc(var(--spacing) * 2)}.w-3{width:calc(var(--spacing) * 3)}.w-4{width:calc(var(--spacing) * 4)}.w-5{width:calc(var(--spacing) * 5)}.w-6{width:calc(var(--spacing) * 6)}.w-7{width:calc(var(--spacing) * 7)}.w-8{width:calc(var(--spacing) * 8)}.w-9{width:calc(var(--spacing) * 9)}.w-10{width:calc(var(--spacing) * 10)}.w-11{width:calc(var(--spacing) * 11)}.w-12{width:calc(var(--spacing) * 12)}.w-14{width:calc(var(--spacing) * 14)}.w-20{width:calc(var(--spacing) * 20)}.w-\\[1\\.5px\\]{width:1.5px}.w-\\[3px\\]{width:3px}.w-\\[6px\\]{width:6px}.w-\\[14px\\]{width:14px}.w-\\[16px\\]{width:16px}.w-\\[18px\\]{width:18px}.w-\\[22px\\]{width:22px}.w-\\[26px\\]{width:26px}.w-\\[27px\\]{width:27px}.w-\\[28px\\]{width:28px}.w-\\[30px\\]{width:30px}.w-\\[32px\\]{width:32px}.w-\\[44px\\]{width:44px}.w-\\[46px\\]{width:46px}.w-\\[48px\\]{width:48px}.w-\\[52px\\]{width:52px}.w-\\[54px\\]{width:54px}.w-\\[68px\\]{width:68px}.w-\\[108px\\]{width:108px}.w-\\[320px\\]{width:320px}.w-\\[400px\\]{width:400px}.w-\\[560px\\]{width:560px}.w-fit{width:fit-content}.w-full{width:100%}.max-w-2xl{max-width:var(--container-2xl)}.max-w-7xl{max-width:var(--container-7xl)}.max-w-\\[85\\%\\]{max-width:85%}.max-w-\\[200px\\]{max-width:200px}.max-w-\\[240px\\]{max-width:240px}.max-w-\\[320px\\]{max-width:320px}.max-w-\\[328px\\]{max-width:328px}.max-w-\\[356px\\]{max-width:356px}.max-w-\\[380px\\]{max-width:380px}.max-w-\\[480px\\]{max-width:480px}.max-w-\\[560px\\]{max-width:560px}.max-w-sm{max-width:var(--container-sm)}.min-w-0{min-width:calc(var(--spacing) * 0)}.min-w-\\[72px\\]{min-width:72px}.min-w-\\[108px\\]{min-width:108px}.flex-1{flex:1}.flex-shrink-0,.shrink-0{flex-shrink:0}.grow{flex-grow:1}.scale-110{--tw-scale-x:110%;--tw-scale-y:110%;--tw-scale-z:110%;scale:var(--tw-scale-x) var(--tw-scale-y)}.rotate-180{rotate:180deg}.transform{transform:var(--tw-rotate-x,) var(--tw-rotate-y,) var(--tw-rotate-z,) var(--tw-skew-x,) var(--tw-skew-y,)}.animate-pulse{animation:var(--animate-pulse)}.animate-spin{animation:var(--animate-spin)}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.resize{resize:both}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-8{grid-template-columns:repeat(8,minmax(0,1fr))}.grid-rows-8{grid-template-rows:repeat(8,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-baseline{align-items:baseline}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-0{gap:calc(var(--spacing) * 0)}.gap-0\\.5{gap:calc(var(--spacing) * .5)}.gap-1{gap:calc(var(--spacing) * 1)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-2\\.5{gap:calc(var(--spacing) * 2.5)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-3\\.5{gap:calc(var(--spacing) * 3.5)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-10{gap:calc(var(--spacing) * 10)}.gap-\\[3px\\]{gap:3px}.gap-\\[4px\\]{gap:4px}.gap-\\[5px\\]{gap:5px}.gap-\\[6px\\]{gap:6px}.gap-\\[7px\\]{gap:7px}.gap-\\[8px\\]{gap:8px}.gap-\\[10px\\]{gap:10px}.gap-\\[11px\\]{gap:11px}.gap-\\[12px\\]{gap:12px}.gap-\\[13px\\]{gap:13px}.gap-\\[14px\\]{gap:14px}.gap-\\[20px\\]{gap:20px}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 1) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 1) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-1\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 1.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 1.5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 2) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 2.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2.5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-3>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 3) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 3) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-3\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 3.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 3.5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-\\[7px\\]>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(7px * var(--tw-space-y-reverse));margin-block-end:calc(7px * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-\\[12px\\]>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(12px * var(--tw-space-y-reverse));margin-block-end:calc(12px * calc(1 - var(--tw-space-y-reverse)))}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:var(--radius-2xl)}.rounded-\\[4px\\]{border-radius:4px}.rounded-\\[5px\\]{border-radius:5px}.rounded-\\[6px\\]{border-radius:6px}.rounded-\\[7px\\]{border-radius:7px}.rounded-\\[8px\\]{border-radius:8px}.rounded-\\[9px\\]{border-radius:9px}.rounded-\\[10px\\]{border-radius:10px}.rounded-\\[11px\\]{border-radius:11px}.rounded-\\[12px\\]{border-radius:12px}.rounded-\\[14px\\]{border-radius:14px}.rounded-\\[16px\\]{border-radius:16px}.rounded-full{border-radius:3.40282e38px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.rounded-xl{border-radius:var(--radius-xl)}.rounded-r-\\[4px\\]{border-top-right-radius:4px;border-bottom-right-radius:4px}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-none{--tw-border-style:none;border-style:none}.border-\\[\\#2A2B3D\\]{border-color:#2a2b3d}.border-\\[\\#2D3170\\]{border-color:#2d3170}.border-\\[\\#22c55e\\]\\/20{border-color:oklab(72.2746% -.165574 .0972219/.2)}.border-\\[\\#22c55e\\]\\/25{border-color:oklab(72.2746% -.165574 .0972219/.25)}.border-\\[\\#22c55e\\]\\/30{border-color:oklab(72.2746% -.165574 .0972219/.3)}.border-\\[\\#26c2a3\\]\\/30{border-color:oklab(73.0306% -.130016 .0114784/.3)}.border-\\[\\#93b8ff\\]\\/25{border-color:oklab(78.2932% -.0135243 -.108862/.25)}.border-\\[\\#93b8ff\\]\\/30{border-color:oklab(78.2932% -.0135243 -.108862/.3)}.border-\\[\\#93b8ff\\]\\/35{border-color:oklab(78.2932% -.0135243 -.108862/.35)}.border-\\[\\#894e40\\]{border-color:#894e40}.border-\\[\\#894e40\\]\\/25{border-color:oklab(48.9937% .0687896 .0468269/.25)}.border-\\[\\#894e40\\]\\/30{border-color:oklab(48.9937% .0687896 .0468269/.3)}.border-\\[\\#894e40\\]\\/40{border-color:oklab(48.9937% .0687896 .0468269/.4)}.border-\\[\\#894e40\\]\\/50{border-color:oklab(48.9937% .0687896 .0468269/.5)}.border-\\[\\#894e40\\]\\/\\[0\\.22\\]{border-color:oklab(48.9937% .0687896 .0468269/.22)}.border-\\[\\#894e40\\]\\/\\[0\\.30\\]{border-color:oklab(48.9937% .0687896 .0468269/.3)}.border-\\[\\#894e40\\]\\/\\[0\\.65\\]{border-color:oklab(48.9937% .0687896 .0468269/.65)}.border-\\[\\#5865F2\\]\\/35{border-color:oklab(57.7436% .0140405 -.208618/.35)}.border-\\[\\#232538\\]{border-color:#232538}.border-\\[\\#e8b86a\\]\\/80{border-color:oklab(80.9707% .0224904 .108739/.8)}.border-\\[\\#f7c631\\]\\/20{border-color:oklab(84.6835% .00296777 .160941/.2)}.border-\\[\\#fed39a\\]{border-color:#fed39a}.border-\\[\\#fed39a\\]\\/20{border-color:oklab(89.075% .0239006 .0840762/.2)}.border-\\[\\#fed39a\\]\\/25{border-color:oklab(89.075% .0239006 .0840762/.25)}.border-\\[\\#fed39a\\]\\/30{border-color:oklab(89.075% .0239006 .0840762/.3)}.border-\\[\\#fed39a\\]\\/35{border-color:oklab(89.075% .0239006 .0840762/.35)}.border-\\[\\#ff7769\\]\\/20{border-color:oklab(72.7265% .148971 .0788977/.2)}.border-\\[rgba\\(34\\,197\\,94\\,0\\.3\\)\\]{border-color:#22c55e4d}.border-\\[rgba\\(34\\,197\\,94\\,0\\.25\\)\\]{border-color:#22c55e40}.border-\\[rgba\\(239\\,68\\,68\\,0\\.3\\)\\]{border-color:#ef44444d}.border-\\[rgba\\(245\\,158\\,11\\,0\\.3\\)\\]{border-color:#f59e0b4d}.border-amber-500{border-color:var(--color-amber-500)}.border-amber-500\\/20{border-color:#f99c0033}@supports (color:color-mix(in lab, red, red)){.border-amber-500\\/20{border-color:color-mix(in oklab, var(--color-amber-500) 20%, transparent)}}.border-amber-500\\/30{border-color:#f99c004d}@supports (color:color-mix(in lab, red, red)){.border-amber-500\\/30{border-color:color-mix(in oklab, var(--color-amber-500) 30%, transparent)}}.border-amber-500\\/35{border-color:#f99c0059}@supports (color:color-mix(in lab, red, red)){.border-amber-500\\/35{border-color:color-mix(in oklab, var(--color-amber-500) 35%, transparent)}}.border-amber-500\\/40{border-color:#f99c0066}@supports (color:color-mix(in lab, red, red)){.border-amber-500\\/40{border-color:color-mix(in oklab, var(--color-amber-500) 40%, transparent)}}.border-emerald-500{border-color:var(--color-emerald-500)}.border-emerald-500\\/20{border-color:#00bb7f33}@supports (color:color-mix(in lab, red, red)){.border-emerald-500\\/20{border-color:color-mix(in oklab, var(--color-emerald-500) 20%, transparent)}}.border-emerald-500\\/30{border-color:#00bb7f4d}@supports (color:color-mix(in lab, red, red)){.border-emerald-500\\/30{border-color:color-mix(in oklab, var(--color-emerald-500) 30%, transparent)}}.border-indigo-400{border-color:var(--color-indigo-400)}.border-indigo-400\\/30{border-color:#7d87ff4d}@supports (color:color-mix(in lab, red, red)){.border-indigo-400\\/30{border-color:color-mix(in oklab, var(--color-indigo-400) 30%, transparent)}}.border-indigo-500{border-color:var(--color-indigo-500)}.border-indigo-500\\/30{border-color:#625fff4d}@supports (color:color-mix(in lab, red, red)){.border-indigo-500\\/30{border-color:color-mix(in oklab, var(--color-indigo-500) 30%, transparent)}}.border-purple-500{border-color:var(--color-purple-500)}.border-purple-500\\/30{border-color:#ac4bff4d}@supports (color:color-mix(in lab, red, red)){.border-purple-500\\/30{border-color:color-mix(in oklab, var(--color-purple-500) 30%, transparent)}}.border-red-500{border-color:var(--color-red-500)}.border-red-500\\/20{border-color:#fb2c3633}@supports (color:color-mix(in lab, red, red)){.border-red-500\\/20{border-color:color-mix(in oklab, var(--color-red-500) 20%, transparent)}}.border-red-500\\/25{border-color:#fb2c3640}@supports (color:color-mix(in lab, red, red)){.border-red-500\\/25{border-color:color-mix(in oklab, var(--color-red-500) 25%, transparent)}}.border-rose-500{border-color:var(--color-rose-500)}.border-rose-500\\/20{border-color:#ff235733}@supports (color:color-mix(in lab, red, red)){.border-rose-500\\/20{border-color:color-mix(in oklab, var(--color-rose-500) 20%, transparent)}}.border-rose-500\\/30{border-color:#ff23574d}@supports (color:color-mix(in lab, red, red)){.border-rose-500\\/30{border-color:color-mix(in oklab, var(--color-rose-500) 30%, transparent)}}.border-rose-500\\/40{border-color:#ff235766}@supports (color:color-mix(in lab, red, red)){.border-rose-500\\/40{border-color:color-mix(in oklab, var(--color-rose-500) 40%, transparent)}}.border-white{border-color:var(--color-white)}.border-white\\/5{border-color:#ffffff0d}@supports (color:color-mix(in lab, red, red)){.border-white\\/5{border-color:color-mix(in oklab, var(--color-white) 5%, transparent)}}.border-white\\/10{border-color:#ffffff1a}@supports (color:color-mix(in lab, red, red)){.border-white\\/10{border-color:color-mix(in oklab, var(--color-white) 10%, transparent)}}.border-white\\/12{border-color:#ffffff1f}@supports (color:color-mix(in lab, red, red)){.border-white\\/12{border-color:color-mix(in oklab, var(--color-white) 12%, transparent)}}.border-white\\/20{border-color:#fff3}@supports (color:color-mix(in lab, red, red)){.border-white\\/20{border-color:color-mix(in oklab, var(--color-white) 20%, transparent)}}.border-white\\/\\[0\\.04\\]{border-color:#ffffff0a}@supports (color:color-mix(in lab, red, red)){.border-white\\/\\[0\\.04\\]{border-color:color-mix(in oklab, var(--color-white) 4%, transparent)}}.border-white\\/\\[0\\.06\\]{border-color:#ffffff0f}@supports (color:color-mix(in lab, red, red)){.border-white\\/\\[0\\.06\\]{border-color:color-mix(in oklab, var(--color-white) 6%, transparent)}}.border-white\\/\\[0\\.07\\]{border-color:#ffffff12}@supports (color:color-mix(in lab, red, red)){.border-white\\/\\[0\\.07\\]{border-color:color-mix(in oklab, var(--color-white) 7.0%, transparent)}}.border-white\\/\\[0\\.08\\]{border-color:#ffffff14}@supports (color:color-mix(in lab, red, red)){.border-white\\/\\[0\\.08\\]{border-color:color-mix(in oklab, var(--color-white) 8%, transparent)}}.border-white\\/\\[0\\.09\\]{border-color:#ffffff17}@supports (color:color-mix(in lab, red, red)){.border-white\\/\\[0\\.09\\]{border-color:color-mix(in oklab, var(--color-white) 9%, transparent)}}.border-white\\/\\[0\\.16\\]{border-color:#ffffff29}@supports (color:color-mix(in lab, red, red)){.border-white\\/\\[0\\.16\\]{border-color:color-mix(in oklab, var(--color-white) 16%, transparent)}}.border-white\\/\\[0\\.035\\]{border-color:#ffffff09}@supports (color:color-mix(in lab, red, red)){.border-white\\/\\[0\\.035\\]{border-color:color-mix(in oklab, var(--color-white) 3.5%, transparent)}}.border-white\\/\\[0\\.045\\]{border-color:#ffffff0b}@supports (color:color-mix(in lab, red, red)){.border-white\\/\\[0\\.045\\]{border-color:color-mix(in oklab, var(--color-white) 4.5%, transparent)}}.border-white\\/\\[0\\.055\\]{border-color:#ffffff0e}@supports (color:color-mix(in lab, red, red)){.border-white\\/\\[0\\.055\\]{border-color:color-mix(in oklab, var(--color-white) 5.5%, transparent)}}.border-yellow-500{border-color:var(--color-yellow-500)}.border-yellow-500\\/30{border-color:#edb2004d}@supports (color:color-mix(in lab, red, red)){.border-yellow-500\\/30{border-color:color-mix(in oklab, var(--color-yellow-500) 30%, transparent)}}.border-t-transparent{border-top-color:#0000}.bg-\\[\\#0A0A0F\\]{background-color:#0a0a0f}.bg-\\[\\#0A0A14\\],.bg-\\[\\#0a0a14\\]{background-color:#0a0a14}.bg-\\[\\#0c0d16\\]{background-color:#0c0d16}.bg-\\[\\#0e0e1a\\]\\/95{background-color:oklab(17.0396% .00577968 -.0241728/.95)}.bg-\\[\\#0f0f1c\\]{background-color:#0f0f1c}.bg-\\[\\#1A1B26\\]{background-color:#1a1b26}.bg-\\[\\#1A1B29\\]{background-color:#1a1b29}.bg-\\[\\#1A1D45\\]{background-color:#1a1d45}.bg-\\[\\#2A2B3D\\]{background-color:#2a2b3d}.bg-\\[\\#22c55e\\]{background-color:#22c55e}.bg-\\[\\#22c55e\\]\\/10{background-color:oklab(72.2746% -.165574 .0972219/.1)}.bg-\\[\\#22c55e\\]\\/20{background-color:oklab(72.2746% -.165574 .0972219/.2)}.bg-\\[\\#26c2a3\\]\\/15{background-color:oklab(73.0306% -.130016 .0114784/.15)}.bg-\\[\\#93b8ff\\]{background-color:#93b8ff}.bg-\\[\\#93b8ff\\]\\/15{background-color:oklab(78.2932% -.0135243 -.108862/.15)}.bg-\\[\\#894e40\\]{background-color:#894e40}.bg-\\[\\#894e40\\]\\/10{background-color:oklab(48.9937% .0687896 .0468269/.1)}.bg-\\[\\#894e40\\]\\/15{background-color:oklab(48.9937% .0687896 .0468269/.15)}.bg-\\[\\#894e40\\]\\/20{background-color:oklab(48.9937% .0687896 .0468269/.2)}.bg-\\[\\#894e40\\]\\/25{background-color:oklab(48.9937% .0687896 .0468269/.25)}.bg-\\[\\#894e40\\]\\/30{background-color:oklab(48.9937% .0687896 .0468269/.3)}.bg-\\[\\#894e40\\]\\/\\[0\\.09\\]{background-color:oklab(48.9937% .0687896 .0468269/.09)}.bg-\\[\\#894e40\\]\\/\\[0\\.10\\]{background-color:oklab(48.9937% .0687896 .0468269/.1)}.bg-\\[\\#894e40\\]\\/\\[0\\.14\\]{background-color:oklab(48.9937% .0687896 .0468269/.14)}.bg-\\[\\#05060D\\]{background-color:#05060d}.bg-\\[\\#5865F2\\]\\/15{background-color:oklab(57.7436% .0140405 -.208618/.15)}.bg-\\[\\#06060b\\]{background-color:#06060b}.bg-\\[\\#11121C\\]{background-color:#11121c}.bg-\\[\\#13141F\\]{background-color:#13141f}.bg-\\[\\#080912\\]{background-color:#080912}.bg-\\[\\#121222\\]{background-color:#121222}.bg-\\[\\#131320\\]{background-color:#131320}.bg-\\[\\#272522\\]{background-color:#272522}.bg-\\[\\#769656\\]{background-color:#769656}.bg-\\[\\#c084fc\\]\\/20{background-color:oklab(72.1685% .102613 -.143838/.2)}.bg-\\[\\#f7c631\\]\\/10{background-color:oklab(84.6835% .00296777 .160941/.1)}.bg-\\[\\#fed39a\\]{background-color:#fed39a}.bg-\\[\\#fed39a\\]\\/10{background-color:oklab(89.075% .0239006 .0840762/.1)}.bg-\\[\\#fed39a\\]\\/12{background-color:oklab(89.075% .0239006 .0840762/.12)}.bg-\\[\\#fed39a\\]\\/15{background-color:oklab(89.075% .0239006 .0840762/.15)}.bg-\\[\\#fed39a\\]\\/20{background-color:oklab(89.075% .0239006 .0840762/.2)}.bg-\\[\\#fed39a\\]\\/\\[0\\.06\\]{background-color:oklab(89.075% .0239006 .0840762/.06)}.bg-\\[\\#ff7769\\]\\/10{background-color:oklab(72.7265% .148971 .0788977/.1)}.bg-\\[\\#ffffff\\]{background-color:#fff}.bg-\\[hsl\\(235_21\\%_13\\%\\)\\]{background-color:#1a1b28}.bg-\\[hsl\\(240_20\\%_5\\%_\\/_0\\.78\\)\\]{background-color:#0a0a0fc7}.bg-\\[rgba\\(34\\,197\\,94\\,0\\.07\\)\\]{background-color:#22c55e12}.bg-\\[rgba\\(34\\,197\\,94\\,0\\.08\\)\\]{background-color:#22c55e14}.bg-\\[rgba\\(239\\,68\\,68\\,0\\.08\\)\\]{background-color:#ef444414}.bg-\\[rgba\\(245\\,158\\,11\\,0\\.08\\)\\]{background-color:#f59e0b14}.bg-amber-500{background-color:var(--color-amber-500)}.bg-amber-500\\/10{background-color:#f99c001a}@supports (color:color-mix(in lab, red, red)){.bg-amber-500\\/10{background-color:color-mix(in oklab, var(--color-amber-500) 10%, transparent)}}.bg-amber-500\\/15{background-color:#f99c0026}@supports (color:color-mix(in lab, red, red)){.bg-amber-500\\/15{background-color:color-mix(in oklab, var(--color-amber-500) 15%, transparent)}}.bg-amber-500\\/20{background-color:#f99c0033}@supports (color:color-mix(in lab, red, red)){.bg-amber-500\\/20{background-color:color-mix(in oklab, var(--color-amber-500) 20%, transparent)}}.bg-black{background-color:var(--color-black)}.bg-black\\/30{background-color:#0000004d}@supports (color:color-mix(in lab, red, red)){.bg-black\\/30{background-color:color-mix(in oklab, var(--color-black) 30%, transparent)}}.bg-black\\/35{background-color:#00000059}@supports (color:color-mix(in lab, red, red)){.bg-black\\/35{background-color:color-mix(in oklab, var(--color-black) 35%, transparent)}}.bg-black\\/75{background-color:#000000bf}@supports (color:color-mix(in lab, red, red)){.bg-black\\/75{background-color:color-mix(in oklab, var(--color-black) 75%, transparent)}}.bg-blue-500{background-color:var(--color-blue-500)}.bg-emerald-500{background-color:var(--color-emerald-500)}.bg-emerald-500\\/10{background-color:#00bb7f1a}@supports (color:color-mix(in lab, red, red)){.bg-emerald-500\\/10{background-color:color-mix(in oklab, var(--color-emerald-500) 10%, transparent)}}.bg-emerald-500\\/15{background-color:#00bb7f26}@supports (color:color-mix(in lab, red, red)){.bg-emerald-500\\/15{background-color:color-mix(in oklab, var(--color-emerald-500) 15%, transparent)}}.bg-emerald-950{background-color:var(--color-emerald-950)}.bg-emerald-950\\/40{background-color:#002c2266}@supports (color:color-mix(in lab, red, red)){.bg-emerald-950\\/40{background-color:color-mix(in oklab, var(--color-emerald-950) 40%, transparent)}}.bg-indigo-500{background-color:var(--color-indigo-500)}.bg-indigo-500\\/20{background-color:#625fff33}@supports (color:color-mix(in lab, red, red)){.bg-indigo-500\\/20{background-color:color-mix(in oklab, var(--color-indigo-500) 20%, transparent)}}.bg-indigo-600{background-color:var(--color-indigo-600)}.bg-purple-500{background-color:var(--color-purple-500)}.bg-purple-500\\/15{background-color:#ac4bff26}@supports (color:color-mix(in lab, red, red)){.bg-purple-500\\/15{background-color:color-mix(in oklab, var(--color-purple-500) 15%, transparent)}}.bg-purple-950{background-color:var(--color-purple-950)}.bg-purple-950\\/30{background-color:#3c03664d}@supports (color:color-mix(in lab, red, red)){.bg-purple-950\\/30{background-color:color-mix(in oklab, var(--color-purple-950) 30%, transparent)}}.bg-red-500{background-color:var(--color-red-500)}.bg-red-500\\/10{background-color:#fb2c361a}@supports (color:color-mix(in lab, red, red)){.bg-red-500\\/10{background-color:color-mix(in oklab, var(--color-red-500) 10%, transparent)}}.bg-rose-500{background-color:var(--color-rose-500)}.bg-rose-500\\/15{background-color:#ff235726}@supports (color:color-mix(in lab, red, red)){.bg-rose-500\\/15{background-color:color-mix(in oklab, var(--color-rose-500) 15%, transparent)}}.bg-rose-500\\/20{background-color:#ff235733}@supports (color:color-mix(in lab, red, red)){.bg-rose-500\\/20{background-color:color-mix(in oklab, var(--color-rose-500) 20%, transparent)}}.bg-rose-950{background-color:var(--color-rose-950)}.bg-rose-950\\/30{background-color:#4d02184d}@supports (color:color-mix(in lab, red, red)){.bg-rose-950\\/30{background-color:color-mix(in oklab, var(--color-rose-950) 30%, transparent)}}.bg-rose-950\\/40{background-color:#4d021866}@supports (color:color-mix(in lab, red, red)){.bg-rose-950\\/40{background-color:color-mix(in oklab, var(--color-rose-950) 40%, transparent)}}.bg-transparent{background-color:#0000}.bg-white{background-color:var(--color-white)}.bg-white\\/5{background-color:#ffffff0d}@supports (color:color-mix(in lab, red, red)){.bg-white\\/5{background-color:color-mix(in oklab, var(--color-white) 5%, transparent)}}.bg-white\\/10{background-color:#ffffff1a}@supports (color:color-mix(in lab, red, red)){.bg-white\\/10{background-color:color-mix(in oklab, var(--color-white) 10%, transparent)}}.bg-white\\/20{background-color:#fff3}@supports (color:color-mix(in lab, red, red)){.bg-white\\/20{background-color:color-mix(in oklab, var(--color-white) 20%, transparent)}}.bg-white\\/\\[0\\.02\\]{background-color:#ffffff05}@supports (color:color-mix(in lab, red, red)){.bg-white\\/\\[0\\.02\\]{background-color:color-mix(in oklab, var(--color-white) 2%, transparent)}}.bg-white\\/\\[0\\.03\\]{background-color:#ffffff08}@supports (color:color-mix(in lab, red, red)){.bg-white\\/\\[0\\.03\\]{background-color:color-mix(in oklab, var(--color-white) 3%, transparent)}}.bg-white\\/\\[0\\.04\\]{background-color:#ffffff0a}@supports (color:color-mix(in lab, red, red)){.bg-white\\/\\[0\\.04\\]{background-color:color-mix(in oklab, var(--color-white) 4%, transparent)}}.bg-white\\/\\[0\\.05\\]{background-color:#ffffff0d}@supports (color:color-mix(in lab, red, red)){.bg-white\\/\\[0\\.05\\]{background-color:color-mix(in oklab, var(--color-white) 5%, transparent)}}.bg-white\\/\\[0\\.08\\]{background-color:#ffffff14}@supports (color:color-mix(in lab, red, red)){.bg-white\\/\\[0\\.08\\]{background-color:color-mix(in oklab, var(--color-white) 8%, transparent)}}.bg-white\\/\\[0\\.015\\]{background-color:#ffffff04}@supports (color:color-mix(in lab, red, red)){.bg-white\\/\\[0\\.015\\]{background-color:color-mix(in oklab, var(--color-white) 1.5%, transparent)}}.bg-white\\/\\[0\\.018\\]{background-color:#ffffff05}@supports (color:color-mix(in lab, red, red)){.bg-white\\/\\[0\\.018\\]{background-color:color-mix(in oklab, var(--color-white) 1.8%, transparent)}}.bg-white\\/\\[0\\.025\\]{background-color:#ffffff06}@supports (color:color-mix(in lab, red, red)){.bg-white\\/\\[0\\.025\\]{background-color:color-mix(in oklab, var(--color-white) 2.5%, transparent)}}.bg-white\\/\\[0\\.035\\]{background-color:#ffffff09}@supports (color:color-mix(in lab, red, red)){.bg-white\\/\\[0\\.035\\]{background-color:color-mix(in oklab, var(--color-white) 3.5%, transparent)}}.bg-yellow-500{background-color:var(--color-yellow-500)}.bg-yellow-500\\/15{background-color:#edb20026}@supports (color:color-mix(in lab, red, red)){.bg-yellow-500\\/15{background-color:color-mix(in oklab, var(--color-yellow-500) 15%, transparent)}}.bg-yellow-950{background-color:var(--color-yellow-950)}.bg-yellow-950\\/40{background-color:#43200466}@supports (color:color-mix(in lab, red, red)){.bg-yellow-950\\/40{background-color:color-mix(in oklab, var(--color-yellow-950) 40%, transparent)}}.bg-zinc-700{background-color:var(--color-zinc-700)}.bg-zinc-800{background-color:var(--color-zinc-800)}.bg-zinc-800\\/80{background-color:#27272acc}@supports (color:color-mix(in lab, red, red)){.bg-zinc-800\\/80{background-color:color-mix(in oklab, var(--color-zinc-800) 80%, transparent)}}.bg-zinc-800\\/90{background-color:#27272ae6}@supports (color:color-mix(in lab, red, red)){.bg-zinc-800\\/90{background-color:color-mix(in oklab, var(--color-zinc-800) 90%, transparent)}}.bg-zinc-900{background-color:var(--color-zinc-900)}.bg-zinc-900\\/60{background-color:#18181b99}@supports (color:color-mix(in lab, red, red)){.bg-zinc-900\\/60{background-color:color-mix(in oklab, var(--color-zinc-900) 60%, transparent)}}.bg-zinc-950{background-color:var(--color-zinc-950)}.bg-gradient-to-b{--tw-gradient-position:to bottom in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-br{--tw-gradient-position:to bottom right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-r{--tw-gradient-position:to right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.from-\\[\\#93b8ff\\]\\/\\[0\\.09\\]{--tw-gradient-from:oklab(78.2932% -.0135243 -.108862/.09);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-\\[\\#894e40\\]{--tw-gradient-from:#894e40;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-\\[\\#894e40\\]\\/15{--tw-gradient-from:oklab(48.9937% .0687896 .0468269/.15);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-\\[\\#894e40\\]\\/30{--tw-gradient-from:oklab(48.9937% .0687896 .0468269/.3);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-\\[\\#fed39a\\]\\/\\[0\\.09\\]{--tw-gradient-from:oklab(89.075% .0239006 .0840762/.09);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-white{--tw-gradient-from:var(--color-white);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-white\\/\\[0\\.04\\]{--tw-gradient-from:#ffffff0a}@supports (color:color-mix(in lab, red, red)){.from-white\\/\\[0\\.04\\]{--tw-gradient-from:color-mix(in oklab, var(--color-white) 4%, transparent)}}.from-white\\/\\[0\\.04\\]{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-white\\/\\[0\\.08\\]{--tw-gradient-from:#ffffff14}@supports (color:color-mix(in lab, red, red)){.from-white\\/\\[0\\.08\\]{--tw-gradient-from:color-mix(in oklab, var(--color-white) 8%, transparent)}}.from-white\\/\\[0\\.08\\]{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.via-white{--tw-gradient-via:var(--color-white);--tw-gradient-via-stops:var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.via-white\\/\\[0\\.03\\]{--tw-gradient-via:#ffffff08}@supports (color:color-mix(in lab, red, red)){.via-white\\/\\[0\\.03\\]{--tw-gradient-via:color-mix(in oklab, var(--color-white) 3%, transparent)}}.via-white\\/\\[0\\.03\\]{--tw-gradient-via-stops:var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.to-\\[\\#0d0d18\\]{--tw-gradient-to:#0d0d18;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-\\[\\#93b8ff\\]\\/\\[0\\.05\\]{--tw-gradient-to:oklab(78.2932% -.0135243 -.108862/.05);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-\\[\\#894e40\\]\\/15{--tw-gradient-to:oklab(48.9937% .0687896 .0468269/.15);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-\\[\\#a86250\\]{--tw-gradient-to:#a86250;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-\\[\\#fed39a\\]\\/\\[0\\.05\\]{--tw-gradient-to:oklab(89.075% .0239006 .0840762/.05);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-transparent{--tw-gradient-to:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-white{--tw-gradient-to:var(--color-white);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-white\\/\\[0\\.02\\]{--tw-gradient-to:#ffffff05}@supports (color:color-mix(in lab, red, red)){.to-white\\/\\[0\\.02\\]{--tw-gradient-to:color-mix(in oklab, var(--color-white) 2%, transparent)}}.to-white\\/\\[0\\.02\\]{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.object-contain{object-fit:contain}.object-cover{object-fit:cover}.p-0{padding:calc(var(--spacing) * 0)}.p-0\\.5{padding:calc(var(--spacing) * .5)}.p-1{padding:calc(var(--spacing) * 1)}.p-2{padding:calc(var(--spacing) * 2)}.p-2\\.5{padding:calc(var(--spacing) * 2.5)}.p-3{padding:calc(var(--spacing) * 3)}.p-3\\.5{padding:calc(var(--spacing) * 3.5)}.p-4{padding:calc(var(--spacing) * 4)}.p-5{padding:calc(var(--spacing) * 5)}.p-6{padding:calc(var(--spacing) * 6)}.p-\\[3px\\]{padding:3px}.p-\\[7px\\]{padding:7px}.p-\\[12px\\]{padding:12px}.p-\\[15px\\]{padding:15px}.p-\\[16px\\]{padding:16px}.p-\\[18px_16px_16px\\]{padding:18px 16px 16px}.p-\\[22px_18px_18px\\]{padding:22px 18px 18px}.p-\\[24px\\]{padding:24px}.px-1{padding-inline:calc(var(--spacing) * 1)}.px-1\\.5{padding-inline:calc(var(--spacing) * 1.5)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-5{padding-inline:calc(var(--spacing) * 5)}.px-6{padding-inline:calc(var(--spacing) * 6)}.px-\\[5px\\]{padding-inline:5px}.px-\\[6px\\]{padding-inline:6px}.px-\\[8px\\]{padding-inline:8px}.px-\\[10px\\]{padding-inline:10px}.px-\\[14px\\]{padding-inline:14px}.px-\\[20px\\]{padding-inline:20px}.py-0{padding-block:calc(var(--spacing) * 0)}.py-0\\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:calc(var(--spacing) * 1)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\\.5{padding-block:calc(var(--spacing) * 2.5)}.py-3{padding-block:calc(var(--spacing) * 3)}.py-6{padding-block:calc(var(--spacing) * 6)}.py-8{padding-block:calc(var(--spacing) * 8)}.py-12{padding-block:calc(var(--spacing) * 12)}.py-\\[2px\\]{padding-block:2px}.py-\\[3px\\]{padding-block:3px}.py-\\[6px\\]{padding-block:6px}.py-\\[8px\\]{padding-block:8px}.py-\\[11px\\]{padding-block:11px}.py-\\[12px\\]{padding-block:12px}.py-\\[14px\\]{padding-block:14px}.pt-1{padding-top:calc(var(--spacing) * 1)}.pt-2{padding-top:calc(var(--spacing) * 2)}.pt-2\\.5{padding-top:calc(var(--spacing) * 2.5)}.pt-3{padding-top:calc(var(--spacing) * 3)}.pt-\\[2px\\]{padding-top:2px}.pt-\\[7px\\]{padding-top:7px}.pt-\\[8px\\]{padding-top:8px}.pt-\\[14px\\]{padding-top:14px}.pt-\\[16px\\]{padding-top:16px}.pt-\\[20px\\]{padding-top:20px}.pr-1{padding-right:calc(var(--spacing) * 1)}.pr-3{padding-right:calc(var(--spacing) * 3)}.pr-8{padding-right:calc(var(--spacing) * 8)}.pb-0{padding-bottom:calc(var(--spacing) * 0)}.pb-0\\.5{padding-bottom:calc(var(--spacing) * .5)}.pb-2{padding-bottom:calc(var(--spacing) * 2)}.pb-2\\.5{padding-bottom:calc(var(--spacing) * 2.5)}.pb-\\[14px\\]{padding-bottom:14px}.pb-\\[18px\\]{padding-bottom:18px}.pl-8{padding-left:calc(var(--spacing) * 8)}.pl-\\[26px\\]{padding-left:26px}.pl-\\[36px\\]{padding-left:36px}.text-center{text-align:center}.text-left{text-align:left}.text-right{text-align:right}.align-middle{vertical-align:middle}.font-\\[-apple-system\\,BlinkMacSystemFont\\,\\'Segoe_UI\\'\\,sans-serif\\]{font-family:-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif}.font-mono{font-family:var(--font-mono)}.font-sans{font-family:var(--font-sans)}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[8px\\]{font-size:8px}.text-\\[9px\\]{font-size:9px}.text-\\[10px\\]{font-size:10px}.text-\\[11\\.5px\\]{font-size:11.5px}.text-\\[11px\\]{font-size:11px}.text-\\[12\\.5px\\]{font-size:12.5px}.text-\\[12px\\]{font-size:12px}.text-\\[13px\\]{font-size:13px}.text-\\[14px\\]{font-size:14px}.text-\\[15px\\]{font-size:15px}.text-\\[16px\\]{font-size:16px}.text-\\[17px\\]{font-size:17px}.text-\\[18px\\]{font-size:18px}.text-\\[19px\\]{font-size:19px}.text-\\[20px\\]{font-size:20px}.text-\\[21px\\]{font-size:21px}.text-\\[28px\\]{font-size:28px}.text-\\[32px\\]{font-size:32px}.text-\\[36px\\]{font-size:36px}.leading-5{--tw-leading:calc(var(--spacing) * 5);line-height:calc(var(--spacing) * 5)}.leading-\\[1\\.5\\]{--tw-leading:1.5;line-height:1.5}.leading-\\[1\\.35\\]{--tw-leading:1.35;line-height:1.35}.leading-\\[1\\.45\\]{--tw-leading:1.45;line-height:1.45}.leading-\\[16px\\]{--tw-leading:16px;line-height:16px}.leading-\\[17px\\]{--tw-leading:17px;line-height:17px}.leading-\\[18px\\]{--tw-leading:18px;line-height:18px}.leading-\\[19px\\]{--tw-leading:19px;line-height:19px}.leading-\\[20px\\]{--tw-leading:20px;line-height:20px}.leading-\\[21px\\]{--tw-leading:21px;line-height:21px}.leading-\\[22px\\]{--tw-leading:22px;line-height:22px}.leading-\\[26px\\]{--tw-leading:26px;line-height:26px}.leading-none{--tw-leading:1;line-height:1}.leading-relaxed{--tw-leading:var(--leading-relaxed);line-height:var(--leading-relaxed)}.leading-snug{--tw-leading:var(--leading-snug);line-height:var(--leading-snug)}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-black{--tw-font-weight:var(--font-weight-black);font-weight:var(--font-weight-black)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-extrabold{--tw-font-weight:var(--font-weight-extrabold);font-weight:var(--font-weight-extrabold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-\\[-0\\.2px\\]{--tw-tracking:-.2px;letter-spacing:-.2px}.tracking-\\[-0\\.3px\\]{--tw-tracking:-.3px;letter-spacing:-.3px}.tracking-\\[-0\\.8px\\]{--tw-tracking:-.8px;letter-spacing:-.8px}.tracking-\\[-0\\.25px\\]{--tw-tracking:-.25px;letter-spacing:-.25px}.tracking-\\[0\\.01em\\]{--tw-tracking:.01em;letter-spacing:.01em}.tracking-\\[0\\.2em\\]{--tw-tracking:.2em;letter-spacing:.2em}.tracking-\\[0\\.2px\\]{--tw-tracking:.2px;letter-spacing:.2px}.tracking-\\[0\\.04em\\]{--tw-tracking:.04em;letter-spacing:.04em}.tracking-\\[0\\.06em\\]{--tw-tracking:.06em;letter-spacing:.06em}.tracking-\\[0\\.08em\\]{--tw-tracking:.08em;letter-spacing:.08em}.tracking-\\[0\\.10em\\]{--tw-tracking:.1em;letter-spacing:.1em}.tracking-\\[0\\.12em\\]{--tw-tracking:.12em;letter-spacing:.12em}.tracking-\\[0\\.13em\\]{--tw-tracking:.13em;letter-spacing:.13em}.tracking-\\[0\\.15em\\]{--tw-tracking:.15em;letter-spacing:.15em}.tracking-\\[0\\.16em\\]{--tw-tracking:.16em;letter-spacing:.16em}.tracking-\\[0\\.20em\\]{--tw-tracking:.2em;letter-spacing:.2em}.tracking-tight{--tw-tracking:var(--tracking-tight);letter-spacing:var(--tracking-tight)}.tracking-wide{--tw-tracking:var(--tracking-wide);letter-spacing:var(--tracking-wide)}.tracking-wider{--tw-tracking:var(--tracking-wider);letter-spacing:var(--tracking-wider)}.break-words{overflow-wrap:break-word}.text-\\[\\#6f594c\\]{color:#6f594c}.text-\\[\\#22c55e\\]{color:#22c55e}.text-\\[\\#26c2a3\\]{color:#26c2a3}.text-\\[\\#86efac\\]{color:#86efac}.text-\\[\\#93b8ff\\]{color:#93b8ff}.text-\\[\\#749bbf\\]{color:#749bbf}.text-\\[\\#5865F2\\]{color:#5865f2}.text-\\[\\#44444c\\]{color:#44444c}.text-\\[\\#52525b\\]{color:#52525b}.text-\\[\\#71717a\\]{color:#71717a}.text-\\[\\#E4E4E7\\]{color:#e4e4e7}.text-\\[\\#a1a1aa\\]{color:#a1a1aa}.text-\\[\\#a66150\\]{color:#a66150}.text-\\[\\#c7d2fe\\]{color:#c7d2fe}.text-\\[\\#cd0e2b\\]{color:#cd0e2b}.text-\\[\\#d6d6d6\\]{color:#d6d6d6}.text-\\[\\#e4e4e7\\]{color:#e4e4e7}.text-\\[\\#f7c631\\]{color:#f7c631}.text-\\[\\#f7d86b\\]{color:#f7d86b}.text-\\[\\#fca5a5\\]{color:#fca5a5}.text-\\[\\#fde68a\\]{color:#fde68a}.text-\\[\\#fed39a\\]{color:#fed39a}.text-\\[\\#ff9b91\\]{color:#ff9b91}.text-\\[hsl\\(142_76\\%_36\\%\\)\\]{color:#16a249}.text-\\[hsl\\(240_5\\%_35\\%\\)\\]{color:#55555e}.text-\\[hsl\\(240_5\\%_45\\%\\)\\]{color:#6d6d78}.text-\\[hsl\\(240_5\\%_50\\%\\)\\]{color:#797986}.text-\\[hsl\\(240_5\\%_65\\%\\)\\]{color:#a1a1aa}.text-\\[hsl\\(240_6\\%_90\\%\\)\\]{color:#e4e4e7}.text-amber-300{color:var(--color-amber-300)}.text-amber-400{color:var(--color-amber-400)}.text-black{color:var(--color-black)}.text-emerald-300{color:var(--color-emerald-300)}.text-emerald-400{color:var(--color-emerald-400)}.text-indigo-300{color:var(--color-indigo-300)}.text-indigo-400{color:var(--color-indigo-400)}.text-purple-200{color:var(--color-purple-200)}.text-purple-300{color:var(--color-purple-300)}.text-purple-400{color:var(--color-purple-400)}.text-red-300{color:var(--color-red-300)}.text-red-400{color:var(--color-red-400)}.text-rose-200{color:var(--color-rose-200)}.text-rose-300{color:var(--color-rose-300)}.text-rose-300\\/90{color:#ffa2aee6}@supports (color:color-mix(in lab, red, red)){.text-rose-300\\/90{color:color-mix(in oklab, var(--color-rose-300) 90%, transparent)}}.text-rose-400{color:var(--color-rose-400)}.text-white{color:var(--color-white)}.text-white\\/60{color:#fff9}@supports (color:color-mix(in lab, red, red)){.text-white\\/60{color:color-mix(in oklab, var(--color-white) 60%, transparent)}}.text-yellow-200{color:var(--color-yellow-200)}.text-yellow-300{color:var(--color-yellow-300)}.text-yellow-400{color:var(--color-yellow-400)}.text-zinc-100{color:var(--color-zinc-100)}.text-zinc-200{color:var(--color-zinc-200)}.text-zinc-300{color:var(--color-zinc-300)}.text-zinc-400{color:var(--color-zinc-400)}.text-zinc-500{color:var(--color-zinc-500)}.text-zinc-600{color:var(--color-zinc-600)}.capitalize{text-transform:capitalize}.lowercase{text-transform:lowercase}.uppercase{text-transform:uppercase}.italic{font-style:italic}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)}.underline{text-decoration-line:underline}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.placeholder-zinc-500::placeholder{color:var(--color-zinc-500)}.opacity-0{opacity:0}.opacity-25{opacity:.25}.opacity-35{opacity:.35}.opacity-40{opacity:.4}.opacity-60{opacity:.6}.opacity-65{opacity:.65}.opacity-70{opacity:.7}.opacity-85{opacity:.85}.opacity-100{opacity:1}.mix-blend-luminosity{mix-blend-mode:luminosity}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_0_0_1px_rgba\\(137\\,78\\,64\\,0\\.08\\)\\,0_6px_20px_rgba\\(137\\,78\\,64\\,0\\.10\\)\\]{--tw-shadow:0 0 0 1px var(--tw-shadow-color,#894e4014), 0 6px 20px var(--tw-shadow-color,#894e401a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_0_0_1px_rgba\\(232\\,184\\,106\\,0\\.15\\)\\,0_0_14px_rgba\\(232\\,184\\,106\\,0\\.18\\)\\]{--tw-shadow:0 0 0 1px var(--tw-shadow-color,#e8b86a26), 0 0 14px var(--tw-shadow-color,#e8b86a2e);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(34\\,197\\,94\\,0\\.45\\)\\]{--tw-shadow:0 0 8px var(--tw-shadow-color,#22c55e73);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(254\\,211\\,154\\,0\\.45\\)\\]{--tw-shadow:0 0 8px var(--tw-shadow-color,#fed39a73);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_0_12px_rgba\\(254\\,211\\,154\\,0\\.06\\)\\]{--tw-shadow:0 0 12px var(--tw-shadow-color,#fed39a0f);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_0_20px_rgba\\(147\\,184\\,255\\,0\\.08\\)\\]{--tw-shadow:0 0 20px var(--tw-shadow-color,#93b8ff14);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_0_20px_rgba\\(254\\,211\\,154\\,0\\.08\\)\\]{--tw-shadow:0 0 20px var(--tw-shadow-color,#fed39a14);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_2px_8px_rgba\\(0\\,0\\,0\\,0\\.5\\)\\]{--tw-shadow:0 2px 8px var(--tw-shadow-color,#00000080);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_2px_8px_rgba\\(0\\,0\\,0\\,0\\.6\\)\\]{--tw-shadow:0 2px 8px var(--tw-shadow-color,#0009);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_4px_20px_rgba\\(137\\,78\\,64\\,0\\.22\\)\\]{--tw-shadow:0 4px 20px var(--tw-shadow-color,#894e4038);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_6px_20px_rgba\\(137\\,78\\,64\\,0\\.35\\)\\]{--tw-shadow:0 6px 20px var(--tw-shadow-color,#894e4059);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_8px_32px_rgba\\(0\\,0\\,0\\,0\\.4\\)\\]{--tw-shadow:0 8px 32px var(--tw-shadow-color,#0006);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_8px_32px_rgba\\(0\\,0\\,0\\,0\\.45\\)\\]{--tw-shadow:0 8px 32px var(--tw-shadow-color,#00000073);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_8px_32px_rgba\\(0\\,0\\,0\\,0\\.60\\)\\]{--tw-shadow:0 8px 32px var(--tw-shadow-color,#0009);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_12px_40px_rgba\\(0\\,0\\,0\\,0\\.7\\)\\]{--tw-shadow:0 12px 40px var(--tw-shadow-color,#000000b3);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_24px_60px_rgba\\(0\\,0\\,0\\,0\\.85\\)\\]{--tw-shadow:0 24px 60px var(--tw-shadow-color,#000000d9);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_24px_80px_rgba\\(0\\,0\\,0\\,0\\.55\\)\\]{--tw-shadow:0 24px 80px var(--tw-shadow-color,#0000008c);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[inset_0_1px_0_rgba\\(255\\,255\\,255\\,0\\.04\\)\\,0_4px_18px_-8px_rgba\\(0\\,0\\,0\\,0\\.35\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,#ffffff0a), 0 4px 18px -8px var(--tw-shadow-color,#00000059);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[inset_0_1px_0_rgba\\(255\\,255\\,255\\,0\\.015\\)\\]{--tw-shadow:inset 0 1px 0 var(--tw-shadow-color,#ffffff04);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-inner{--tw-shadow:inset 0 2px 4px 0 var(--tw-shadow-color,#0000000d);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a), 0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-md{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a), 0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-sm{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-1{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-\\[\\#fed39a\\]\\/40{--tw-ring-color:oklab(89.075% .0239006 .0840762/.4)}.blur{--tw-blur:blur(8px);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.blur-xl{--tw-blur:blur(var(--blur-xl));filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.drop-shadow{--tw-drop-shadow-size:drop-shadow(0 1px 2px var(--tw-drop-shadow-color,#0000001a)) drop-shadow(0 1px 1px var(--tw-drop-shadow-color,#0000000f));--tw-drop-shadow:drop-shadow(0 1px 2px #0000001a) drop-shadow(0 1px 1px #0000000f);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.drop-shadow-\\[0_2px_4px_rgba\\(0\\,0\\,0\\,0\\.35\\)\\]{--tw-drop-shadow-size:drop-shadow(0 2px 4px var(--tw-drop-shadow-color,#00000059));--tw-drop-shadow:var(--tw-drop-shadow-size);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.invert{--tw-invert:invert(100%);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.filter{filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.backdrop-blur-\\[2px\\]{--tw-backdrop-blur:blur(2px);-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-blur-\\[3px\\]{--tw-backdrop-blur:blur(3px);-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-blur-md{--tw-backdrop-blur:blur(var(--blur-md));-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,border-color\\,box-shadow\\]{transition-property:background-color,border-color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[background-color\\,box-shadow\\]{transition-property:background-color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-75{--tw-duration:75ms;transition-duration:75ms}.duration-150{--tw-duration:.15s;transition-duration:.15s}.duration-180{--tw-duration:.18s;transition-duration:.18s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-250{--tw-duration:.25s;transition-duration:.25s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.ease-in{--tw-ease:var(--ease-in);transition-timing-function:var(--ease-in)}.ease-in-out{--tw-ease:var(--ease-in-out);transition-timing-function:var(--ease-in-out)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}@media (hover:hover){.group-hover\\:border-\\[\\#894e40\\]\\/\\[0\\.75\\]:is(:where(.group):hover *){border-color:oklab(48.9937% .0687896 .0468269/.75)}.group-hover\\:bg-white\\/\\[0\\.08\\]:is(:where(.group):hover *){background-color:#ffffff14}@supports (color:color-mix(in lab, red, red)){.group-hover\\:bg-white\\/\\[0\\.08\\]:is(:where(.group):hover *){background-color:color-mix(in oklab, var(--color-white) 8%, transparent)}}}.placeholder\\:text-zinc-500::placeholder{color:var(--color-zinc-500)}@media (hover:hover){.hover\\:-translate-y-\\[1px\\]:hover{--tw-translate-y:calc(1px * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.hover\\:scale-110:hover{--tw-scale-x:110%;--tw-scale-y:110%;--tw-scale-z:110%;scale:var(--tw-scale-x) var(--tw-scale-y)}.hover\\:scale-\\[1\\.02\\]:hover{scale:1.02}.hover\\:scale-\\[1\\.05\\]:hover{scale:1.05}.hover\\:border-\\[\\#4C63FF\\]:hover{border-color:#4c63ff}.hover\\:border-\\[\\#894e40\\]\\/50:hover{border-color:oklab(48.9937% .0687896 .0468269/.5)}.hover\\:border-\\[\\#894e40\\]\\/\\[0\\.55\\]:hover{border-color:oklab(48.9937% .0687896 .0468269/.55)}.hover\\:border-indigo-400\\/50:hover{border-color:#7d87ff80}@supports (color:color-mix(in lab, red, red)){.hover\\:border-indigo-400\\/50:hover{border-color:color-mix(in oklab, var(--color-indigo-400) 50%, transparent)}}.hover\\:border-red-500\\/20:hover{border-color:#fb2c3633}@supports (color:color-mix(in lab, red, red)){.hover\\:border-red-500\\/20:hover{border-color:color-mix(in oklab, var(--color-red-500) 20%, transparent)}}.hover\\:border-white\\/10:hover{border-color:#ffffff1a}@supports (color:color-mix(in lab, red, red)){.hover\\:border-white\\/10:hover{border-color:color-mix(in oklab, var(--color-white) 10%, transparent)}}.hover\\:border-white\\/15:hover{border-color:#ffffff26}@supports (color:color-mix(in lab, red, red)){.hover\\:border-white\\/15:hover{border-color:color-mix(in oklab, var(--color-white) 15%, transparent)}}.hover\\:border-white\\/20:hover{border-color:#fff3}@supports (color:color-mix(in lab, red, red)){.hover\\:border-white\\/20:hover{border-color:color-mix(in oklab, var(--color-white) 20%, transparent)}}.hover\\:border-white\\/\\[0\\.07\\]:hover{border-color:#ffffff12}@supports (color:color-mix(in lab, red, red)){.hover\\:border-white\\/\\[0\\.07\\]:hover{border-color:color-mix(in oklab, var(--color-white) 7.0%, transparent)}}.hover\\:border-white\\/\\[0\\.09\\]:hover{border-color:#ffffff17}@supports (color:color-mix(in lab, red, red)){.hover\\:border-white\\/\\[0\\.09\\]:hover{border-color:color-mix(in oklab, var(--color-white) 9%, transparent)}}.hover\\:border-zinc-500:hover{border-color:var(--color-zinc-500)}.hover\\:bg-\\[\\#894e40\\]:hover{background-color:#894e40}.hover\\:bg-\\[\\#894e40\\]\\/\\[0\\.045\\]:hover{background-color:oklab(48.9937% .0687896 .0468269/.045)}.hover\\:bg-\\[\\#5865F2\\]\\/25:hover{background-color:oklab(57.7436% .0140405 -.208618/.25)}.hover\\:bg-\\[\\#181926\\]:hover{background-color:#181926}.hover\\:bg-\\[\\#232436\\]:hover{background-color:#232436}.hover\\:bg-\\[\\#232866\\]:hover{background-color:#232866}.hover\\:bg-\\[\\#a05c4d\\]:hover{background-color:#a05c4d}.hover\\:bg-\\[\\#a15c4c\\]:hover{background-color:#a15c4c}.hover\\:bg-\\[\\#a66150\\]:hover{background-color:#a66150}.hover\\:bg-amber-500\\/25:hover{background-color:#f99c0040}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-amber-500\\/25:hover{background-color:color-mix(in oklab, var(--color-amber-500) 25%, transparent)}}.hover\\:bg-amber-500\\/30:hover{background-color:#f99c004d}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-amber-500\\/30:hover{background-color:color-mix(in oklab, var(--color-amber-500) 30%, transparent)}}.hover\\:bg-emerald-400:hover{background-color:var(--color-emerald-400)}.hover\\:bg-indigo-500:hover{background-color:var(--color-indigo-500)}.hover\\:bg-indigo-500\\/30:hover{background-color:#625fff4d}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-indigo-500\\/30:hover{background-color:color-mix(in oklab, var(--color-indigo-500) 30%, transparent)}}.hover\\:bg-red-500\\/10:hover{background-color:#fb2c361a}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-red-500\\/10:hover{background-color:color-mix(in oklab, var(--color-red-500) 10%, transparent)}}.hover\\:bg-red-500\\/15:hover{background-color:#fb2c3626}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-red-500\\/15:hover{background-color:color-mix(in oklab, var(--color-red-500) 15%, transparent)}}.hover\\:bg-white\\/5:hover{background-color:#ffffff0d}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-white\\/5:hover{background-color:color-mix(in oklab, var(--color-white) 5%, transparent)}}.hover\\:bg-white\\/10:hover{background-color:#ffffff1a}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-white\\/10:hover{background-color:color-mix(in oklab, var(--color-white) 10%, transparent)}}.hover\\:bg-white\\/15:hover{background-color:#ffffff26}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-white\\/15:hover{background-color:color-mix(in oklab, var(--color-white) 15%, transparent)}}.hover\\:bg-white\\/40:hover{background-color:#fff6}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-white\\/40:hover{background-color:color-mix(in oklab, var(--color-white) 40%, transparent)}}.hover\\:bg-white\\/\\[0\\.04\\]:hover{background-color:#ffffff0a}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-white\\/\\[0\\.04\\]:hover{background-color:color-mix(in oklab, var(--color-white) 4%, transparent)}}.hover\\:bg-white\\/\\[0\\.06\\]:hover{background-color:#ffffff0f}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-white\\/\\[0\\.06\\]:hover{background-color:color-mix(in oklab, var(--color-white) 6%, transparent)}}.hover\\:bg-white\\/\\[0\\.08\\]:hover{background-color:#ffffff14}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-white\\/\\[0\\.08\\]:hover{background-color:color-mix(in oklab, var(--color-white) 8%, transparent)}}.hover\\:bg-zinc-700:hover{background-color:var(--color-zinc-700)}.hover\\:bg-zinc-700\\/80:hover{background-color:#3f3f46cc}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-zinc-700\\/80:hover{background-color:color-mix(in oklab, var(--color-zinc-700) 80%, transparent)}}.hover\\:from-\\[\\#9d5949\\]:hover{--tw-gradient-from:#9d5949;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.hover\\:to-\\[\\#ba6f5c\\]:hover{--tw-gradient-to:#ba6f5c;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.hover\\:text-\\[\\#d4d4d8\\]:hover{color:#d4d4d8}.hover\\:text-\\[\\#fed39a\\]:hover{color:#fed39a}.hover\\:text-indigo-300:hover{color:var(--color-indigo-300)}.hover\\:text-red-300:hover{color:var(--color-red-300)}.hover\\:text-red-400:hover{color:var(--color-red-400)}.hover\\:text-white:hover{color:var(--color-white)}.hover\\:text-zinc-200:hover{color:var(--color-zinc-200)}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_0_0_1px_rgba\\(76\\,99\\,255\\,0\\.25\\)\\,0_8px_24px_rgba\\(76\\,99\\,255\\,0\\.22\\)\\]:hover{--tw-shadow:0 0 0 1px var(--tw-shadow-color,#4c63ff40), 0 8px 24px var(--tw-shadow-color,#4c63ff38);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.hover\\:shadow-\\[0_6px_22px_rgba\\(0\\,0\\,0\\,0\\.18\\)\\]:hover{--tw-shadow:0 6px 22px var(--tw-shadow-color,#0000002e);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.hover\\:shadow-\\[0_6px_26px_rgba\\(137\\,78\\,64\\,0\\.30\\)\\]:hover{--tw-shadow:0 6px 26px var(--tw-shadow-color,#894e404d);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}}.focus\\:border-\\[\\#894e40\\]:focus{border-color:#894e40}.focus\\:ring-2:focus{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.focus\\:ring-\\[\\#894e40\\]\\/25:focus{--tw-ring-color:oklab(48.9937% .0687896 .0468269/.25)}.focus\\:ring-emerald-400\\/50:focus{--tw-ring-color:#00d29480}@supports (color:color-mix(in lab, red, red)){.focus\\:ring-emerald-400\\/50:focus{--tw-ring-color:color-mix(in oklab, var(--color-emerald-400) 50%, transparent)}}.focus\\:ring-emerald-500\\/40:focus{--tw-ring-color:#00bb7f66}@supports (color:color-mix(in lab, red, red)){.focus\\:ring-emerald-500\\/40:focus{--tw-ring-color:color-mix(in oklab, var(--color-emerald-500) 40%, transparent)}}.focus\\:outline-none:focus{--tw-outline-style:none;outline-style:none}.focus-visible\\:ring-1:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.focus-visible\\:ring-2:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.focus-visible\\:ring-\\[\\#894e40\\]\\/\\[0\\.55\\]:focus-visible{--tw-ring-color:oklab(48.9937% .0687896 .0468269/.55)}.focus-visible\\:ring-\\[\\#894e40\\]\\/\\[0\\.60\\]:focus-visible{--tw-ring-color:oklab(48.9937% .0687896 .0468269/.6)}.focus-visible\\:ring-white\\/20:focus-visible{--tw-ring-color:#fff3}@supports (color:color-mix(in lab, red, red)){.focus-visible\\:ring-white\\/20:focus-visible{--tw-ring-color:color-mix(in oklab, var(--color-white) 20%, transparent)}}.focus-visible\\:ring-offset-2:focus-visible{--tw-ring-offset-width:2px;--tw-ring-offset-shadow:var(--tw-ring-inset,) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color)}.focus-visible\\:ring-offset-\\[\\#0A0A14\\]:focus-visible{--tw-ring-offset-color:#0a0a14}.focus-visible\\:outline-none:focus-visible{--tw-outline-style:none;outline-style:none}.active\\:scale-95:active{--tw-scale-x:95%;--tw-scale-y:95%;--tw-scale-z:95%;scale:var(--tw-scale-x) var(--tw-scale-y)}.active\\:scale-\\[0\\.94\\]:active{scale:.94}.active\\:scale-\\[0\\.98\\]:active{scale:.98}.active\\:scale-\\[0\\.985\\]:active{scale:.985}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}@media (width>=40rem){.sm\\:w-8{width:calc(var(--spacing) * 8)}}@media (width>=64rem){.lg\\:flex-row{flex-direction:row}.lg\\:items-start{align-items:flex-start}}}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif}::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:0 0}::-webkit-scrollbar-thumb{background:#ffffff14;border-radius:4px}::-webkit-scrollbar-thumb:hover{background:#ffffff26}::selection{color:#e4e4e7;background:#6366f14d}@property --tw-scale-x{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-y{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-z{syntax:\"*\";inherits:false;initial-value:1}@property --tw-rotate-x{syntax:\"*\";inherits:false}@property --tw-rotate-y{syntax:\"*\";inherits:false}@property --tw-rotate-z{syntax:\"*\";inherits:false}@property --tw-skew-x{syntax:\"*\";inherits:false}@property --tw-skew-y{syntax:\"*\";inherits:false}@property --tw-space-y-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:\"*\";inherits:false}@property --tw-gradient-from{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:\"*\";inherits:false}@property --tw-gradient-via-stops{syntax:\"*\";inherits:false}@property --tw-gradient-from-position{syntax:\"<length-percentage>\";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:\"<length-percentage>\";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:\"<length-percentage>\";inherits:false;initial-value:100%}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-tracking{syntax:\"*\";inherits:false}@property --tw-ordinal{syntax:\"*\";inherits:false}@property --tw-slashed-zero{syntax:\"*\";inherits:false}@property --tw-numeric-figure{syntax:\"*\";inherits:false}@property --tw-numeric-spacing{syntax:\"*\";inherits:false}@property --tw-numeric-fraction{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-backdrop-blur{syntax:\"*\";inherits:false}@property --tw-backdrop-brightness{syntax:\"*\";inherits:false}@property --tw-backdrop-contrast{syntax:\"*\";inherits:false}@property --tw-backdrop-grayscale{syntax:\"*\";inherits:false}@property --tw-backdrop-hue-rotate{syntax:\"*\";inherits:false}@property --tw-backdrop-invert{syntax:\"*\";inherits:false}@property --tw-backdrop-opacity{syntax:\"*\";inherits:false}@property --tw-backdrop-saturate{syntax:\"*\";inherits:false}@property --tw-backdrop-sepia{syntax:\"*\";inherits:false}@property --tw-duration{syntax:\"*\";inherits:false}@property --tw-ease{syntax:\"*\";inherits:false}@property --tw-translate-x{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-y{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-z{syntax:\"*\";inherits:false;initial-value:0}@keyframes spin{to{transform:rotate(360deg)}}@keyframes pulse{50%{opacity:.5}}", fe = null, Q = null;
Be(localVar1787 => { localVar1787 && At(); });
function rn() {
    const localVar1788 = localVar0001;
    if (se()) {
        At();
        return;
    }
    if (!window["location"]["hostname"]["includes"]("chess.com"))
        return;
    const localVar1789 = window["location"]["pathname"];
    if (!localVar1789['includes']("/play") && !localVar1789["includes"]("/game"))
        return;
    const localVar1790 = Ce();
    if (!localVar1790) {
        if (Q) {
            try {
                Q["unmount"]();
            }
            catch { }
            Q = null, fe = null;
        }
        return;
    }
    const localVar1791 = localVar1790["querySelector"]("[data-chessassist=\"eval-bar-root\"]");
    if (localVar1791 && fe === localVar1790 && Q)
        return;
    if (Q) {
        try {
            Q["unmount"]();
        }
        catch { }
        Q = null, fe = null;
    }
    localVar1791 && localVar1791['remove'](), window["getComputedStyle"](localVar1790)["position"] === 'static' && (localVar1790['style']['position'] = "relative"), window["getComputedStyle"](localVar1790)['overflow'] === 'hidden' && (localVar1790["style"]["overflow"] = 'visible'), localVar1790["parentElement"] && window["getComputedStyle"](localVar1790["parentElement"])["overflow"] === "hidden" && (localVar1790["parentElement"]["style"]["overflow"] = "visible");
    const localVar1792 = document['createElement']("div");
    localVar1792["setAttribute"]("data-chessassist", "eval-bar-root"), localVar1792["style"]["position"] = "absolute", localVar1792["style"]["top"] = '0', localVar1792["style"]["left"] = '0', localVar1792["style"]["width"] = "100%", localVar1792["style"]["height"] = "100%", localVar1792["style"]["pointerEvents"] = "none", localVar1792['style']["zIndex"] = "100";
    const localVar1793 = localVar1792["attachShadow"]({ 'mode': "open" }), localVar1794 = document["createElement"]('style');
    localVar1794['textContent'] = Po, localVar1793["appendChild"](localVar1794);
    const localVar1795 = document["createElement"]("div");
    localVar1795["style"]["width"] = "100%", localVar1795["style"]["height"] = "100%", localVar1795["style"]["position"] = 'relative', localVar1795["style"]["pointerEvents"] = 'none', localVar1793["appendChild"](localVar1795), localVar1790['appendChild'](localVar1792), Q = (0x0, Ke["createRoot"])(localVar1795), Q['render']((0x0, D["jsx"])(Qe, { 'evaluation': dt, 'mate': pt, 'flipped': ut })), fe = localVar1790;
}
var dt = 0x0, pt = null, ut = !0x1;
function nn(localVar1796, localVar1797 = null, localVar1798 = !0x1) {
    const localVar1799 = localVar0001;
    if (se()) {
        At();
        return;
    }
    dt = localVar1796, pt = localVar1797, ut = localVar1798, (!Q || !fe || !document["contains"](fe)) && rn(), Q && Q["render"]((0x0, D["jsx"])(Qe, { 'evaluation': dt, 'mate': pt, 'flipped': ut }));
}
function At() {
    const localVar1800 = localVar0001;
    if (Q) {
        try {
            Q['unmount']();
        }
        catch { }
        Q = null, fe = null;
    }
    document["querySelectorAll"]("[data-chessassist=\"eval-bar-root\"]")["forEach"](localVar1801 => localVar1801["remove"]());
}
var Ht = null, Qt = null;
Be(localVar1802 => { localVar1802 && an(); });
function an() { const localVar1803 = localVar0001; Ht?.["unmount"](), Ht = null, Qt?.["remove"](), Qt = null; }
var ge = null, X = null, ht = 0x0, ft = null, gt = !0x1;
Be(localVar1804 => { localVar1804 && Tt(); });
function sn() {
    const localVar1805 = localVar0001;
    if (se()) {
        Tt();
        return;
    }
    if (typeof window > 'u' || !window["location"]["hostname"]["includes"]('lichess.org') || !St())
        return;
    const localVar1806 = Se();
    if (!localVar1806) {
        if (X) {
            try {
                X['unmount']();
            }
            catch { }
            X = null, ge = null;
        }
        return;
    }
    const localVar1807 = localVar1806["querySelector"]('[data-chessassist=\x22eval-bar-root\x22]');
    if (localVar1807 && ge === localVar1806 && X)
        return;
    if (X) {
        try {
            X["unmount"]();
        }
        catch { }
        X = null, ge = null;
    }
    localVar1807 && localVar1807["remove"](), window["getComputedStyle"](localVar1806)['position'] === 'static' && (localVar1806['style']['position'] = "relative"), window["getComputedStyle"](localVar1806)["overflow"] === "hidden" && (localVar1806["style"]['overflow'] = "visible"), localVar1806["parentElement"] && window["getComputedStyle"](localVar1806['parentElement'])["overflow"] === "hidden" && (localVar1806["parentElement"]["style"]["overflow"] = 'visible');
    const localVar1808 = document['createElement']("div");
    localVar1808["setAttribute"]("data-chessassist", 'eval-bar-root'), localVar1808["style"]["position"] = 'absolute', localVar1808["style"]["top"] = '0', localVar1808["style"]["left"] = '0', localVar1808["style"]["width"] = "100%", localVar1808["style"]['height'] = '100%', localVar1808['style']["pointerEvents"] = 'none', localVar1808["style"]['zIndex'] = "100";
    const localVar1809 = localVar1808["attachShadow"]({ 'mode': "open" }), localVar1810 = document["createElement"]('style');
    localVar1810["textContent"] = Po, localVar1809["appendChild"](localVar1810);
    const localVar1811 = document['createElement']("div");
    localVar1811["style"]["width"] = "100%", localVar1811["style"]["height"] = "100%", localVar1811["style"]["position"] = "relative", localVar1811['style']['pointerEvents'] = "none", localVar1809['appendChild'](localVar1811), localVar1806["appendChild"](localVar1808), X = (0x0, Ke['createRoot'])(localVar1811), X["render"]((0x0, D["jsx"])(Qe, { 'evaluation': ht, 'mate': ft, 'flipped': gt || Mt(localVar1806) })), ge = localVar1806;
}
function cn(localVar1812, localVar1813 = null, localVar1814 = !0x1) {
    const localVar1815 = localVar0001;
    if (se()) {
        Tt();
        return;
    }
    ht = localVar1812, ft = localVar1813, gt = localVar1814, (!X || !ge || !document["contains"](ge)) && sn(), X && X["render"]((0x0, D['jsx'])(Qe, { 'evaluation': ht, 'mate': ft, 'flipped': gt }));
}
function Tt() {
    const localVar1816 = localVar0001;
    if (X) {
        try {
            X["unmount"]();
        }
        catch { }
        X = null, ge = null;
    }
    document["querySelectorAll"]('[data-chessassist=\x22eval-bar-root\x22]')['forEach'](localVar1817 => localVar1817["remove"]());
}
function Xt(localVar1818, localVar1819 = null, localVar1820 = !0x1) { nn(localVar1818, localVar1819, localVar1820), cn(localVar1818, localVar1819, localVar1820); }
var Yt = '';
function Xe() { const localVar1821 = localVar0001; return typeof chrome < 'u' && (!!chrome?.["runtime"]?.["sendMessage"] || !!chrome?.['runtime']?.["onMessage"]); }
function ln(localVar1822, localVar1823 = !0x1) {
    const localVar1824 = localVar0001;
    if (!Xe())
        return;
    if (localVar1822["activityType"] === "heartbeat") {
        try {
            chrome['runtime']["sendMessage"]({ 'type': 'STREAMER_HEARTBEAT' })["catch"](() => { });
        }
        catch { }
        return;
    }
    const localVar1825 = localVar1822["arrows"]["map"](localVar1826 => ''["concat"](localVar1826["from"], '->')['concat'](localVar1826['to'], ':')["concat"](localVar1826["color"]))["join"]('|'), localVar1827 = ''["concat"](localVar1822["sessionId"], ':')["concat"](localVar1822['status'], ':')["concat"](localVar1822['positionRevision'], ':')["concat"](localVar1822["fen"], ':')["concat"](localVar1822["activeTurn"], ':')['concat'](localVar1825);
    if (!(!localVar1823 && localVar1827 === Yt)) {
        Yt = localVar1827;
        try {
            chrome["runtime"]["sendMessage"]({ 'type': "STREAMER_STATE_UPDATE", 'payload': localVar1822 })["catch"](() => { });
        }
        catch { }
    }
}
async function Tn(localVar1828) {
    const localVar1829 = localVar0001;
    if (!Xe())
        return null;
    try {
        return await chrome["runtime"]["sendMessage"]({ 'type': "STREAMER_REQUEST_INITIAL_STATE", 'payload': { 'targetTabId': localVar1828 } }) ?? null;
    }
    catch (localVar1830) {
        return console["debug"]?.("[OpenChess Streamer] Error requesting initial state:", localVar1830), null;
    }
}
async function Ln() {
    const localVar1831 = localVar0001;
    if (Xe())
        try {
            await chrome["runtime"]['sendMessage']({ 'type': "STREAMER_DISABLE_REQUEST" });
        }
        catch (localVar1832) {
            console['debug']?.("[OpenChess Streamer] Error requesting disable from page:", localVar1832);
        }
}
function Bn(localVar1833) {
    const localVar1834 = localVar0001;
    if (!Xe() || !chrome?.["runtime"]?.["onMessage"])
        return () => { };
    const localVar1835 = localVar1836 => { const localVar1837 = localVar1834; localVar1836 && typeof localVar1836 == "object" && "type" in localVar1836 && localVar1833(localVar1836); };
    return chrome["runtime"]["onMessage"]['addListener'](localVar1835), () => { const localVar1838 = localVar1834; chrome['runtime']["onMessage"]["removeListener"](localVar1835); };
}
var Mo = [], mt = [], _o, Ro, Io, Ao;
function To() {
    const localVar1839 = localVar0001;
    if (typeof window > 'u')
        return 'other';
    const localVar1840 = localVar0024(window["location"]['hostname']);
    return localVar1840 === 'chess' ? "chesscom" : localVar1840 === 'lichess' ? "lichess" : "other";
}
function dn(localVar1841 = 'move') { const localVar1842 = localVar0001, localVar1843 = ke(), localVar1844 = To(), localVar1845 = mt["length"] > 0x0 ? mt : localVar1844 === "lichess" ? tn() : Zr(); return { 'sourceTabId': 0x0, 'sessionId': localVar1843["sessionId"], 'platform': localVar1844, 'status': localVar1843["status"], 'activityType': localVar1841, 'playerColor': localVar1843["playerColor"], 'activeTurn': localVar1843['activeTurn'], 'fen': localVar1843["fen"], 'moveCount': localVar1843["moveCount"], 'positionRevision': localVar1843["positionRevision"], 'outcome': localVar1843["outcome"], 'whitePlayer': localVar1843["whitePlayer"], 'blackPlayer': localVar1843["blackPlayer"], 'arrows': localVar1845, 'suggestions': Mo, 'accuracy': Io, 'perfStats': Ao, 'evalScore': _o, 'currentDepth': Ro, 'timestamp': Date["now"]() }; }
function Lo(localVar1846 = "move", localVar1847 = !0x1) { !se() || To() === 'other' || ln(dn(localVar1846), localVar1847); }
function et(localVar1848, localVar1849, localVar1850, localVar1851) { Mo = localVar1848, mt = localVar1849, _o = localVar1850, Ro = localVar1851, se() && Lo('move'); }
function Re(localVar1852, localVar1853) { const localVar1854 = localVar0001; Io = localVar1852, Ao = localVar1853, se() && Lo("move"); }
var tt = [{ 'id': 'game_1', 'sessionId': "mock_game_1", 'status': "active", 'fen': "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3", 'board': "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3", 'pgn': "1. e4 e5 2. Nf3 Nc6", 'whitePlayer': "legend11", 'blackPlayer': 'MagnusCarlsen', 'playerColor': "White", 'activeTurn': "White", 'moveCount': 0x4, 'positionRevision': 0x1 }, { 'id': "game_2", 'sessionId': "mock_game_2", 'status': "active", 'fen': "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 2", 'board': "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 2", 'pgn': "1. e4 c5", 'whitePlayer': "Hikaru", 'blackPlayer': "legend11", 'playerColor': "Black", 'activeTurn': "White", 'moveCount': 0x2, 'positionRevision': 0x1 }, { 'id': "game_3", 'sessionId': "mock_game_3", 'status': "active", 'fen': "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 6 5", 'board': "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 6 5", 'pgn': "1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Nc3 Bc5", 'whitePlayer': "legend11", 'blackPlayer': "GarryKasparov", 'playerColor': "White", 'activeTurn': "White", 'moveCount': 0x8, 'positionRevision': 0x1 }], Zt = !0x1, Jt = -0x1, eo = '', pe = null;
function pn() {
    const localVar1855 = localVar0001;
    if (!(Zt || typeof document > 'u') && window["location"]["hostname"]["includes"]("chess.com"))
        try {
            const localVar1856 = document['createElement']("script");
            localVar1856['src'] = typeof chrome < 'u' && chrome["runtime"]?.["getURL"] ? chrome["runtime"]["getURL"]("engines/chesscom-page-bridge.js") : "/engines/chesscom-page-bridge.js", localVar1856['onload'] = () => { Zt = !0x0, localVar1856['remove'](); }, (document["head"] || document["documentElement"])["appendChild"](localVar1856);
        }
        catch (localVar1857) {
            console['debug']?.('[AutoPlay]\x20Could\x20not\x20inject\x20bridge\x20script:', localVar1857);
        }
}
function un(localVar1858, localVar1859, localVar1860, localVar1861 = 0xfa) {
    const localVar1862 = localVar0001;
    if (!localVar1860) {
        pe && (clearTimeout(pe), pe = null);
        return;
    }
    if (typeof window < 'u' && !window["location"]["hostname"]["includes"]('chess.com') || localVar1858["status"] !== 'active' || localVar1858['playerColor'] !== localVar1858["activeTurn"] || !localVar1859 || !localVar1859['move'] || localVar1859['move']["length"] < 0x4 || localVar1858["positionRevision"] === Jt || localVar1858["fen"] === eo)
        return;
    const localVar1863 = localVar1859["move"]["toLowerCase"](), localVar1864 = localVar1863["slice"](0x0, 0x2), localVar1865 = localVar1863["slice"](0x2, 0x4), localVar1866 = localVar1863["length"] > 0x4 ? localVar1863[0x4] : 'q';
    try {
        if (!new localVar0023(localVar1858["fen"])["moves"]({ 'verbose': !0x0 })["some"](localVar1867 => localVar1867["from"] === localVar1864 && localVar1867['to'] === localVar1865))
            return;
    }
    catch {
        return;
    }
    pn(), Jt = localVar1858['positionRevision'], eo = localVar1858["fen"], pe && clearTimeout(pe), pe = setTimeout(() => { const localVar1868 = localVar1862; pe = null, window["postMessage"]({ 'type': "CHESSASSIST_MOVE", 'from': localVar1864, 'to': localVar1865, 'promotion': localVar1866, 'delayMs': 0x32 }, '*'); }, localVar1861);
}
var to = '', ue = null, hn = [".game-over-secondary-actions-row-component button", 'button[data-cy=\x22new-game-button\x22]', "button.game-over-button-component", ".new-game-buttons-buttons button", ".arena-footer-component button", 'button.game-over-primary-cta-game-over-primary-cta', 'a.game-over-primary-cta-game-over-primary-cta', 'button[aria-label=\x22New\x201\x20min\x22],\x20button[aria-label=\x22New\x203\x20min\x22],\x20button[aria-label=\x22New\x205\x20min\x22],\x20button[aria-label=\x22New\x20Game\x22]', "button[aria-label=\"Rematch\"]"];
function fn(localVar1869, localVar1870) {
    const localVar1871 = localVar0001;
    if (!localVar1870) {
        ue && (clearTimeout(ue), ue = null);
        return;
    }
    typeof window < 'u' && !window["location"]['hostname']['includes']("chess.com") || localVar1869["status"] === "ended" && localVar1869["sessionId"] !== to && (to = localVar1869["sessionId"], ue && clearTimeout(ue), ue = setTimeout(() => {
        const localVar1872 = localVar1871;
        ue = null;
        let localVar1873 = !0x1;
        for (const localVar1874 of hn) {
            const localVar1875 = document["querySelectorAll"](localVar1874);
            for (const localVar1876 of localVar1875)
                if (localVar1876['isConnected'] && localVar1876["offsetParent"] !== null) {
                    localVar1876['click'](), localVar1873 = !0x0;
                    break;
                }
            if (localVar1873)
                break;
        }
    }, 0x9c4));
}
var gn = { 'stockfish': "Fuse S", 'komodo': "Fuse K", 'maia': "Maia 3 (Human Predictor)", 'torch': "Torch 4 Lite" }, Bo = { 'cardVariant': 'UP', 'cardBgColor': "rgba(34, 197, 94, 0.08)", 'cardBorderColor': "rgba(34, 197, 94, 0.18)", 'accuracy': 0x0, 'value': 0x0, 'accuColor': '#71717a', 'status': "Waiting", 'elo': 0x0, 'borderColor': "rgba(255, 255, 255, 0.08)", 'bgGradient': "linear-gradient(145deg, rgba(255, 255, 255, 0.03), rgba(255, 255, 255, 0.01))", 'shadowColor': "rgba(0, 0, 0, 0.2)", 'textColor': "#71717a", 'trendIcon': '-', 'trendText': "Pending" }, No = [{ 'label': "BEST", 'tooltip': "Best engine moves", 'value': 0x0, 'color': "#81b64c" }, { 'label': 'BRILL', 'tooltip': "Brilliant piece sacrifices", 'value': 0x0, 'color': "#26c2a3" }, { 'label': "GREAT", 'tooltip': "Great critical moves", 'value': 0x0, 'color': "#5c8bb0" }, { 'label': "EXCE", 'tooltip': "Excellent moves", 'value': 0x0, 'color': "#81b64c" }, { 'label': "GOOD", 'tooltip': "Good practical moves", 'value': 0x0, 'color': '#95b776' }, { 'label': "BOOK", 'tooltip': "Opening book moves", 'value': 0x0, 'color': '#d5a47d' }, { 'label': "FRCD", 'tooltip': "Forced legal moves", 'value': 0x0, 'color': "#96af8b" }, { 'label': "INACC", 'tooltip': "Inaccuracies", 'value': 0x0, 'color': "#f7c631" }, { 'label': "MIST", 'tooltip': "Mistakes", 'value': 0x0, 'color': '#ffa459' }, { 'label': 'MISS', 'tooltip': 'Missed\x20opportunities', 'value': 0x0, 'color': "#ff7769" }, { 'label': "BLUND", 'tooltip': "Blunders", 'value': 0x0, 'color': '#fa412d' }], zo = { 'config': { 'engine': 'stockfish', 'elo': 0x672, 'forceDepth': !0x1, 'personality': "Default", 'dynamism': 0x64, 'dynamismAuto': !0x1, 'kingSafety': 0x64, 'kingSafetyAuto': !0x0, 'variety': 0x0 }, 'engineName': "Fuse Stockfish", 'game': ke(), 'suggestions': [], 'accuracy': Bo, 'perfStats': No, 'isEvaluating': !0x1, 'currentDepth': 0x0, 'selectedPvIndex': null };
function mn(localVar1877, localVar1878) {
    const localVar1879 = localVar0001;
    switch (localVar1878["type"]) {
        case "UPDATE_CONFIG": return { ...localVar1877, 'config': { ...localVar1877["config"], ...localVar1878["payload"] } };
        case 'SET_GAME': return { ...localVar1877, 'game': localVar1878["payload"] };
        case 'SET_SUGGESTIONS': return { ...localVar1877, 'suggestions': localVar1878['payload'] };
        case "SET_ACCURACY": return { ...localVar1877, 'accuracy': localVar1878["payload"] };
        case "SET_PERF_STATS": return { ...localVar1877, 'perfStats': localVar1878["payload"] };
        case "SET_EVALUATING": return { ...localVar1877, 'isEvaluating': localVar1878["payload"] };
        case "SET_DEPTH": return { ...localVar1877, 'currentDepth': localVar1878["payload"] };
        case "SET_ENGINE_NAME": return { ...localVar1877, 'engineName': localVar1878["payload"] };
        case "SET_SELECTED_PV_INDEX": return { ...localVar1877, 'selectedPvIndex': localVar1878["payload"] };
        default: return localVar1877;
    }
}
var vn = (0x0, A['createContext'])({ 'state': zo, 'dispatch': () => { }, 'cycleMockGame': () => { }, 'refreshGame': () => { }, 'setSelectedPvIndex': () => { } });
function Nn({ children: localVar1880, requireAuth: localVar1881 = !0x0 }) {
    const localVar1882 = localVar0001, [localVar1883, localVar1884] = (0x0, A["useReducer"])(mn, zo), { settings: localVar1885 } = (0x0, A["useContext"])(localVar0022), { state: localVar1886, status: localVar1887, isAppReady: localVar1888, hasProvider: localVar1889 } = localVar0016(), localVar1890 = localVar1889 ? localVar1886 : void 0x0, localVar1891 = !localVar1881 || !localVar1889 || localVar1888 && localVar1887 === "ready", localVar1892 = localVar0019('elo_above_2900', localVar1890), localVar1893 = localVar0019('premium_personality', localVar1890), localVar1894 = localVar0019("opponent_best_move", localVar1890), localVar1895 = (0x0, A["useRef"])(localVar1891), localVar1896 = (0x0, A["useRef"])(localVar1890), localVar1897 = (0x0, A["useRef"])(localVar1894), localVar1898 = (0x0, A["useRef"])(0x1), localVar1899 = (0x0, A["useRef"])(null), localVar1900 = (0x0, A["useRef"])(null), localVar1901 = (0x0, A["useRef"])(0x0), localVar1902 = (0x0, A['useRef'])(''), localVar1903 = (0x0, A['useRef'])(localVar1885["engine"]["engine"] || "stockfish"), localVar1904 = (0x0, A["useRef"])(''), localVar1905 = (0x0, A["useRef"])("waiting"), localVar1906 = (0x0, A['useRef'])(0x0), localVar1907 = (0x0, A["useRef"])(0x1), localVar1908 = (0x0, A['useRef'])(0x0), localVar1909 = (0x0, A["useRef"])(new cr()), localVar1910 = (0x0, A["useRef"])(null), localVar1911 = (0x0, A["useRef"])([]), localVar1912 = (0x0, A["useRef"])([]);
    (0x0, A["useEffect"])(() => { localVar1896['current'] = localVar1890; }, [localVar1890]), (0x0, A['useEffect'])(() => { const localVar1913 = localVar1882; localVar1897['current'] = localVar1894, localVar1894 || (localVar1911['current'] = localVar1911["current"]["filter"](localVar1914 => localVar1914["badge"]?.["text"] !== "OPPONENT"), localVar1895["current"] && localVar1885["suggestions"]["displayMoves"] && localVar1911["current"]["length"] > 0x0 ? (we(localVar1911['current']), be(localVar1911['current'])) : (ne(), ie())); }, [localVar1894, localVar1885["suggestions"]['displayMoves']]), (0x0, A['useEffect'])(() => { const localVar1915 = localVar1882; localVar1895["current"] = localVar1891, localVar1891 || (localVar1898['current']++, localVar1900["current"] && (clearTimeout(localVar1900["current"]), localVar1900['current'] = null), localVar1899['current']?.["stop"]()["catch"](() => { }), localVar1902['current'] = '', localVar1884({ 'type': "SET_SUGGESTIONS", 'payload': [] }), localVar1884({ 'type': "SET_EVALUATING", 'payload': !0x1 }), localVar1884({ 'type': 'SET_DEPTH', 'payload': 0x0 }), localVar1884({ 'type': "SET_SELECTED_PV_INDEX", 'payload': null }), ne(), ie(), localVar1909['current']['reset']()); }, [localVar1891]), (0x0, A["useEffect"])(() => {
        const localVar1916 = localVar1882, localVar1917 = localVar1918 => { const localVar1919 = localVar0002; localVar1918?.["type"] === "CHESSASSIST_APP_LOCKED" && (localVar1898["current"]++, localVar1900["current"] && (clearTimeout(localVar1900["current"]), localVar1900["current"] = null), localVar1899["current"]?.["stop"]()["catch"](() => { }), localVar1902['current'] = '', localVar1884({ 'type': "SET_SUGGESTIONS", 'payload': [] }), localVar1884({ 'type': "SET_EVALUATING", 'payload': !0x1 }), localVar1884({ 'type': "SET_DEPTH", 'payload': 0x0 }), localVar1884({ 'type': 'SET_SELECTED_PV_INDEX', 'payload': null }), ne(), ie(), localVar1909["current"]["reset"]()); };
        if (typeof chrome < 'u' && chrome?.["runtime"]?.["onMessage"])
            return chrome["runtime"]["onMessage"]['addListener'](localVar1917), () => chrome["runtime"]["onMessage"]["removeListener"](localVar1917);
    }, []);
    const localVar1920 = (0x0, A["useCallback"])(localVar1921 => {
        const localVar1922 = localVar1882;
        if (localVar1910["current"] = localVar1921, localVar1884({ 'type': "SET_SELECTED_PV_INDEX", 'payload': localVar1921 }), localVar1921 !== null) {
            const localVar1923 = localVar1912["current"][localVar1921] || localVar1883["suggestions"][localVar1921];
            if (localVar1923?.['pv']?.['length']) {
                const localVar1924 = jt(localVar1923['pv']);
                we(localVar1924), be(localVar1924);
            }
        }
        else {
            const localVar1925 = localVar1911['current'];
            localVar1885["suggestions"]["displayMoves"] && localVar1925["length"] > 0x0 ? (we(localVar1925), be(localVar1925)) : (ne(), ie());
        }
    }, [localVar1885["suggestions"]["displayMoves"], localVar1883["suggestions"]]);
    (0x0, A["useEffect"])(() => {
        const localVar1926 = localVar1882;
        if (!localVar1891)
            return;
        localVar1899["current"] || (localVar1899["current"] = new Ut());
        const localVar1927 = localVar1885["engine"]["engine"] || "stockfish";
        localVar1903["current"] = localVar1927;
        const localVar1928 = { 'multiPV': localVar1885["suggestions"]["numberOfArrows"] || 0x3 };
        localVar1927 === 'komodo' ? (localVar1928["personality"] = localVar1885['engine']["personality"] ?? "Default", localVar1928["dynamism"] = localVar1885["engine"]["dynamismAuto"] ? void 0x0 : localVar1885["engine"]['dynamism'] ?? 0x64, localVar1928["kingSafety"] = localVar1885["engine"]['kingSafetyAuto'] ? void 0x0 : localVar1885["engine"]["kingSafety"] ?? 0x64) : localVar1927 === "maia" ? localVar1928["elo"] = localVar1885["engine"]["targetElo"] ?? 0x5dc : localVar1927 === 'stockfish' ? (localVar1928["elo"] = localVar1885["engine"]["targetElo"] ?? 0x672, localVar1928["forceDepth"] = localVar1885["engine"]["forceDepth"], localVar1928["threads"] = localVar1885["engine"]["threads"], localVar1928['hashMb'] = localVar1885["engine"]["hash"]) : localVar1927 === "torch" && (localVar1928["threads"] = localVar1885["engine"]['threads'], localVar1928["depth"] = localVar1885["engine"]['depth']);
        const localVar1929 = localVar1896['current'], localVar1930 = localVar0018(localVar1928, localVar1927, localVar1929);
        localVar1899["current"]["setActiveEngine"](localVar1927, localVar1930, localVar1929)["then"](() => {
            const localVar1931 = localVar1926;
            if (!localVar1895['current'])
                return;
            localVar1884({ 'type': "UPDATE_CONFIG", 'payload': { 'engine': localVar1927 } }), localVar1884({ 'type': "SET_ENGINE_NAME", 'payload': gn[localVar1927] || localVar1927 }), localVar1902["current"] = '';
            const localVar1932 = ke();
            localVar1932["status"] === "active" && Fe(localVar1932["fen"]) && (localVar1932["activeTurn"] === localVar1932['playerColor'] ? localVar1933(localVar1932) : localVar1897['current'] && localVar1885["suggestions"]['showOpponentMove'] && localVar1933(localVar1932, 0x1));
        })["catch"](localVar1934 => { const localVar1935 = localVar1926; console["debug"]?.("[EngineContext] Error switching engine:", localVar1934); });
    }, [localVar1891, localVar1892, localVar1893, localVar1885['engine']["engine"], localVar1885["engine"]["personality"], localVar1885["engine"]["dynamism"], localVar1885["engine"]["dynamismAuto"], localVar1885['engine']['kingSafety'], localVar1885["engine"]["kingSafetyAuto"], localVar1885['engine']['targetElo'], localVar1885["engine"]["forceDepth"], localVar1885["engine"]["threads"], localVar1885["engine"]["hash"], localVar1885['engine']['depth']]), (0x0, A['useEffect'])(() => { const localVar1936 = localVar1882; localVar1891 && localVar1899["current"] && localVar1899['current']["configure"]({ 'multiPV': localVar1885["suggestions"]["numberOfArrows"] || 0x3 }, localVar1896["current"])["catch"](() => { }); }, [localVar1891, localVar1885["suggestions"]["numberOfArrows"]]), (0x0, A['useEffect'])(() => {
        const localVar1937 = localVar1882;
        if (!localVar1891)
            return;
        localVar1899["current"] || (localVar1899["current"] = new Ut());
        const localVar1938 = localVar1898["current"], localVar1939 = localVar1899["current"]["onResult"](localVar1940 => {
            const localVar1941 = localVar1937;
            if (localVar1938 !== localVar1898['current'] || !localVar1895["current"] || localVar1940["engineId"] !== localVar1903["current"])
                return;
            const localVar1942 = ke();
            if (localVar1940["position"]["sessionId"] && localVar1904["current"] && localVar1940["position"]["sessionId"] !== ''["concat"](localVar1904["current"], '-')["concat"](localVar1907["current"]) && localVar1940["position"]["sessionId"] !== localVar1904["current"])
                return;
            if (localVar1942["status"] === "active" && localVar1940["lines"]['length'] > 0x0) {
                const { accuracy: localVar1943, perfStats: localVar1944 } = localVar1909["current"]["registerEvaluation"](localVar1940["position"]['fen'], localVar1940["lines"]);
                localVar1884({ 'type': "SET_ACCURACY", 'payload': localVar1943 }), localVar1884({ 'type': 'SET_PERF_STATS', 'payload': localVar1944 }), Re(localVar1943, localVar1944);
            }
            if (localVar1942["status"] === 'active' && localVar1940['position']["fen"] !== localVar1942["fen"])
                return;
            const localVar1945 = Date["now"](), localVar1946 = localVar1885["engine"]['gameSpeed'], localVar1947 = localVar1946 && localVar1946 !== "auto" ? localVar1946 : qe["categorizeGameSpeed"](), localVar1948 = qe["getBudget"](localVar1947, localVar1885["suggestions"]["numberOfArrows"] || 0x3);
            if (!localVar1940['isFinal'] && localVar1945 - localVar1908['current'] < localVar1948['uiThrottleMs'])
                return;
            localVar1908['current'] = localVar1945, localVar1884({ 'type': "SET_EVALUATING", 'payload': !localVar1940["isFinal"] }), localVar1884({ 'type': 'SET_DEPTH', 'payload': localVar1940["depthReached"] });
            const localVar1949 = localVar1942["activeTurn"] === localVar1942['playerColor'], localVar1950 = localVar0017(localVar1885['suggestions']['showOpponentMove'], localVar1896["current"]);
            if (!localVar1949) {
                let localVar1951 = [];
                if (localVar1950 && localVar1885['suggestions']["displayMoves"] && localVar1940["lines"][0x0]?.["bestMove"]) {
                    const localVar1952 = localVar1940["lines"][0x0]["bestMove"], localVar1953 = localVar1952['slice'](0x0, 0x2), localVar1954 = localVar1952["slice"](0x2, 0x4);
                    if (/^[a-h][1-8]$/['test'](localVar1953) && /^[a-h][1-8]$/['test'](localVar1954)) {
                        const localVar1955 = localVar1885["suggestions"]['opponentMoveColor'] || "#cd0e2b";
                        localVar1951 = [{ 'from': localVar1953, 'to': localVar1954, 'color': localVar1955, 'strokeWidth': 0x6, 'badge': { 'text': 'OPPONENT', 'background': localVar1955 } }], we(localVar1951), be(localVar1951);
                    }
                }
                else
                    ne(), ie();
                et([], localVar1951, localVar1940["lines"][0x0]?.["formattedScore"], localVar1940["depthReached"]);
                return;
            }
            const localVar1956 = localVar1885["suggestions"]["numberOfArrows"] || 0x3, localVar1957 = localVar1885['suggestions']['arrows']?.['map'](localVar1958 => localVar1958["color"]) || ["#22c55e", "#3b82f6", '#f59e0b'], localVar1959 = oe["toSuggestions"](localVar1940, localVar1957), localVar1960 = oe["toChessArrows"](localVar1940, localVar1957, localVar1956, localVar1950, localVar1885["suggestions"]['opponentMoveColor'] || "#cd0e2b", localVar1896["current"]);
            if (localVar1884({ 'type': "SET_SUGGESTIONS", 'payload': localVar1959 }), localVar1911["current"] = localVar1960, localVar1912["current"] = localVar1959, localVar1885["suggestions"]["displayMoves"]) {
                const localVar1961 = localVar1910["current"] !== null ? localVar1959[localVar1910["current"]]?.['pv'] : void 0x0;
                if (localVar1961 && localVar1961["length"] > 0x0) {
                    const localVar1962 = jt(localVar1961);
                    we(localVar1962), be(localVar1962);
                }
                else
                    localVar1960['length'] > 0x0 && (we(localVar1960), be(localVar1960));
            }
            if (et(localVar1959, localVar1960, localVar1940["lines"][0x0]?.["formattedScore"], localVar1940["depthReached"]), localVar1885["general"]["autoPlay"] && localVar1942["status"] === "active" && localVar1959[0x0] && un(localVar1942, localVar1959[0x0], !0x0, (() => {
                const localVar19670 = Math.max(0x0, Number(localVar1885["general"]["autoPlayMinDelay"]) || 0x0), localVar19671 = Math.max(localVar19670, Number(localVar1885["general"]["autoPlayMaxDelay"]) || localVar19670);
                return localVar19671 > localVar19670 ? Math.round(localVar19670 + Math.random() * (localVar19671 - localVar19670)) : localVar19670;
            })()), localVar1940["lines"][0x0]) {
                const localVar1963 = localVar1940["lines"][0x0]['score'], localVar1964 = localVar1942['activeTurn'] === "Black" ? 'b' : 'w', localVar1965 = localVar1942["playerColor"] === "Black", localVar1966 = localVar1964 === 'b';
                let localVar1967 = 0x0, localVar1968 = null;
                localVar1963["type"] === 'mate' ? (localVar1968 = localVar1966 ? -localVar1963["moves"] : localVar1963["moves"], localVar1967 = localVar1968 > 0x0 ? 0xa : -0xa) : localVar1967 = (localVar1966 ? -localVar1963['value'] : localVar1963["value"]) / 0x64, Xt(localVar1967, localVar1968, localVar1965);
            }
        });
        return () => { localVar1939(); };
    }, [localVar1885['suggestions']['numberOfArrows'], localVar1885["suggestions"]["displayMoves"], localVar1885["suggestions"]["showOpponentMove"], localVar1885["suggestions"]['opponentMoveColor'], localVar1885["suggestions"]["arrows"], localVar1885["engine"]['gameSpeed'], localVar1885["engine"]["engine"], localVar1891, localVar1894]);
    const localVar1933 = (localVar1969, localVar1970) => {
        const localVar1971 = localVar1882;
        if (!localVar1895["current"] || (localVar1899['current']?.['stop']()['catch'](() => { }), localVar1900['current'] && (clearTimeout(localVar1900['current']), localVar1900["current"] = null), !Fe(localVar1969["fen"])) || localVar1969["fen"] === localVar1902["current"])
            return;
        const localVar1972 = localVar1885["engine"]['gameSpeed'], localVar1973 = localVar1972 && localVar1972 !== "auto" ? localVar1972 : qe["categorizeGameSpeed"](), localVar1974 = qe["getBudget"](localVar1973, localVar1970 ?? (localVar1885["suggestions"]['numberOfArrows'] || 0x3), typeof navigator < 'u' ? navigator["hardwareConcurrency"] : 0x4);
        localVar1884({ 'type': 'SET_EVALUATING', 'payload': !0x0 }), localVar1900["current"] = setTimeout(() => { const localVar1975 = localVar1971; localVar1900["current"] = null, localVar1901['current'] = localVar1969["positionRevision"], localVar1902["current"] = localVar1969["fen"], localVar1899["current"]?.['submitPosition']({ 'fen': localVar1969["fen"], 'revision': localVar1969["positionRevision"], 'sessionId': ''["concat"](localVar1969["sessionId"], '-')["concat"](localVar1907["current"]) }, { 'depth': localVar1974['depth'], 'movetime': localVar1974["movetime"], 'multiPV': localVar1970 ?? localVar1974['multiPV'] })["catch"](localVar1976 => { const localVar1977 = localVar1975; console["debug"]?.('[EngineContext]\x20Error\x20evaluating\x20position:', localVar1976); }); }, localVar1974['debounceMs']);
    };
    (0x0, A["useEffect"])(() => {
        const localVar1978 = localVar1882;
        if (!localVar1891)
            return;
        const localVar1979 = Ue();
        localVar1884({ 'type': "SET_GAME", 'payload': localVar1979 }), localVar1979["status"] === "active" && Fe(localVar1979["fen"]) && (localVar1904['current'] = localVar1979['sessionId'], localVar1905['current'] = localVar1979['status'], localVar1906["current"] = localVar1979["moveCount"], localVar1909["current"]["recordPosition"](localVar1979)["then"](({ accuracy: localVar1980, perfStats: localVar1981 }) => { const localVar1982 = localVar1978; localVar1884({ 'type': "SET_ACCURACY", 'payload': localVar1980 }), localVar1884({ 'type': 'SET_PERF_STATS', 'payload': localVar1981 }), Re(localVar1980, localVar1981); })["catch"](() => { }), localVar1979["activeTurn"] === localVar1979["playerColor"] ? localVar1933(localVar1979) : localVar1933(localVar1979, 0x1));
        let localVar1983 = 0x0;
        const localVar1984 = setInterval(() => { const localVar1985 = localVar1978; localVar1983++; const localVar1986 = Ue(); localVar1986["status"] === "active" && Fe(localVar1986['fen']) ? (localVar1884({ 'type': "SET_GAME", 'payload': localVar1986 }), localVar1904["current"] = localVar1986["sessionId"], localVar1905['current'] = localVar1986["status"], localVar1906["current"] = localVar1986["moveCount"], localVar1909["current"]["recordPosition"](localVar1986)["then"](({ accuracy: localVar1987, perfStats: localVar1988 }) => { localVar1884({ 'type': 'SET_ACCURACY', 'payload': localVar1987 }), localVar1884({ 'type': 'SET_PERF_STATS', 'payload': localVar1988 }), Re(localVar1987, localVar1988); })["catch"](() => { }), localVar1986['fen'] !== localVar1902['current'] && (localVar1986["activeTurn"] === localVar1986['playerColor'] ? localVar1933(localVar1986) : localVar1933(localVar1986, 0x1)), clearInterval(localVar1984)) : localVar1983 >= 0x5 && clearInterval(localVar1984); }, 0x15e), localVar1989 = qr(localVar1990 => {
            const localVar1991 = localVar1978;
            if (localVar1884({ 'type': "SET_GAME", 'payload': localVar1990 }), localVar1990["sessionId"] !== localVar1904['current'] || localVar1905['current'] === "ended" && localVar1990['status'] === "active" || localVar1990['status'] === 'active' && localVar1990["moveCount"] < localVar1906["current"] && localVar1906['current'] > 0x1 || localVar1990['status'] === 'active' && localVar1990["moveCount"] <= 0x1 && localVar1905["current"] === 'ended' ? (localVar1907["current"]++, localVar1904["current"] = localVar1990["sessionId"], localVar1906["current"] = localVar1990["moveCount"], localVar1905["current"] = localVar1990["status"], localVar1900['current'] && (clearTimeout(localVar1900['current']), localVar1900["current"] = null), localVar1899["current"]?.["stop"]()["catch"](() => { }), localVar1909['current']["reset"](), localVar1884({ 'type': "SET_ACCURACY", 'payload': Bo }), localVar1884({ 'type': "SET_PERF_STATS", 'payload': No }), ne(), ie()) : (localVar1906["current"] = localVar1990['moveCount'], localVar1905['current'] = localVar1990['status']), localVar1990["status"] !== "active") {
                if (localVar1900["current"] && (clearTimeout(localVar1900["current"]), localVar1900['current'] = null), localVar1899["current"]?.["stop"]()['catch'](() => { }), localVar1901["current"] = localVar1990['positionRevision'], localVar1902["current"] = '', localVar1910['current'] = null, localVar1884({ 'type': "SET_SELECTED_PV_INDEX", 'payload': null }), localVar1884({ 'type': 'SET_SUGGESTIONS', 'payload': [] }), localVar1884({ 'type': "SET_EVALUATING", 'payload': !0x1 }), localVar1884({ 'type': "SET_DEPTH", 'payload': 0x0 }), ne(), ie(), Xt(0x0), et([], [], void 0x0, 0x0), localVar1990['status'] === 'ended') {
                    const localVar1992 = localVar1909['current']["getSnapshot"]();
                    localVar1884({ 'type': "SET_ACCURACY", 'payload': localVar1992["accuracy"] }), localVar1884({ 'type': "SET_PERF_STATS", 'payload': localVar1992["perfStats"] }), Re(localVar1992["accuracy"], localVar1992["perfStats"]), localVar1885["general"]["autoNextGame"] && fn(localVar1990, !0x0);
                }
                return;
            }
            if (localVar1909["current"]["recordPosition"](localVar1990)["then"](({ accuracy: localVar1993, perfStats: localVar1994 }) => { const localVar1995 = localVar1991; localVar1884({ 'type': 'SET_ACCURACY', 'payload': localVar1993 }), localVar1884({ 'type': "SET_PERF_STATS", 'payload': localVar1994 }), Re(localVar1993, localVar1994); })["catch"](() => { }), localVar1990["fen"] !== localVar1902["current"] && (localVar1910["current"] = null, localVar1884({ 'type': 'SET_SELECTED_PV_INDEX', 'payload': null })), localVar1990["activeTurn"] !== localVar1990['playerColor']) {
                localVar1910["current"] = null, localVar1884({ 'type': 'SET_SELECTED_PV_INDEX', 'payload': null }), localVar1884({ 'type': "SET_SUGGESTIONS", 'payload': [] }), ne(), ie(), localVar1933(localVar1990, 0x1);
                return;
            }
            ne(), ie(), localVar1933(localVar1990);
        });
        return () => { const localVar1996 = localVar1978; clearInterval(localVar1984), localVar1989(), localVar1900['current'] && clearTimeout(localVar1900["current"]); };
    }, [localVar1891, localVar1885["suggestions"]['numberOfArrows'], localVar1885['suggestions']['showOpponentMove'], localVar1885["engine"]['gameSpeed']]), (0x0, A['useEffect'])(() => () => { const localVar1997 = localVar1882; localVar1899["current"]?.["dispose"]()["catch"](() => { }); }, []);
    const localVar1998 = () => { Ue(); }, localVar1999 = () => { const localVar2000 = localVar1882; Ue()["status"] !== "active" && localVar1884({ 'type': "SET_GAME", 'payload': tt[(tt["findIndex"](localVar2001 => localVar2001['id'] === localVar1883["game"]['id']) + 0x1) % tt["length"]] }); };
    return (0x0, D["jsx"])(vn["Provider"], { 'value': { 'state': localVar1883, 'dispatch': localVar1884, 'cycleMockGame': localVar1999, 'refreshGame': localVar1998, 'setSelectedPvIndex': localVar1920 }, 'children': localVar1880 });
}
export { Ln as a, be as c, te as d, Mn as f, Bn as i, we as l, vn as n, Tn as o, Pn as p, Nn as r, Qe as s, gn as t, Eo as u };
