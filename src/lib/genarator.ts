"use server"
import JSZip from "jszip";
import fs from "node:fs/promises";

export type item = {
   color: any;
    fadeIn: number;
    fadeOut: number;
    delay: number;
    place: "starting" | "finished" | "printing" | "paused" | "resumed" | "cancelled";
};
export type items = {
    items: item[];
};
export const places = [
  { label: "Starting", value: "starting" },
  { label: "Finished", value: "finished" },
  { label: "Printing", value: "printing" },
  { label: "Paused", value: "paused" },
  { label: "Resumed", value: "resumed" },
  { label: "Cancelled", value: "cancelled" },
]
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
