#!/bin/bash
# Check final, parte 2: jornada do zero com Questões (desde 2026-11-30).
# simzero REP=1 (plano criado do zero, semanas de estudo e revisões) -> simqz sobre esse estado (FROM=1: relógio depois da última sessão;
# IMPUI=1: importação pela tela no dia 1, backup e volta no fim; 21 dias) -> auditoria e explorador sobre o mesmo estado (FKOFF: o relógio deles também avança).
# Uso: bash jornada.sh   (escreve saida/jornada/resumo.txt)
cd "$(dirname "$0")"
export NODE_OPTIONS="--import=./lint/dl.mjs ${NODE_OPTIONS:-}" # backups baixados pelos testes em saida/backups-teste, não na pasta Downloads
O=saida/jornada;rm -rf $O;mkdir -p $O/z $O/aud $O/explo
s(){ n="$1"; shift; out=$(timeout 3000 env "$@" 2>&1); rc=$?; echo "$out" > "$O/$(echo $n | tr ' ' '_').log"; echo "$n rc=$rc falhas=$(echo "$out" | grep -c 'FALHA')"; echo "$out" | grep 'FALHA' | head -8 | cut -c1-240; }
{
echo "== jornada do zero ($(date '+%d/%m %H:%M'))"
s "simzero REP" REP=1 node lint/simzero.mjs $O/z
E=$O/z/estado-final.json
if [ -f "$E" ]; then
 K=$(node -e "const S=JSON.parse(require('fs').readFileSync('$E','utf8'));const D=(S.sessions||[]).map(x=>x.date).filter(d=>/^\d{4}-\d\d-\d\d/.test(d||'')).sort();const t=D.length?Date.parse(D[D.length-1].slice(0,10)+'T12:00:00')+86400000-Date.now():0;console.log(t>0?t:0)")
 echo "relógio do estado: +$((K/86400000)) dias"
 s "simqz do zero" FROM=1 IMPUI=1 node lint/simqz.mjs $E 21 390
 grep -h "vista\|visto" $O/simqz_do_zero.log | cut -c1-200
 s "auditoria" FKOFF=$K node lint/auditoria.mjs $E $O/aud
 tail -3 $O/auditoria.log
 s "explorador" FKOFF=$K node lint/explorador.mjs $E 300 1,2 $O/explo
 grep -E "PROBLEMAS|^- |primeira vez" $O/explorador.log | head -12
else echo "FALHA o simzero não gravou o estado final"; fi
echo "== cobertura (ações sem teste pelo nome; tocadas ou não pela auditoria desta jornada e do check completo)"
node lint/cobertura.mjs ../index.html $O/aud saida/super/aud saida/acts saida/acts2 | tee $O/cobertura.txt | head -40 | cut -c1-160
echo "== fim ($(date '+%d/%m %H:%M'))"
} | tee $O/resumo.txt
