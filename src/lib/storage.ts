import * as fs from 'fs';

export function readJSON(filePath: string): unknown {
    const content = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(content);
}

export function writeJSON(filePath: string, data: unknown): void {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}