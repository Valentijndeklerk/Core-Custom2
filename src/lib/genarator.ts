"use server"
import JSZip from "jszip";
import fs from "node:fs/promises";
export type item = {
   color: string;
    fadeIn: number;
    fadeOut: number;
    delay: number;
    type: "start" | "end";
};
export type items = {
    items: item[];
};
async function readFile(filePath: string, outputPath: string, input: item[]) {

    const path = "@/"

    const zip = await JSZip.loadAsync(
    await fs.readFile(filePath)
    );

    const config = zip.file("Metadata/PrusaSlicer3_project.json");

    if (!config) throw new Error("Config niet gevonden");

    const content = await config.async("string");
    const json = JSON.parse(content);


    console.log(json);

}
