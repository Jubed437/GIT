"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.showLog = showLog;
const fs = require("fs");
const path = require("path");
const storage_1 = require("../lib/storage");
function showLog() {
    const repoPath = path.join(process.cwd(), ".mygit");
    const commitsPath = path.join(repoPath, "commits");
    if (!fs.existsSync(repoPath)) {
        console.error("Not a MyGit repository. Run: mygit init");
        return;
    }
    if (!fs.existsSync(commitsPath)) {
        console.log("No commits yet..");
        return;
    }
    const commitFileNames = fs.readdirSync(commitsPath).filter((fileName) => fileName.endsWith(".json"));
    if (commitFileNames.length === 0) {
        console.log("No commits yet..");
        return;
    }
    const commits = commitFileNames.map((name) => (0, storage_1.readJSON)(path.join(commitsPath, name))).sort((a, b) => (a.timestamp < b.timestamp ? 1 : -1));
    for (const commit of commits) {
        console.log(`ID: ${commit.id}\tDate: ${commit.timestamp}`);
        console.log(`Author: ${commit.author}\t\tMessage: ${commit.message}\n`);
    }
}
