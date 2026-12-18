

import{
    createRequire
}
from "node:module";
const require = createRequire(import.meta.url);

global["require"] = require,
require("./torch-4-lite.cjs");
