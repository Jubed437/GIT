import {initRepo} from "./commands/init";
import {addFile} from "./commands/add";
import {commitChanges} from "./commands/commit";
import {showLog} from "./commands/log";
import { showStatus } from "./commands/status";

const args = process.argv.slice(2);
console.log("MyGit - A simple version control system");
if(args.length === 0){
    console.error("No command provided.")
    process.exit(1)
}
else if(args[0] === "init"){
    initRepo()
}
else if(args[0] === "add"){
    addFile(args[1]);
}
else if(args[0] === "commit"){
    const messageArg = args[1] === "-m" ? args[2] : undefined;
    commitChanges(messageArg);
}
else if(args[0] === "status"){
    showStatus();
}
else if(args[0] === "log"){
    showLog();
}
else{
    console.error(`No such command: ${args[0]}`)
    process.exit(1)
}