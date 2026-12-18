(function (localVar0001, localVar0002) {
    const localVar0003 = localVar0004, localVar0005 = localVar0001();
    while (!![]) {
        try {
            const localVar0006 = -parseInt(localVar0003(0x18b)) / 0x1 + parseInt(localVar0003(0x191)) / 0x2 + -parseInt(localVar0003(0x174)) / 0x3 + -parseInt(localVar0003(0x176)) / 0x4 * (-parseInt(localVar0003(0x183)) / 0x5) + -parseInt(localVar0003(0x169)) / 0x6 + parseInt(localVar0003(0x162)) / 0x7 * (-parseInt(localVar0003(0x177)) / 0x8) + -parseInt(localVar0003(0x175)) / 0x9 * (-parseInt(localVar0003(0x163)) / 0xa);
            if (localVar0006 === localVar0002)
                break;
            else
                localVar0005['push'](localVar0005['shift']());
        }
        catch (localVar0007) {
            localVar0005['push'](localVar0005['shift']());
        }
    }
}(localVar0008, 0x9420f));
function localVar0004(localVar0009, localVar0010) { localVar0009 = localVar0009 - 0x161; const localVar0011 = localVar0008(); let localVar0012 = localVar0011[localVar0009]; return localVar0012; }
import { a as localVar0013 } from './rolldown-runtime-CSytR4sT.js';
import { a as localVar0014, i as localVar0015 } from './vendor-motion-D-dcs_9n.js';
import { t as localVar0016 } from './vendor-react-BIwrJNxz.js';
function localVar0008() { const localVar0017 = ['addListener', 'runtime', 'init', 'getState', '937179DGzSzq', '45459qdrsLe', '17644egFCDc', '584TWmhEk', '[ChessAssist\x20AuthProvider]\x20Background\x20messaging\x20fallback:', 'debug', 'AUTH_RESET_PASSWORD', 'object', 'success', 'connectDiscord', 'signOut', 'signUp', 'disconnectDiscord', 'AUTH_VERIFY_PREMIUM', 'jsx', '1165esaNeq', 'resendVerificationEmail', 'signIn', 'AUTH_CHECK_DISCORD_STATUS', 'AUTH_STATE_CHANGED', 'useState', 'lastError', 'sendMessage', '16445QtQDaZ', 'Provider', 'react.memo_cache_sentinel', 'onMessage', 'payload', 'message', '155446yxSgKm', 'removeListener', 'AUTH_SIGN_OUT', 'refreshDiscordStatus', '18333KrfAfn', '340jZofNQ', 'type', 'requestPasswordReset', 'checkVerificationStatus', 'AUTH_SIGN_UP', 'for', '902760NhCXRD', 'then', 'AUTH_RESEND_VERIFICATION', 'AUTH_GET_STATE', 'AUTH_CHECK_VERIFICATION', 'useEffect', 'AUTH_CONNECT_DISCORD']; localVar0008 = function () { return localVar0017; }; return localVar0008(); }
import { n as localVar0018 } from './useAuth-GRNrT3ca.js';
import { t as localVar0019 } from './authCoordinator-rMfpGk65.js';
import { p as localVar0020 } from './premiumService-C4ySviv8.js';
var K = localVar0016(), H = localVar0013(localVar0014(), 0x1), Y = localVar0015();
function o(localVar0021) {
    return new Promise(localVar0022 => {
        const localVar0023 = localVar0004;
        typeof chrome < 'u' && chrome?.["runtime"]?.["sendMessage"] ? chrome["runtime"]['sendMessage'](localVar0021, localVar0024 => {
            const localVar0025 = localVar0023;
            if (chrome["runtime"]["lastError"]) {
                console["debug"]?.("[ChessAssist AuthProvider] Background messaging fallback:", chrome['runtime']["lastError"]["message"]), localVar0022(localVar0024);
                return;
            }
            localVar0022(localVar0024);
        }) : localVar0022(void 0x0);
    });
}
function normalizeGuestAuthState(state) {
    if (!state || !["authentication_required", "session_revoked", "email_verification_required"].includes(state.status)) {
        return state;
    }
    return {
        ...state,
        status: "ready",
        user: null,
        deviceSession: null,
        discord: null,
        entitlement: null,
        isAuthenticated: false,
        isAppReady: true,
        isLoading: false,
        error: null,
        guestMode: true
    };
}
function ie(localVar0026) {
    const localVar0027 = localVar0004, localVar0028 = (0x0, K['c'])(0x11), { children: localVar0029 } = localVar0026, [localVar0030, localVar0031] = (0x0, H["useState"])(J);
    let localVar0032;
    localVar0028[0x0] === Symbol["for"]("react.memo_cache_sentinel") ? (localVar0032 = localVar0033 => { const guestState = normalizeGuestAuthState(localVar0033); localVar0020(guestState), localVar0031(guestState); }, localVar0028[0x0] = localVar0032) : localVar0032 = localVar0028[0x0];
    const localVar0034 = localVar0032;
    let localVar0035, localVar0036;
    localVar0028[0x1] === Symbol['for']("react.memo_cache_sentinel") ? (localVar0035 = () => {
        const localVar0037 = localVar0027;
        o({ 'type': 'AUTH_GET_STATE' })["then"](localVar0038 => { const localVar0039 = localVar0037; localVar0034(localVar0038 || localVar0019["getState"]()); });
        const localVar0040 = localVar0041 => {
            const localVar0042 = localVar0037;
            if (typeof localVar0041 == "object" && localVar0041 !== null && "type" in localVar0041 && localVar0041['type'] === "AUTH_STATE_CHANGED" && "payload" in localVar0041) {
                const localVar0043 = localVar0041["payload"];
                localVar0043 && localVar0034(localVar0043);
            }
        };
        return typeof chrome < 'u' && chrome?.['runtime']?.['onMessage'] && chrome['runtime']['onMessage']["addListener"](localVar0040), () => { const localVar0044 = localVar0037; typeof chrome < 'u' && chrome?.['runtime']?.["onMessage"] && chrome["runtime"]['onMessage']["removeListener"](localVar0040); };
    }, localVar0036 = [localVar0034], localVar0028[0x1] = localVar0035, localVar0028[0x2] = localVar0036) : (localVar0035 = localVar0028[0x1], localVar0036 = localVar0028[0x2]), (0x0, H["useEffect"])(localVar0035, localVar0036);
    let localVar0045;
    localVar0028[0x3] === Symbol['for']("react.memo_cache_sentinel") ? (localVar0045 = async (localVar0046, localVar0047) => { const localVar0048 = localVar0027; let localVar0049 = await o({ 'type': 'AUTH_SIGN_IN', 'payload': { 'email': localVar0046, 'password': localVar0047 } }); return localVar0049 || (localVar0049 = await localVar0019["signIn"](localVar0046, localVar0047)), localVar0034(localVar0049), localVar0049; }, localVar0028[0x3] = localVar0045) : localVar0045 = localVar0028[0x3];
    const localVar0050 = localVar0045;
    let localVar0051;
    localVar0028[0x4] === Symbol["for"]("react.memo_cache_sentinel") ? (localVar0051 = async (localVar0052, localVar0053, localVar0054) => { const localVar0055 = localVar0027; let localVar0056 = await o({ 'type': "AUTH_SIGN_UP", 'payload': { 'email': localVar0052, 'password': localVar0053, 'username': localVar0054 } }); return localVar0056 || (localVar0056 = await localVar0019["signUp"](localVar0052, localVar0053, localVar0054)), localVar0034(localVar0056), localVar0056; }, localVar0028[0x4] = localVar0051) : localVar0051 = localVar0028[0x4];
    const localVar0057 = localVar0051;
    let localVar0058;
    localVar0028[0x5] === Symbol["for"]('react.memo_cache_sentinel') ? (localVar0058 = async () => { const localVar0059 = localVar0027; let localVar0060 = await o({ 'type': "AUTH_SIGN_OUT" }); return localVar0060 || (localVar0060 = await localVar0019["signOut"]()), localVar0034(localVar0060), localVar0060; }, localVar0028[0x5] = localVar0058) : localVar0058 = localVar0028[0x5];
    const localVar0061 = localVar0058, localVar0062 = z, localVar0063 = $;
    let localVar0064;
    localVar0028[0x6] === Symbol['for']("react.memo_cache_sentinel") ? (localVar0064 = async () => { const localVar0065 = localVar0027; let localVar0066 = await o({ 'type': "AUTH_CHECK_VERIFICATION" }); return localVar0066 || (localVar0066 = await localVar0019["checkVerificationStatus"]()), localVar0034(localVar0066), localVar0066; }, localVar0028[0x6] = localVar0064) : localVar0064 = localVar0028[0x6];
    const localVar0067 = localVar0064;
    let localVar0068;
    localVar0028[0x7] === Symbol['for']("react.memo_cache_sentinel") ? (localVar0068 = async () => { const localVar0069 = localVar0027; let localVar0070 = await o({ 'type': 'AUTH_RETRY_VERSION_CHECK' }); return localVar0070 || (localVar0070 = await localVar0019["init"]()), localVar0034(localVar0070), localVar0070; }, localVar0028[0x7] = localVar0068) : localVar0068 = localVar0028[0x7];
    const localVar0071 = localVar0068;
    let localVar0072;
    localVar0028[0x8] === Symbol["for"]('react.memo_cache_sentinel') ? (localVar0072 = async (localVar0073, localVar0074) => {
        const localVar0075 = localVar0027;
        let localVar0076 = await o({ 'type': 'AUTH_UPDATE_PLATFORM_USERNAME', 'payload': { 'platform': localVar0073, 'username': localVar0074 } });
        if (localVar0076 || (localVar0076 = await localVar0019['updatePlatformUsername'](localVar0073, localVar0074)), localVar0076["success"]) {
            const localVar0077 = await o({ 'type': "AUTH_GET_STATE" });
            localVar0034(localVar0077 || localVar0019["getState"]());
        }
        return localVar0076;
    }, localVar0028[0x8] = localVar0072) : localVar0072 = localVar0028[0x8];
    const localVar0078 = localVar0072, localVar0079 = W;
    let localVar0080;
    localVar0028[0x9] === Symbol['for']("react.memo_cache_sentinel") ? (localVar0080 = async () => {
        const localVar0081 = localVar0027;
        let localVar0082 = await o({ 'type': 'AUTH_DISCONNECT_DISCORD' });
        if (localVar0082 || (localVar0082 = await localVar0019["disconnectDiscord"]()), localVar0082["success"]) {
            const localVar0083 = await o({ 'type': "AUTH_GET_STATE" });
            localVar0034(localVar0083 || localVar0019["getState"]());
        }
        return localVar0082;
    }, localVar0028[0x9] = localVar0080) : localVar0080 = localVar0028[0x9];
    const localVar0084 = localVar0080;
    let localVar0085;
    localVar0028[0xa] === Symbol["for"]('react.memo_cache_sentinel') ? (localVar0085 = async () => { const localVar0086 = localVar0027; let localVar0087 = await o({ 'type': "AUTH_CHECK_DISCORD_STATUS" }); return localVar0087 || (localVar0087 = await localVar0019["refreshDiscordStatus"]()), localVar0034(localVar0087), localVar0087; }, localVar0028[0xa] = localVar0085) : localVar0085 = localVar0028[0xa];
    const localVar0088 = localVar0085;
    let localVar0089;
    localVar0028[0xb] === Symbol["for"]("react.memo_cache_sentinel") ? (localVar0089 = async () => { const localVar0090 = localVar0027; let localVar0091 = await o({ 'type': "AUTH_VERIFY_PREMIUM" }); return localVar0091 || (localVar0091 = await localVar0019['verifyEntitlements']()), localVar0034(localVar0091), localVar0091; }, localVar0028[0xb] = localVar0089) : localVar0089 = localVar0028[0xb];
    const localVar0092 = localVar0089;
    let localVar0093;
    localVar0028[0xc] !== localVar0030 ? (localVar0093 = { 'state': localVar0030, 'hasProvider': !0x0, 'signIn': localVar0050, 'signUp': localVar0057, 'signOut': localVar0061, 'requestPasswordReset': localVar0062, 'resendVerificationEmail': localVar0063, 'checkVerificationStatus': localVar0067, 'retryVersionCheck': localVar0071, 'updatePlatformUsername': localVar0078, 'connectDiscord': localVar0079, 'disconnectDiscord': localVar0084, 'refreshDiscordStatus': localVar0088, 'verifyEntitlements': localVar0092 }, localVar0028[0xc] = localVar0030, localVar0028[0xd] = localVar0093) : localVar0093 = localVar0028[0xd];
    let localVar0094;
    return localVar0028[0xe] !== localVar0029 || localVar0028[0xf] !== localVar0093 ? (localVar0094 = (0x0, Y["jsx"])(localVar0018["Provider"], { 'value': localVar0093, 'children': localVar0029 }), localVar0028[0xe] = localVar0029, localVar0028[0xf] = localVar0093, localVar0028[0x10] = localVar0094) : localVar0094 = localVar0028[0x10], localVar0094;
}
async function W() { const localVar0095 = localVar0004, localVar0096 = await o({ 'type': "AUTH_CONNECT_DISCORD" }); return localVar0096 || await localVar0019["connectDiscord"](); }
async function $(localVar0097) { const localVar0098 = localVar0004, localVar0099 = await o({ 'type': "AUTH_RESEND_VERIFICATION", 'payload': { 'email': localVar0097 } }); return localVar0099 ? !!localVar0099["success"] : await localVar0019["resendVerificationEmail"](localVar0097); }
async function z(localVar0100) { const localVar0101 = localVar0004, localVar0102 = await o({ 'type': "AUTH_RESET_PASSWORD", 'payload': { 'email': localVar0100 } }); return localVar0102 || await localVar0019["requestPasswordReset"](localVar0100); }
function J() { const localVar0103 = localVar0004, guestState = normalizeGuestAuthState(localVar0019["getState"]()); return localVar0020(guestState), guestState; }
export { ie as t };
