"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hashContent = hashContent;
const crypto = require("crypto");
function hashContent(content) {
    return crypto.createHash('sha256').update(content).digest('hex');
}
