import * as fs from "fs";
import * as path from "path";
import { readJSON } from "../lib/storage";
import type { StagedFile } from "../types";

export function showStatus(): void{
    
    const repoPath = path.join(process.cwd(), ".mygit");
    const stagingPath = path.join(repoPath, "staging");
    
    if (!fs.existsSync(repoPath)) {
      console.error("Not a MyGit repository. Run: mygit init");
      return;
    }
    const stagedFiles = fs.existsSync(stagingPath)? fs.readdirSync(stagingPath).filter((name) => name.endsWith(".json")).map((name)=> readJSON(path.join(stagingPath, name)) as StagedFile) : [];

    console.log("====== Status ======");
    if(stagedFiles.length === 0){
        console.log("Staged Files: None");
        console.log("Unstaged files: (not implemented yet)");
        console.log("Untracked files: (not implemented yet)");
    }
    else{
        console.log("Staged Files:");
        for (const file of stagedFiles){
            console.log(`      - ${file.filePath}`)
        }
    }
    

}