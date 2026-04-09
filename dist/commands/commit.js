"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.commitChanges = commitChanges;
const fs = require("fs");
const path = require("path");
const storage_1 = require("../lib/storage");
function commitChanges(message) {
    if (!message) {
        console.error("Usage: mygit commit -m <message>");
        return;
    }
    const repoPath = path.join(process.cwd(), ".mygit");
    const stagedPath = path.join(repoPath, "staging");
    const commitsPath = path.join(repoPath, "commits");
    const historyPath = path.join(repoPath, "history.json");
    if (!fs.existsSync(repoPath)) {
        console.error("Not a MyGit repository, Run: mygit init ");
        return;
    }
    if (!fs.existsSync(stagedPath)) {
        console.error("Nothing to commit, Staging area is empty");
        return;
    }
    const stagingFiles = fs.readdirSync(stagedPath).filter((fileName) => fileName.endsWith(".json")).map((fileName) => (0, storage_1.readJSON)(path.join(stagedPath, fileName)));
    const commitId = Date.now().toString();
    const commit = {
        id: commitId,
        message,
        author: "User",
        timestamp: new Date().toISOString(),
        stagedFiles: stagingFiles
    };
    fs.mkdirSync(commitsPath, { recursive: true });
    (0, storage_1.writeJSON)(path.join(commitsPath, `${commitId}.json`), commit);
    fs.rmSync(stagedPath, { recursive: true, force: true });
    console.log(`Commit created: ${commitId}`);
}
