const localVar0001 = localVar0002;
function localVar0002(localVar0003, localVar0004) { localVar0003 = localVar0003 - 0x188; const localVar0005 = localVar0006(); let localVar0007 = localVar0005[localVar0003]; return localVar0007; }
(function (localVar0008, localVar0009) {
    const localVar0010 = localVar0002, localVar0011 = localVar0008();
    while (!![]) {
        try {
            const localVar0012 = -parseInt(localVar0010(0x1a6)) / 0x1 + -parseInt(localVar0010(0x1b2)) / 0x2 * (parseInt(localVar0010(0x193)) / 0x3) + parseInt(localVar0010(0x19f)) / 0x4 * (-parseInt(localVar0010(0x1a3)) / 0x5) + -parseInt(localVar0010(0x1b7)) / 0x6 * (-parseInt(localVar0010(0x195)) / 0x7) + -parseInt(localVar0010(0x197)) / 0x8 * (parseInt(localVar0010(0x1a7)) / 0x9) + parseInt(localVar0010(0x1cc)) / 0xa + parseInt(localVar0010(0x1cb)) / 0xb;
            if (localVar0012 === localVar0009)
                break;
            else
                localVar0011['push'](localVar0011['shift']());
        }
        catch (localVar0013) {
            localVar0011['push'](localVar0011['shift']());
        }
    }
}(localVar0006, 0x7ea8a));
var y = 'https://app.chessassist.org';
function f(localVar0014) {
    const localVar0015 = localVar0002;
    if (typeof localVar0014 != 'string')
        return null;
    const localVar0016 = localVar0014["trim"]();
    if (!localVar0016)
        return null;
    try {
        const localVar0017 = new URL(localVar0016), localVar0018 = localVar0017["protocol"] === "https:", localVar0019 = localVar0017["protocol"] === 'http:' && (localVar0017["hostname"] === "localhost" || localVar0017["hostname"] === "127.0.0.1");
        return !localVar0018 && !localVar0019 ? null : localVar0017["toString"]()["replace"](/\/+$/, '');
    }
    catch {
        return null;
    }
}
function M() { const localVar0020 = localVar0002; return "https://kqxwbgllppfdixdamlzm.supabase.co"['trim']()["replace"](/\/+$/, ''); }
function T() { const localVar0021 = localVar0002; return "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtxeHdiZ2xscHBmZGl4ZGFtbHptIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQyNDc4MjQsImV4cCI6MjEwOTgyMzgyNH0.z6CnJpomkx91HPpz3Y1s2N2R9T46QtdqxGN2sQPTgLw"['trim'](); }
function U() { return !0x0; }
function I() { const localVar0022 = localVar0002; return (f('https://app.chessassist.org') || y)["replace"](/\/+$/, ''); }
function b() { return 'https://chessassist.org/'['trim'](); }
function R(localVar0023, localVar0024) {
    const localVar0025 = localVar0002;
    let localVar0026;
    switch (localVar0023) {
        case "VITE_HEARTBEAT_INTERVAL_MS":
            localVar0026 = void 0x0;
            break;
        case 'VITE_RUNTIME_VERSION_CHECK_MS':
            localVar0026 = void 0x0;
            break;
        case "VITE_VERSION_OUTAGE_GRACE_MS":
            localVar0026 = void 0x0;
            break;
    }
    const localVar0027 = Number(localVar0026);
    return Number["isFinite"](localVar0027) && localVar0027 > 0x0 ? localVar0027 : localVar0024;
}
var c = 0xb54, w = ['Fusion\x20Mode', "More Personalities", "Streamer Mode", "Opponent's Best Move", 'Stronger\x20&\x20Faster\x20Moves', "Additional personalities and modes"], P = { 'elo_above_2900': { 'id': "elo_above_2900", 'title': 'Stronger\x20ELO\x20(>2900)', 'requiresPremium': !0x0, 'lockMessage': 'Free\x20accounts\x20are\x20limited\x20to\x20a\x20maximum\x20of\x20'['concat'](c, '\x20ELO.\x20Upgrade\x20to\x20unlock\x20full\x20strength\x20up\x20to\x203190\x20ELO.') }, 'premium_personality': { 'id': "premium_personality", 'title': "Premium Personalities", 'requiresPremium': !0x0, 'lockMessage': "Premium 1 & Premium 2 playing styles require an active Premium subscription." }, 'streamer_window': { 'id': "streamer_window", 'title': "Enable Streamer Window", 'requiresPremium': !0x0, 'lockMessage': 'Dedicated\x20Streamer\x20Window\x20mode\x20requires\x20an\x20active\x20Premium\x20subscription.' }, 'opponent_best_move': { 'id': 'opponent_best_move', 'title': "Show Opponent's Best Move", 'requiresPremium': !0x0, 'lockMessage': "Displaying your opponent's best move reply requires an active Premium subscription." } }, a = null;
function N(localVar0028) { a = localVar0028 ? { ...localVar0028 } : null; }
function O() {
    const localVar0029 = localVar0001, localVar0030 = b();
    if (localVar0030) {
        const localVar0031 = f(localVar0030);
        return localVar0031 ? { 'url': localVar0031 } : { 'url': null, 'error': 'Configured\x20VITE_UPGRADE_URL\x20is\x20invalid.\x20Please\x20set\x20a\x20valid\x20https://\x20URL.' };
    }
    const localVar0032 = f(''["concat"](I(), "/upgrade"));
    return localVar0032 ? { 'url': localVar0032 } : { 'url': null, 'error': 'Upgrade\x20URL\x20is\x20not\x20configured.\x20Please\x20set\x20VITE_UPGRADE_URL\x20in\x20your\x20environment.' };
}
// Local owner-configured edition: premium features are included for every
// authenticated, ready installation. Authentication and app readiness remain
// enforced; only the subscription/expiry requirement is removed.
// Owner edition: every declared premium feature is included.
// Authentication and application readiness are enforced by the app's auth layer.
function h(localVar0033 = a, localVar0034 = Date['now']()) {
    return true;
}
function u(localVar0038, localVar0039 = a, localVar0040 = Date["now"]()) { const localVar0041 = localVar0001, localVar0042 = P[localVar0038]; return !localVar0042 || !localVar0042["requiresPremium"] ? !0x1 : h(localVar0039, localVar0040); }
function d(localVar0043) {
    const localVar0044 = localVar0001;
    if (typeof localVar0043 != "string")
        return !0x1;
    const localVar0045 = localVar0043['trim']()['toLowerCase']()['replace'](/\s+/g, '');
    return localVar0045 === "premium1" || localVar0045 === "premium2";
}
function g(localVar0046, localVar0047 = a, localVar0048 = Date['now']()) {
    const localVar0049 = localVar0001;
    if (localVar0046 === void 0x0)
        return;
    const localVar0050 = Number(localVar0046);
    return Number['isFinite'](localVar0050) ? u("elo_above_2900", localVar0047, localVar0048) ? localVar0050 : Math['min'](localVar0050, c) : c;
}
function localVar0006() { const localVar0051 = ['object', 'premium2', 'Displaying\x20your\x20opponent\x27s\x20best\x20move\x20reply\x20requires\x20an\x20active\x20Premium\x20subscription.', 'https:', 'komodo', 'Premium\x20Personalities', 'toString', '12AHzIVM', 'Additional\x20personalities\x20and\x20modes', 'suggestions', 'requiresPremium', '1000595YyKAFq', 'hostname', 'parse', '425551FKELwp', '27PlWMLz', 'general', 'Default', 'user', 'plan', 'stockfish', 'replace', 'VITE_VERSION_OUTAGE_GRACE_MS', 'min', 'options', 'status', '6eokRFS', 'concat', 'elo', '/upgrade', 'trim', '2381622cIzhga', 'elo_above_2900', 'More\x20Personalities', 'premium_personality', 'uci_elo', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtxeHdiZ2xscHBmZGl4ZGFtbHptIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQyNDc4MjQsImV4cCI6MjEwOTgyMzgyNH0.z6CnJpomkx91HPpz3Y1s2N2R9T46QtdqxGN2sQPTgLw', 'customTargetElo', 'now', 'stockfishPreset', 'https://kqxwbgllppfdixdamlzm.supabase.co', 'targetElo', 'Opponent\x27s\x20Best\x20Move', 'verified', 'UCI_Elo', 'opponent_best_move', 'Enable\x20Streamer\x20Window', 'engineId', 'entitlement', 'isFinite', 'Streamer\x20Mode', '13511795HxtJqF', '9420530zIZAqu', 'Show\x20Opponent\x27s\x20Best\x20Move', 'expiresAt', 'isAppReady', 'protocol', 'Casual', 'Premium\x201\x20&\x20Premium\x202\x20playing\x20styles\x20require\x20an\x20active\x20Premium\x20subscription.', 'premium1', 'streamer_window', 'personality', '127.0.0.1', 'localhost', 'VITE_HEARTBEAT_INTERVAL_MS', 'engine', '473961cPLyHg', 'verificationError', '14AxMBvb', 'string', '2521624VmuZvS']; localVar0006 = function () { return localVar0051; }; return localVar0006(); }
function E(localVar0052, localVar0053 = "komodo", localVar0054 = a, localVar0055 = Date["now"]()) {
    const localVar0056 = localVar0001;
    if (localVar0052 !== void 0x0)
        return d(localVar0052) && !u('premium_personality', localVar0054, localVar0055) ? localVar0053 === "stockfish" ? "Casual" : "Default" : localVar0052;
}
function A(localVar0057, localVar0058 = a, localVar0059 = Date['now']()) { return !!localVar0057 && u('opponent_best_move', localVar0058, localVar0059); }
function C(localVar0060, localVar0061, localVar0062 = a, localVar0063 = Date["now"]()) {
    const localVar0064 = localVar0001, localVar0065 = { ...localVar0060 }, localVar0066 = localVar0061 || localVar0060["engineId"] || "stockfish";
    localVar0065['elo'] !== void 0x0 && (localVar0065["elo"] = g(localVar0065["elo"], localVar0062, localVar0063));
    const localVar0067 = localVar0065;
    if (typeof localVar0067["personality"] == "string" && (localVar0067["personality"] = E(localVar0067["personality"], localVar0066, localVar0062, localVar0063)), localVar0065['options'] && typeof localVar0065['options'] == "object") {
        const localVar0068 = { ...localVar0065["options"] };
        for (const localVar0069 of ['Personality', 'personality'])
            typeof localVar0068[localVar0069] == "string" && (localVar0068[localVar0069] = E(String(localVar0068[localVar0069]), localVar0066, localVar0062, localVar0063));
        for (const localVar0070 of ["UCI_Elo", "uci_elo"])
            if (localVar0068[localVar0070] !== void 0x0) {
                const localVar0071 = g(Number(localVar0068[localVar0070]), localVar0062, localVar0063);
                localVar0071 !== void 0x0 && (localVar0068[localVar0070] = localVar0071);
            }
        localVar0065["options"] = localVar0068;
    }
    return localVar0065;
}
function k(localVar0072, localVar0073 = a, localVar0074 = Date['now']()) { const localVar0075 = localVar0001, localVar0076 = u('elo_above_2900', localVar0073, localVar0074), localVar0077 = u("premium_personality", localVar0073, localVar0074), localVar0078 = u("streamer_window", localVar0073, localVar0074), localVar0079 = u("opponent_best_move", localVar0073, localVar0074), localVar0080 = localVar0077 ? localVar0072["engine"]["personality"] : d(localVar0072["engine"]["personality"]) ? "Default" : localVar0072["engine"]["personality"], localVar0081 = !localVar0077 && d(localVar0072["engine"]["stockfishPreset"]), localVar0082 = localVar0081 ? "Casual" : localVar0072["engine"]["stockfishPreset"], localVar0083 = localVar0081 ? 0x640 : localVar0076 ? localVar0072["engine"]["targetElo"] : Math["min"](Number(localVar0072['engine']["targetElo"] ?? 0x672) || 0x672, c), localVar0084 = localVar0072["engine"]['customTargetElo'] === void 0x0 ? void 0x0 : localVar0076 ? localVar0072["engine"]["customTargetElo"] : Math["min"](Number(localVar0072["engine"]["customTargetElo"]) || 0x672, c); return { ...localVar0072, 'general': { ...localVar0072["general"], 'streamerMode': localVar0078 ? localVar0072["general"]['streamerMode'] : !0x1 }, 'suggestions': { ...localVar0072['suggestions'], 'showOpponentMove': localVar0079 ? localVar0072["suggestions"]['showOpponentMove'] : !0x1 }, 'engine': { ...localVar0072["engine"], 'personality': localVar0080, 'stockfishPreset': localVar0082, 'targetElo': localVar0083, 'customTargetElo': localVar0084 } }; }
export { M as _, A as a, d as c, C as d, k as f, T as g, R as h, u as i, h as l, I as m, P as n, E as o, N as p, w as r, g as s, c as t, O as u, U as v, f as y };
