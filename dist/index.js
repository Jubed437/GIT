"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const init_1 = require("./commands/init");
const add_1 = require("./commands/add");
const commit_1 = require("./commands/commit");
const log_1 = require("./commands/log");
const status_1 = require("./commands/status");
const args = process.argv.slice(2);
console.log("MyGit - A simple version control system");
if (args.length === 0) {
    console.error("No command provided.");
    process.exit(1);
}
else if (args[0] === "init") {
    (0, init_1.initRepo)();
}
else if (args[0] === "add") {
    (0, add_1.addFile)(args[1]);
}
else if (args[0] === "commit") {
    const messageArg = args[1] === "-m" ? args[2] : undefined;
    (0, commit_1.commitChanges)(messageArg);
}
else if (args[0] === "status") {
    (0, status_1.showStatus)();
}
else if (args[0] === "log") {
    (0, log_1.showLog)();
}
else {
    console.error(`No such command: ${args[0]}`);
    process.exit(1);
}
