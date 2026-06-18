import path from "path";
import { fileURLToPath } from "url";
import {
  downloadWhisperModel,
  installWhisperCpp,
  transcribe,
  toCaptions,
} from "@remotion/install-whisper-cpp";
import { execSync } from "child_process";
import fs from "fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(__dirname, "..");

const to = path.join(projectRoot, "whisper.cpp");

console.log("Downloading tiny model...");
await downloadWhisperModel({ model: "tiny", folder: to });

const wav = path.join(projectRoot, "public", "audio.wav");

console.log("Transcribing...");
const whisperCppOutput = await transcribe({
  model: "tiny",
  whisperPath: to,
  whisperCppVersion: "1.5.5",
  inputPath: wav,
  tokenLevelTimestamps: true,
  language: "auto",
});

const { captions } = toCaptions({ whisperCppOutput });
fs.writeFileSync(
  path.join(projectRoot, "public", "captions.json"),
  JSON.stringify(captions, null, 2)
);
console.log("Done:", JSON.stringify(captions, null, 2));
