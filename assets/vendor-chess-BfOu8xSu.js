const localVar0001 = localVar0002;
(function (localVar0003, localVar0004) {
    const localVar0005 = localVar0002, localVar0006 = localVar0003();
    while (!![]) {
        try {
            const localVar0007 = -parseInt(localVar0005(0x18b)) / 0x1 * (parseInt(localVar0005(0xfb)) / 0x2) + parseInt(localVar0005(0xf5)) / 0x3 + -parseInt(localVar0005(0x117)) / 0x4 * (-parseInt(localVar0005(0x11c)) / 0x5) + -parseInt(localVar0005(0x193)) / 0x6 + parseInt(localVar0005(0xdb)) / 0x7 + -parseInt(localVar0005(0xb9)) / 0x8 * (-parseInt(localVar0005(0xe2)) / 0x9) + parseInt(localVar0005(0x131)) / 0xa * (parseInt(localVar0005(0xcf)) / 0xb);
            if (localVar0007 === localVar0004)
                break;
            else
                localVar0006['push'](localVar0006['shift']());
        }
        catch (localVar0008) {
            localVar0006['push'](localVar0006['shift']());
        }
    }
}(localVar0009, 0xc92dc));
function Ht(localVar0010) { return localVar0010 !== null ? { 'comment': localVar0010, 'variations': [] } : { 'variations': [] }; }
function Gt(localVar0011, localVar0012, localVar0013, localVar0014, localVar0015) { const localVar0016 = localVar0002, localVar0017 = { 'move': localVar0011, 'variations': localVar0015 }; return localVar0012 && (localVar0017["suffix"] = localVar0012), localVar0013 && (localVar0017['nag'] = localVar0013), localVar0014 !== null && (localVar0017["comment"] = localVar0014), localVar0017; }
function Wt(...localVar0018) {
    const localVar0019 = localVar0002, [localVar0020, ...localVar0021] = localVar0018;
    let localVar0022 = localVar0020;
    for (const localVar0023 of localVar0021)
        localVar0023 !== null && (localVar0022["variations"] = [localVar0023, ...localVar0023["variations"]], localVar0023['variations'] = [], localVar0022 = localVar0023);
    return localVar0020;
}
function Vt(localVar0024, localVar0025) {
    const localVar0026 = localVar0002;
    if (localVar0025['marker'] && localVar0025["marker"]["comment"]) {
        let localVar0027 = localVar0025["root"];
        for (;;) {
            const localVar0028 = localVar0027["variations"][0x0];
            if (!localVar0028) {
                localVar0027['comment'] = localVar0025['marker']["comment"];
                break;
            }
            localVar0027 = localVar0028;
        }
    }
    return { 'headers': localVar0024, 'root': localVar0025["root"], 'result': (localVar0025["marker"] && localVar0025["marker"]['result']) ?? void 0x0 };
}
function Yt(localVar0029, localVar0030) { const localVar0031 = localVar0002; function localVar0032() { const localVar0033 = localVar0002; this["constructor"] = localVar0029; } localVar0032["prototype"] = localVar0030["prototype"], localVar0029["prototype"] = new localVar0032(); }
function D(localVar0034, localVar0035, localVar0036, localVar0037) { const localVar0038 = localVar0002; var localVar0039 = Error["call"](this, localVar0034); return Object["setPrototypeOf"] && Object['setPrototypeOf'](localVar0039, D["prototype"]), localVar0039['expected'] = localVar0035, localVar0039["found"] = localVar0036, localVar0039['location'] = localVar0037, localVar0039['name'] = 'SyntaxError', localVar0039; }
Yt(D, Error);
function se(localVar0040, localVar0041, localVar0042) { const localVar0043 = localVar0002; return localVar0042 = localVar0042 || '\x20', localVar0040['length'] > localVar0041 ? localVar0040 : (localVar0041 -= localVar0040["length"], localVar0042 += localVar0042['repeat'](localVar0041), localVar0040 + localVar0042['slice'](0x0, localVar0041)); }
function localVar0002(localVar0044, localVar0045) { localVar0044 = localVar0044 - 0xab; const localVar0046 = localVar0009(); let localVar0047 = localVar0046[localVar0044]; return localVar0047; }
D["prototype"]['format'] = function (localVar0048) {
    const localVar0049 = localVar0001;
    var localVar0050 = "Error: " + this["message"];
    if (this["location"]) {
        var localVar0051 = null, localVar0052;
        for (localVar0052 = 0x0; localVar0052 < localVar0048["length"]; localVar0052++)
            if (localVar0048[localVar0052]["source"] === this["location"]["source"]) {
                localVar0051 = localVar0048[localVar0052]["text"]["split"](/\r\n|\n|\r/g);
                break;
            }
        var localVar0053 = this['location']['start'], localVar0054 = this["location"]["source"] && typeof this["location"]["source"]["offset"] == 'function' ? this["location"]["source"]['offset'](localVar0053) : localVar0053, localVar0055 = this["location"]["source"] + ':' + localVar0054['line'] + ':' + localVar0054["column"];
        if (localVar0051) {
            var localVar0056 = this['location']['end'], localVar0057 = se('', localVar0054["line"]["toString"]()['length'], '\x20'), localVar0058 = localVar0051[localVar0053["line"] - 0x1], localVar0059 = (localVar0053["line"] === localVar0056["line"] ? localVar0056["column"] : localVar0058['length'] + 0x1) - localVar0053["column"] || 0x1;
            localVar0050 += "\n --> " + localVar0055 + '\x0a' + localVar0057 + " |\n" + localVar0054["line"] + " | " + localVar0058 + '\x0a' + localVar0057 + " | " + se('', localVar0053["column"] - 0x1, '\x20') + se('', localVar0059, '^');
        }
        else
            localVar0050 += "\n at " + localVar0055;
    }
    return localVar0050;
}, D["buildMessage"] = function (localVar0060, localVar0061) {
    const localVar0062 = localVar0001;
    var localVar0063 = { 'literal': function (localVar0064) { return '\x22' + localVar0065(localVar0064['text']) + '\x22'; }, 'class': function (localVar0066) { const localVar0067 = localVar0002; var localVar0068 = localVar0066["parts"]['map'](function (localVar0069) { const localVar0070 = localVar0067; return Array["isArray"](localVar0069) ? localVar0071(localVar0069[0x0]) + '-' + localVar0071(localVar0069[0x1]) : localVar0071(localVar0069); }); return '[' + (localVar0066["inverted"] ? '^' : '') + localVar0068["join"]('') + ']'; }, 'any': function () { return 'any\x20character'; }, 'end': function () { const localVar0072 = localVar0002; return "end of input"; }, 'other': function (localVar0073) { const localVar0074 = localVar0002; return localVar0073["description"]; } };
    function localVar0075(localVar0076) { const localVar0077 = localVar0002; return localVar0076["charCodeAt"](0x0)['toString'](0x10)["toUpperCase"](); }
    function localVar0065(localVar0078) { const localVar0079 = localVar0002; return localVar0078["replace"](/\\/g, '\x5c\x5c')["replace"](/"/g, '\x5c\x22')['replace'](/\0/g, '\x5c0')["replace"](/\t/g, '\x5ct')["replace"](/\n/g, '\x5cn')["replace"](/\r/g, '\x5cr')["replace"](/[\x00-\x0F]/g, function (decodedVar00001) { const decodedVar00002 = decodedVar00003; return "\\x0" + decodedVar00004(decodedVar00001); })["replace"](/[\x10-\x1F\x7F-\x9F]/g, function (decodedVar00005) { return '\x5cx' + decodedVar00004(decodedVar00005); }); }
    function decodedVar00006(decodedVar00007) { const decodedVar00008 = decodedVar00009; return decodedVar00007['replace'](/\\/g, '\x5c\x5c')["replace"](/\]/g, '\x5c]')["replace"](/\^/g, '\x5c^')['replace'](/-/g, '\x5c-')["replace"](/\0/g, '\x5c0')["replace"](/\t/g, '\x5ct')["replace"](/\n/g, '\x5cn')['replace'](/\r/g, '\x5cr')["replace"](/[\x00-\x0F]/g, function (decodedVar00010) { const decodedVar00011 = decodedVar00008; return "\\x0" + decodedVar00004(decodedVar00010); })['replace'](/[\x10-\x1F\x7F-\x9F]/g, function (decodedVar00012) { return '\x5cx' + decodedVar00004(decodedVar00012); }); }
    function decodedVar00013(decodedVar00014) { const decodedVar00015 = decodedVar00009; return decodedVar00016[decodedVar00014["type"]](decodedVar00014); }
    function decodedVar00017(decodedVar00018) {
        const decodedVar00019 = decodedVar00009;
        var decodedVar00020 = decodedVar00018['map'](decodedVar00013), decodedVar00021, decodedVar00022;
        if (decodedVar00020["sort"](), decodedVar00020['length'] > 0x0) {
            for (decodedVar00021 = 0x1, decodedVar00022 = 0x1; decodedVar00021 < decodedVar00020["length"]; decodedVar00021++)
                decodedVar00020[decodedVar00021 - 0x1] !== decodedVar00020[decodedVar00021] && (decodedVar00020[decodedVar00022] = decodedVar00020[decodedVar00021], decodedVar00022++);
            decodedVar00020["length"] = decodedVar00022;
        }
        switch (decodedVar00020['length']) {
            case 0x1: return decodedVar00020[0x0];
            case 0x2: return decodedVar00020[0x0] + " or " + decodedVar00020[0x1];
            default: return decodedVar00020["slice"](0x0, -0x1)["join"](',\x20') + ", or " + decodedVar00020[decodedVar00020['length'] - 0x1];
        }
    }
    function decodedVar00023(decodedVar00024) { const decodedVar00025 = decodedVar00009; return decodedVar00024 ? '\x22' + decodedVar00026(decodedVar00024) + '\x22' : "end of input"; }
    return "Expected " + decodedVar00017(decodedVar00027) + " but " + decodedVar00023(decodedVar00028) + " found.";
};
function zt(decodedVar00029, decodedVar00030) {
    const decodedVar00031 = decodedVar00032;
    decodedVar00030 = decodedVar00030 !== void 0x0 ? decodedVar00030 : {};
    var decodedVar00033 = {}, decodedVar00034 = decodedVar00030["grammarSource"], decodedVar00035 = { 'pgn': decodedVar00036 }, decodedVar00037 = decodedVar00036, decodedVar00038 = '[', decodedVar00039 = '\x22', decodedVar00040 = ']', decodedVar00041 = '.', decodedVar00042 = 'O-O-O', decodedVar00043 = "O-O", decodedVar00044 = "0-0-0", decodedVar00045 = "0-0", decodedVar00046 = '$', decodedVar00047 = '{', decodedVar00048 = '}', decodedVar00049 = ';', decodedVar00050 = '(', decodedVar00051 = ')', decodedVar00052 = '1-0', decodedVar00053 = "0-1", decodedVar00054 = "1/2-1/2", decodedVar00055 = '*', decodedVar00056 = /^[a-zA-Z]/, decodedVar00057 = /^[^"]/, localVar0080 = /^[0-9]/, localVar0081 = /^[.]/, localVar0082 = /^[a-zA-Z1-8\-=]/, localVar0083 = /^[+#]/, localVar0084 = /^[!?]/, localVar0085 = /^[^}]/, localVar0086 = /^[^\r\n]/, localVar0087 = /^[ \t\r\n]/, localVar0088 = localVar0089('tag\x20pair'), localVar0090 = localVar0091('[', !0x1), localVar0092 = localVar0091('\x22', !0x1), localVar0093 = localVar0091(']', !0x1), localVar0094 = localVar0089('tag\x20name'), localVar0095 = localVar0096([['a', 'z'], ['A', 'Z']], !0x1, !0x1), localVar0097 = localVar0089("tag value"), localVar0098 = localVar0096(['\x22'], !0x0, !0x1), localVar0099 = localVar0089('move\x20number'), localVar0100 = localVar0096([['0', '9']], !0x1, !0x1), localVar0101 = localVar0091('.', !0x1), localVar0102 = localVar0096(['.'], !0x1, !0x1), localVar0103 = localVar0089("standard algebraic notation"), localVar0104 = localVar0091("O-O-O", !0x1), localVar0105 = localVar0091("O-O", !0x1), localVar0106 = localVar0091("0-0-0", !0x1), localVar0107 = localVar0091("0-0", !0x1), localVar0108 = localVar0096([['a', 'z'], ['A', 'Z'], ['1', '8'], '-', '='], !0x1, !0x1), localVar0109 = localVar0096(['+', '#'], !0x1, !0x1), localVar0110 = localVar0089("suffix annotation"), localVar0111 = localVar0096(['!', '?'], !0x1, !0x1), localVar0112 = localVar0089("NAG"), localVar0113 = localVar0091('$', !0x1), localVar0114 = localVar0089("brace comment"), localVar0115 = localVar0091('{', !0x1), localVar0116 = localVar0096(['}'], !0x0, !0x1), localVar0117 = localVar0091('}', !0x1), localVar0118 = localVar0089("rest of line comment"), localVar0119 = localVar0091(';', !0x1), localVar0120 = localVar0096(['\x0d', '\x0a'], !0x0, !0x1), localVar0121 = localVar0089('variation'), localVar0122 = localVar0091('(', !0x1), localVar0123 = localVar0091(')', !0x1), localVar0124 = localVar0089("game termination marker"), localVar0125 = localVar0091('1-0', !0x1), localVar0126 = localVar0091('0-1', !0x1), localVar0127 = localVar0091("1/2-1/2", !0x1), localVar0128 = localVar0091('*', !0x1), localVar0129 = localVar0089("whitespace"), localVar0130 = localVar0096(['\x20', '\x09', '\x0d', '\x0a'], !0x1, !0x1), localVar0131 = function (localVar0132, localVar0133) { return Vt(localVar0132, localVar0133); }, localVar0134 = function (localVar0135) { const localVar0136 = localVar0137; return Object["fromEntries"](localVar0135); }, localVar0138 = function (localVar0139, localVar0140) { return [localVar0139, localVar0140]; }, localVar0141 = function (localVar0142, localVar0143) { return { 'root': localVar0142, 'marker': localVar0143 }; }, localVar0144 = function (localVar0145, localVar0146) { const localVar0147 = localVar0137; return Wt(Ht(localVar0145), ...localVar0146["flat"]()); }, localVar0148 = function (localVar0149, localVar0150, localVar0151, localVar0152, localVar0153) { return Gt(localVar0149, localVar0150, localVar0151, localVar0152, localVar0153); }, localVar0154 = function (localVar0155) { return localVar0155; }, localVar0156 = function (localVar0157) { return localVar0157['replace'](/[\r\n]+/g, '\x20'); }, localVar0158 = function (localVar0159) { const localVar0160 = localVar0137; return localVar0159["trim"](); }, localVar0161 = function (localVar0162) { return localVar0162; }, localVar0163 = function (localVar0164, localVar0165) { return { 'result': localVar0164, 'comment': localVar0165 }; }, localVar0166 = localVar0167["peg$currPos"] | 0x0, localVar0168 = [{ 'line': 0x1, 'column': 0x1 }], localVar0169 = localVar0166, localVar0170 = localVar0167['peg$maxFailExpected'] || [], localVar0171 = localVar0167['peg$silentFails'] | 0x0, localVar0172;
    if (localVar0167['startRule']) {
        if (!(localVar0167["startRule"] in localVar0173))
            throw new Error("Can't start parsing from rule \"" + localVar0167['startRule'] + '\x22.');
        localVar0174 = localVar0173[localVar0167["startRule"]];
    }
    function localVar0091(localVar0175, localVar0176) { return { 'type': 'literal', 'text': localVar0175, 'ignoreCase': localVar0176 }; }
    function localVar0096(localVar0177, localVar0178, localVar0179) { const localVar0180 = localVar0137; return { 'type': "class", 'parts': localVar0177, 'inverted': localVar0178, 'ignoreCase': localVar0179 }; }
    function localVar0181() { const localVar0182 = localVar0137; return { 'type': "end" }; }
    function localVar0089(localVar0183) { const localVar0184 = localVar0137; return { 'type': "other", 'description': localVar0183 }; }
    function localVar0185(localVar0186) {
        const localVar0187 = localVar0137;
        var localVar0188 = localVar0168[localVar0186], localVar0189;
        if (localVar0188)
            return localVar0188;
        if (localVar0186 >= localVar0168["length"])
            localVar0189 = localVar0168["length"] - 0x1;
        else {
            for (localVar0189 = localVar0186; !localVar0168[--localVar0189];)
                ;
        }
        for (localVar0188 = localVar0168[localVar0189], localVar0188 = { 'line': localVar0188["line"], 'column': localVar0188['column'] }; localVar0189 < localVar0186;)
            localVar0190["charCodeAt"](localVar0189) === 0xa ? (localVar0188["line"]++, localVar0188["column"] = 0x1) : localVar0188["column"]++, localVar0189++;
        return localVar0168[localVar0186] = localVar0188, localVar0188;
    }
    function localVar0191(localVar0192, localVar0193, localVar0194) { const localVar0195 = localVar0137; var localVar0196 = localVar0185(localVar0192), localVar0197 = localVar0185(localVar0193); return { 'source': localVar0198, 'start': { 'offset': localVar0192, 'line': localVar0196["line"], 'column': localVar0196['column'] }, 'end': { 'offset': localVar0193, 'line': localVar0197["line"], 'column': localVar0197["column"] } }; }
    function localVar0199(localVar0200) { const localVar0201 = localVar0137; localVar0166 < localVar0169 || (localVar0166 > localVar0169 && (localVar0169 = localVar0166, localVar0170 = []), localVar0170["push"](localVar0200)); }
    function localVar0202(localVar0203, localVar0204, localVar0205) { const localVar0206 = localVar0137; return new D(D["buildMessage"](localVar0203, localVar0204), localVar0203, localVar0204, localVar0205); }
    function localVar0207() { var localVar0208 = localVar0166; return localVar0208 = localVar0131(localVar0209(), localVar0210()), localVar0208; }
    function localVar0209() {
        const localVar0211 = localVar0137;
        for (var localVar0212 = localVar0166, localVar0213 = [], localVar0214 = localVar0215(); localVar0214 !== localVar0216;)
            localVar0213["push"](localVar0214), localVar0214 = localVar0215();
        return localVar0214 = localVar0217(), localVar0212 = localVar0134(localVar0213), localVar0212;
    }
    function localVar0215() { const localVar0218 = localVar0137; var localVar0219, localVar0220, localVar0221, localVar0222, localVar0223, localVar0224, localVar0225; return localVar0171++, localVar0219 = localVar0166, localVar0217(), localVar0190["charCodeAt"](localVar0166) === 0x5b ? (localVar0220 = localVar0226, localVar0166++) : (localVar0220 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0090)), localVar0220 !== localVar0216 ? (localVar0217(), localVar0221 = localVar0227(), localVar0221 !== localVar0216 ? (localVar0217(), localVar0190["charCodeAt"](localVar0166) === 0x22 ? (localVar0222 = localVar0228, localVar0166++) : (localVar0222 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0092)), localVar0222 !== localVar0216 ? (localVar0223 = localVar0229(), localVar0190["charCodeAt"](localVar0166) === 0x22 ? (localVar0224 = localVar0228, localVar0166++) : (localVar0224 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0092)), localVar0224 !== localVar0216 ? (localVar0217(), localVar0190['charCodeAt'](localVar0166) === 0x5d ? (localVar0225 = localVar0230, localVar0166++) : (localVar0225 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0093)), localVar0225 !== localVar0216 ? localVar0219 = localVar0138(localVar0221, localVar0223) : (localVar0166 = localVar0219, localVar0219 = localVar0216)) : (localVar0166 = localVar0219, localVar0219 = localVar0216)) : (localVar0166 = localVar0219, localVar0219 = localVar0216)) : (localVar0166 = localVar0219, localVar0219 = localVar0216)) : (localVar0166 = localVar0219, localVar0219 = localVar0216), localVar0171--, localVar0219 === localVar0216 && localVar0171 === 0x0 && localVar0199(localVar0088), localVar0219; }
    function localVar0227() {
        const localVar0231 = localVar0137;
        var localVar0232, localVar0233, localVar0234;
        if (localVar0171++, localVar0232 = localVar0166, localVar0233 = [], localVar0234 = localVar0190["charAt"](localVar0166), localVar0235["test"](localVar0234) ? localVar0166++ : (localVar0234 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0095)), localVar0234 !== localVar0216) {
            for (; localVar0234 !== localVar0216;)
                localVar0233["push"](localVar0234), localVar0234 = localVar0190['charAt'](localVar0166), localVar0235["test"](localVar0234) ? localVar0166++ : (localVar0234 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0095));
        }
        else
            localVar0233 = localVar0216;
        return localVar0233 !== localVar0216 ? localVar0232 = localVar0190["substring"](localVar0232, localVar0166) : localVar0232 = localVar0233, localVar0171--, localVar0232 === localVar0216 && (localVar0233 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0094)), localVar0232;
    }
    function localVar0229() {
        const localVar0236 = localVar0137;
        var localVar0237, localVar0238, localVar0239;
        for (localVar0171++, localVar0237 = localVar0166, localVar0238 = [], localVar0239 = localVar0190['charAt'](localVar0166), localVar0240["test"](localVar0239) ? localVar0166++ : (localVar0239 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0098)); localVar0239 !== localVar0216;)
            localVar0238["push"](localVar0239), localVar0239 = localVar0190["charAt"](localVar0166), localVar0240["test"](localVar0239) ? localVar0166++ : (localVar0239 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0098));
        return localVar0237 = localVar0190["substring"](localVar0237, localVar0166), localVar0171--, localVar0238 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0097), localVar0237;
    }
    function localVar0210() { var localVar0241 = localVar0166, localVar0242 = localVar0243(), localVar0244; return localVar0217(), localVar0244 = localVar0245(), localVar0244 === localVar0216 && (localVar0244 = null), localVar0217(), localVar0241 = localVar0141(localVar0242, localVar0244), localVar0241; }
    function localVar0243() {
        const localVar0246 = localVar0137;
        var localVar0247 = localVar0166, localVar0248 = localVar0249(), localVar0250, localVar0251;
        for (localVar0248 === localVar0216 && (localVar0248 = null), localVar0250 = [], localVar0251 = localVar0252(); localVar0251 !== localVar0216;)
            localVar0250["push"](localVar0251), localVar0251 = localVar0252();
        return localVar0247 = localVar0144(localVar0248, localVar0250), localVar0247;
    }
    function localVar0252() {
        const localVar0253 = localVar0137;
        var localVar0254 = localVar0166, localVar0255, localVar0256, localVar0257, localVar0258, localVar0259, localVar0260, localVar0261;
        if (localVar0217(), localVar0262(), localVar0217(), localVar0255 = localVar0263(), localVar0255 !== localVar0216) {
            for (localVar0256 = localVar0264(), localVar0256 === localVar0216 && (localVar0256 = null), localVar0257 = [], localVar0258 = localVar0265(); localVar0258 !== localVar0216;)
                localVar0257['push'](localVar0258), localVar0258 = localVar0265();
            for (localVar0258 = localVar0217(), localVar0259 = localVar0249(), localVar0259 === localVar0216 && (localVar0259 = null), localVar0260 = [], localVar0261 = localVar0266(); localVar0261 !== localVar0216;)
                localVar0260["push"](localVar0261), localVar0261 = localVar0266();
            localVar0254 = localVar0148(localVar0255, localVar0256, localVar0257, localVar0259, localVar0260);
        }
        else
            localVar0166 = localVar0254, localVar0254 = localVar0216;
        return localVar0254;
    }
    function localVar0262() {
        const localVar0267 = localVar0137;
        var localVar0268, localVar0269, localVar0270, localVar0271, localVar0272, localVar0273;
        for (localVar0171++, localVar0268 = localVar0166, localVar0269 = [], localVar0270 = localVar0190["charAt"](localVar0166), localVar0080["test"](localVar0270) ? localVar0166++ : (localVar0270 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0100)); localVar0270 !== localVar0216;)
            localVar0269["push"](localVar0270), localVar0270 = localVar0190["charAt"](localVar0166), localVar0080["test"](localVar0270) ? localVar0166++ : (localVar0270 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0100));
        if (localVar0190["charCodeAt"](localVar0166) === 0x2e ? (localVar0270 = localVar0274, localVar0166++) : (localVar0270 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0101)), localVar0270 !== localVar0216) {
            for (localVar0271 = localVar0217(), localVar0272 = [], localVar0273 = localVar0190["charAt"](localVar0166), localVar0081["test"](localVar0273) ? localVar0166++ : (localVar0273 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0102)); localVar0273 !== localVar0216;)
                localVar0272["push"](localVar0273), localVar0273 = localVar0190["charAt"](localVar0166), localVar0081['test'](localVar0273) ? localVar0166++ : (localVar0273 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0102));
            localVar0269 = [localVar0269, localVar0270, localVar0271, localVar0272], localVar0268 = localVar0269;
        }
        else
            localVar0166 = localVar0268, localVar0268 = localVar0216;
        return localVar0171--, localVar0268 === localVar0216 && (localVar0269 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0099)), localVar0268;
    }
    function localVar0263() {
        const localVar0275 = localVar0137;
        var localVar0276, localVar0277, localVar0278, localVar0279, localVar0280, localVar0281;
        if (localVar0171++, localVar0276 = localVar0166, localVar0277 = localVar0166, localVar0190['substr'](localVar0166, 0x5) === localVar0282 ? (localVar0278 = localVar0282, localVar0166 += 0x5) : (localVar0278 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0104)), localVar0278 === localVar0216 && (localVar0190["substr"](localVar0166, 0x3) === localVar0283 ? (localVar0278 = localVar0283, localVar0166 += 0x3) : (localVar0278 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0105)), localVar0278 === localVar0216 && (localVar0190["substr"](localVar0166, 0x5) === localVar0284 ? (localVar0278 = localVar0284, localVar0166 += 0x5) : (localVar0278 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0106)), localVar0278 === localVar0216 && (localVar0190["substr"](localVar0166, 0x3) === localVar0285 ? (localVar0278 = localVar0285, localVar0166 += 0x3) : (localVar0278 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0107)), localVar0278 === localVar0216)))) {
            if (localVar0278 = localVar0166, localVar0279 = localVar0190["charAt"](localVar0166), localVar0235["test"](localVar0279) ? localVar0166++ : (localVar0279 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0095)), localVar0279 !== localVar0216) {
                if (localVar0280 = [], localVar0281 = localVar0190["charAt"](localVar0166), localVar0082["test"](localVar0281) ? localVar0166++ : (localVar0281 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0108)), localVar0281 !== localVar0216) {
                    for (; localVar0281 !== localVar0216;)
                        localVar0280["push"](localVar0281), localVar0281 = localVar0190['charAt'](localVar0166), localVar0082["test"](localVar0281) ? localVar0166++ : (localVar0281 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0108));
                }
                else
                    localVar0280 = localVar0216;
                localVar0280 !== localVar0216 ? (localVar0279 = [localVar0279, localVar0280], localVar0278 = localVar0279) : (localVar0166 = localVar0278, localVar0278 = localVar0216);
            }
            else
                localVar0166 = localVar0278, localVar0278 = localVar0216;
        }
        return localVar0278 !== localVar0216 ? (localVar0279 = localVar0190['charAt'](localVar0166), localVar0083['test'](localVar0279) ? localVar0166++ : (localVar0279 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0109)), localVar0279 === localVar0216 && (localVar0279 = null), localVar0278 = [localVar0278, localVar0279], localVar0277 = localVar0278) : (localVar0166 = localVar0277, localVar0277 = localVar0216), localVar0277 !== localVar0216 ? localVar0276 = localVar0190['substring'](localVar0276, localVar0166) : localVar0276 = localVar0277, localVar0171--, localVar0276 === localVar0216 && (localVar0277 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0103)), localVar0276;
    }
    function localVar0264() {
        const localVar0286 = localVar0137;
        var localVar0287, localVar0288, localVar0289;
        for (localVar0171++, localVar0287 = localVar0166, localVar0288 = [], localVar0289 = localVar0190["charAt"](localVar0166), localVar0084["test"](localVar0289) ? localVar0166++ : (localVar0289 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0111)); localVar0289 !== localVar0216;)
            localVar0288["push"](localVar0289), localVar0288['length'] >= 0x2 ? localVar0289 = localVar0216 : (localVar0289 = localVar0190["charAt"](localVar0166), localVar0084["test"](localVar0289) ? localVar0166++ : (localVar0289 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0111)));
        return localVar0288["length"] < 0x1 ? (localVar0166 = localVar0287, localVar0287 = localVar0216) : localVar0287 = localVar0288, localVar0171--, localVar0287 === localVar0216 && (localVar0288 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0110)), localVar0287;
    }
    function localVar0265() {
        const localVar0290 = localVar0137;
        var localVar0291, localVar0292, localVar0293, localVar0294, localVar0295;
        if (localVar0171++, localVar0291 = localVar0166, localVar0217(), localVar0190['charCodeAt'](localVar0166) === 0x24 ? (localVar0292 = localVar0296, localVar0166++) : (localVar0292 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0113)), localVar0292 !== localVar0216) {
            if (localVar0293 = localVar0166, localVar0294 = [], localVar0295 = localVar0190["charAt"](localVar0166), localVar0080['test'](localVar0295) ? localVar0166++ : (localVar0295 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0100)), localVar0295 !== localVar0216) {
                for (; localVar0295 !== localVar0216;)
                    localVar0294["push"](localVar0295), localVar0295 = localVar0190['charAt'](localVar0166), localVar0080["test"](localVar0295) ? localVar0166++ : (localVar0295 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0100));
            }
            else
                localVar0294 = localVar0216;
            localVar0294 !== localVar0216 ? localVar0293 = localVar0190['substring'](localVar0293, localVar0166) : localVar0293 = localVar0294, localVar0293 !== localVar0216 ? localVar0291 = localVar0154(localVar0293) : (localVar0166 = localVar0291, localVar0291 = localVar0216);
        }
        else
            localVar0166 = localVar0291, localVar0291 = localVar0216;
        return localVar0171--, localVar0291 === localVar0216 && localVar0171 === 0x0 && localVar0199(localVar0112), localVar0291;
    }
    function localVar0249() { var localVar0297 = localVar0298(); return localVar0297 === localVar0216 && (localVar0297 = localVar0299()), localVar0297; }
    function localVar0298() {
        const localVar0300 = localVar0137;
        var localVar0301, localVar0302, localVar0303, localVar0304, localVar0305;
        if (localVar0171++, localVar0301 = localVar0166, localVar0190['charCodeAt'](localVar0166) === 0x7b ? (localVar0302 = localVar0306, localVar0166++) : (localVar0302 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0115)), localVar0302 !== localVar0216) {
            for (localVar0303 = localVar0166, localVar0304 = [], localVar0305 = localVar0190["charAt"](localVar0166), localVar0085['test'](localVar0305) ? localVar0166++ : (localVar0305 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0116)); localVar0305 !== localVar0216;)
                localVar0304["push"](localVar0305), localVar0305 = localVar0190['charAt'](localVar0166), localVar0085["test"](localVar0305) ? localVar0166++ : (localVar0305 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0116));
            localVar0303 = localVar0190["substring"](localVar0303, localVar0166), localVar0190["charCodeAt"](localVar0166) === 0x7d ? (localVar0304 = localVar0307, localVar0166++) : (localVar0304 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0117)), localVar0304 !== localVar0216 ? localVar0301 = localVar0156(localVar0303) : (localVar0166 = localVar0301, localVar0301 = localVar0216);
        }
        else
            localVar0166 = localVar0301, localVar0301 = localVar0216;
        return localVar0171--, localVar0301 === localVar0216 && (localVar0302 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0114)), localVar0301;
    }
    function localVar0299() {
        const localVar0308 = localVar0137;
        var localVar0309, localVar0310, localVar0311, localVar0312, localVar0313;
        if (localVar0171++, localVar0309 = localVar0166, localVar0190['charCodeAt'](localVar0166) === 0x3b ? (localVar0310 = localVar0314, localVar0166++) : (localVar0310 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0119)), localVar0310 !== localVar0216) {
            for (localVar0311 = localVar0166, localVar0312 = [], localVar0313 = localVar0190["charAt"](localVar0166), localVar0086['test'](localVar0313) ? localVar0166++ : (localVar0313 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0120)); localVar0313 !== localVar0216;)
                localVar0312["push"](localVar0313), localVar0313 = localVar0190['charAt'](localVar0166), localVar0086["test"](localVar0313) ? localVar0166++ : (localVar0313 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0120));
            localVar0311 = localVar0190['substring'](localVar0311, localVar0166), localVar0309 = localVar0158(localVar0311);
        }
        else
            localVar0166 = localVar0309, localVar0309 = localVar0216;
        return localVar0171--, localVar0309 === localVar0216 && (localVar0310 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0118)), localVar0309;
    }
    function localVar0266() { const localVar0315 = localVar0137; var localVar0316, localVar0317, localVar0318, localVar0319; return localVar0171++, localVar0316 = localVar0166, localVar0217(), localVar0190["charCodeAt"](localVar0166) === 0x28 ? (localVar0317 = localVar0320, localVar0166++) : (localVar0317 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0122)), localVar0317 !== localVar0216 ? (localVar0318 = localVar0243(), localVar0318 !== localVar0216 ? (localVar0217(), localVar0190["charCodeAt"](localVar0166) === 0x29 ? (localVar0319 = localVar0321, localVar0166++) : (localVar0319 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0123)), localVar0319 !== localVar0216 ? localVar0316 = localVar0161(localVar0318) : (localVar0166 = localVar0316, localVar0316 = localVar0216)) : (localVar0166 = localVar0316, localVar0316 = localVar0216)) : (localVar0166 = localVar0316, localVar0316 = localVar0216), localVar0171--, localVar0316 === localVar0216 && localVar0171 === 0x0 && localVar0199(localVar0121), localVar0316; }
    function localVar0245() { const localVar0322 = localVar0137; var localVar0323, localVar0324, localVar0325; return localVar0171++, localVar0323 = localVar0166, localVar0190["substr"](localVar0166, 0x3) === localVar0326 ? (localVar0324 = localVar0326, localVar0166 += 0x3) : (localVar0324 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0125)), localVar0324 === localVar0216 && (localVar0190["substr"](localVar0166, 0x3) === localVar0327 ? (localVar0324 = localVar0327, localVar0166 += 0x3) : (localVar0324 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0126)), localVar0324 === localVar0216 && (localVar0190["substr"](localVar0166, 0x7) === localVar0328 ? (localVar0324 = localVar0328, localVar0166 += 0x7) : (localVar0324 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0127)), localVar0324 === localVar0216 && (localVar0190["charCodeAt"](localVar0166) === 0x2a ? (localVar0324 = localVar0329, localVar0166++) : (localVar0324 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0128))))), localVar0324 !== localVar0216 ? (localVar0217(), localVar0325 = localVar0249(), localVar0325 === localVar0216 && (localVar0325 = null), localVar0323 = localVar0163(localVar0324, localVar0325)) : (localVar0166 = localVar0323, localVar0323 = localVar0216), localVar0171--, localVar0323 === localVar0216 && (localVar0324 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0124)), localVar0323; }
    function localVar0217() {
        const localVar0330 = localVar0137;
        var localVar0331, localVar0332;
        for (localVar0171++, localVar0331 = [], localVar0332 = localVar0190["charAt"](localVar0166), localVar0087["test"](localVar0332) ? localVar0166++ : (localVar0332 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0130)); localVar0332 !== localVar0216;)
            localVar0331["push"](localVar0332), localVar0332 = localVar0190["charAt"](localVar0166), localVar0087['test'](localVar0332) ? localVar0166++ : (localVar0332 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0130));
        return localVar0171--, localVar0332 = localVar0216, localVar0171 === 0x0 && localVar0199(localVar0129), localVar0331;
    }
    if (localVar0172 = localVar0174(), localVar0167["peg$library"])
        return { 'peg$result': localVar0172, 'peg$currPos': localVar0166, 'peg$FAILED': localVar0216, 'peg$maxFailExpected': localVar0170, 'peg$maxFailPos': localVar0169 };
    if (localVar0172 !== localVar0216 && localVar0166 === localVar0190["length"])
        return localVar0172;
    throw localVar0172 !== localVar0216 && localVar0166 < localVar0190["length"] && localVar0199(localVar0181()), localVar0202(localVar0170, localVar0169 < localVar0190["length"] ? localVar0190["charAt"](localVar0169) : null, localVar0169 < localVar0190["length"] ? localVar0191(localVar0169, localVar0169 + 0x1) : localVar0191(localVar0169, localVar0169));
}
var z = 0xffffffffffffffffn;
function re(localVar0333, localVar0334) { return (localVar0333 << localVar0334 | localVar0333 >> 0x40n - localVar0334) & 0xffffffffffffffffn; }
function Le(localVar0335, localVar0336) { return localVar0335 * localVar0336 & z; }
function Zt(localVar0337) { return function () { let localVar0338 = BigInt(localVar0337 & z), localVar0339 = BigInt(localVar0337 >> 0x40n & z); const localVar0340 = Le(re(Le(localVar0338, 0x5n), 0x7n), 0x9n); return localVar0339 ^= localVar0338, localVar0338 = (re(localVar0338, 0x18n) ^ localVar0339 ^ localVar0339 << 0x10n) & z, localVar0339 = re(localVar0339, 0x25n), localVar0337 = localVar0339 << 0x40n | localVar0338, localVar0340; }; }
var Z = Zt(0xa187eb39cdcaed8f31c4b365b102e01en), Jt = Array["from"]({ 'length': 0x2 }, () => Array["from"]({ 'length': 0x6 }, () => Array["from"]({ 'length': 0x80 }, () => Z()))), Xt = Array["from"]({ 'length': 0x8 }, () => Z()), ei = Array["from"]({ 'length': 0x10 }, () => Z()), ne = Z(), Re = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", V = class {
    ["color"];
    ["from"];
    ['to'];
    ["piece"];
    ["captured"];
    ["promotion"];
    ["flags"];
    ["san"];
    ['lan'];
    ["before"];
    ["after"];
    constructor(localVar0341, localVar0342) {
        const localVar0343 = localVar0001, { color: localVar0344, piece: localVar0345, from: localVar0346, to: localVar0347, flags: localVar0348, captured: localVar0349, promotion: localVar0350 } = localVar0342, localVar0351 = w(localVar0346), localVar0352 = w(localVar0347);
        this["color"] = localVar0344, this["piece"] = localVar0345, this["from"] = localVar0351, this['to'] = localVar0352, this['san'] = localVar0341['_moveToSan'](localVar0342, localVar0341['_moves']({ 'legal': !0x0 })), this['lan'] = localVar0351 + localVar0352, this["before"] = localVar0341["fen"](), localVar0341['_makeMove'](localVar0342), this["after"] = localVar0341["fen"](), localVar0341["_undoMove"](), this['flags'] = '';
        for (const localVar0353 in C)
            C[localVar0353] & localVar0348 && (this["flags"] += R[localVar0353]);
        localVar0349 && (this['captured'] = localVar0349), localVar0350 && (this["promotion"] = localVar0350, this["lan"] += localVar0350);
    }
    ["isCapture"]() { const localVar0354 = localVar0001; return this['flags']["indexOf"](R['CAPTURE']) > -0x1; }
    ["isPromotion"]() { const localVar0355 = localVar0001; return this["flags"]["indexOf"](R["PROMOTION"]) > -0x1; }
    ["isEnPassant"]() { const localVar0356 = localVar0001; return this['flags']['indexOf'](R["EP_CAPTURE"]) > -0x1; }
    ["isKingsideCastle"]() { const localVar0357 = localVar0001; return this["flags"]['indexOf'](R["KSIDE_CASTLE"]) > -0x1; }
    ["isQueensideCastle"]() { const localVar0358 = localVar0001; return this['flags']['indexOf'](R["QSIDE_CASTLE"]) > -0x1; }
    ["isBigPawn"]() { const localVar0359 = localVar0001; return this["flags"]["indexOf"](R['BIG_PAWN']) > -0x1; }
}, P = -0x1, R = { 'NORMAL': 'n', 'CAPTURE': 'c', 'BIG_PAWN': 'b', 'EP_CAPTURE': 'e', 'PROMOTION': 'p', 'KSIDE_CASTLE': 'k', 'QSIDE_CASTLE': 'q', 'NULL_MOVE': '-' }, C = { 'NORMAL': 0x1, 'CAPTURE': 0x2, 'BIG_PAWN': 0x4, 'EP_CAPTURE': 0x8, 'PROMOTION': 0x10, 'KSIDE_CASTLE': 0x20, 'QSIDE_CASTLE': 0x40, 'NULL_MOVE': 0x80 }, he = { 'Event': '?', 'Site': '?', 'Date': "????.??.??", 'Round': '?', 'White': '?', 'Black': '?', 'Result': '*' }, ti = { 'WhiteTitle': null, 'BlackTitle': null, 'WhiteElo': null, 'BlackElo': null, 'WhiteUSCF': null, 'BlackUSCF': null, 'WhiteNA': null, 'BlackNA': null, 'WhiteType': null, 'BlackType': null, 'EventDate': null, 'EventSponsor': null, 'Section': null, 'Stage': null, 'Board': null, 'Opening': null, 'Variation': null, 'SubVariation': null, 'ECO': null, 'NIC': null, 'Time': null, 'UTCTime': null, 'UTCDate': null, 'TimeControl': null, 'SetUp': null, 'FEN': null, 'Termination': null, 'Annotator': null, 'Mode': null, 'PlyCount': null }, ii = { ...he, ...ti }, S = { 'a8': 0x0, 'b8': 0x1, 'c8': 0x2, 'd8': 0x3, 'e8': 0x4, 'f8': 0x5, 'g8': 0x6, 'h8': 0x7, 'a7': 0x10, 'b7': 0x11, 'c7': 0x12, 'd7': 0x13, 'e7': 0x14, 'f7': 0x15, 'g7': 0x16, 'h7': 0x17, 'a6': 0x20, 'b6': 0x21, 'c6': 0x22, 'd6': 0x23, 'e6': 0x24, 'f6': 0x25, 'g6': 0x26, 'h6': 0x27, 'a5': 0x30, 'b5': 0x31, 'c5': 0x32, 'd5': 0x33, 'e5': 0x34, 'f5': 0x35, 'g5': 0x36, 'h5': 0x37, 'a4': 0x40, 'b4': 0x41, 'c4': 0x42, 'd4': 0x43, 'e4': 0x44, 'f4': 0x45, 'g4': 0x46, 'h4': 0x47, 'a3': 0x50, 'b3': 0x51, 'c3': 0x52, 'd3': 0x53, 'e3': 0x54, 'f3': 0x55, 'g3': 0x56, 'h3': 0x57, 'a2': 0x60, 'b2': 0x61, 'c2': 0x62, 'd2': 0x63, 'e2': 0x64, 'f2': 0x65, 'g2': 0x66, 'h2': 0x67, 'a1': 0x70, 'b1': 0x71, 'c1': 0x72, 'd1': 0x73, 'e1': 0x74, 'f1': 0x75, 'g1': 0x76, 'h1': 0x77 }, ae = { 'b': [0x10, 0x20, 0x11, 0xf], 'w': [-0x10, -0x20, -0x11, -0xf] }, Fe = { 'n': [-0x12, -0x21, -0x1f, -0xe, 0x12, 0x21, 0x1f, 0xe], 'b': [-0x11, -0xf, 0x11, 0xf], 'r': [-0x10, 0x1, 0x10, -0x1], 'q': [-0x11, -0x10, -0xf, 0x1, 0x11, 0x10, 0xf, -0x1], 'k': [-0x11, -0x10, -0xf, 0x1, 0x11, 0x10, 0xf, -0x1] }, si = [0x14, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x18, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x14, 0x0, 0x0, 0x14, 0x0, 0x0, 0x0, 0x0, 0x0, 0x18, 0x0, 0x0, 0x0, 0x0, 0x0, 0x14, 0x0, 0x0, 0x0, 0x0, 0x14, 0x0, 0x0, 0x0, 0x0, 0x18, 0x0, 0x0, 0x0, 0x0, 0x14, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x14, 0x0, 0x0, 0x0, 0x18, 0x0, 0x0, 0x0, 0x14, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x14, 0x0, 0x0, 0x18, 0x0, 0x0, 0x14, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x14, 0x2, 0x18, 0x2, 0x14, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x2, 0x35, 0x38, 0x35, 0x2, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x18, 0x18, 0x18, 0x18, 0x18, 0x18, 0x38, 0x0, 0x38, 0x18, 0x18, 0x18, 0x18, 0x18, 0x18, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x2, 0x35, 0x38, 0x35, 0x2, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x14, 0x2, 0x18, 0x2, 0x14, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x14, 0x0, 0x0, 0x18, 0x0, 0x0, 0x14, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x14, 0x0, 0x0, 0x0, 0x18, 0x0, 0x0, 0x0, 0x14, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x14, 0x0, 0x0, 0x0, 0x0, 0x18, 0x0, 0x0, 0x0, 0x0, 0x14, 0x0, 0x0, 0x0, 0x0, 0x14, 0x0, 0x0, 0x0, 0x0, 0x0, 0x18, 0x0, 0x0, 0x0, 0x0, 0x0, 0x14, 0x0, 0x0, 0x14, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x18, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x14], ri = [0x11, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x10, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0xf, 0x0, 0x0, 0x11, 0x0, 0x0, 0x0, 0x0, 0x0, 0x10, 0x0, 0x0, 0x0, 0x0, 0x0, 0xf, 0x0, 0x0, 0x0, 0x0, 0x11, 0x0, 0x0, 0x0, 0x0, 0x10, 0x0, 0x0, 0x0, 0x0, 0xf, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x11, 0x0, 0x0, 0x0, 0x10, 0x0, 0x0, 0x0, 0xf, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x11, 0x0, 0x0, 0x10, 0x0, 0x0, 0xf, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x11, 0x0, 0x10, 0x0, 0xf, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x11, 0x10, 0xf, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, -0x1, -0x1, -0x1, -0x1, -0x1, -0x1, -0x1, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, -0xf, -0x10, -0x11, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, -0xf, 0x0, -0x10, 0x0, -0x11, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, -0xf, 0x0, 0x0, -0x10, 0x0, 0x0, -0x11, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, -0xf, 0x0, 0x0, 0x0, -0x10, 0x0, 0x0, 0x0, -0x11, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, -0xf, 0x0, 0x0, 0x0, 0x0, -0x10, 0x0, 0x0, 0x0, 0x0, -0x11, 0x0, 0x0, 0x0, 0x0, -0xf, 0x0, 0x0, 0x0, 0x0, 0x0, -0x10, 0x0, 0x0, 0x0, 0x0, 0x0, -0x11, 0x0, 0x0, -0xf, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, -0x10, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, -0x11], ni = { 'p': 0x1, 'n': 0x2, 'b': 0x4, 'r': 0x8, 'q': 0x10, 'k': 0x20 }, ai = "pnbrqkPNBRQK", xe = ['n', 'b', 'r', 'q'], oi = 0x7, li = 0x6, hi = 0x1, fi = 0x0, Y = { 'k': C["KSIDE_CASTLE"], 'q': C["QSIDE_CASTLE"] }, M = { 'w': [{ 'square': S['a1'], 'flag': C['QSIDE_CASTLE'] }, { 'square': S['h1'], 'flag': C['KSIDE_CASTLE'] }], 'b': [{ 'square': S['a8'], 'flag': C["QSIDE_CASTLE"] }, { 'square': S['h8'], 'flag': C["KSIDE_CASTLE"] }] }, ui = { 'b': hi, 'w': li }, oe = '--';
function F(localVar0360) { return localVar0360 >> 0x4; }
function Q(localVar0361) { return localVar0361 & 0xf; }
function localVar0009() { const localVar0362 = ['fen', 'push', 'entries', 'pnbrqkPNBRQK', '1572549SSLmZW', '_clear', 'isInsufficientMaterial', '_decPositionCount', 'reset', 'flag', 'Result', 'peg$library', 'Invalid\x20FEN:\x20piece\x20data\x20is\x20invalid\x20(invalid\x20piece)', 'Expected\x20', 'Invalid\x20FEN:\x20en-passant\x20square\x20is\x20invalid', '_history', '4928980nrZmZA', 'found', '_updateCastlingRights', 'Invalid\x20FEN:\x20piece\x20data\x20is\x20invalid\x20(consecutive\x20number)', 'getCastlingRights', 'dark', 'Invalid\x20move:\x20', '18KBHmdi', '0-0-0', 'prototype', '_header', 'FEN', 'some', 'remove', 'source', 'stringify', '0-1', 'suffix\x20annotation', 'lan', '\x20\x20\x20\x20\x20a\x20\x20b\x20\x20c\x20\x20d\x20\x20e\x20\x20f\x20\x20g\x20\x20h', 'Invalid\x20FEN:\x20missing\x20', 'Invalid\x20FEN:\x20castling\x20availability\x20is\x20invalid', 'promotion', '\x20.\x20', 'PROMOTION', '_moveToSan', '4546407PbFwYl', 'kings', 'QSIDE_CASTLE', '\x0d?\x0a', 'map', '_push', '10VRHJLU', 'setPrototypeOf', 'flat', 'isThreefoldRepetition', 'call', '_movePiece', '\x20found.', 'removeComment', 'replace', 'includes', 'O-O', 'isPromotion', 'slice', 'location', 'marker', 'isCapture', 'pop', 'split', 'toUpperCase', '_isKingAttacked', 'brace\x20comment', 'Invalid\x20FEN:\x20some\x20pawns\x20are\x20on\x20the\x20edge\x20rows', 'Null\x20move\x20not\x20allowed\x20when\x20in\x20check', 'setComment', 'charCodeAt', 'moveNumber', 'text', 'Invalid\x20FEN:\x20move\x20number\x20must\x20be\x20a\x20positive\x20integer', '54212MsCPqp', '\x0a\x20at\x20', 'isStalemate', 'isGameOver', 'class', '185yPnDkh', 'column', '0123456789', 'epSquare', 'Invalid\x20FEN:\x20piece\x20data\x20does\x20not\x20contain\x208\x20\x27/\x27-delimited\x20rows', '_pieceKey', '_undoMove', '_castling', 'NULL_MOVE', 'constructor', 'substring', 'SetUp', 'end\x20of\x20input', 'toString', 'black', 'line', 'root', 'Invalid\x20FEN:\x20half\x20move\x20counter\x20number\x20must\x20be\x20a\x20non-negative\x20integer', 'offset', 'grammarSource', 'inCheck', '40qUtwIF', 'get', '_attacked', 'description', 'undo', 'hash', 'isArray', 'BIG_PAWN', '_halfMoves', 'Invalid\x20FEN:\x20too\x20many\x20', 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR\x20w\x20KQkq\x20-\x200\x201', '_hash', '_pruneComments', 'removeComments', 'Invalid\x20FEN:\x20side-to-move\x20is\x20invalid', 'peg$currPos', 'isDraw', 'other', 'string', 'color', 'abcdefgh', 'getHeaders', 'sort', '_set', 'fromEntries', 'Can\x27t\x20start\x20parsing\x20from\x20rule\x20\x22', '\x20or\x20', 'san', '_board', '_epSquare', 'Invalid\x20FEN:\x20illegal\x20en-passant\x20square', '1/2-1/2', 'set', '_castlingKey', 'toLowerCase', '_turn', 'getComments', 'light', 'isEnPassant', '_moves', 'setHeader', 'comment', 'startRule', 'board', 'end', 'isKingsideCastle', 'parts', 'whitespace', '_updateSetup', 'Error:\x20', 'halfMoves', 'ascii', 'perft', '\x20but\x20', '????.??.??', '_moveFromSan', 'object', 'variations', '\x20king', 'load', '\x20\x20\x20+------------------------+\x0a', 'castling', '_makeMove', 'charAt', 'rest\x20of\x20line\x20comment', 'standard\x20algebraic\x20notation', 'isQueensideCastle', 'indexOf', '\x20|\x20', 'setCastlingRights', 'type', 'white', 'match', 'O-O-O', 'EP_CAPTURE', 'setTurn', 'moves', '0-0', 'piece', 'header', 'square', 'flags', '\x20|\x0a', 'before', '\x5cx0', 'captured', '_updateEnPassantSquare', '\x20kings', 'pgn', 'clear', '238067EySoQU', 'Invalid\x20move\x20in\x20PGN:\x20', 'isBigPawn', '\x0a\x20-->\x20', 'NAG', 'headers', 'isCheckmate', 'game\x20termination\x20marker', '9858966lVYLAO', '_put', 'test', 'isDrawByFiftyMoves', 'length', '.\x20...', '87654321', '_kings', 'trim', '_incPositionCount', 'CAPTURE', 'put', 'after', 'buildMessage', '_positionCount', 'suffix', 'message', 'move', 'from', 'substr', ',\x20or\x20', '1458472ruSNns', 'KSIDE_CASTLE', 'result', 'removeHeader', 'concat', 'keys', '_moveNumber', 'turn', 'findPiece', 'isCheck', '_computeHash', 'join', 'history', 'inverted', '_epKey', '_comments', 'tag\x20value', 'Invalid\x20FEN:\x20must\x20contain\x20six\x20space-delimited\x20fields']; localVar0009 = function () { return localVar0362; }; return localVar0009(); }
function Ue(localVar0363) { const localVar0364 = localVar0001; return "0123456789"["indexOf"](localVar0363) !== -0x1; }
function w(localVar0365) { const localVar0366 = localVar0001, localVar0367 = Q(localVar0365), localVar0368 = F(localVar0365); return "abcdefgh"["substring"](localVar0367, localVar0367 + 0x1) + "87654321"["substring"](localVar0368, localVar0368 + 0x1); }
function B(localVar0369) { return localVar0369 === 'w' ? 'b' : 'w'; }
function ci(localVar0370) {
    const localVar0371 = localVar0001, localVar0372 = localVar0370["split"](/\s+/);
    if (localVar0372["length"] !== 0x6)
        return { 'ok': !0x1, 'error': "Invalid FEN: must contain six space-delimited fields" };
    const localVar0373 = parseInt(localVar0372[0x5], 0xa);
    if (isNaN(localVar0373) || localVar0373 <= 0x0)
        return { 'ok': !0x1, 'error': "Invalid FEN: move number must be a positive integer" };
    const localVar0374 = parseInt(localVar0372[0x4], 0xa);
    if (isNaN(localVar0374) || localVar0374 < 0x0)
        return { 'ok': !0x1, 'error': "Invalid FEN: half move counter number must be a non-negative integer" };
    if (!/^(-|[abcdefgh][36])$/["test"](localVar0372[0x3]))
        return { 'ok': !0x1, 'error': "Invalid FEN: en-passant square is invalid" };
    if (/[^kKqQ-]/['test'](localVar0372[0x2]))
        return { 'ok': !0x1, 'error': "Invalid FEN: castling availability is invalid" };
    if (!/^(w|b)$/["test"](localVar0372[0x1]))
        return { 'ok': !0x1, 'error': "Invalid FEN: side-to-move is invalid" };
    const localVar0375 = localVar0372[0x0]['split']('/');
    if (localVar0375["length"] !== 0x8)
        return { 'ok': !0x1, 'error': "Invalid FEN: piece data does not contain 8 '/'-delimited rows" };
    for (let localVar0376 = 0x0; localVar0376 < localVar0375['length']; localVar0376++) {
        let localVar0377 = 0x0, localVar0378 = !0x1;
        for (let localVar0379 = 0x0; localVar0379 < localVar0375[localVar0376]['length']; localVar0379++)
            if (Ue(localVar0375[localVar0376][localVar0379])) {
                if (localVar0378)
                    return { 'ok': !0x1, 'error': "Invalid FEN: piece data is invalid (consecutive number)" };
                localVar0377 += parseInt(localVar0375[localVar0376][localVar0379], 0xa), localVar0378 = !0x0;
            }
            else {
                if (!/^[prnbqkPRNBQK]$/["test"](localVar0375[localVar0376][localVar0379]))
                    return { 'ok': !0x1, 'error': "Invalid FEN: piece data is invalid (invalid piece)" };
                localVar0377 += 0x1, localVar0378 = !0x1;
            }
        if (localVar0377 !== 0x8)
            return { 'ok': !0x1, 'error': 'Invalid\x20FEN:\x20piece\x20data\x20is\x20invalid\x20(too\x20many\x20squares\x20in\x20rank)' };
    }
    if (localVar0372[0x3][0x1] == '3' && localVar0372[0x1] == 'w' || localVar0372[0x3][0x1] == '6' && localVar0372[0x1] == 'b')
        return { 'ok': !0x1, 'error': "Invalid FEN: illegal en-passant square" };
    for (const { color: localVar0380, regex: localVar0381 } of [{ 'color': "white", 'regex': /K/g }, { 'color': "black", 'regex': /k/g }]) {
        if (!localVar0381["test"](localVar0372[0x0]))
            return { 'ok': !0x1, 'error': "Invalid FEN: missing "["concat"](localVar0380, " king") };
        if ((localVar0372[0x0]["match"](localVar0381) || [])["length"] > 0x1)
            return { 'ok': !0x1, 'error': "Invalid FEN: too many "['concat'](localVar0380, " kings") };
    }
    return Array["from"](localVar0375[0x0] + localVar0375[0x7])["some"](localVar0382 => localVar0382["toUpperCase"]() === 'P') ? { 'ok': !0x1, 'error': "Invalid FEN: some pawns are on the edge rows" } : { 'ok': !0x0 };
}
function pi(localVar0383, localVar0384) {
    const localVar0385 = localVar0001, localVar0386 = localVar0383["from"], localVar0387 = localVar0383['to'], localVar0388 = localVar0383['piece'];
    let localVar0389 = 0x0, localVar0390 = 0x0, localVar0391 = 0x0;
    for (let localVar0392 = 0x0, localVar0393 = localVar0384["length"]; localVar0392 < localVar0393; localVar0392++) {
        const localVar0394 = localVar0384[localVar0392]["from"], localVar0395 = localVar0384[localVar0392]['to'];
        localVar0388 === localVar0384[localVar0392]["piece"] && localVar0386 !== localVar0394 && localVar0387 === localVar0395 && (localVar0389++, F(localVar0386) === F(localVar0394) && localVar0390++, Q(localVar0386) === Q(localVar0394) && localVar0391++);
    }
    return localVar0389 > 0x0 ? localVar0390 > 0x0 && localVar0391 > 0x0 ? w(localVar0386) : localVar0391 > 0x0 ? w(localVar0386)['charAt'](0x1) : w(localVar0386)['charAt'](0x0) : '';
}
function q(localVar0396, localVar0397, localVar0398, localVar0399, localVar0400, localVar0401 = void 0x0, localVar0402 = C['NORMAL']) {
    const localVar0403 = localVar0001, localVar0404 = F(localVar0399);
    if (localVar0400 === 'p' && (localVar0404 === oi || localVar0404 === fi))
        for (let localVar0405 = 0x0; localVar0405 < xe["length"]; localVar0405++) {
            const localVar0406 = xe[localVar0405];
            localVar0396['push']({ 'color': localVar0397, 'from': localVar0398, 'to': localVar0399, 'piece': localVar0400, 'captured': localVar0401, 'promotion': localVar0406, 'flags': localVar0402 | C["PROMOTION"] });
        }
    else
        localVar0396["push"]({ 'color': localVar0397, 'from': localVar0398, 'to': localVar0399, 'piece': localVar0400, 'captured': localVar0401, 'flags': localVar0402 });
}
function De(localVar0407) { const localVar0408 = localVar0001; let localVar0409 = localVar0407["charAt"](0x0); return localVar0409 >= 'a' && localVar0409 <= 'h' ? localVar0407['match'](/[a-h]\d.*[a-h]\d/) ? void 0x0 : 'p' : (localVar0409 = localVar0409['toLowerCase'](), localVar0409 === 'o' ? 'k' : localVar0409); }
function le(localVar0410) { const localVar0411 = localVar0001; return localVar0410["replace"](/=/, '')['replace'](/[+#]?[?!]*$/, ''); }
var _i = class {
    ["_board"] = new Array(0x80);
    ["_turn"] = 'w';
    ['_header'] = {};
    ["_kings"] = { 'w': P, 'b': P };
    ["_epSquare"] = -0x1;
    ['_halfMoves'] = 0x0;
    ["_moveNumber"] = 0x0;
    ["_history"] = [];
    ["_comments"] = {};
    ['_castling'] = { 'w': 0x0, 'b': 0x0 };
    ["_hash"] = 0x0n;
    ["_positionCount"] = new Map();
    constructor(localVar0412 = Re, { skipValidation: localVar0413 = !0x1 } = {}) { const localVar0414 = localVar0001; this["load"](localVar0412, { 'skipValidation': localVar0413 }); }
    ["clear"]({ preserveHeaders: localVar0415 = !0x1 } = {}) { const localVar0416 = localVar0001; this["_board"] = new Array(0x80), this["_kings"] = { 'w': P, 'b': P }, this["_turn"] = 'w', this['_castling'] = { 'w': 0x0, 'b': 0x0 }, this["_epSquare"] = P, this["_halfMoves"] = 0x0, this["_moveNumber"] = 0x1, this["_history"] = [], this['_comments'] = {}, this['_header'] = localVar0415 ? this["_header"] : { ...ii }, this["_hash"] = this["_computeHash"](), this["_positionCount"] = new Map(), this["_header"]['SetUp'] = null, this["_header"]['FEN'] = null; }
    ["load"](localVar0417, { skipValidation: localVar0418 = !0x1, preserveHeaders: localVar0419 = !0x1 } = {}) {
        const localVar0420 = localVar0001;
        let localVar0421 = localVar0417["split"](/\s+/);
        if (localVar0421['length'] >= 0x2 && localVar0421['length'] < 0x6 && (localVar0417 = localVar0421['concat'](['-', '-', '0', '1']['slice'](-(0x6 - localVar0421['length'])))["join"]('\x20')), localVar0421 = localVar0417["split"](/\s+/), !localVar0418) {
            const { ok: localVar0422, error: localVar0423 } = ci(localVar0417);
            if (!localVar0422)
                throw new Error(localVar0423);
        }
        const localVar0424 = localVar0421[0x0];
        let localVar0425 = 0x0;
        this["clear"]({ 'preserveHeaders': localVar0419 });
        for (let localVar0426 = 0x0; localVar0426 < localVar0424["length"]; localVar0426++) {
            const localVar0427 = localVar0424["charAt"](localVar0426);
            if (localVar0427 === '/')
                localVar0425 += 0x8;
            else {
                if (Ue(localVar0427))
                    localVar0425 += parseInt(localVar0427, 0xa);
                else {
                    const localVar0428 = localVar0427 < 'a' ? 'w' : 'b';
                    this["_put"]({ 'type': localVar0427["toLowerCase"](), 'color': localVar0428 }, w(localVar0425)), localVar0425++;
                }
            }
        }
        this['_turn'] = localVar0421[0x1], localVar0421[0x2]["indexOf"]('K') > -0x1 && (this["_castling"]['w'] |= C['KSIDE_CASTLE']), localVar0421[0x2]["indexOf"]('Q') > -0x1 && (this["_castling"]['w'] |= C["QSIDE_CASTLE"]), localVar0421[0x2]["indexOf"]('k') > -0x1 && (this["_castling"]['b'] |= C['KSIDE_CASTLE']), localVar0421[0x2]["indexOf"]('q') > -0x1 && (this["_castling"]['b'] |= C["QSIDE_CASTLE"]), this['_epSquare'] = localVar0421[0x3] === '-' ? P : S[localVar0421[0x3]], this['_halfMoves'] = parseInt(localVar0421[0x4], 0xa), this["_moveNumber"] = parseInt(localVar0421[0x5], 0xa), this["_hash"] = this["_computeHash"](), this['_updateSetup'](localVar0417), this["_incPositionCount"]();
    }
    ["fen"]({ forceEnpassantSquare: localVar0429 = !0x1 } = {}) {
        const localVar0430 = localVar0001;
        let localVar0431 = 0x0, localVar0432 = '';
        for (let localVar0433 = S['a8']; localVar0433 <= S['h1']; localVar0433++) {
            if (this["_board"][localVar0433]) {
                localVar0431 > 0x0 && (localVar0432 += localVar0431, localVar0431 = 0x0);
                const { color: localVar0434, type: localVar0435 } = this["_board"][localVar0433];
                localVar0432 += localVar0434 === 'w' ? localVar0435["toUpperCase"]() : localVar0435["toLowerCase"]();
            }
            else
                localVar0431++;
            localVar0433 + 0x1 & 0x88 && (localVar0431 > 0x0 && (localVar0432 += localVar0431), localVar0433 !== S['h1'] && (localVar0432 += '/'), localVar0431 = 0x0, localVar0433 += 0x8);
        }
        let localVar0436 = '';
        this["_castling"]['w'] & C['KSIDE_CASTLE'] && (localVar0436 += 'K'), this["_castling"]['w'] & C["QSIDE_CASTLE"] && (localVar0436 += 'Q'), this["_castling"]['b'] & C["KSIDE_CASTLE"] && (localVar0436 += 'k'), this["_castling"]['b'] & C["QSIDE_CASTLE"] && (localVar0436 += 'q'), localVar0436 = localVar0436 || '-';
        let localVar0437 = '-';
        if (this["_epSquare"] !== P) {
            if (localVar0429)
                localVar0437 = w(this["_epSquare"]);
            else {
                const localVar0438 = this["_epSquare"] + (this["_turn"] === 'w' ? 0x10 : -0x10), localVar0439 = [localVar0438 + 0x1, localVar0438 - 0x1];
                for (const localVar0440 of localVar0439) {
                    if (localVar0440 & 0x88)
                        continue;
                    const localVar0441 = this["_turn"];
                    if (this["_board"][localVar0440]?.["color"] === localVar0441 && this['_board'][localVar0440]?.['type'] === 'p') {
                        this["_makeMove"]({ 'color': localVar0441, 'from': localVar0440, 'to': this['_epSquare'], 'piece': 'p', 'captured': 'p', 'flags': C["EP_CAPTURE"] });
                        const localVar0442 = !this["_isKingAttacked"](localVar0441);
                        if (this["_undoMove"](), localVar0442) {
                            localVar0437 = w(this['_epSquare']);
                            break;
                        }
                    }
                }
            }
        }
        return [localVar0432, this["_turn"], localVar0436, localVar0437, this["_halfMoves"], this["_moveNumber"]]["join"]('\x20');
    }
    ["_pieceKey"](localVar0443) {
        const localVar0444 = localVar0001;
        if (!this["_board"][localVar0443])
            return 0x0n;
        const { color: localVar0445, type: localVar0446 } = this["_board"][localVar0443], localVar0447 = { 'w': 0x0, 'b': 0x1 }[localVar0445], localVar0448 = { 'p': 0x0, 'n': 0x1, 'b': 0x2, 'r': 0x3, 'q': 0x4, 'k': 0x5 }[localVar0446];
        return Jt[localVar0447][localVar0448][localVar0443];
    }
    ["_epKey"]() { const localVar0449 = localVar0001; return this["_epSquare"] === P ? 0x0n : Xt[this['_epSquare'] & 0x7]; }
    ["_castlingKey"]() { const localVar0450 = localVar0001; return ei[this["_castling"]['w'] >> 0x5 | this["_castling"]['b'] >> 0x3]; }
    ["_computeHash"]() {
        const localVar0451 = localVar0001;
        let localVar0452 = 0x0n;
        for (let localVar0453 = S['a8']; localVar0453 <= S['h1']; localVar0453++) {
            if (localVar0453 & 0x88) {
                localVar0453 += 0x7;
                continue;
            }
            this["_board"][localVar0453] && (localVar0452 ^= this["_pieceKey"](localVar0453));
        }
        return localVar0452 ^= this["_epKey"](), localVar0452 ^= this['_castlingKey'](), this["_turn"] === 'b' && (localVar0452 ^= ne), localVar0452;
    }
    ["_updateSetup"](localVar0454) { const localVar0455 = localVar0001; this["_history"]["length"] > 0x0 || (localVar0454 !== "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" ? (this["_header"]["SetUp"] = '1', this["_header"]["FEN"] = localVar0454) : (this["_header"]['SetUp'] = null, this["_header"]["FEN"] = null)); }
    ["reset"]() { const localVar0456 = localVar0001; this["load"](Re); }
    ['get'](localVar0457) { const localVar0458 = localVar0001; return this["_board"][S[localVar0457]]; }
    ["findPiece"](localVar0459) {
        const localVar0460 = localVar0001, localVar0461 = [];
        for (let localVar0462 = S['a8']; localVar0462 <= S['h1']; localVar0462++) {
            if (localVar0462 & 0x88) {
                localVar0462 += 0x7;
                continue;
            }
            !this["_board"][localVar0462] || this["_board"][localVar0462]?.["color"] !== localVar0459['color'] || this["_board"][localVar0462]["color"] === localVar0459["color"] && this["_board"][localVar0462]["type"] === localVar0459["type"] && localVar0461["push"](w(localVar0462));
        }
        return localVar0461;
    }
    ["put"]({ type: localVar0463, color: localVar0464 }, localVar0465) { const localVar0466 = localVar0001; return this["_put"]({ 'type': localVar0463, 'color': localVar0464 }, localVar0465) ? (this["_updateCastlingRights"](), this["_updateEnPassantSquare"](), this['_updateSetup'](this["fen"]()), !0x0) : !0x1; }
    ['_set'](localVar0467, localVar0468) { const localVar0469 = localVar0001; this['_hash'] ^= this['_pieceKey'](localVar0467), this['_board'][localVar0467] = localVar0468, this["_hash"] ^= this["_pieceKey"](localVar0467); }
    ["_put"]({ type: localVar0470, color: localVar0471 }, localVar0472) {
        const localVar0473 = localVar0001;
        if (ai["indexOf"](localVar0470["toLowerCase"]()) === -0x1 || !(localVar0472 in S))
            return !0x1;
        const localVar0474 = S[localVar0472];
        if (localVar0470 == 'k' && !(this['_kings'][localVar0471] == P || this['_kings'][localVar0471] == localVar0474))
            return !0x1;
        const localVar0475 = this['_board'][localVar0474];
        return localVar0475 && localVar0475["type"] === 'k' && (this["_kings"][localVar0475["color"]] = P), this['_set'](localVar0474, { 'type': localVar0470, 'color': localVar0471 }), localVar0470 === 'k' && (this["_kings"][localVar0471] = localVar0474), !0x0;
    }
    ["_clear"](localVar0476) { const localVar0477 = localVar0001; this["_hash"] ^= this["_pieceKey"](localVar0476), delete this["_board"][localVar0476]; }
    ["remove"](localVar0478) { const localVar0479 = localVar0001, localVar0480 = this["get"](localVar0478); return this["_clear"](S[localVar0478]), localVar0480 && localVar0480["type"] === 'k' && (this["_kings"][localVar0480['color']] = P), this['_updateCastlingRights'](), this['_updateEnPassantSquare'](), this["_updateSetup"](this["fen"]()), localVar0480; }
    ["_updateCastlingRights"]() { const localVar0481 = localVar0001; this["_hash"] ^= this['_castlingKey'](); const localVar0482 = this["_board"][S['e1']]?.["type"] === 'k' && this["_board"][S['e1']]?.["color"] === 'w', localVar0483 = this["_board"][S['e8']]?.["type"] === 'k' && this["_board"][S['e8']]?.["color"] === 'b'; (!localVar0482 || this["_board"][S['a1']]?.["type"] !== 'r' || this['_board'][S['a1']]?.["color"] !== 'w') && (this["_castling"]['w'] &= -0x41), (!localVar0482 || this['_board'][S['h1']]?.["type"] !== 'r' || this['_board'][S['h1']]?.["color"] !== 'w') && (this["_castling"]['w'] &= -0x21), (!localVar0483 || this["_board"][S['a8']]?.["type"] !== 'r' || this["_board"][S['a8']]?.["color"] !== 'b') && (this['_castling']['b'] &= -0x41), (!localVar0483 || this["_board"][S['h8']]?.["type"] !== 'r' || this['_board'][S['h8']]?.["color"] !== 'b') && (this['_castling']['b'] &= -0x21), this['_hash'] ^= this["_castlingKey"](); }
    ['_updateEnPassantSquare']() {
        const localVar0484 = localVar0001;
        if (this['_epSquare'] === P)
            return;
        const localVar0485 = this["_epSquare"] + (this['_turn'] === 'w' ? -0x10 : 0x10), localVar0486 = this["_epSquare"] + (this['_turn'] === 'w' ? 0x10 : -0x10), localVar0487 = [localVar0486 + 0x1, localVar0486 - 0x1];
        if (this["_board"][localVar0485] !== null || this['_board'][this['_epSquare']] !== null || this['_board'][localVar0486]?.["color"] !== B(this["_turn"]) || this["_board"][localVar0486]?.["type"] !== 'p') {
            this["_hash"] ^= this['_epKey'](), this["_epSquare"] = P;
            return;
        }
        const localVar0488 = localVar0489 => !(localVar0489 & 0x88) && this["_board"][localVar0489]?.["color"] === this["_turn"] && this["_board"][localVar0489]?.["type"] === 'p';
        localVar0487["some"](localVar0488) || (this['_hash'] ^= this["_epKey"](), this["_epSquare"] = P);
    }
    ["_attacked"](localVar0490, localVar0491, localVar0492) {
        const localVar0493 = localVar0001, localVar0494 = [];
        for (let localVar0495 = S['a8']; localVar0495 <= S['h1']; localVar0495++) {
            if (localVar0495 & 0x88) {
                localVar0495 += 0x7;
                continue;
            }
            if (this["_board"][localVar0495] === void 0x0 || this['_board'][localVar0495]["color"] !== localVar0490)
                continue;
            const localVar0496 = this["_board"][localVar0495], localVar0497 = localVar0495 - localVar0491;
            if (localVar0497 === 0x0)
                continue;
            const localVar0498 = localVar0497 + 0x77;
            if (si[localVar0498] & ni[localVar0496["type"]]) {
                if (localVar0496["type"] === 'p') {
                    if (localVar0497 > 0x0 && localVar0496["color"] === 'w' || localVar0497 <= 0x0 && localVar0496["color"] === 'b') {
                        if (localVar0492)
                            localVar0494["push"](w(localVar0495));
                        else
                            return !0x0;
                    }
                    continue;
                }
                if (localVar0496["type"] === 'n' || localVar0496["type"] === 'k') {
                    if (localVar0492) {
                        localVar0494["push"](w(localVar0495));
                        continue;
                    }
                    else
                        return !0x0;
                }
                const localVar0499 = ri[localVar0498];
                let localVar0500 = localVar0495 + localVar0499, localVar0501 = !0x1;
                for (; localVar0500 !== localVar0491;) {
                    if (this["_board"][localVar0500] != null) {
                        localVar0501 = !0x0;
                        break;
                    }
                    localVar0500 += localVar0499;
                }
                if (!localVar0501) {
                    if (localVar0492) {
                        localVar0494["push"](w(localVar0495));
                        continue;
                    }
                    else
                        return !0x0;
                }
            }
        }
        return localVar0492 ? localVar0494 : !0x1;
    }
    ['attackers'](localVar0502, localVar0503) { const localVar0504 = localVar0001; return localVar0503 ? this["_attacked"](localVar0503, S[localVar0502], !0x0) : this["_attacked"](this["_turn"], S[localVar0502], !0x0); }
    ["_isKingAttacked"](localVar0505) { const localVar0506 = localVar0001, localVar0507 = this['_kings'][localVar0505]; return localVar0507 === -0x1 ? !0x1 : this["_attacked"](B(localVar0505), localVar0507); }
    ["hash"]() { const localVar0508 = localVar0001; return this['_hash']["toString"](0x10); }
    ['isAttacked'](localVar0509, localVar0510) { return this['_attacked'](localVar0510, S[localVar0509]); }
    ['isCheck']() { const localVar0511 = localVar0001; return this["_isKingAttacked"](this['_turn']); }
    ["inCheck"]() { return this['isCheck'](); }
    ["isCheckmate"]() { const localVar0512 = localVar0001; return this["isCheck"]() && this["_moves"]()["length"] === 0x0; }
    ["isStalemate"]() { const localVar0513 = localVar0001; return !this["isCheck"]() && this['_moves']()["length"] === 0x0; }
    ["isInsufficientMaterial"]() {
        const localVar0514 = localVar0001, localVar0515 = { 'b': 0x0, 'n': 0x0, 'r': 0x0, 'q': 0x0, 'k': 0x0, 'p': 0x0 }, localVar0516 = [];
        let localVar0517 = 0x0, localVar0518 = 0x0;
        for (let localVar0519 = S['a8']; localVar0519 <= S['h1']; localVar0519++) {
            if (localVar0518 = (localVar0518 + 0x1) % 0x2, localVar0519 & 0x88) {
                localVar0519 += 0x7;
                continue;
            }
            const localVar0520 = this["_board"][localVar0519];
            localVar0520 && (localVar0515[localVar0520["type"]] = localVar0520['type'] in localVar0515 ? localVar0515[localVar0520['type']] + 0x1 : 0x1, localVar0520["type"] === 'b' && localVar0516["push"](localVar0518), localVar0517++);
        }
        if (localVar0517 === 0x2)
            return !0x0;
        if (localVar0517 === 0x3 && (localVar0515['b'] === 0x1 || localVar0515['n'] === 0x1))
            return !0x0;
        if (localVar0517 === localVar0515['b'] + 0x2) {
            let localVar0521 = 0x0;
            const localVar0522 = localVar0516['length'];
            for (let localVar0523 = 0x0; localVar0523 < localVar0522; localVar0523++)
                localVar0521 += localVar0516[localVar0523];
            if (localVar0521 === 0x0 || localVar0521 === localVar0522)
                return !0x0;
        }
        return !0x1;
    }
    ["isThreefoldRepetition"]() { const localVar0524 = localVar0001; return this['_getPositionCount'](this["_hash"]) >= 0x3; }
    ["isDrawByFiftyMoves"]() { const localVar0525 = localVar0001; return this["_halfMoves"] >= 0x64; }
    ["isDraw"]() { const localVar0526 = localVar0001; return this["isDrawByFiftyMoves"]() || this['isStalemate']() || this['isInsufficientMaterial']() || this["isThreefoldRepetition"](); }
    ["isGameOver"]() { const localVar0527 = localVar0001; return this["isCheckmate"]() || this["isDraw"](); }
    ["moves"]({ verbose: localVar0528 = !0x1, square: localVar0529 = void 0x0, piece: localVar0530 = void 0x0 } = {}) { const localVar0531 = localVar0001, localVar0532 = this["_moves"]({ 'square': localVar0529, 'piece': localVar0530 }); return localVar0528 ? localVar0532['map'](localVar0533 => new V(this, localVar0533)) : localVar0532["map"](localVar0534 => this["_moveToSan"](localVar0534, localVar0532)); }
    ["_moves"]({ legal: localVar0535 = !0x0, piece: localVar0536 = void 0x0, square: localVar0537 = void 0x0 } = {}) {
        const localVar0538 = localVar0001, localVar0539 = localVar0537 ? localVar0537["toLowerCase"]() : void 0x0, localVar0540 = localVar0536?.["toLowerCase"](), localVar0541 = [], localVar0542 = this["_turn"], localVar0543 = B(localVar0542);
        let localVar0544 = S['a8'], localVar0545 = S['h1'], localVar0546 = !0x1;
        if (localVar0539) {
            if (localVar0539 in S)
                localVar0544 = localVar0545 = S[localVar0539], localVar0546 = !0x0;
            else
                return [];
        }
        for (let localVar0547 = localVar0544; localVar0547 <= localVar0545; localVar0547++) {
            if (localVar0547 & 0x88) {
                localVar0547 += 0x7;
                continue;
            }
            if (!this["_board"][localVar0547] || this["_board"][localVar0547]["color"] === localVar0543)
                continue;
            const { type: localVar0548 } = this["_board"][localVar0547];
            let localVar0549;
            if (localVar0548 === 'p') {
                if (localVar0540 && localVar0540 !== localVar0548)
                    continue;
                localVar0549 = localVar0547 + ae[localVar0542][0x0], this["_board"][localVar0549] || (q(localVar0541, localVar0542, localVar0547, localVar0549, 'p'), localVar0549 = localVar0547 + ae[localVar0542][0x1], ui[localVar0542] === F(localVar0547) && !this["_board"][localVar0549] && q(localVar0541, localVar0542, localVar0547, localVar0549, 'p', void 0x0, C["BIG_PAWN"]));
                for (let localVar0550 = 0x2; localVar0550 < 0x4; localVar0550++)
                    localVar0549 = localVar0547 + ae[localVar0542][localVar0550], !(localVar0549 & 0x88) && (this['_board'][localVar0549]?.["color"] === localVar0543 ? q(localVar0541, localVar0542, localVar0547, localVar0549, 'p', this["_board"][localVar0549]["type"], C["CAPTURE"]) : localVar0549 === this["_epSquare"] && q(localVar0541, localVar0542, localVar0547, localVar0549, 'p', 'p', C['EP_CAPTURE']));
            }
            else {
                if (localVar0540 && localVar0540 !== localVar0548)
                    continue;
                for (let localVar0551 = 0x0, localVar0552 = Fe[localVar0548]['length']; localVar0551 < localVar0552; localVar0551++) {
                    const localVar0553 = Fe[localVar0548][localVar0551];
                    for (localVar0549 = localVar0547; localVar0549 += localVar0553, !(localVar0549 & 0x88);) {
                        if (!this['_board'][localVar0549])
                            q(localVar0541, localVar0542, localVar0547, localVar0549, localVar0548);
                        else {
                            if (this["_board"][localVar0549]["color"] === localVar0542)
                                break;
                            q(localVar0541, localVar0542, localVar0547, localVar0549, localVar0548, this["_board"][localVar0549]['type'], C["CAPTURE"]);
                            break;
                        }
                        if (localVar0548 === 'n' || localVar0548 === 'k')
                            break;
                    }
                }
            }
        }
        if ((localVar0540 === void 0x0 || localVar0540 === 'k') && (!localVar0546 || localVar0545 === this["_kings"][localVar0542])) {
            if (this['_castling'][localVar0542] & C["KSIDE_CASTLE"]) {
                const localVar0554 = this['_kings'][localVar0542], localVar0555 = localVar0554 + 0x2;
                !this["_board"][localVar0554 + 0x1] && !this["_board"][localVar0555] && !this["_attacked"](localVar0543, this["_kings"][localVar0542]) && !this['_attacked'](localVar0543, localVar0554 + 0x1) && !this["_attacked"](localVar0543, localVar0555) && q(localVar0541, localVar0542, this["_kings"][localVar0542], localVar0555, 'k', void 0x0, C["KSIDE_CASTLE"]);
            }
            if (this["_castling"][localVar0542] & C["QSIDE_CASTLE"]) {
                const localVar0556 = this["_kings"][localVar0542], localVar0557 = localVar0556 - 0x2;
                !this['_board'][localVar0556 - 0x1] && !this["_board"][localVar0556 - 0x2] && !this["_board"][localVar0556 - 0x3] && !this["_attacked"](localVar0543, this["_kings"][localVar0542]) && !this["_attacked"](localVar0543, localVar0556 - 0x1) && !this["_attacked"](localVar0543, localVar0557) && q(localVar0541, localVar0542, this['_kings'][localVar0542], localVar0557, 'k', void 0x0, C["QSIDE_CASTLE"]);
            }
        }
        if (!localVar0535 || this["_kings"][localVar0542] === -0x1)
            return localVar0541;
        const localVar0558 = [];
        for (let localVar0559 = 0x0, localVar0560 = localVar0541['length']; localVar0559 < localVar0560; localVar0559++)
            this["_makeMove"](localVar0541[localVar0559]), this["_isKingAttacked"](localVar0542) || localVar0558["push"](localVar0541[localVar0559]), this['_undoMove']();
        return localVar0558;
    }
    ["move"](localVar0561, { strict: localVar0562 = !0x1 } = {}) {
        const localVar0563 = localVar0001;
        let localVar0564 = null;
        if (typeof localVar0561 == 'string')
            localVar0564 = this["_moveFromSan"](localVar0561, localVar0562);
        else {
            if (localVar0561 === null)
                localVar0564 = this["_moveFromSan"](oe, localVar0562);
            else {
                if (typeof localVar0561 == "object") {
                    const localVar0565 = this["_moves"]();
                    for (let localVar0566 = 0x0, localVar0567 = localVar0565["length"]; localVar0566 < localVar0567; localVar0566++)
                        if (localVar0561["from"] === w(localVar0565[localVar0566]["from"]) && localVar0561['to'] === w(localVar0565[localVar0566]['to']) && (!("promotion" in localVar0565[localVar0566]) || localVar0561["promotion"] === localVar0565[localVar0566]["promotion"])) {
                            localVar0564 = localVar0565[localVar0566];
                            break;
                        }
                }
            }
        }
        if (!localVar0564)
            throw typeof localVar0561 == 'string' ? new Error("Invalid move: "["concat"](localVar0561)) : new Error("Invalid move: "["concat"](JSON["stringify"](localVar0561)));
        if (this["isCheck"]() && localVar0564['flags'] & C['NULL_MOVE'])
            throw new Error("Null move not allowed when in check");
        const localVar0568 = new V(this, localVar0564);
        return this["_makeMove"](localVar0564), this["_incPositionCount"](), localVar0568;
    }
    ["_push"](localVar0569) { const localVar0570 = localVar0001; this["_history"]["push"]({ 'move': localVar0569, 'kings': { 'b': this["_kings"]['b'], 'w': this["_kings"]['w'] }, 'turn': this['_turn'], 'castling': { 'b': this["_castling"]['b'], 'w': this["_castling"]['w'] }, 'epSquare': this["_epSquare"], 'halfMoves': this['_halfMoves'], 'moveNumber': this["_moveNumber"] }); }
    ["_movePiece"](localVar0571, localVar0572) { const localVar0573 = localVar0001; this['_hash'] ^= this["_pieceKey"](localVar0571), this["_board"][localVar0572] = this["_board"][localVar0571], delete this["_board"][localVar0571], this["_hash"] ^= this["_pieceKey"](localVar0572); }
    ['_makeMove'](localVar0574) {
        const localVar0575 = localVar0001, localVar0576 = this["_turn"], localVar0577 = B(localVar0576);
        if (this["_push"](localVar0574), localVar0574["flags"] & C["NULL_MOVE"]) {
            localVar0576 === 'b' && this["_moveNumber"]++, this["_halfMoves"]++, this["_turn"] = localVar0577, this['_epSquare'] = P;
            return;
        }
        if (this["_hash"] ^= this['_epKey'](), this["_hash"] ^= this["_castlingKey"](), localVar0574['captured'] && (this['_hash'] ^= this['_pieceKey'](localVar0574['to'])), this['_movePiece'](localVar0574["from"], localVar0574['to']), localVar0574["flags"] & C["EP_CAPTURE"] && (this["_turn"] === 'b' ? this['_clear'](localVar0574['to'] - 0x10) : this["_clear"](localVar0574['to'] + 0x10)), localVar0574["promotion"] && (this["_clear"](localVar0574['to']), this["_set"](localVar0574['to'], { 'type': localVar0574['promotion'], 'color': localVar0576 })), this['_board'][localVar0574['to']]["type"] === 'k') {
            if (this["_kings"][localVar0576] = localVar0574['to'], localVar0574["flags"] & C['KSIDE_CASTLE']) {
                const localVar0578 = localVar0574['to'] - 0x1, localVar0579 = localVar0574['to'] + 0x1;
                this['_movePiece'](localVar0579, localVar0578);
            }
            else {
                if (localVar0574["flags"] & C["QSIDE_CASTLE"]) {
                    const localVar0580 = localVar0574['to'] + 0x1, localVar0581 = localVar0574['to'] - 0x2;
                    this["_movePiece"](localVar0581, localVar0580);
                }
            }
            this["_castling"][localVar0576] = 0x0;
        }
        if (this["_castling"][localVar0576]) {
            for (let localVar0582 = 0x0, localVar0583 = M[localVar0576]["length"]; localVar0582 < localVar0583; localVar0582++)
                if (localVar0574["from"] === M[localVar0576][localVar0582]["square"] && this["_castling"][localVar0576] & M[localVar0576][localVar0582]["flag"]) {
                    this["_castling"][localVar0576] ^= M[localVar0576][localVar0582]["flag"];
                    break;
                }
        }
        if (this["_castling"][localVar0577]) {
            for (let localVar0584 = 0x0, localVar0585 = M[localVar0577]["length"]; localVar0584 < localVar0585; localVar0584++)
                if (localVar0574['to'] === M[localVar0577][localVar0584]["square"] && this["_castling"][localVar0577] & M[localVar0577][localVar0584]['flag']) {
                    this["_castling"][localVar0577] ^= M[localVar0577][localVar0584]['flag'];
                    break;
                }
        }
        if (this["_hash"] ^= this["_castlingKey"](), localVar0574["flags"] & C["BIG_PAWN"]) {
            let localVar0586;
            localVar0576 === 'b' ? localVar0586 = localVar0574['to'] - 0x10 : localVar0586 = localVar0574['to'] + 0x10, !(localVar0574['to'] - 0x1 & 0x88) && this["_board"][localVar0574['to'] - 0x1]?.["type"] === 'p' && this["_board"][localVar0574['to'] - 0x1]?.["color"] === localVar0577 || !(localVar0574['to'] + 0x1 & 0x88) && this['_board'][localVar0574['to'] + 0x1]?.["type"] === 'p' && this['_board'][localVar0574['to'] + 0x1]?.["color"] === localVar0577 ? (this["_epSquare"] = localVar0586, this['_hash'] ^= this['_epKey']()) : this["_epSquare"] = P;
        }
        else
            this["_epSquare"] = P;
        localVar0574['piece'] === 'p' ? this["_halfMoves"] = 0x0 : localVar0574["flags"] & (C["CAPTURE"] | C["EP_CAPTURE"]) ? this["_halfMoves"] = 0x0 : this['_halfMoves']++, localVar0576 === 'b' && this["_moveNumber"]++, this["_turn"] = localVar0577, this["_hash"] ^= ne;
    }
    ["undo"]() {
        const localVar0587 = localVar0001, localVar0588 = this['_hash'], localVar0589 = this["_undoMove"]();
        if (localVar0589) {
            const localVar0590 = new V(this, localVar0589);
            return this["_decPositionCount"](localVar0588), localVar0590;
        }
        return null;
    }
    ["_undoMove"]() {
        const localVar0591 = localVar0001, localVar0592 = this["_history"]["pop"]();
        if (localVar0592 === void 0x0)
            return null;
        this["_hash"] ^= this["_epKey"](), this["_hash"] ^= this['_castlingKey']();
        const localVar0593 = localVar0592["move"];
        this["_kings"] = localVar0592["kings"], this["_turn"] = localVar0592["turn"], this["_castling"] = localVar0592["castling"], this["_epSquare"] = localVar0592["epSquare"], this["_halfMoves"] = localVar0592["halfMoves"], this['_moveNumber'] = localVar0592['moveNumber'], this["_hash"] ^= this['_epKey'](), this["_hash"] ^= this["_castlingKey"](), this['_hash'] ^= ne;
        const localVar0594 = this['_turn'], localVar0595 = B(localVar0594);
        if (localVar0593["flags"] & C["NULL_MOVE"])
            return localVar0593;
        if (this["_movePiece"](localVar0593['to'], localVar0593["from"]), localVar0593["piece"] && (this["_clear"](localVar0593["from"]), this["_set"](localVar0593["from"], { 'type': localVar0593["piece"], 'color': localVar0594 })), localVar0593["captured"]) {
            if (localVar0593['flags'] & C["EP_CAPTURE"]) {
                let localVar0596;
                localVar0594 === 'b' ? localVar0596 = localVar0593['to'] - 0x10 : localVar0596 = localVar0593['to'] + 0x10, this["_set"](localVar0596, { 'type': 'p', 'color': localVar0595 });
            }
            else
                this["_set"](localVar0593['to'], { 'type': localVar0593["captured"], 'color': localVar0595 });
        }
        if (localVar0593["flags"] & (C["KSIDE_CASTLE"] | C['QSIDE_CASTLE'])) {
            let localVar0597, localVar0598;
            localVar0593["flags"] & C["KSIDE_CASTLE"] ? (localVar0597 = localVar0593['to'] + 0x1, localVar0598 = localVar0593['to'] - 0x1) : (localVar0597 = localVar0593['to'] - 0x2, localVar0598 = localVar0593['to'] + 0x1), this["_movePiece"](localVar0598, localVar0597);
        }
        return localVar0593;
    }
    ["pgn"]({ newline: localVar0599 = '\x0a', maxWidth: localVar0600 = 0x0 } = {}) {
        const localVar0601 = localVar0001, localVar0602 = [];
        let localVar0603 = !0x1;
        for (const localVar0604 in this['_header'])
            this["_header"][localVar0604] && localVar0602["push"]('['["concat"](localVar0604, '\x20\x22')['concat'](this['_header'][localVar0604], '\x22]') + localVar0599), localVar0603 = !0x0;
        localVar0603 && this["_history"]["length"] && localVar0602["push"](localVar0599);
        const localVar0605 = localVar0606 => {
            const localVar0607 = localVar0601, localVar0608 = this["_comments"][this["fen"]()];
            if (typeof localVar0608 < 'u') {
                const localVar0609 = localVar0606["length"] > 0x0 ? '\x20' : '';
                localVar0606 = ''["concat"](localVar0606)['concat'](localVar0609, '{')['concat'](localVar0608, '}');
            }
            return localVar0606;
        }, localVar0610 = [];
        for (; this["_history"]["length"] > 0x0;)
            localVar0610['push'](this["_undoMove"]());
        const localVar0611 = [];
        let localVar0612 = '';
        for (localVar0610["length"] === 0x0 && localVar0611['push'](localVar0605('')); localVar0610['length'] > 0x0;) {
            localVar0612 = localVar0605(localVar0612);
            const localVar0613 = localVar0610["pop"]();
            if (!localVar0613)
                break;
            if (!this['_history']["length"] && localVar0613["color"] === 'b') {
                const localVar0614 = ''["concat"](this['_moveNumber'], ". ...");
                localVar0612 = localVar0612 ? ''["concat"](localVar0612, '\x20')["concat"](localVar0614) : localVar0614;
            }
            else
                localVar0613['color'] === 'w' && (localVar0612["length"] && localVar0611["push"](localVar0612), localVar0612 = this["_moveNumber"] + '.');
            localVar0612 = localVar0612 + '\x20' + this["_moveToSan"](localVar0613, this["_moves"]({ 'legal': !0x0 })), this['_makeMove'](localVar0613);
        }
        if (localVar0612["length"] && localVar0611["push"](localVar0605(localVar0612)), localVar0611["push"](this["_header"]["Result"] || '*'), localVar0600 === 0x0)
            return localVar0602['join']('') + localVar0611["join"]('\x20');
        const localVar0615 = function () { const localVar0616 = localVar0601; return localVar0602["length"] > 0x0 && localVar0602[localVar0602['length'] - 0x1] === '\x20' ? (localVar0602["pop"](), !0x0) : !0x1; }, localVar0617 = function (localVar0618, localVar0619) {
            const localVar0620 = localVar0601;
            for (const localVar0621 of localVar0619["split"]('\x20'))
                if (localVar0621) {
                    if (localVar0618 + localVar0621["length"] > localVar0600) {
                        for (; localVar0615();)
                            localVar0618--;
                        localVar0602["push"](localVar0599), localVar0618 = 0x0;
                    }
                    localVar0602["push"](localVar0621), localVar0618 += localVar0621["length"], localVar0602["push"]('\x20'), localVar0618++;
                }
            return localVar0615() && localVar0618--, localVar0618;
        };
        let localVar0622 = 0x0;
        for (let localVar0623 = 0x0; localVar0623 < localVar0611['length']; localVar0623++) {
            if (localVar0622 + localVar0611[localVar0623]["length"] > localVar0600 && localVar0611[localVar0623]["includes"]('{')) {
                localVar0622 = localVar0617(localVar0622, localVar0611[localVar0623]);
                continue;
            }
            localVar0622 + localVar0611[localVar0623]["length"] > localVar0600 && localVar0623 !== 0x0 ? (localVar0602[localVar0602['length'] - 0x1] === '\x20' && localVar0602["pop"](), localVar0602["push"](localVar0599), localVar0622 = 0x0) : localVar0623 !== 0x0 && (localVar0602["push"]('\x20'), localVar0622++), localVar0602['push'](localVar0611[localVar0623]), localVar0622 += localVar0611[localVar0623]["length"];
        }
        return localVar0602["join"]('');
    }
    ["header"](...localVar0624) {
        const localVar0625 = localVar0001;
        for (let localVar0626 = 0x0; localVar0626 < localVar0624["length"]; localVar0626 += 0x2)
            typeof localVar0624[localVar0626] == "string" && typeof localVar0624[localVar0626 + 0x1] == "string" && (this["_header"][localVar0624[localVar0626]] = localVar0624[localVar0626 + 0x1]);
        return this["_header"];
    }
    ["setHeader"](localVar0627, localVar0628) { const localVar0629 = localVar0001; return this["_header"][localVar0627] = localVar0628 ?? he[localVar0627] ?? null, this["getHeaders"](); }
    ["removeHeader"](localVar0630) { const localVar0631 = localVar0001; return localVar0630 in this['_header'] ? (this["_header"][localVar0630] = he[localVar0630] || null, !0x0) : !0x1; }
    ["getHeaders"]() {
        const localVar0632 = localVar0001, localVar0633 = {};
        for (const [localVar0634, localVar0635] of Object["entries"](this["_header"]))
            localVar0635 !== null && (localVar0633[localVar0634] = localVar0635);
        return localVar0633;
    }
    ['loadPgn'](localVar0636, { strict: localVar0637 = !0x1, newlineChar: localVar0638 = '\x0d?\x0a' } = {}) {
        const localVar0639 = localVar0001;
        localVar0638 !== "\r?\n" && (localVar0636 = localVar0636['replace'](new RegExp(localVar0638, 'g'), '\x0a'));
        const localVar0640 = zt(localVar0636);
        this["reset"]();
        const localVar0641 = localVar0640["headers"];
        let localVar0642 = '';
        for (const localVar0643 in localVar0641)
            localVar0643["toLowerCase"]() === "fen" && (localVar0642 = localVar0641[localVar0643]), this["header"](localVar0643, localVar0641[localVar0643]);
        if (!localVar0637)
            localVar0642 && this['load'](localVar0642, { 'preserveHeaders': !0x0 });
        else {
            if (localVar0641["SetUp"] === '1') {
                if (!("FEN" in localVar0641))
                    throw new Error('Invalid\x20PGN:\x20FEN\x20tag\x20must\x20be\x20supplied\x20with\x20SetUp\x20tag');
                this['load'](localVar0641["FEN"], { 'preserveHeaders': !0x0 });
            }
        }
        let localVar0644 = localVar0640["root"];
        for (; localVar0644;) {
            if (localVar0644['move']) {
                const localVar0645 = this['_moveFromSan'](localVar0644["move"], localVar0637);
                if (localVar0645 == null)
                    throw new Error("Invalid move in PGN: "["concat"](localVar0644["move"]));
                this["_makeMove"](localVar0645), this["_incPositionCount"]();
            }
            localVar0644['comment'] !== void 0x0 && (this["_comments"][this['fen']()] = localVar0644["comment"]), localVar0644 = localVar0644["variations"][0x0];
        }
        const localVar0646 = localVar0640["result"];
        localVar0646 && Object['keys'](this["_header"])["length"] && this["_header"]["Result"] !== localVar0646 && this['setHeader']("Result", localVar0646);
    }
    ["_moveToSan"](localVar0647, localVar0648) {
        const localVar0649 = localVar0001;
        let localVar0650 = '';
        if (localVar0647["flags"] & C["KSIDE_CASTLE"])
            localVar0650 = "O-O";
        else {
            if (localVar0647["flags"] & C["QSIDE_CASTLE"])
                localVar0650 = "O-O-O";
            else {
                if (localVar0647["flags"] & C["NULL_MOVE"])
                    return oe;
                if (localVar0647["piece"] !== 'p') {
                    const localVar0651 = pi(localVar0647, localVar0648);
                    localVar0650 += localVar0647["piece"]["toUpperCase"]() + localVar0651;
                }
                localVar0647["flags"] & (C["CAPTURE"] | C["EP_CAPTURE"]) && (localVar0647['piece'] === 'p' && (localVar0650 += w(localVar0647['from'])[0x0]), localVar0650 += 'x'), localVar0650 += w(localVar0647['to']), localVar0647["promotion"] && (localVar0650 += '=' + localVar0647["promotion"]["toUpperCase"]());
            }
        }
        return this["_makeMove"](localVar0647), this["isCheck"]() && (this["isCheckmate"]() ? localVar0650 += '#' : localVar0650 += '+'), this['_undoMove'](), localVar0650;
    }
    ['_moveFromSan'](localVar0652, localVar0653 = !0x1) {
        const localVar0654 = localVar0001;
        let localVar0655 = le(localVar0652);
        if (localVar0653 || (localVar0655 === '0-0' ? localVar0655 = "O-O" : localVar0655 === "0-0-0" && (localVar0655 = "O-O-O")), localVar0655 == oe)
            return { 'color': this["_turn"], 'from': 0x0, 'to': 0x0, 'piece': 'k', 'flags': C["NULL_MOVE"] };
        let localVar0656 = De(localVar0655), localVar0657 = this["_moves"]({ 'legal': !0x0, 'piece': localVar0656 });
        for (let localVar0658 = 0x0, localVar0659 = localVar0657["length"]; localVar0658 < localVar0659; localVar0658++)
            if (localVar0655 === le(this["_moveToSan"](localVar0657[localVar0658], localVar0657)))
                return localVar0657[localVar0658];
        if (localVar0653)
            return null;
        let localVar0660, localVar0661, localVar0662, localVar0663, localVar0664, localVar0665 = !0x1;
        if (localVar0661 = localVar0655["match"](/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/), localVar0661 ? (localVar0660 = localVar0661[0x1], localVar0662 = localVar0661[0x2], localVar0663 = localVar0661[0x3], localVar0664 = localVar0661[0x4], localVar0662["length"] == 0x1 && (localVar0665 = !0x0)) : (localVar0661 = localVar0655["match"](/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/), localVar0661 && (localVar0660 = localVar0661[0x1], localVar0662 = localVar0661[0x2], localVar0663 = localVar0661[0x3], localVar0664 = localVar0661[0x4], localVar0662["length"] == 0x1 && (localVar0665 = !0x0))), localVar0656 = De(localVar0655), localVar0657 = this["_moves"]({ 'legal': !0x0, 'piece': localVar0660 || localVar0656 }), !localVar0663)
            return null;
        for (let localVar0666 = 0x0, localVar0667 = localVar0657['length']; localVar0666 < localVar0667; localVar0666++)
            if (localVar0662) {
                if ((!localVar0660 || localVar0660["toLowerCase"]() == localVar0657[localVar0666]["piece"]) && S[localVar0662] == localVar0657[localVar0666]["from"] && S[localVar0663] == localVar0657[localVar0666]['to'] && (!localVar0664 || localVar0664["toLowerCase"]() == localVar0657[localVar0666]["promotion"]))
                    return localVar0657[localVar0666];
                if (localVar0665) {
                    const localVar0668 = w(localVar0657[localVar0666]['from']);
                    if ((!localVar0660 || localVar0660["toLowerCase"]() == localVar0657[localVar0666]['piece']) && S[localVar0663] == localVar0657[localVar0666]['to'] && (localVar0662 == localVar0668[0x0] || localVar0662 == localVar0668[0x1]) && (!localVar0664 || localVar0664["toLowerCase"]() == localVar0657[localVar0666]['promotion']))
                        return localVar0657[localVar0666];
                }
            }
            else {
                if (localVar0655 === le(this["_moveToSan"](localVar0657[localVar0666], localVar0657))['replace']('x', ''))
                    return localVar0657[localVar0666];
            }
        return null;
    }
    ["ascii"]() {
        const localVar0669 = localVar0001;
        let localVar0670 = "   +------------------------+\n";
        for (let localVar0671 = S['a8']; localVar0671 <= S['h1']; localVar0671++) {
            if (Q(localVar0671) === 0x0 && (localVar0670 += '\x20' + "87654321"[F(localVar0671)] + '\x20|'), this['_board'][localVar0671]) {
                const localVar0672 = this["_board"][localVar0671]["type"], localVar0673 = this["_board"][localVar0671]["color"] === 'w' ? localVar0672["toUpperCase"]() : localVar0672["toLowerCase"]();
                localVar0670 += '\x20' + localVar0673 + '\x20';
            }
            else
                localVar0670 += " . ";
            localVar0671 + 0x1 & 0x88 && (localVar0670 += '|\x0a', localVar0671 += 0x8);
        }
        return localVar0670 += "   +------------------------+\n", localVar0670 += "     a  b  c  d  e  f  g  h", localVar0670;
    }
    ['perft'](localVar0674) {
        const localVar0675 = localVar0001, localVar0676 = this['_moves']({ 'legal': !0x1 });
        let localVar0677 = 0x0;
        const localVar0678 = this['_turn'];
        for (let localVar0679 = 0x0, localVar0680 = localVar0676["length"]; localVar0679 < localVar0680; localVar0679++)
            this["_makeMove"](localVar0676[localVar0679]), this["_isKingAttacked"](localVar0678) || (localVar0674 - 0x1 > 0x0 ? localVar0677 += this["perft"](localVar0674 - 0x1) : localVar0677++), this['_undoMove']();
        return localVar0677;
    }
    ["setTurn"](localVar0681) { return this['_turn'] == localVar0681 ? !0x1 : (this['move']('--'), !0x0); }
    ["turn"]() { return this['_turn']; }
    ["board"]() {
        const localVar0682 = localVar0001, localVar0683 = [];
        let localVar0684 = [];
        for (let localVar0685 = S['a8']; localVar0685 <= S['h1']; localVar0685++)
            this['_board'][localVar0685] == null ? localVar0684['push'](null) : localVar0684["push"]({ 'square': w(localVar0685), 'type': this["_board"][localVar0685]['type'], 'color': this['_board'][localVar0685]["color"] }), localVar0685 + 0x1 & 0x88 && (localVar0683['push'](localVar0684), localVar0684 = [], localVar0685 += 0x8);
        return localVar0683;
    }
    ['squareColor'](localVar0686) {
        const localVar0687 = localVar0001;
        if (localVar0686 in S) {
            const localVar0688 = S[localVar0686];
            return (F(localVar0688) + Q(localVar0688)) % 0x2 === 0x0 ? "light" : "dark";
        }
        return null;
    }
    ["history"]({ verbose: localVar0689 = !0x1 } = {}) {
        const localVar0690 = localVar0001, localVar0691 = [], localVar0692 = [];
        for (; this['_history']["length"] > 0x0;)
            localVar0691["push"](this["_undoMove"]());
        for (;;) {
            const localVar0693 = localVar0691['pop']();
            if (!localVar0693)
                break;
            localVar0689 ? localVar0692["push"](new V(this, localVar0693)) : localVar0692["push"](this["_moveToSan"](localVar0693, this['_moves']())), this["_makeMove"](localVar0693);
        }
        return localVar0692;
    }
    ['_getPositionCount'](localVar0694) { const localVar0695 = localVar0001; return this["_positionCount"]["get"](localVar0694) ?? 0x0; }
    ["_incPositionCount"]() { const localVar0696 = localVar0001; this['_positionCount']["set"](this["_hash"], (this["_positionCount"]["get"](this["_hash"]) ?? 0x0) + 0x1); }
    ['_decPositionCount'](localVar0697) { const localVar0698 = localVar0001, localVar0699 = this["_positionCount"]["get"](localVar0697) ?? 0x0; localVar0699 === 0x1 ? this['_positionCount']['delete'](localVar0697) : this["_positionCount"]["set"](localVar0697, localVar0699 - 0x1); }
    ['_pruneComments']() {
        const localVar0700 = localVar0001, localVar0701 = [], localVar0702 = {}, localVar0703 = localVar0704 => { const localVar0705 = localVar0002; localVar0704 in this["_comments"] && (localVar0702[localVar0704] = this["_comments"][localVar0704]); };
        for (; this["_history"]['length'] > 0x0;)
            localVar0701['push'](this["_undoMove"]());
        for (localVar0703(this["fen"]());;) {
            const localVar0706 = localVar0701["pop"]();
            if (!localVar0706)
                break;
            this["_makeMove"](localVar0706), localVar0703(this["fen"]());
        }
        this["_comments"] = localVar0702;
    }
    ['getComment']() { const localVar0707 = localVar0001; return this['_comments'][this["fen"]()]; }
    ["setComment"](localVar0708) { const localVar0709 = localVar0001; this["_comments"][this["fen"]()] = localVar0708["replace"]('{', '[')['replace']('}', ']'); }
    ['deleteComment']() { const localVar0710 = localVar0001; return this["removeComment"](); }
    ['removeComment']() { const localVar0711 = localVar0001, localVar0712 = this["_comments"][this["fen"]()]; return delete this["_comments"][this["fen"]()], localVar0712; }
    ["getComments"]() { const localVar0713 = localVar0001; return this["_pruneComments"](), Object["keys"](this["_comments"])["map"](localVar0714 => ({ 'fen': localVar0714, 'comment': this["_comments"][localVar0714] })); }
    ['deleteComments']() { const localVar0715 = localVar0001; return this["removeComments"](); }
    ["removeComments"]() { const localVar0716 = localVar0001; return this["_pruneComments"](), Object["keys"](this["_comments"])["map"](localVar0717 => { const localVar0718 = localVar0716, localVar0719 = this['_comments'][localVar0717]; return delete this["_comments"][localVar0717], { 'fen': localVar0717, 'comment': localVar0719 }; }); }
    ["setCastlingRights"](localVar0720, localVar0721) {
        const localVar0722 = localVar0001;
        for (const localVar0723 of ['k', 'q'])
            localVar0721[localVar0723] !== void 0x0 && (localVar0721[localVar0723] ? this["_castling"][localVar0720] |= Y[localVar0723] : this["_castling"][localVar0720] &= ~Y[localVar0723]);
        this["_updateCastlingRights"]();
        const localVar0724 = this["getCastlingRights"](localVar0720);
        return (localVar0721['k'] === void 0x0 || localVar0721['k'] === localVar0724['k']) && (localVar0721['q'] === void 0x0 || localVar0721['q'] === localVar0724['q']);
    }
    ['getCastlingRights'](localVar0725) { const localVar0726 = localVar0001; return { 'k': (this["_castling"][localVar0725] & Y['k']) !== 0x0, 'q': (this['_castling'][localVar0725] & Y['q']) !== 0x0 }; }
    ["moveNumber"]() { const localVar0727 = localVar0001; return this["_moveNumber"]; }
};
export { _i as t };
