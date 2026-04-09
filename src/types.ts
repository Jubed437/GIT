export interface RepoConfig{
    version:string;
    createdAt: string;
}

export interface StagedFile{
    filePath: string;
    hash: string;
    stagedAt: string;
}

export interface Commit{
    id: string;
    message: string;
    author: string;
    timestamp: string;
    stagedFiles: StagedFile[];
}