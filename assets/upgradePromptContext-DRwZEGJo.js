const localVar0001 = localVar0002;
(function (localVar0003, localVar0004) {
    const localVar0005 = localVar0002, localVar0006 = localVar0003();
    while (!![]) {
        try {
            const localVar0007 = -parseInt(localVar0005(0x124)) / 0x1 * (parseInt(localVar0005(0x16a)) / 0x2) + -parseInt(localVar0005(0x13d)) / 0x3 * (-parseInt(localVar0005(0x135)) / 0x4) + -parseInt(localVar0005(0x161)) / 0x5 + parseInt(localVar0005(0x12f)) / 0x6 + parseInt(localVar0005(0x163)) / 0x7 + parseInt(localVar0005(0x12b)) / 0x8 * (parseInt(localVar0005(0x162)) / 0x9) + -parseInt(localVar0005(0x105)) / 0xa * (parseInt(localVar0005(0xff)) / 0xb);
            if (localVar0007 === localVar0004)
                break;
            else
                localVar0006['push'](localVar0006['shift']());
        }
        catch (localVar0008) {
            localVar0006['push'](localVar0006['shift']());
        }
    }
}(localVar0009, 0x8123e));
import { a as localVar0010 } from './rolldown-runtime-CSytR4sT.js';
import { a as localVar0011, i as localVar0012 } from './vendor-motion-D-dcs_9n.js';
import { t as localVar0013 } from './vendor-react-BIwrJNxz.js';
import { t as localVar0014 } from './useAuth-GRNrT3ca.js';
import { c as localVar0015, f as localVar0016, i as localVar0017, l as localVar0018, s as localVar0019, t as localVar0020 } from './premiumService-C4ySviv8.js';
import { t as localVar0021 } from './createLucideIcon-aemTFJbx.js';
var y = localVar0010(localVar0011(), 0x1), F = localVar0013();
function N() { const localVar0022 = localVar0002; return typeof chrome < 'u' && chrome?.["storage"]?.["local"] != null; }
var L = { async 'get'(localVar0023) {
        const localVar0024 = localVar0002;
        try {
            if (N())
                return (await chrome["storage"]["local"]['get'](localVar0023))[localVar0023] ?? null;
            if (typeof localStorage < 'u') {
                const localVar0025 = localStorage['getItem'](localVar0023);
                return localVar0025 ? JSON["parse"](localVar0025) : null;
            }
        }
        catch (localVar0026) {
            console["debug"]?.("[OpenChess Storage] Error getting key \""["concat"](localVar0023, '\x22:'), localVar0026);
        }
        return null;
    }, async 'set'(localVar0027, localVar0028) {
        const localVar0029 = localVar0002;
        try {
            if (N()) {
                await chrome['storage']['local']["set"]({ [localVar0027]: localVar0028 });
                return;
            }
            typeof localStorage < 'u' && localStorage["setItem"](localVar0027, JSON["stringify"](localVar0028));
        }
        catch (localVar0030) {
            console["debug"]?.("[OpenChess Storage] Error setting key \""["concat"](localVar0027, '\x22:'), localVar0030);
        }
        typeof window < 'u' && window["dispatchEvent"] && window["dispatchEvent"](new CustomEvent("chessassist:storage", { 'detail': { 'key': localVar0027, 'newValue': localVar0028 } }));
    }, async 'remove'(localVar0031) {
        const localVar0032 = localVar0002;
        try {
            if (N()) {
                await chrome["storage"]['local']["remove"](localVar0031);
                return;
            }
            typeof localStorage < 'u' && localStorage["removeItem"](localVar0031);
        }
        catch (localVar0033) {
            console["debug"]?.('[OpenChess\x20Storage]\x20Error\x20removing\x20key\x20\x22'['concat'](localVar0031, '\x22:'), localVar0033);
        }
        typeof window < 'u' && window['dispatchEvent'] && window["dispatchEvent"](new CustomEvent("chessassist:storage", { 'detail': { 'key': localVar0031, 'newValue': null } }));
    }, 'onKeyChanged'(localVar0034, localVar0035) { const localVar0036 = localVar0002, localVar0037 = (localVar0038, localVar0039) => { const localVar0040 = localVar0002; localVar0039 === "local" && localVar0038[localVar0034] && localVar0035(localVar0038[localVar0034]["newValue"]); }; N() && chrome?.["storage"]?.["onChanged"]?.["addListener"] && chrome["storage"]["onChanged"]["addListener"](localVar0037); const localVar0041 = localVar0042 => { const localVar0043 = localVar0036, localVar0044 = localVar0042; localVar0044["detail"] && localVar0044["detail"]['key'] === localVar0034 && localVar0035(localVar0044["detail"]['newValue']); }; return typeof window < 'u' && window["addEventListener"] && window['addEventListener']("chessassist:storage", localVar0041), () => { const localVar0045 = localVar0036; typeof chrome < 'u' && chrome?.["storage"]?.["onChanged"]?.["removeListener"] && chrome["storage"]["onChanged"]["removeListener"](localVar0037), typeof window < 'u' && window['removeEventListener'] && window["removeEventListener"]('chessassist:storage', localVar0041); }; } }, re = [{ 'value': 'GM', 'label': "GM — Grandmaster" }, { 'value': 'IM', 'label': 'IM\x20—\x20International\x20Master' }, { 'value': 'FM', 'label': "FM — FIDE Master" }, { 'value': 'NM', 'label': "NM — National Master" }, { 'value': 'CM', 'label': 'CM\x20—\x20Candidate\x20Master' }, { 'value': "WGM", 'label': 'WGM\x20—\x20Woman\x20Grandmaster' }, { 'value': "WIM", 'label': "WIM — Woman International Master" }, { 'value': 'WFM', 'label': "WFM — Woman FIDE Master" }, { 'value': "WCM", 'label': "WCM — Woman Candidate Master" }, { 'value': "WNM", 'label': "WNM — Woman National Master" }], J = { 'GM': "Grandmaster", 'IM': "International Master", 'FM': "FIDE Master", 'NM': "National Master", 'CM': "Candidate Master", 'WGM': "Woman Grandmaster", 'WIM': "Woman International Master", 'WFM': "Woman FIDE Master", 'WCM': "Woman Candidate Master", 'WNM': "Woman National Master" };
