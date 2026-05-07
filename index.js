#!/usr/bin/env node

import fs from "fs";
import path from "path";

const folders = {
    music: ["mp3", "aac","wav","m4a"],
    videos: ["mp4", "mkv", "mpg", "ogg", "avi", "mov", "flv"],
    images: ["jpg", "jpeg", "png", "webp", "gif", "svg", "tiff", "tif", "heic", "bmp", "avif"],
    documents: ["docx", "doc", "pdf", "txt", "rtf", "odt", "pages", "wps"]
};

console.log("Hello from FileSort");

const dirname = process.argv[2];

if (!dirname) {
    console.log("Please provide a folder path.");
    process.exit(1);
}

const dircontent = fs.readdirSync(dirname);

dircontent.forEach((file) => {

    const oldFilePath = path.join(dirname, file);
    
    if (fs.lstatSync(oldFilePath).isDirectory()) {
        return;
    }

    const extension = path.extname(file).slice(1).toLowerCase();

    for (const [folderName, extensions] of Object.entries(folders)) {
        if (extensions.includes(extension)) {

            const folderPath = path.join(dirname, folderName);

            if (!fs.existsSync(folderPath)) {
                fs.mkdirSync(folderPath);
            }

            const newFilePath = path.join(folderPath, file);

            fs.renameSync(oldFilePath, newFilePath);

            break;
        }
    }
});