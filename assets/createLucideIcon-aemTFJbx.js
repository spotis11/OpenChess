const localVar0001 = localVar0002;
function localVar0002(localVar0003, localVar0004) { localVar0003 = localVar0003 - 0x164; const localVar0005 = localVar0006(); let localVar0007 = localVar0005[localVar0003]; return localVar0007; }
function localVar0006() { const localVar0008 = ['width', '6051864pSmNfp', '33SnlICr', '408635fWKHBY', 'createContext', 'indexOf', 'role', 'useContext', 'startsWith', 'lucide', 'forwardRef', 'toUpperCase', '315YdVCRQ', 'round', '12414vNuAUu', 'charAt', 'displayName', 'none', 'title', 'createElement', '61278nuYeAI', 'join', 'concat', '628sbQBcY', 'svg', 'true', 'replace', 'lucide-', 'toLowerCase', 'currentColor', 'map', '429560TENDkp', '0\x200\x2024\x2024', 'slice', '2510685ZoYpPS', '4328910dLsSlh', '2SKbTiq']; localVar0006 = function () { return localVar0008; }; return localVar0006(); }
(function (localVar0009, localVar0010) {
    const localVar0011 = localVar0002, localVar0012 = localVar0009();
    while (!![]) {
        try {
            const localVar0013 = -parseInt(localVar0011(0x188)) / 0x1 * (parseInt(localVar0011(0x184)) / 0x2) + -parseInt(localVar0011(0x16e)) / 0x3 * (-parseInt(localVar0011(0x177)) / 0x4) + -parseInt(localVar0011(0x182)) / 0x5 + -parseInt(localVar0011(0x174)) / 0x6 * (parseInt(localVar0011(0x16c)) / 0x7) + parseInt(localVar0011(0x186)) / 0x8 + parseInt(localVar0011(0x183)) / 0x9 + -parseInt(localVar0011(0x17f)) / 0xa * (parseInt(localVar0011(0x187)) / 0xb);
            if (localVar0013 === localVar0010)
                break;
            else
                localVar0012['push'](localVar0012['shift']());
        }
        catch (localVar0014) {
            localVar0012['push'](localVar0012['shift']());
        }
    }
}(localVar0006, 0x5eb4a));
import { a as localVar0015 } from './rolldown-runtime-CSytR4sT.js';
import { a as localVar0016 } from './vendor-motion-D-dcs_9n.js';
var a = localVar0015(localVar0016(), 0x1), m = (...localVar0017) => localVar0017['filter']((localVar0018, localVar0019, localVar0020) => !!localVar0018 && localVar0018['trim']() !== '' && localVar0020["indexOf"](localVar0018) === localVar0019)["join"]('\x20')['trim'](), b = localVar0021 => localVar0021["replace"](/([a-z0-9])([A-Z])/g, '$1-$2')["toLowerCase"](), L = localVar0022 => localVar0022["replace"](/^([A-Z])|[\s-_]+(\w)/g, (localVar0023, localVar0024, localVar0025) => localVar0025 ? localVar0025["toUpperCase"]() : localVar0024["toLowerCase"]()), d = localVar0026 => { const localVar0027 = localVar0001, localVar0028 = L(localVar0026); return localVar0028["charAt"](0x0)["toUpperCase"]() + localVar0028["slice"](0x1); }, c = { 'xmlns': 'http://www.w3.org/2000/svg', 'width': 0x18, 'height': 0x18, 'viewBox': "0 0 24 24", 'fill': "none", 'stroke': "currentColor", 'strokeWidth': 0x2, 'strokeLinecap': "round", 'strokeLinejoin': "round" }, W = localVar0029 => {
    const localVar0030 = localVar0001;
    for (const localVar0031 in localVar0029)
        if (localVar0031["startsWith"]('aria-') || localVar0031 === "role" || localVar0031 === "title")
            return !0x0;
    return !0x1;
}, S = (0x0, a["createContext"])({}), _ = () => (0x0, a["useContext"])(S), y = (0x0, a["forwardRef"])(({ color: localVar0032, size: localVar0033, strokeWidth: localVar0034, absoluteStrokeWidth: localVar0035, className: localVar0036 = '', children: localVar0037, iconNode: localVar0038, ...localVar0039 }, localVar0040) => { const localVar0041 = localVar0001, { size: localVar0042 = 0x18, strokeWidth: localVar0043 = 0x2, absoluteStrokeWidth: localVar0044 = !0x1, color: localVar0045 = 'currentColor', className: localVar0046 = '' } = _() ?? {}, localVar0047 = localVar0035 ?? localVar0044 ? Number(localVar0034 ?? localVar0043) * 0x18 / Number(localVar0033 ?? localVar0042) : localVar0034 ?? localVar0043; return (0x0, a["createElement"])("svg", { 'ref': localVar0040, ...c, 'width': localVar0033 ?? localVar0042 ?? c["width"], 'height': localVar0033 ?? localVar0042 ?? c['height'], 'stroke': localVar0032 ?? localVar0045, 'strokeWidth': localVar0047, 'className': m("lucide", localVar0046, localVar0036), ...!localVar0037 && !W(localVar0039) && { 'aria-hidden': "true" }, ...localVar0039 }, [...localVar0038["map"](([localVar0048, localVar0049]) => (0x0, a["createElement"])(localVar0048, localVar0049)), ...Array['isArray'](localVar0037) ? localVar0037 : [localVar0037]]); }), j = (localVar0050, localVar0051) => { const localVar0052 = localVar0001, localVar0053 = (0x0, a['forwardRef'])(({ className: localVar0054, ...localVar0055 }, localVar0056) => (0x0, a["createElement"])(y, { 'ref': localVar0056, 'iconNode': localVar0051, 'className': m("lucide-"['concat'](b(d(localVar0050))), 'lucide-'["concat"](localVar0050), localVar0054), ...localVar0055 })); return localVar0053["displayName"] = d(localVar0050), localVar0053; };
export { j as t };
