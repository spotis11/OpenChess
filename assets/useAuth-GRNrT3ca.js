function localVar0001(localVar0002, localVar0003) { localVar0002 = localVar0002 - 0x1a9; var localVar0004 = localVar0005(); var localVar0006 = localVar0004[localVar0002]; return localVar0006; }
var localVar0007 = localVar0001;
(function (localVar0008, localVar0009) {
    var localVar0010 = localVar0001, localVar0011 = localVar0008();
    while (!![]) {
        try {
            var localVar0012 = -parseInt(localVar0010(0x1b0)) / 0x1 * (-parseInt(localVar0010(0x1b3)) / 0x2) + parseInt(localVar0010(0x1b4)) / 0x3 + parseInt(localVar0010(0x1aa)) / 0x4 * (parseInt(localVar0010(0x1b1)) / 0x5) + -parseInt(localVar0010(0x1af)) / 0x6 + parseInt(localVar0010(0x1ab)) / 0x7 + parseInt(localVar0010(0x1b2)) / 0x8 + parseInt(localVar0010(0x1ae)) / 0x9 * (-parseInt(localVar0010(0x1ad)) / 0xa);
            if (localVar0012 === localVar0009)
                break;
            else
                localVar0011['push'](localVar0011['shift']());
        }
        catch (localVar0013) {
            localVar0011['push'](localVar0011['shift']());
        }
    }
}(localVar0005, 0x3f4d0));
import { a as localVar0014 } from './rolldown-runtime-CSytR4sT.js';
function localVar0005() { var localVar0015 = ['988jZpKzf', '103642yVyoHz', 'createContext', '1459830UIWTZb', '36ZOXwqt', '2592996kzrRrk', '1624dtpfKP', '4765PQcvQm', '3399688fmfZsl', '464mdVvrw', '670356xfwCTj', 'useContext']; localVar0005 = function () { return localVar0015; }; return localVar0005(); }
import { a as localVar0016 } from './vendor-motion-D-dcs_9n.js';
import { t as localVar0017 } from './vendor-react-BIwrJNxz.js';
var D = localVar0017(), v = localVar0014(localVar0016(), 0x1), s = { 'status': 'initializing', 'user': null, 'version': null, 'deviceSession': null, 'discord': null, 'entitlement': null, 'isAuthenticated': !0x1, 'isAppReady': !0x1, 'isLoading': !0x0, 'error': null }, P = (0x0, v["createContext"])({ 'state': s, 'hasProvider': !0x1, 'signIn': async () => s, 'signUp': async () => s, 'signOut': async () => s, 'requestPasswordReset': async () => ({ 'success': !0x1 }), 'resendVerificationEmail': async () => !0x1, 'checkVerificationStatus': async () => s, 'retryVersionCheck': async () => s, 'updatePlatformUsername': async () => ({ 'success': !0x1 }), 'connectDiscord': async () => ({ 'success': !0x1 }), 'disconnectDiscord': async () => ({ 'success': !0x1 }), 'refreshDiscordStatus': async () => s, 'verifyEntitlements': async () => s });
function E() { var localVar0018 = localVar0007; const localVar0019 = (0x0, D['c'])(0xf), { state: localVar0020, hasProvider: localVar0021, signIn: localVar0022, signUp: localVar0023, signOut: localVar0024, requestPasswordReset: localVar0025, resendVerificationEmail: localVar0026, checkVerificationStatus: localVar0027, retryVersionCheck: localVar0028, updatePlatformUsername: localVar0029, connectDiscord: localVar0030, disconnectDiscord: localVar0031, refreshDiscordStatus: localVar0032, verifyEntitlements: localVar0033 } = (0x0, v["useContext"])(P); let localVar0034; return localVar0019[0x0] !== localVar0027 || localVar0019[0x1] !== localVar0030 || localVar0019[0x2] !== localVar0031 || localVar0019[0x3] !== localVar0021 || localVar0019[0x4] !== localVar0032 || localVar0019[0x5] !== localVar0025 || localVar0019[0x6] !== localVar0026 || localVar0019[0x7] !== localVar0028 || localVar0019[0x8] !== localVar0022 || localVar0019[0x9] !== localVar0024 || localVar0019[0xa] !== localVar0023 || localVar0019[0xb] !== localVar0020 || localVar0019[0xc] !== localVar0029 || localVar0019[0xd] !== localVar0033 ? (localVar0034 = { ...localVar0020, 'state': localVar0020, 'hasProvider': localVar0021, 'signIn': localVar0022, 'signUp': localVar0023, 'signOut': localVar0024, 'logout': localVar0024, 'requestPasswordReset': localVar0025, 'resendVerificationEmail': localVar0026, 'checkVerificationStatus': localVar0027, 'retryVersionCheck': localVar0028, 'updatePlatformUsername': localVar0029, 'connectDiscord': localVar0030, 'disconnectDiscord': localVar0031, 'refreshDiscordStatus': localVar0032, 'verifyEntitlements': localVar0033 }, localVar0019[0x0] = localVar0027, localVar0019[0x1] = localVar0030, localVar0019[0x2] = localVar0031, localVar0019[0x3] = localVar0021, localVar0019[0x4] = localVar0032, localVar0019[0x5] = localVar0025, localVar0019[0x6] = localVar0026, localVar0019[0x7] = localVar0028, localVar0019[0x8] = localVar0022, localVar0019[0x9] = localVar0024, localVar0019[0xa] = localVar0023, localVar0019[0xb] = localVar0020, localVar0019[0xc] = localVar0029, localVar0019[0xd] = localVar0033, localVar0019[0xe] = localVar0034) : localVar0034 = localVar0019[0xe], localVar0034; }
export { P as n, E as t };
