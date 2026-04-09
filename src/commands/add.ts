import * as fs from 'fs';
import * as path from 'path';
import { writeJSON } from '../lib/storage';
import { hashContent } from '../lib/hash';
import type { StagedFile } from '../types';

export function addFile(fileArg: string | undefined): void{

    if(!fileArg){
        console.error("Usage: mygit add <file>")
        return;
    }
    const repoPath = path.join(process.cwd(), ".mygit")
    const stagingPath = path.join(repoPath, "staging")
    if(!fs.existsSync(repoPath)){
        console.error("Not a MyGit repository. Please run 'mygit init' first.")
        return;
    }
    const targetPath = path.join(process.cwd(), fileArg);
    if (!fs.existsSync(targetPath)) {
        console.error("File not found: " + fileArg);
        return;
    }

    const content = fs.readFileSync(targetPath, 'utf-8');
    const hash = hashContent(content);

    fs.mkdirSync(stagingPath, { recursive: true });
    const safeName = fileArg.replace(/[\\/]/g, "__");
    const stagedContentPath = path.join(stagingPath, `${safeName}.txt`);
    fs.writeFileSync(stagedContentPath, content, "utf-8");

    const metadataPath = path.join(stagingPath, `${safeName}.json`);

    const stagedMeta: StagedFile = {
        filePath: fileArg,
        hash,
        stagedAt: new Date().toISOString()
    };
    writeJSON(metadataPath, stagedMeta);
    console.log(`Staged: ${fileArg}`);
}