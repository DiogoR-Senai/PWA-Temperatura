import { iniciarEnvio, pararEnvio } from "./main.js";

document.getElementById("btnStart").onclick = iniciarEnvio;
document.getElementById("btnStop").onclick = pararEnvio;