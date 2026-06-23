const path = require("path");
const fs = require("fs");

const backendEnvPath = path.resolve(__dirname, ".env");
const rootEnvPath = path.resolve(__dirname, "../.env");

if (fs.existsSync(backendEnvPath)) {
  require("dotenv").config({ path: backendEnvPath });
} else {
  require("dotenv").config({ path: rootEnvPath });
}
const app = require("./src/app");

const PORT = Number(process.env.PORT || 4000);

app.listen(PORT, () => {
  console.log(`DocForge API rodando em http://localhost:${PORT}`);
});