"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initRepo = initRepo;
const fs = require("fs");
const path = require("path");
function initRepo() {
    const repoPath = path.join(process.cwd(), ".mygit");
    const configPath = path.join(repoPath, "config.json");
    if (fs.existsSync(repoPath)) {
        console.error("Repository already initialized.");
        return;
    }
    fs.mkdirSync(repoPath, { recursive: true });
    const config = {
        version: "1.0",
        createdAt: new Date().toISOString()
    };
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2), "utf-8");
    console.log("Initialized MyGit in .mygit");
}
