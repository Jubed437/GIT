import * as fs from "fs";
import * as path from "path";
import { readJSON, writeJSON } from "../lib/storage";
import type { Commit, StagedFile } from "../types";

export function commitChanges(message: string|undefined): void{
    if(!message){
        console.error("Usage: mygit commit -m <message>")
        return;
    }

    const repoPath = path.join(process.cwd(), ".mygit");
    const stagedPath = path.join(repoPath, "staging");
    const commitsPath = path.join(repoPath, "commits");
    const historyPath = path.join(repoPath, "history.json");

    if(!fs.existsSync(repoPath)){
        console.error("Not a MyGit repository, Run: mygit init ")
        return;
    }
    if(!fs.existsSync(stagedPath)){
        console.error("Nothing to commit, Staging area is empty")
        return;
    }

    const stagingFiles: StagedFile[] = fs.readdirSync(stagedPath).filter((fileName) => fileName.endsWith(".json")).map((fileName) => readJSON(path.join(stagedPath, fileName)) as StagedFile);
    const commitId = Date.now().toString();
    const commit: Commit = {
        id: commitId,
        message,
        author: "User",
        timestamp: new Date().toISOString(),
        stagedFiles: stagingFiles
    }
    fs.mkdirSync(commitsPath, { recursive: true });
    writeJSON(path.join(commitsPath, `${commitId}.json`), commit);
    
    fs.rmSync(stagedPath, { recursive: true, force: true });
    
    console.log(`Commit created: ${commitId}`);
}