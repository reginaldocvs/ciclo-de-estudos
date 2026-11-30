/* Check final: ações do app (data-act e a==='...') que nenhum teste chama pelo nome.
   A auditoria toca em todos os botões visíveis, mas sem conferir o efeito; esta lista mostra o que ainda não tem teste com conferência.
   Com pastas da auditoria (que gravam tocados-*.json), separa: tocadas pela auditoria (só "faz algo") e nem tocadas.
   Também lê as pastas com as ações tocadas pelos testes de verdade (ACTLOG=<pasta> bash todos.sh N grava uma linha por ação tocada).
   Uso: node lint/cobertura.mjs [../index.html] [pasta-da-auditoria-ou-ACTLOG ...]  (relatório: sai com 0 sempre) */
import fs from 'fs';import path from 'path';
const [HF='../index.html',...AD]=process.argv.slice(2);const H=fs.readFileSync(HF,'utf8');
const TOC=new Set(AD.flatMap(d=>fs.existsSync(d)?fs.readdirSync(d).filter(f=>/^tocados-/.test(f)||/^\d+-\d+\.txt$/.test(f)).flatMap(f=>{const t=fs.readFileSync(path.join(d,f),'utf8');return f.endsWith('.json')?JSON.parse(t):t.split(/\r?\n/).filter(Boolean)}):[]));
const acts=new Set();
for(const m of H.matchAll(/data-act="([a-z][a-z0-9]*)"/gi))acts.add(m[1]);
for(const m of H.matchAll(/\ba===['"]([a-z][a-z0-9]*)['"]/gi))acts.add(m[1]);
const dir='lint',T=fs.readdirSync(dir).filter(f=>f.endsWith('.mjs')&&f!=='cobertura.mjs').map(f=>fs.readFileSync(path.join(dir,f),'utf8')).join('\n');
const used=a=>new RegExp(`(data-act=["']?${a}\\b|['"\`]${a}['"\`])`).test(T);
const miss=[...acts].filter(a=>!used(a)).sort();
/* sem caminho na tela (conferido no check final, nov/2026): código que sobrou de versões antigas */
const SEMTELA={pickarc:'barra do ciclo só montada na edição, sem toque',ritmore:'nenhuma lista usa o limite de aulas',qns:'qnUI não é usada',qnr:'qnUI não é usada',sxreg:'o foco usa fmreg; o cartão antigo não aparece',fmcont:'idem: o cartão antigo do cronômetro não aparece'};
const nt=miss.filter(a=>!TOC.has(a)&&!SEMTELA[a]);const st=miss.filter(a=>SEMTELA[a]);
console.log(`ações: ${acts.size}; sem teste pelo nome: ${miss.length}`+(AD.length?`; destas, tocadas pela auditoria ou por algum teste: ${miss.length-nt.length-st.length}; sem caminho na tela: ${st.length}; nem tocadas: ${nt.length}`:''));
if(st.length)console.log('sem caminho na tela (fora da conta): '+st.map(a=>a+' ('+SEMTELA[a]+')').join('; '));
(AD.length?nt:miss.filter(a=>!SEMTELA[a])).forEach(a=>{const i=H.search(new RegExp(`a===['"]${a}['"]|data-act="${a}"`));const ctx=H.slice(Math.max(0,i-60),i+120).replace(/\s+/g,' ');console.log(`- ${a}: …${ctx}…`)});
