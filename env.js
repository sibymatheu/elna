const fs = require("fs");
const path = require("path");
const _path = `.env.${process.env.NODE_ENV || "development"}`;
require("dotenv").config();
require("dotenv").config({ path: _path });
const outputPath = path.resolve(__dirname, "packages/env/src/index.ts");
const generate = (env) => {
  const obj = {};
  let type = "type Env = {\n";
  env.forEach((name) => {
    const val = process.env[name];
    if (!val) {
      throw new Error(`env.${name} not found`);
    }
    obj[name] = val;
    type += `  ${name}: ${typeof val};\n`;
  });

  type += "}\n";
  return [type, obj];
};

const [type, envConstants] = generate([
  "WIDGET_URL",
  "NODE_ENV",
  "BACKEND_CANISTER",
  "DEVELOPER_CANISTER",
  "IMAGE_CANISTER",
  "RAG_CANISTER",
  "WIZARD_CANISTER",
  "EXTERNAL_SERVICE_BASE",
  "VITE_INTEGRATIONS_BASE",
  "VITE_TELEGRAM_INTEGRATIONS",
]);

const fileContent = `// This file is auto-generated. Do not edit manually.

${type}
export const ENV: Env = ${JSON.stringify(envConstants, null, 2)} as const;
`;

console.log(fileContent);

fs.writeFileSync(outputPath, fileContent);
