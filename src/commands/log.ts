import * as fs from "fs";
import * as path from "path";
import { readJSON } from "../lib/storage";
import type { Commit } from "../types";

export function showLog(): void{
    const repoPath = path.join(process.cwd(), ".mygit");
    const commitsPath = path.join(repoPath, "commits");

    if(!fs.existsSync(repoPath)) {
        console.error("Not a MyGit repository. Run: mygit init");
        return;
    }
    if(!fs.existsSync(commitsPath)){
        console.log("No commits yet..");
        return;
    }
    const commitFileNames = fs.readdirSync(commitsPath).filter((fileName) => fileName.endsWith(".json"));
    if(commitFileNames.length === 0){
        console.log("No commits yet..");
        return;
    }

    const commits: Commit[] = commitFileNames.map((name) => readJSON(path.join(commitsPath, name)) as Commit).sort((a, b) => (a.timestamp < b.timestamp ? 1 : -1));

    for (const commit of commits) {
        console.log(`ID: ${commit.id}\tDate: ${commit.timestamp}`);
        console.log(`Author: ${commit.author}\t\tMessage: ${commit.message}\n`);
    }
}