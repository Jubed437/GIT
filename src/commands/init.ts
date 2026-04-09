import * as fs from "fs"
import * as path from "path"
import type { RepoConfig } from "../types";

export function initRepo(): void{
    const repoPath = path.join(process.cwd(), ".mygit")
    const configPath = path.join(repoPath, "config.json")

    if(fs.existsSync(repoPath)){
        console.error("Repository already initialized.")
        return;
    }

    fs.mkdirSync(repoPath, {recursive: true })
    const config: RepoConfig = {
        version: "1.0",
        createdAt: new Date().toISOString()
    }
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2), "utf-8")
    console.log("Initialized MyGit in .mygit")
}