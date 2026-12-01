/* Downloads dos testes (ex.: o backup que o app baixa) vão para testes/saida/backups-teste, e não para a pasta Downloads do usuário.
   Ajusta o puppeteer.launch de todos os testes: o lib.mjs importa este arquivo, e o todos.sh, o super.sh e o jornada.sh o carregam
   pelo NODE_OPTIONS (pega também os testes que abrem o navegador por conta própria). */
import puppeteer from 'puppeteer-core';import path from 'path';import fs from 'fs';import {fileURLToPath} from 'url';
export const DL=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..','saida','backups-teste');
if(!puppeteer.__dl){puppeteer.__dl=true;fs.mkdirSync(DL,{recursive:true});const L=puppeteer.launch.bind(puppeteer);
 puppeteer.launch=async(...a)=>{const b=await L(...a);try{const s=await b.target().createCDPSession();await s.send('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:DL})}catch(e){}return b}}
