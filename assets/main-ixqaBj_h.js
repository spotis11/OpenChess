const localVar0001 = localVar0002;
(function (localVar0003, localVar0004) {
    const localVar0005 = localVar0002, localVar0006 = localVar0003();
    while (!![]) {
        try {
            const localVar0007 = -parseInt(localVar0005(0x15e)) / 0x1 + -parseInt(localVar0005(0x16b)) / 0x2 * (-parseInt(localVar0005(0x152)) / 0x3) + -parseInt(localVar0005(0x160)) / 0x4 + -parseInt(localVar0005(0x153)) / 0x5 + -parseInt(localVar0005(0x141)) / 0x6 * (parseInt(localVar0005(0x14c)) / 0x7) + -parseInt(localVar0005(0x149)) / 0x8 + -parseInt(localVar0005(0x14d)) / 0x9 * (-parseInt(localVar0005(0x140)) / 0xa);
            if (localVar0007 === localVar0004)
                break;
            else
                localVar0006['push'](localVar0006['shift']());
        }
        catch (localVar0008) {
            localVar0006['push'](localVar0006['shift']());
        }
    }
}(localVar0009, 0xcef96));
import { a as localVar0010 } from './rolldown-runtime-CSytR4sT.js';
import { a as localVar0011, i as localVar0012 } from './vendor-motion-D-dcs_9n.js';
import { d as localVar0013, n as localVar0014, o as localVar0015, r as localVar0016, s as localVar0017, t as localVar0018, u as localVar0019 } from './vendor-react-BIwrJNxz.js';
import { t as localVar0020 } from './useAuth-GRNrT3ca.js';
import { i as localVar0021 } from './vendor-supabase-BHd2GVNw.js';
import { t as localVar0022 } from './src-ofkCGkuM.js';
import { o as localVar0023 } from './upgradePromptContext-DRwZEGJo.js';
import { r as localVar0024 } from './EngineContext-CvFn_q3s.js';
import { t as localVar0025 } from './UpgradePromptProvider-D5kbBOHX.js';
import { n as localVar0026, t as localVar0027 } from './UpdateRequired-CWxyG4mH.js';
function localVar0009() { const localVar0028 = ['render', './PanelPage-DEutud8W.js', 'StrictMode', 'h-[calc(100vh-92px)]\x20w-[400px]', 'getElementById', 'latestVersion', 'Preparing\x20application...', 'session_revoked', '8226RcNfKI', 'Retry\x20Connection', 'panel', 'createElement', 'updateUrl', 'for', 'ready', '', 'w-[400px]\x20h-[calc(100vh-92px)]\x20rounded-[14px]\x20overflow-hidden\x20bg-[#0A0A14]\x20border\x20border-white/[0.055]\x20shadow-[0_8px_32px_rgba(0,0,0,0.60)]\x20flex\x20flex-col\x20items-center\x20justify-center\x20p-6\x20text-center\x20text-white\x20font-sans', '180pUBihP', '12OWhdPD', '', 'div', 'authentication_required', '1.0.0', 'installedVersion', 'lazy', 'jsxs', '4251312MMUXLH', './SettingsPage-BSWY3AzG.js', 'email_verification_required', '8561ekIfBO', '2548179BrQFmM', 'jsx', 'px-5\x20py-2.5\x20bg-[#894e40]\x20hover:bg-[#a66150]\x20text-white\x20text-xs\x20font-semibold\x20rounded-lg\x20transition-colors\x20cursor-pointer', 'settings', 'version_checking', '90ZOAQAs', '6287225KBccrT', '/auth', 'update_required', 'auth', 'text-lg\x20font-bold\x20mb-2', 'text-sm\x20text-zinc-400\x20max-w-[320px]\x20mb-6\x20leading-relaxed', 'recoverable_error', 'link-account', 'An\x20active\x20internet\x20connection\x20is\x20required\x20to\x20verify\x20the\x20installed\x20version\x20and\x20initialize\x20OpenChess.', 'react.memo_cache_sentinel', 'createRoot', '947825rPmocv', 'releaseNotesUrl', '6531408DWouwA', 'useEffect', 'root']; localVar0009 = function () { return localVar0028; }; return localVar0009(); }
function localVar0002(localVar0029, localVar0030) { localVar0029 = localVar0029 - 0x13f; const localVar0031 = localVar0009(); let localVar0032 = localVar0031[localVar0029]; return localVar0032; }
var C = localVar0013(), g = localVar0018(), c = localVar0010(localVar0011(), 0x1), t = localVar0012();
function I() { const localVar0033 = localVar0002, localVar0034 = (0x0, g['c'])(0x1); let localVar0035; return localVar0034[0x0] === Symbol["for"]("react.memo_cache_sentinel") ? (localVar0035 = (0x0, t["jsx"])(c['Suspense'], { 'fallback': null, 'children': (0x0, t['jsx'])(localVar0017, {}) }), localVar0034[0x0] = localVar0035) : localVar0035 = localVar0034[0x0], localVar0035; }
function L() {
    const localVar0036 = localVar0002, localVar0037 = (0x0, g['c'])(0x12), { status: localVar0038, version: localVar0039, retryVersionCheck: localVar0040 } = localVar0020(), localVar0041 = localVar0019();
    let localVar0042, localVar0043;
    if (localVar0037[0x0] !== localVar0041 || localVar0037[0x1] !== localVar0038 ? (localVar0042 = () => { const localVar0044 = localVar0002; localVar0038 === "authentication_required" || localVar0038 === "session_revoked" ? localVar0041("/panel", { 'replace': !0x0 }) : localVar0038 === "email_verification_required" && localVar0041('/panel', { 'replace': !0x0 }); }, localVar0043 = [localVar0038, localVar0041], localVar0037[0x0] = localVar0041, localVar0037[0x1] = localVar0038, localVar0037[0x2] = localVar0042, localVar0037[0x3] = localVar0043) : (localVar0042 = localVar0037[0x2], localVar0043 = localVar0037[0x3]), (0x0, c["useEffect"])(localVar0042, localVar0043), localVar0038 === 'initializing' || localVar0038 === "version_checking") {
        let localVar0045;
        return localVar0037[0x4] === Symbol["for"]("react.memo_cache_sentinel") ? (localVar0045 = (0x0, t['jsx'])(localVar0026, { 'message': 'Verifying\x20application\x20version...' }), localVar0037[0x4] = localVar0045) : localVar0045 = localVar0037[0x4], localVar0045;
    }
    // OpenChess: update-required popup disabled; version checking was removed.
    if (false) {
        const localVar0046 = localVar0039?.["installedVersion"] || "1.0.0", localVar0047 = localVar0039?.["latestVersion"] || "1.0.0", localVar0048 = localVar0039?.["updateUrl"], localVar0049 = localVar0039?.["releaseNotesUrl"];
        let localVar0050;
        return localVar0037[0x5] !== localVar0040 || localVar0037[0x6] !== localVar0046 || localVar0037[0x7] !== localVar0047 || localVar0037[0x8] !== localVar0048 || localVar0037[0x9] !== localVar0049 ? (localVar0050 = (0x0, t["jsx"])(localVar0027, { 'currentVersion': localVar0046, 'targetVersion': localVar0047, 'downloadUrl': localVar0048, 'releaseNotesUrl': localVar0049, 'onRetry': localVar0040 }), localVar0037[0x5] = localVar0040, localVar0037[0x6] = localVar0046, localVar0037[0x7] = localVar0047, localVar0037[0x8] = localVar0048, localVar0037[0x9] = localVar0049, localVar0037[0xa] = localVar0050) : localVar0050 = localVar0037[0xa], localVar0050;
    }
    if (localVar0038 === "recoverable_error") {
        let localVar0051, localVar0052, localVar0053;
        localVar0037[0xb] === Symbol["for"]('react.memo_cache_sentinel') ? (localVar0051 = (0x0, t["jsx"])("div", { 'className': 'w-12\x20h-12\x20rounded-full\x20bg-red-500/10\x20border\x20border-red-500/20\x20text-red-400\x20flex\x20items-center\x20justify-center\x20text-xl\x20font-bold\x20mb-4', 'children': '✕' }), localVar0052 = (0x0, t["jsx"])('h2', { 'className': "text-lg font-bold mb-2", 'children': 'Connection\x20Required' }), localVar0053 = (0x0, t["jsx"])('p', { 'className': "text-sm text-zinc-400 max-w-[320px] mb-6 leading-relaxed", 'children': "An active internet connection is required to verify the installed version and initialize OpenChess." }), localVar0037[0xb] = localVar0051, localVar0037[0xc] = localVar0052, localVar0037[0xd] = localVar0053) : (localVar0051 = localVar0037[0xb], localVar0052 = localVar0037[0xc], localVar0053 = localVar0037[0xd]);
        let localVar0054;
        return localVar0037[0xe] !== localVar0040 ? (localVar0054 = (0x0, t["jsx"])('div', { 'className': "h-[calc(100vh-92px)] w-[400px]", 'children': (0x0, t["jsxs"])("div", { 'className': "w-[400px] h-[calc(100vh-92px)] rounded-[14px] overflow-hidden bg-[#0A0A14] border border-white/[0.055] shadow-[0_8px_32px_rgba(0,0,0,0.60)] flex flex-col items-center justify-center p-6 text-center text-white font-sans", 'children': [localVar0051, localVar0052, localVar0053, (0x0, t["jsx"])('button', { 'onClick': () => localVar0040(), 'className': "px-5 py-2.5 bg-[#894e40] hover:bg-[#a66150] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer", 'children': "Retry Connection" })] }) }), localVar0037[0xe] = localVar0040, localVar0037[0xf] = localVar0054) : localVar0054 = localVar0037[0xf], localVar0054;
    }
    if (localVar0038 !== "ready") {
        let localVar0055;
        return localVar0037[0x10] === Symbol["for"]("react.memo_cache_sentinel") ? (localVar0055 = (0x0, t["jsx"])(localVar0026, { 'message': "Preparing application..." }), localVar0037[0x10] = localVar0055) : localVar0055 = localVar0037[0x10], localVar0055;
    }
    let localVar0056;
    return localVar0037[0x11] === Symbol["for"]("react.memo_cache_sentinel") ? (localVar0056 = (0x0, t["jsx"])(localVar0017, {}), localVar0037[0x11] = localVar0056) : localVar0056 = localVar0037[0x11], localVar0056;
}
var x = localVar0057 => (0x0, c["createElement"])((0x0, c["lazy"])(localVar0057)), O = localVar0016([{ 'path': '/', 'element': (0x0, t["jsx"])(I, {}), 'children': [{ 'index': !0x0, 'element': (0x0, t["jsx"])(localVar0015, { 'to': "/panel", 'replace': !0x0 }) }, { 'path': "auth", 'element': (0x0, t["jsx"])(localVar0015, { 'to': '/panel', 'replace': !0x0 }) }, { 'path': "link-account", 'element': (0x0, t["jsx"])(localVar0015, { 'to': '/panel', 'replace': !0x0 }) }, { 'element': (0x0, t["jsx"])(L, {}), 'children': [{ 'path': "panel", 'element': x(() => localVar0021(() => import("./PanelPage-DEutud8W.js"), [])) }, { 'path': "settings", 'element': x(() => localVar0021(() => import("./SettingsPage-BSWY3AzG.js"), [])) }] }] }]);
(0x0, C["createRoot"])(document["getElementById"]("root"))["render"]((0x0, t['jsx'])(c["StrictMode"], { 'children': (0x0, t['jsx'])(localVar0022, { 'children': (0x0, t["jsx"])(localVar0023, { 'children': (0x0, t["jsx"])(localVar0024, { 'children': (0x0, t["jsx"])(localVar0025, { 'children': (0x0, t['jsx'])(localVar0014, { 'router': O }) }) }) }) }) }));
