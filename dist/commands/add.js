"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addFile = addFile;
const fs = require("fs");
const path = require("path");
const storage_1 = require("../lib/storage");
const hash_1 = require("../lib/hash");
function addFile(fileArg) {
    if (!fileArg) {
        console.error("Usage: mygit add <file>");
        return;
    }
    const repoPath = path.join(process.cwd(), ".mygit");
    const stagingPath = path.join(repoPath, "staging");
    if (!fs.existsSync(repoPath)) {
        console.error("Not a MyGit repository. Please run 'mygit init' first.");
        return;
    }
    const targetPath = path.join(process.cwd(), fileArg);
    if (!fs.existsSync(targetPath)) {
        console.error("File not found: " + fileArg);
        return;
    }
    const content = fs.readFileSync(targetPath, 'utf-8');
    const hash = (0, hash_1.hashContent)(content);
    fs.mkdirSync(stagingPath, { recursive: true });
    const safeName = fileArg.replace(/[\\/]/g, "__");
    const stagedContentPath = path.join(stagingPath, `${safeName}.txt`);
    fs.writeFileSync(stagedContentPath, content, "utf-8");
    const metadataPath = path.join(stagingPath, `${safeName}.json`);
    const stagedMeta = {
        filePath: fileArg,
        hash,
        stagedAt: new Date().toISOString()
    };
    (0, storage_1.writeJSON)(metadataPath, stagedMeta);
    console.log(`Staged: ${fileArg}`);
}
