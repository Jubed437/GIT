"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.showStatus = showStatus;
const fs = require("fs");
const path = require("path");
const storage_1 = require("../lib/storage");
function showStatus() {
    const repoPath = path.join(process.cwd(), ".mygit");
    const stagingPath = path.join(repoPath, "staging");
    if (!fs.existsSync(repoPath)) {
        console.error("Not a MyGit repository. Run: mygit init");
        return;
    }
    const stagedFiles = fs.existsSync(stagingPath) ? fs.readdirSync(stagingPath).filter((name) => name.endsWith(".json")).map((name) => (0, storage_1.readJSON)(path.join(stagingPath, name))) : [];
    console.log("====== Status ======");
    if (stagedFiles.length === 0) {
        console.log("Staged Files: None");
        console.log("Unstaged files: (not implemented yet)");
        console.log("Untracked files: (not implemented yet)");
    }
    else {
        console.log("Staged Files:");
        for (const file of stagedFiles) {
            console.log(`      - ${file.filePath}`);
        }
    }
}
