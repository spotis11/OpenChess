function localVar0001(localVar0002, localVar0003) { localVar0002 = localVar0002 - 0x164; var localVar0004 = localVar0005(); var localVar0006 = localVar0004[localVar0002]; return localVar0006; }
(function (localVar0007, localVar0008) {
    var localVar0009 = localVar0001, localVar0010 = localVar0007();
    while (!![]) {
        try {
            var localVar0011 = parseInt(localVar0009(0x16c)) / 0x1 * (-parseInt(localVar0009(0x164)) / 0x2) + parseInt(localVar0009(0x16a)) / 0x3 + -parseInt(localVar0009(0x166)) / 0x4 + -parseInt(localVar0009(0x16d)) / 0x5 + parseInt(localVar0009(0x167)) / 0x6 * (-parseInt(localVar0009(0x174)) / 0x7) + -parseInt(localVar0009(0x16f)) / 0x8 * (parseInt(localVar0009(0x170)) / 0x9) + -parseInt(localVar0009(0x16e)) / 0xa * (-parseInt(localVar0009(0x172)) / 0xb);
            if (localVar0011 === localVar0008)
                break;
            else
                localVar0010['push'](localVar0010['shift']());
        }
        catch (localVar0012) {
            localVar0010['push'](localVar0010['shift']());
        }
    }
}(localVar0005, 0x680b4));
import { n as localVar0013 } from './platforms-DYsY-z7k.js';
function localVar0005() { var localVar0014 = ['includes', '77EcRoLZ', '30118ztumWi', 'chess.com', '2075968vUpVui', '411036jnbMEo', 'lichess', 'worldchess', '1139538lidoZp', 'chess', '35GwcHqt', '1607870QuMpLp', '30tDgwwJ', '24FMyloJ', '1660023ZtVRUt', 'hostname', '9976472zFewwD']; localVar0005 = function () { return localVar0014; }; return localVar0005(); }
function n(localVar0015) { var localVar0016 = localVar0001; return localVar0015["includes"]('chess.com') ? "chess" : localVar0015["includes"]("lichess") ? "lichess" : localVar0015["includes"]("worldchess") ? "worldchess" : "chess"; }
function c() { var localVar0017 = localVar0001; return localVar0013[n(typeof window < 'u' ? window['location']["hostname"] : "chess.com")]; }
export { c as n, n as t };