function V(localVar0046) { const localVar0047 = localVar0001; return typeof localVar0046 == "string" && localVar0046 in J; }
var q = localVar0012(), C = "chessassist_settings", r = { 'general': { 'language': 'Auto\x20(browser\x20default)', 'anonymousNames': !0x1, 'fakeBadge': !0x1, 'fakeTitle': 'GM', 'autoReview': !0x0, 'autoGameEnd': !0x1, 'autoPlay': !0x1, 'autoPlayMinDelay': 0xfa, 'autoPlayMaxDelay': 0xfa, 'autoNextGame': !0x1, 'fontSize': "Normal", 'disableAnimations': !0x1, 'disableBanner': !0x1, 'streamerMode': !0x1 }, 'suggestions': { 'displayMoves': !0x0, 'numberOfArrows': 0x3, 'arrows': [{ 'label': "Arrow 1", 'color': "#22c55e" }, { 'label': "Arrow 2", 'color': "#3b82f6" }, { 'label': "Arrow 3", 'color': "#f59e0b" }], 'highlightSquares': !0x1, 'showOpponentMove': !0x1, 'opponentMoveColor': "#cd0e2b" }, 'engine': { 'engine': 'stockfish', 'eloBoost': 0x50, 'targetElo': 0x672, 'forceDepth': !0x1, 'gameSpeed': "auto", 'personality': "Default", 'stockfishPreset': "Casual", 'customTargetElo': 0x672, 'dynamism': 0x64, 'kingSafety': 0x64, 'variety': 0x0 } };
function I(localVar0048) {
    const localVar0049 = localVar0001;
    if (!localVar0048 || typeof localVar0048 != "object")
        return { ...r };
    const localVar0050 = localVar0048 && typeof localVar0048 == "object" ? localVar0048 : {}, localVar0051 = localVar0050["general"] && typeof localVar0050["general"] == "object" ? localVar0050['general'] : {}, localVar0052 = localVar0050['suggestions'] && typeof localVar0050["suggestions"] == 'object' ? localVar0050["suggestions"] : {}, localVar0053 = localVar0050["engine"] && typeof localVar0050["engine"] == 'object' ? localVar0050["engine"] : {}, localVar0054 = V(localVar0051["fakeTitle"]) ? localVar0051["fakeTitle"] : r["general"]["fakeTitle"];
    return { 'general': { ...r["general"], ...localVar0051, 'anonymousNames': typeof localVar0051['anonymousNames'] == "boolean" ? localVar0051["anonymousNames"] : r["general"]['anonymousNames'], 'fakeBadge': typeof localVar0051["fakeBadge"] == "boolean" ? localVar0051["fakeBadge"] : r["general"]['fakeBadge'], 'fakeTitle': localVar0054, 'autoPlay': typeof localVar0051['autoPlay'] == "boolean" ? localVar0051['autoPlay'] : r["general"]["autoPlay"], 'autoPlayMinDelay': typeof localVar0051["autoPlayMinDelay"] == "number" ? Math.max(0x0, localVar0051["autoPlayMinDelay"]) : r["general"]["autoPlayMinDelay"], 'autoPlayMaxDelay': typeof localVar0051["autoPlayMaxDelay"] == "number" ? Math.max(0x0, localVar0051["autoPlayMaxDelay"]) : r["general"]["autoPlayMaxDelay"], 'autoNextGame': typeof localVar0051["autoNextGame"] == "boolean" ? localVar0051["autoNextGame"] : r["general"]["autoNextGame"], 'streamerMode': typeof localVar0051['streamerMode'] == "boolean" ? localVar0051["streamerMode"] : r["general"]["streamerMode"] }, 'suggestions': { ...r["suggestions"], ...localVar0052, 'arrows': Array['isArray'](localVar0052["arrows"]) && localVar0052["arrows"]['length'] > 0x0 ? localVar0052["arrows"] : r['suggestions']["arrows"], 'showOpponentMove': typeof localVar0052["showOpponentMove"] == "boolean" ? localVar0052["showOpponentMove"] : r["suggestions"]["showOpponentMove"], 'opponentMoveColor': typeof localVar0052["opponentMoveColor"] == "string" ? localVar0052['opponentMoveColor'] : r["suggestions"]["opponentMoveColor"] }, 'engine': { ...r["engine"], ...localVar0053, 'targetElo': typeof localVar0053["targetElo"] == 'number' ? localVar0053["targetElo"] : r["engine"]['targetElo'], 'customTargetElo': typeof localVar0053["customTargetElo"] == 'number' ? localVar0053['customTargetElo'] : typeof localVar0053['targetElo'] == "number" ? localVar0053["targetElo"] : r["engine"]["customTargetElo"], 'personality': typeof localVar0053["personality"] == "string" ? localVar0053["personality"] : r["engine"]["personality"], 'stockfishPreset': typeof localVar0053["stockfishPreset"] == "string" ? localVar0053["stockfishPreset"] : r['engine']["stockfishPreset"], 'gameSpeed': localVar0053["gameSpeed"] || r["engine"]["gameSpeed"] } };
}
function P(localVar0055, localVar0056) {
    const localVar0057 = localVar0001;
    switch (localVar0056["type"]) {
        case "UPDATE_GENERAL": return { ...localVar0055, 'general': { ...localVar0055["general"], ...localVar0056['payload'] } };
        case "UPDATE_SUGGESTIONS": return { ...localVar0055, 'suggestions': { ...localVar0055["suggestions"], ...localVar0056["payload"] } };
        case 'UPDATE_ENGINE': return { ...localVar0055, 'engine': { ...localVar0055['engine'], ...localVar0056["payload"] } };
        case "SET_ALL": return { ...localVar0056["payload"] };
        case "RESET": return { ...r };
        default: return localVar0055;
    }
}
var K = (0x0, y["createContext"])({ 'settings': r, 'dispatch': () => { } });
function ie(localVar0058) {
    const localVar0059 = localVar0001, localVar0060 = (0x0, F['c'])(0x12), { children: localVar0061 } = localVar0058, { state: localVar0062 } = localVar0014(), localVar0063 = X;
    let localVar0064;
    localVar0060[0x0] === Symbol["for"]("react.memo_cache_sentinel") ? (localVar0064 = localVar0063(), localVar0060[0x0] = localVar0064) : localVar0064 = localVar0060[0x0];
    const [localVar0065, localVar0066] = (0x0, y["useReducer"])(P, localVar0064), localVar0067 = (0x0, y["useRef"])(!0x1), localVar0068 = (0x0, y["useRef"])(null);
    let localVar0069, localVar0070;
    localVar0060[0x1] === Symbol["for"]("react.memo_cache_sentinel") ? (localVar0069 = () => {
        const localVar0071 = localVar0059;
        let localVar0072 = !0x0;
        L['get'](C)["then"](localVar0073 => {
            const localVar0074 = localVar0071;
            if (localVar0072) {
                if (localVar0073) {
                    const localVar0075 = I(localVar0073);
                    localVar0068["current"] = JSON['stringify'](localVar0075), localVar0066({ 'type': 'SET_ALL', 'payload': localVar0075 });
                }
                localVar0067["current"] = !0x0;
            }
        })['catch'](localVar0076 => { const localVar0077 = localVar0071; console["debug"]?.("[OpenChess Settings] Failed to load settings from storage:", localVar0076), localVar0072 && (localVar0067["current"] = !0x0); });
        const localVar0078 = L['onKeyChanged'](C, localVar0079 => {
            const localVar0080 = localVar0071;
            if (!localVar0072 || !localVar0079)
                return;
            const localVar0081 = I(localVar0079), localVar0082 = JSON['stringify'](localVar0081);
            localVar0082 !== localVar0068["current"] && (localVar0068['current'] = localVar0082, localVar0066({ 'type': "SET_ALL", 'payload': localVar0081 }));
        });
        return () => { localVar0072 = !0x1, localVar0078(); };
    }, localVar0070 = [], localVar0060[0x1] = localVar0069, localVar0060[0x2] = localVar0070) : (localVar0069 = localVar0060[0x1], localVar0070 = localVar0060[0x2]), (0x0, y["useEffect"])(localVar0069, localVar0070);
    let localVar0083, localVar0084;
    localVar0060[0x3] !== localVar0065 ? (localVar0083 = () => {
        const localVar0085 = localVar0059;
        if (!localVar0067["current"])
            return;
        const localVar0086 = JSON["stringify"](localVar0065);
        localVar0086 !== localVar0068["current"] && (localVar0068["current"] = localVar0086, L["set"](C, localVar0065)["catch"](H));
    }, localVar0084 = [localVar0065], localVar0060[0x3] = localVar0065, localVar0060[0x4] = localVar0083, localVar0060[0x5] = localVar0084) : (localVar0083 = localVar0060[0x4], localVar0084 = localVar0060[0x5]), (0x0, y["useEffect"])(localVar0083, localVar0084);
    let localVar0087;
    localVar0060[0x6] !== localVar0062 || localVar0060[0x7] !== localVar0065 ? (localVar0087 = localVar0016(localVar0065, localVar0062), localVar0060[0x6] = localVar0062, localVar0060[0x7] = localVar0065, localVar0060[0x8] = localVar0087) : localVar0087 = localVar0060[0x8];
    const localVar0088 = localVar0087;
    let localVar0089;
    localVar0060[0x9] !== localVar0062 || localVar0060[0xa] !== localVar0065 ? (localVar0089 = localVar0090 => {
        const localVar0091 = localVar0059;
        if (localVar0090["type"] === "SET_ALL") {
            localVar0066({ 'type': "SET_ALL", 'payload': localVar0016(localVar0090["payload"], localVar0062) });
            return;
        }
        if (localVar0090['type'] === "UPDATE_GENERAL" || localVar0090["type"] === "UPDATE_SUGGESTIONS" || localVar0090["type"] === "UPDATE_ENGINE") {
            localVar0066({ 'type': "SET_ALL", 'payload': localVar0016(P(localVar0065, localVar0090), localVar0062) });
            return;
        }
        localVar0066(localVar0090);
    }, localVar0060[0x9] = localVar0062, localVar0060[0xa] = localVar0065, localVar0060[0xb] = localVar0089) : localVar0089 = localVar0060[0xb];
    const localVar0092 = localVar0089;
    let localVar0093;
    localVar0060[0xc] !== localVar0092 || localVar0060[0xd] !== localVar0088 ? (localVar0093 = { 'settings': localVar0088, 'dispatch': localVar0092 }, localVar0060[0xc] = localVar0092, localVar0060[0xd] = localVar0088, localVar0060[0xe] = localVar0093) : localVar0093 = localVar0060[0xe];
    let localVar0094;
    return localVar0060[0xf] !== localVar0061 || localVar0060[0x10] !== localVar0093 ? (localVar0094 = (0x0, q["jsx"])(K["Provider"], { 'value': localVar0093, 'children': localVar0061 }), localVar0060[0xf] = localVar0061, localVar0060[0x10] = localVar0093, localVar0060[0x11] = localVar0094) : localVar0094 = localVar0060[0x11], localVar0094;
}
function H(localVar0095) { const localVar0096 = localVar0001; console["debug"]?.("[OpenChess Settings] Failed to persist settings:", localVar0095); }
function X() {
    const localVar0097 = localVar0001;
    try {
        if (typeof localStorage < 'u') {
            const localVar0098 = localStorage["getItem"](C);
            if (localVar0098)
                return I(JSON["parse"](localVar0098));
        }
    }
    catch { }
    return r;
}
var Y = [["path", { 'd': 'M20\x206\x209\x2017l-5-5', 'key': "1gmf2c" }]], le = localVar0021('check', Y), Q = [["rect", { 'width': '18', 'height': '11', 'x': '3', 'y': '11', 'rx': '2', 'ry': '2', 'key': "1w4ew1" }], ["path", { 'd': "M7 11V7a5 5 0 0 1 10 0v4", 'key': "fwvmzm" }]], ce = localVar0021('lock', Q);
function ue() {
    const localVar0099 = localVar0001, localVar0100 = (0x0, F['c'])(0x19), { state: localVar0101, verifyEntitlements: localVar0102 } = localVar0014(), [localVar0103, localVar0104] = (0x0, y['useState'])(Z), localVar0105 = localVar0101["entitlement"]?.['expiresAt'] ?? null;
    let localVar0106, localVar0107;
    localVar0100[0x0] !== localVar0105 ? (localVar0106 = () => {
        if (!localVar0105)
            return;
        const localVar0108 = setInterval(() => { const localVar0109 = localVar0002; localVar0104(Date["now"]()); }, 0x3a98);
        return () => clearInterval(localVar0108);
    }, localVar0107 = [localVar0105], localVar0100[0x0] = localVar0105, localVar0100[0x1] = localVar0106, localVar0100[0x2] = localVar0107) : (localVar0106 = localVar0100[0x1], localVar0107 = localVar0100[0x2]), (0x0, y["useEffect"])(localVar0106, localVar0107);
    let localVar0110;
    localVar0100[0x3] !== localVar0103 || localVar0100[0x4] !== localVar0101 ? (localVar0110 = localVar0018(localVar0101, localVar0103), localVar0100[0x3] = localVar0103, localVar0100[0x4] = localVar0101, localVar0100[0x5] = localVar0110) : localVar0110 = localVar0100[0x5];
    const localVar0111 = localVar0110, localVar0112 = !!localVar0101["entitlement"]?.["verified"], localVar0113 = localVar0101['entitlement']?.["verificationError"] ?? null;
    let localVar0114;
    localVar0100[0x6] !== localVar0103 || localVar0100[0x7] !== localVar0101 ? (localVar0114 = localVar0115 => localVar0017(localVar0115, localVar0101, localVar0103), localVar0100[0x6] = localVar0103, localVar0100[0x7] = localVar0101, localVar0100[0x8] = localVar0114) : localVar0114 = localVar0100[0x8];
    const localVar0116 = localVar0114;
    let localVar0117;
    localVar0100[0x9] !== localVar0103 || localVar0100[0xa] !== localVar0101 ? (localVar0117 = localVar0118 => localVar0015(localVar0118) && !localVar0017('premium_personality', localVar0101, localVar0103), localVar0100[0x9] = localVar0103, localVar0100[0xa] = localVar0101, localVar0100[0xb] = localVar0117) : localVar0117 = localVar0100[0xb];
    const localVar0119 = localVar0117;
    let localVar0120;
    localVar0100[0xc] !== localVar0103 || localVar0100[0xd] !== localVar0101 ? (localVar0120 = localVar0121 => localVar0019(localVar0121, localVar0101, localVar0103), localVar0100[0xc] = localVar0103, localVar0100[0xd] = localVar0101, localVar0100[0xe] = localVar0120) : localVar0120 = localVar0100[0xe];
    const localVar0122 = localVar0120, localVar0123 = localVar0017("elo_above_2900", localVar0101, localVar0103) ? 0xc76 : localVar0020;
    let localVar0124;
    return localVar0100[0xf] !== localVar0116 || localVar0100[0x10] !== localVar0122 || localVar0100[0x11] !== localVar0105 || localVar0100[0x12] !== localVar0119 || localVar0100[0x13] !== localVar0111 || localVar0100[0x14] !== localVar0112 || localVar0100[0x15] !== localVar0123 || localVar0100[0x16] !== localVar0113 || localVar0100[0x17] !== localVar0102 ? (localVar0124 = { 'isPremium': localVar0111, 'isVerified': localVar0112, 'expiresAt': localVar0105, 'verificationError': localVar0113, 'maxTargetElo': localVar0123, 'canAccessFeature': localVar0116, 'isPersonalityLocked': localVar0119, 'enforceElo': localVar0122, 'verifyEntitlements': localVar0102 }, localVar0100[0xf] = localVar0116, localVar0100[0x10] = localVar0122, localVar0100[0x11] = localVar0105, localVar0100[0x12] = localVar0119, localVar0100[0x13] = localVar0111, localVar0100[0x14] = localVar0112, localVar0100[0x15] = localVar0123, localVar0100[0x16] = localVar0113, localVar0100[0x17] = localVar0102, localVar0100[0x18] = localVar0124) : localVar0124 = localVar0100[0x18], localVar0124;
}
function localVar0009() { const localVar0125 = ['24968fEYEHt', 'Casual', 'remove', 'fwvmzm', 'type', '#cd0e2b', 'Arrow\x203', '1544CvxRzv', 'autoPlay', 'Woman\x20Candidate\x20Master', 'anonymousNames', '2080380sLIIwW', 'react.memo_cache_sentinel', 'WCM', 'Arrow\x202', 'entitlement', 'UPDATE_SUGGESTIONS', '212dOsKaB', '1gmf2c', 'removeEventListener', 'National\x20Master', 'WNM', 'debug', 'WIM\x20—\x20Woman\x20International\x20Master', 'Grandmaster', '32460qCUZaB', 'payload', 'WFM\x20—\x20Woman\x20FIDE\x20Master', 'auto', 'UPDATE_ENGINE', 'arrows', 'catch', '#f59e0b', 'addListener', 'WIM', 'stringify', 'createContext', 'string', 'Candidate\x20Master', '[OpenChess\x20Settings]\x20Failed\x20to\x20persist\x20settings:', 'useReducer', 'fakeBadge', 'then', 'Arrow\x201', 'useRef', 'chessassist_settings', 'removeItem', 'verificationError', 'object', 'Woman\x20FIDE\x20Master', 'streamerMode', 'showOpponentMove', 'WCM\x20—\x20Woman\x20Candidate\x20Master', 'opponentMoveColor', 'onChanged', 'FIDE\x20Master', 'current', 'setItem', 'GM\x20—\x20Grandmaster', 'chessassist:storage', 'path', '4517930iruBqm', '35442MMtusx', '1261764ocwfMw', 'local', 'NM\x20—\x20National\x20Master', 'Provider', 'Default', 'fakeTitle', 'parse', '10IeWspt', 'FM\x20—\x20FIDE\x20Master', 'for', 'elo_above_2900', '#3b82f6', 'Woman\x20National\x20Master', 'autoNextGame', 'dispatchEvent', '[OpenChess\x20Settings]\x20Failed\x20to\x20load\x20settings\x20from\x20storage:', 'M7\x2011V7a5\x205\x200\x200\x201\x2010\x200v4', '[OpenChess\x20Storage]\x20Error\x20setting\x20key\x20\x22', '11VAEJIC', 'WGM', 'UPDATE_GENERAL', 'WNM\x20—\x20Woman\x20National\x20Master', 'removeListener', 'addEventListener', '3030920uhyico', 'jsx', 'getItem', 'rect', 'Normal', 'number', 'storage', 'Woman\x20Grandmaster', 'general', '#22c55e', 'stockfishPreset', 'concat', 'newValue', 'engine', 'targetElo', '1w4ew1', 'SET_ALL', 'RESET', 'verified', 'now', 'customTargetElo', '[OpenChess\x20Storage]\x20Error\x20getting\x20key\x20\x22', 'Woman\x20International\x20Master', 'boolean', 'personality', 'International\x20Master', 'detail', 'useEffect', 'suggestions', 'gameSpeed', 'set']; localVar0009 = function () { return localVar0125; }; return localVar0009(); }
function Z() { const localVar0126 = localVar0001; return Date["now"](); }
function localVar0002(localVar0127, localVar0128) { localVar0127 = localVar0127 - 0xf8; const localVar0129 = localVar0009(); let localVar0130 = localVar0129[localVar0127]; return localVar0130; }
var fe = (0x0, y['createContext'])({ 'activeFeature': null, 'openUpgradeModal': () => { }, 'closeUpgradeModal': () => { } });
export { K as a, V as c, le as i, ue as n, ie as o, ce as r, re as s, fe as t };
