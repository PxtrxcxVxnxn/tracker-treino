import { useState, useEffect, useRef } from "react";

const S = {
  app: { background: "#0f172a", minHeight: "100vh", color: "#e2e8f0", fontFamily: "'Inter', -apple-system, sans-serif" },
  header: { background: "#1e293b", borderBottom: "1px solid #334155", padding: "16px" },
  headerInner: { maxWidth: 520, margin: "0 auto" },
  label: { fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#64748b" },
  h1: { fontSize: 20, fontWeight: 700, color: "#fff", margin: "4px 0 12px" },
  row: { display: "flex", gap: 8 },
  pill: (active, cor) => ({
    padding: "6px 16px", borderRadius: 99, fontSize: 13, fontWeight: 600, cursor: "pointer",
    background: active ? cor : "transparent", color: active ? "#fff" : "#94a3b8",
    border: `2px solid ${active ? cor : "#334155"}`, transition: "all .15s",
  }),
  tabs: { display: "flex", gap: 4, marginTop: 12, background: "#0f172a", borderRadius: 8, padding: 4 },
  tab: (active) => ({
    flex: 1, padding: "6px 0", borderRadius: 6, fontSize: 13, fontWeight: 500, cursor: "pointer",
    background: active ? "#334155" : "transparent", color: active ? "#fff" : "#64748b", border: "none",
  }),
  body: { maxWidth: 520, margin: "0 auto", padding: "20px 16px" },
  weekRow: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 },
  weekBtn: { width: 32, height: 32, borderRadius: 99, background: "#334155", color: "#fff", border: "none", fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" },
  weekLabel: { fontSize: 13, fontWeight: 600, color: "#cbd5e1" },
  daysRow: { display: "flex", gap: 8, overflowX: "auto", marginBottom: 20, paddingBottom: 4 },
  dayBtn: (active, cor) => ({
    flexShrink: 0, padding: "6px 12px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer",
    background: active ? cor : "#1e293b", color: active ? "#fff" : "#94a3b8",
    border: `1.5px solid ${active ? cor : "#334155"}`,
  }),
  diaCard: (cor) => ({ background: "#1e293b", border: "1.5px solid #334155", borderRadius: 16, padding: 16, marginBottom: 20 }),
  diaLabel: (cor) => ({ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: cor, marginBottom: 2 }),
  diaTitle: { fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 12 },
  diaMeta: { display: "flex", gap: 16, fontSize: 12, color: "#94a3b8" },
  exList: { display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 },
  exItem: { display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 12, background: "#1e293b", border: "1px solid #334155" },
  exBar: (cor) => ({ width: 4, height: 36, borderRadius: 4, background: cor, flexShrink: 0 }),
  exNome: { fontSize: 13, fontWeight: 600, color: "#fff", marginBottom: 2 },
  exReps: (cor) => ({ fontSize: 12, color: cor }),
  exObs: { fontSize: 11, color: "#64748b", marginLeft: "auto", textAlign: "right", maxWidth: 120, lineHeight: 1.4 },
  btnStart: (cor) => ({ width: "100%", padding: "14px 0", borderRadius: 16, fontWeight: 700, color: "#fff", fontSize: 15, background: cor, border: "none", cursor: "pointer", marginBottom: 12 }),
  alongBox: { background: "#0f172a", border: "1px solid #334155", borderRadius: 12, padding: 12 },
  alongLabel: { fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#64748b", marginBottom: 8 },
  alongItem: { fontSize: 13, color: "#cbd5e1", marginBottom: 4 },
  progRow: { display: "flex", justifyContent: "space-between", fontSize: 12, color: "#64748b", marginBottom: 4 },
  progBar: { width: "100%", height: 8, borderRadius: 4, background: "#1e293b", marginBottom: 16 },
  progFill: (pct, cor) => ({ height: 8, borderRadius: 4, background: cor, width: `${pct}%`, transition: "width .3s" }),
  chipRow: { display: "flex", gap: 6, overflowX: "auto", marginBottom: 16, paddingBottom: 2 },
  chip: (st, cor) => ({
    flexShrink: 0, padding: "4px 10px", borderRadius: 6, fontSize: 11, fontWeight: 500,
    background: st === "done" ? "#14532d" : st === "active" ? cor : "#1e293b",
    color: st === "done" ? "#86efac" : st === "active" ? "#fff" : "#64748b",
    border: `1px solid ${st === "active" ? cor : "transparent"}`,
  }),
  activeCard: (cor) => ({ background: "#1e293b", border: `2px solid ${cor}`, borderRadius: 20, padding: 20, marginBottom: 16 }),
  activeLabel: (cor) => ({ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: cor, marginBottom: 4 }),
  activeSerie: { fontSize: 36, fontWeight: 700, color: "#fff" },
  activeSerieSub: { fontSize: 14, color: "#94a3b8" },
  activeReps: { display: "inline-block", padding: "6px 14px", borderRadius: 8, background: "#0f172a", color: "#e2e8f0", fontSize: 14, fontWeight: 600, marginTop: 10 },
  activeObs: { fontSize: 12, color: "#94a3b8", marginTop: 12, paddingTop: 12, borderTop: "1px solid #334155" },
  nextHint: { fontSize: 12, color: "#475569", textAlign: "center", marginBottom: 12 },
  btnSerie: (cor) => ({ width: "100%", padding: "16px 0", borderRadius: 16, fontWeight: 700, color: "#fff", fontSize: 15, background: cor, border: "none", cursor: "pointer" }),
  timerWrap: { background: "#1e293b", borderRadius: 20, padding: "24px 16px", marginBottom: 16, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 },
  timerNum: { fontSize: 40, fontWeight: 700, color: "#fff" },
  timerSub: { fontSize: 12, color: "#94a3b8", marginTop: -8 },
  timerBtns: { display: "flex", gap: 12 },
  btnPause: (pausado) => ({ padding: "8px 20px", borderRadius: 99, fontSize: 13, fontWeight: 600, background: pausado ? "#22c55e" : "#ef4444", color: "#fff", border: "none", cursor: "pointer" }),
  btnSkip: { padding: "8px 20px", borderRadius: 99, fontSize: 13, fontWeight: 600, background: "#334155", color: "#fff", border: "none", cursor: "pointer" },
  timerHint: { fontSize: 12, color: "#94a3b8", textAlign: "center", paddingBottom: 8 },
  conclusaoWrap: { display: "flex", flexDirection: "column", alignItems: "center", gap: 20, paddingTop: 32 },
  conclusaoEmoji: { fontSize: 48 },
  conclusaoLabel: (cor) => ({ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: cor }),
  conclusaoTitle: { fontSize: 20, fontWeight: 700, color: "#fff", marginTop: 4 },
  conclusaoSub: { fontSize: 13, color: "#94a3b8" },
  notaLabel: { fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#64748b", marginBottom: 8 },
  notaInput: { width: "100%", borderRadius: 12, padding: 12, fontSize: 13, color: "#e2e8f0", background: "#1e293b", border: "1.5px solid #334155", outline: "none", resize: "none", boxSizing: "border-box", fontFamily: "inherit" },
  btnSave: (cor) => ({ width: "100%", padding: "14px 0", borderRadius: 16, fontWeight: 700, color: "#fff", fontSize: 14, background: cor, border: "none", cursor: "pointer" }),
  btnCancel: { fontSize: 12, color: "#475569", background: "none", border: "none", cursor: "pointer", textDecoration: "underline", marginTop: 4 },
  histHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  histTitle: { fontSize: 15, fontWeight: 700, color: "#fff" },
  histCount: { fontSize: 12, color: "#64748b" },
  histEmpty: { textAlign: "center", padding: "64px 0", color: "#475569", fontSize: 13, lineHeight: 1.8 },
  histList: { display: "flex", flexDirection: "column", gap: 12 },
  histItem: { background: "#1e293b", border: "1.5px solid #334155", borderRadius: 12, padding: 16 },
  histRow: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 },
  histDia: (cor) => ({ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: cor }),
  histNome: { fontSize: 13, fontWeight: 700, color: "#fff" },
  histData: { fontSize: 11, color: "#64748b", textAlign: "right" },
  histSem: (cor) => ({ fontSize: 11, fontWeight: 600, color: cor }),
  histBarWrap: { display: "flex", alignItems: "center", gap: 8 },
  histBar: { flex: 1, height: 6, borderRadius: 3, background: "#334155" },
  histBarFill: (cor) => ({ height: 6, borderRadius: 3, background: cor, width: "100%" }),
  histSeries: { fontSize: 11, color: "#64748b" },
  histNota: { fontSize: 12, color: "#64748b", fontStyle: "italic", marginTop: 8, paddingTop: 8, borderTop: "1px solid #334155" },
};

const TREINOS = {
  patrick: {
    nome: "Patrick", cor: "#3B82F6",
    dias: [
      {
        id: "d1", label: "Dia 1 — Terça", titulo: "Empurrar + Core", descanso: 60,
        exercicios: [
          { id: "e1", nome: "Flexão normal", series: 4, reps: "8-10", obs: "Cotovelo 45°, peito toca o chão" },
          { id: "e2", nome: "Flexão inclinada na cadeira", series: 3, reps: "12-15", obs: "Mãos na cadeira, use se travar na normal" },
          { id: "e3", nome: "Flexão diamante", series: 3, reps: "6-8", obs: "Mãos juntas, foco em tríceps" },
          { id: "e4", nome: "Prancha frontal", series: 4, reps: "40 seg", obs: "Quadril neutro" },
          { id: "e5", nome: "Prancha lateral", series: 3, reps: "30 seg cada", obs: "Corpo reto, quadril não cai" },
          { id: "e6", nome: "Hollow body", series: 3, reps: "20 seg", obs: "Lombar colada no chão" },
          { id: "e7", nome: "Superman", series: 3, reps: "12 reps", obs: "Braço e perna opostos" },
        ],
        alongamento: ["Peitoral na parede — 40 seg cada lado", "Posição de criança — 60 seg"],
      },
      {
        id: "d2", label: "Dia 2 — Quinta", titulo: "Agachar + Puxar", descanso: 75,
        exercicios: [
          { id: "e1", nome: "Agachamento livre", series: 4, reps: "15", obs: "Coxa paralela, joelho alinhado" },
          { id: "e2", nome: "Agachamento búlgaro", series: 3, reps: "8-10 cada", obs: "Pé traseiro na cadeira, desce devagar" },
          { id: "e3", nome: "Agachamento sumô", series: 3, reps: "12", obs: "Pés abertos, foco em interno de coxa" },
          { id: "e4", nome: "Remada com mochila unilateral", series: 4, reps: "10-12 cada", obs: "Costas paralelas, cotovelo passa a linha do tronco" },
          { id: "e5", nome: "Remada com lençol na porta", series: 3, reps: "10-12", obs: "Lençol na porta fechada, inclina o corpo pra trás e puxa" },
          { id: "e6", nome: "Elevação pélvica", series: 4, reps: "15", obs: "Empurra quadril pra cima com força" },
        ],
        alongamento: ["Posterior de coxa deitado — 40 seg cada", "Posição de criança — 60 seg"],
      },
      {
        id: "d3", label: "Dia 3 — Sábado", titulo: "Full Body + Estabilidade", descanso: 60,
        exercicios: [
          { id: "e1", nome: "Flexão com pausa", series: 3, reps: "6-8", obs: "2 seg no fundo antes de subir" },
          { id: "e2", nome: "Agachamento com pausa", series: 3, reps: "10", obs: "3 seg embaixo, sobe controlado" },
          { id: "e3", nome: "Prancha com toque no ombro", series: 3, reps: "10 cada", obs: "Posição de flexão, toca ombro oposto" },
          { id: "e4", nome: "Afundo caminhando", series: 3, reps: "10 cada", obs: "Se não tiver espaço, faz estático" },
          { id: "e5", nome: "Superman com hold", series: 3, reps: "8", obs: "Segura 3 seg no topo" },
          { id: "e6", nome: "Agachamento búlgaro", series: 2, reps: "8 cada", obs: "Foco em forma, volume menor que quinta" },
          { id: "e7", nome: "Prancha lateral com elevação", series: 2, reps: "8 cada", obs: "Quadril sobe e desce com controle" },
        ],
        alongamento: ["Posterior de coxa deitado — 40 seg cada", "Peitoral na parede — 40 seg cada lado", "Posição de criança — 60 seg"],
      },
      {
        id: "d4", label: "Dia 4 — Mobilidade", titulo: "Recuperação Ativa", descanso: 30,
        exercicios: [
          { id: "e1", nome: "90/90 no chão", series: 1, reps: "2 min cada lado", obs: "Sem pressa" },
          { id: "e2", nome: "Alongamento posterior de coxa", series: 1, reps: "90 seg cada", obs: "Deitado" },
          { id: "e3", nome: "Mobilidade torácica deitado", series: 1, reps: "2 min", obs: "Rotação suave" },
          { id: "e4", nome: "Alongamento de ombro e peitoral", series: 1, reps: "60 seg cada", obs: "Na parede" },
          { id: "e5", nome: "Respiração diafragmática", series: 1, reps: "5 min", obs: "Deitado, mão na barriga" },
        ],
        alongamento: [],
      },
    ],
  },
  vicenza: {
    nome: "Vicenza", cor: "#EC4899",
    dias: [
      {
        id: "d1", label: "Dia 1 — Terça", titulo: "Empurrar + Core", descanso: 60,
        exercicios: [
          { id: "e1", nome: "Flexão inclinada na cadeira", series: 4, reps: "10-12", obs: "Mãos na cadeira — ponto de entrada correto" },
          { id: "e2", nome: "Flexão normal", series: 3, reps: "6-8", obs: "Só avança quando a inclinada ficar fácil" },
          { id: "e3", nome: "Prancha frontal", series: 4, reps: "45 seg", obs: "Base de pilates vai ajudar aqui" },
          { id: "e4", nome: "Prancha lateral", series: 3, reps: "35 seg cada", obs: "Corpo reto, quadril não cai" },
          { id: "e5", nome: "Hollow body", series: 3, reps: "25 seg", obs: "Pilates já prepara pra isso" },
          { id: "e6", nome: "Dead bug", series: 3, reps: "10 cada", obs: "Deitada, braço e perna opostos, lombar colada" },
          { id: "e7", nome: "Superman com hold", series: 3, reps: "10", obs: "Segura 2 seg no topo" },
        ],
        alongamento: ["Peitoral na parede — 40 seg cada lado", "Posição de criança — 60 seg"],
      },
      {
        id: "d2", label: "Dia 2 — Quinta", titulo: "Agachar + Puxar", descanso: 75,
        exercicios: [
          { id: "e1", nome: "Agachamento livre", series: 4, reps: "15", obs: "Joelho alinhado, desce controlado" },
          { id: "e2", nome: "Agachamento sumô", series: 4, reps: "12", obs: "No lugar do búlgaro — menos stress no joelho" },
          { id: "e3", nome: "Agachamento com pausa", series: 3, reps: "10", obs: "3 seg embaixo, sobe controlado" },
          { id: "e4", nome: "Remada com mochila unilateral", series: 4, reps: "10-12 cada", obs: "Costas paralelas, cotovelo passa a linha do tronco" },
          { id: "e5", nome: "Remada com lençol na porta", series: 3, reps: "10-12", obs: "Lençol na porta fechada, inclina o corpo pra trás e puxa" },
          { id: "e6", nome: "Afundo estático", series: 3, reps: "10 cada", obs: "Sem caminhar — mais controle pro joelho" },
          { id: "e7", nome: "Elevação pélvica", series: 4, reps: "15", obs: "Empurra quadril pra cima com força" },
          { id: "e8", nome: "Elevação pélvica unilateral", series: 3, reps: "10 cada", obs: "Uma perna estendida, outra no chão" },
        ],
        alongamento: ["Posterior de coxa deitado — 40 seg cada", "Posição de criança — 60 seg"],
      },
      {
        id: "d3", label: "Dia 3 — Sábado", titulo: "Full Body + Estabilidade", descanso: 60,
        exercicios: [
          { id: "e1", nome: "Flexão com pausa", series: 3, reps: "6-8", obs: "2 seg no fundo" },
          { id: "e2", nome: "Agachamento sumô com pausa", series: 3, reps: "10", obs: "3 seg embaixo" },
          { id: "e3", nome: "Prancha com toque no ombro", series: 3, reps: "10 cada", obs: "Base de pilates vai facilitar" },
          { id: "e4", nome: "Afundo estático", series: 2, reps: "10 cada", obs: "Volume menor que quinta" },
          { id: "e5", nome: "Dead bug", series: 3, reps: "10 cada", obs: "Core estabilizador" },
          { id: "e6", nome: "Elevação pélvica", series: 3, reps: "15", obs: "Finaliza posterior" },
          { id: "e7", nome: "Prancha lateral com elevação", series: 2, reps: "8 cada", obs: "Quadril sobe e desce com controle" },
        ],
        alongamento: ["Posterior de coxa deitado — 40 seg cada", "Peitoral na parede — 40 seg cada lado", "Posição de criança — 60 seg"],
      },
      {
        id: "d4", label: "Dia 4 — Mobilidade", titulo: "Recuperação Ativa", descanso: 30,
        exercicios: [
          { id: "e1", nome: "90/90 no chão", series: 1, reps: "2 min cada lado", obs: "Sem pressa" },
          { id: "e2", nome: "Alongamento posterior de coxa", series: 1, reps: "90 seg cada", obs: "Deitada" },
          { id: "e3", nome: "Mobilidade torácica deitado", series: 1, reps: "2 min", obs: "Rotação suave" },
          { id: "e4", nome: "Alongamento de ombro e peitoral", series: 1, reps: "60 seg cada", obs: "Na parede" },
          { id: "e5", nome: "Respiração diafragmática", series: 1, reps: "5 min", obs: "Deitada, mão na barriga" },
        ],
        alongamento: [],
      },
    ],
  },
};

function buildSteps(exercicios) {
  const steps = [];
  exercicios.forEach((ex, exIdx) => {
    for (let s = 0; s < ex.series; s++) steps.push({ exIdx, serieIdx: s });
  });
  return steps;
}

function RestTimer({ segundos, cor, onComplete, onSkip }) {
  const [restante, setRestante] = useState(segundos);
  const [pausado, setPausado] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!pausado && restante > 0) { ref.current = setTimeout(() => setRestante(r => r - 1), 1000); }
    else if (restante === 0) onComplete?.();
    return () => clearTimeout(ref.current);
  }, [pausado, restante]);
  const pct = (restante / segundos) * 100;
  const r = 54, circ = 2 * Math.PI * r;
  return (
    <div style={S.timerWrap}>
      <div style={{ position: "relative", width: 140, height: 140 }}>
        <svg width="140" height="140" style={{ transform: "rotate(-90deg)" }}>
          <circle cx="70" cy="70" r={r} fill="none" stroke="#1e293b" strokeWidth="8" />
          <circle cx="70" cy="70" r={r} fill="none" stroke={cor} strokeWidth="8"
            strokeDasharray={circ} strokeDashoffset={circ * (1 - pct / 100)}
            strokeLinecap="round" style={{ transition: "stroke-dashoffset 1s linear" }} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <span style={S.timerNum}>{restante}</span>
          <span style={S.timerSub}>seg</span>
        </div>
      </div>
      <div style={S.timerBtns}>
        <button style={S.btnPause(pausado)} onClick={() => setPausado(p => !p)}>{pausado ? "Retomar" : "Pausar"}</button>
        <button style={S.btnSkip} onClick={onSkip}>Pular</button>
      </div>
    </div>
  );
}

function ModoAtivo({ dia, cor, semana, onFinalizar, onCancelar }) {
  const steps = buildSteps(dia.exercicios);
  const totalSteps = steps.length;
  const [stepIdx, setStepIdx] = useState(0);
  const [fase, setFase] = useState("executar");
  const [nota, setNota] = useState("");
  const [timerKey, setTimerKey] = useState(0);
  const step = steps[stepIdx];
  const ex = step ? dia.exercicios[step.exIdx] : null;
  const isUltimoStep = stepIdx === totalSteps - 1;
  const progresso = Math.round((stepIdx / totalSteps) * 100);

  const avancar = () => {
    if (isUltimoStep) setFase("concluido");
    else { setStepIdx(i => i + 1); setFase("descansar"); setTimerKey(k => k + 1); }
  };
  const pularDescanso = () => {
    if (isUltimoStep) setFase("concluido");
    else { setStepIdx(i => i + 1); setFase("executar"); }
  };

  if (fase === "concluido") return (
    <div style={S.conclusaoWrap}>
      <div style={S.conclusaoEmoji}>🎉</div>
      <div style={{ textAlign: "center" }}>
        <div style={S.conclusaoLabel(cor)}>Treino concluído</div>
        <div style={S.conclusaoTitle}>{dia.titulo}</div>
        <div style={S.conclusaoSub}>Semana {semana} — {totalSteps} séries</div>
      </div>
      {dia.alongamento.length > 0 && (
        <div style={{ ...S.alongBox, width: "100%", boxSizing: "border-box" }}>
          <div style={S.alongLabel}>Alongamento agora</div>
          {dia.alongamento.map((a, i) => <div key={i} style={S.alongItem}>• {a}</div>)}
        </div>
      )}
      <div style={{ width: "100%" }}>
        <div style={S.notaLabel}>Anotação do treino</div>
        <textarea rows={3} style={S.notaInput} value={nota} onChange={e => setNota(e.target.value)}
          placeholder="O que travou? O que foi fácil? Como o corpo chegou e como saiu..." />
      </div>
      <button style={S.btnSave(cor)} onClick={() => onFinalizar({ nota, exerciciosFeitos: totalSteps, exerciciosTotal: totalSteps })}>
        Salvar e avançar para o próximo dia →
      </button>
      <button style={S.btnCancel} onClick={onCancelar}>Voltar sem salvar</button>
    </div>
  );

  return (
    <div>
      <div style={S.progRow}><span>Série {stepIdx + 1} de {totalSteps}</span><span>{progresso}%</span></div>
      <div style={S.progBar}><div style={S.progFill(progresso, cor)} /></div>
      <div style={S.chipRow}>
        {dia.exercicios.map((e, i) => {
          const feito = steps.slice(0, stepIdx).filter(s => s.exIdx === i).length === e.series;
          const ativo = step && step.exIdx === i;
          return <div key={e.id} style={S.chip(feito ? "done" : ativo ? "active" : "idle", cor)}>{feito ? "✓ " : ""}{e.nome.split(" ")[0]}</div>;
        })}
      </div>
      {fase === "executar" && ex && (
        <div>
          <div style={S.activeCard(cor)}>
            <div style={S.activeLabel(cor)}>{ex.nome}</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 4 }}>
              <span style={S.activeSerie}>Série {step.serieIdx + 1}</span>
              <span style={S.activeSerieSub}>de {ex.series}</span>
            </div>
            <div style={S.activeReps}>{ex.reps}</div>
            {ex.obs && <div style={S.activeObs}>{ex.obs}</div>}
          </div>
          {!isUltimoStep && (
            <div style={S.nextHint}>
              {step.serieIdx === ex.series - 1
                ? `Próximo: ${dia.exercicios[steps[stepIdx + 1].exIdx].nome}`
                : `Próxima série: ${step.serieIdx + 2}/${ex.series}`}
            </div>
          )}
          <button style={S.btnSerie(cor)} onClick={avancar}>
            {isUltimoStep ? "Concluir treino ✓" : "Série concluída →"}
          </button>
        </div>
      )}
      {fase === "descansar" && (
        <div style={{ border: `2px solid ${cor}`, borderRadius: 20, overflow: "hidden" }}>
          <RestTimer key={timerKey} segundos={dia.descanso} cor={cor} onComplete={() => setFase("executar")} onSkip={pularDescanso} />
          {ex && <div style={S.timerHint}>
            {step.serieIdx === ex.series - 1
              ? `Próximo: ${dia.exercicios[steps[stepIdx].exIdx].nome}`
              : `Próxima série: ${steps[stepIdx].serieIdx + 1}/${ex.series} — ${ex.nome}`}
          </div>}
        </div>
      )}
    </div>
  );
}

function getHistKey(p) { return `historico_${p}`; }

export default function App() {
  const [pessoa, setPessoa] = useState("patrick");
  const [diaIdx, setDiaIdx] = useState(0);
  const [semana, setSemana] = useState(1);
  const [tab, setTab] = useState("treino");
  const [modoAtivo, setModoAtivo] = useState(false);
  const [historico, setHistorico] = useState([]);

  const config = TREINOS[pessoa];
  const dia = config.dias[diaIdx];
  const cor = config.cor;

  useEffect(() => {
    try { const s = localStorage.getItem(getHistKey(pessoa)); setHistorico(s ? JSON.parse(s) : []); } catch { setHistorico([]); }
    setModoAtivo(false);
  }, [pessoa]);

  const handleFinalizar = ({ nota, exerciciosFeitos, exerciciosTotal }) => {
    const entrada = { data: new Date().toLocaleDateString("pt-BR"), semana, dia: dia.label, titulo: dia.titulo, nota, exerciciosFeitos, exerciciosTotal };
    const novo = [entrada, ...historico].slice(0, 60);
    setHistorico(novo);
    try { localStorage.setItem(getHistKey(pessoa), JSON.stringify(novo)); } catch {}
    setModoAtivo(false);
    const nextIdx = (diaIdx + 1) % config.dias.length;
    setDiaIdx(nextIdx);
    if (nextIdx === 0) setSemana(s => s + 1);
  };

  const totalSeries = dia.exercicios.reduce((a, e) => a + e.series, 0);

  return (
    <div style={S.app}>
      <div style={S.header}>
        <div style={S.headerInner}>
          <div style={S.label}>Tracker de Treino</div>
          <div style={S.h1}>Patrick & Vicenza</div>
          <div style={S.row}>
            {["patrick", "vicenza"].map(p => (
              <button key={p} style={S.pill(pessoa === p, TREINOS[p].cor)} onClick={() => { setPessoa(p); setDiaIdx(0); setModoAtivo(false); }}>
                {TREINOS[p].nome}
              </button>
            ))}
          </div>
          {!modoAtivo && (
            <div style={S.tabs}>
              {[["treino", "Treino"], ["historico", "Histórico"]].map(([v, l]) => (
                <button key={v} style={S.tab(tab === v)} onClick={() => setTab(v)}>{l}</button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div style={S.body}>
        {modoAtivo && <ModoAtivo dia={dia} cor={cor} semana={semana} onFinalizar={handleFinalizar} onCancelar={() => setModoAtivo(false)} />}

        {!modoAtivo && tab === "treino" && (
          <>
            <div style={S.weekRow}>
              <button style={S.weekBtn} onClick={() => setSemana(s => Math.max(1, s - 1))}>‹</button>
              <span style={S.weekLabel}>Semana {semana}</span>
              <button style={S.weekBtn} onClick={() => setSemana(s => s + 1)}>›</button>
            </div>
            <div style={S.daysRow}>
              {config.dias.map((d, i) => (
                <button key={d.id} style={S.dayBtn(diaIdx === i, cor)} onClick={() => setDiaIdx(i)}>
                  {d.label.split("—")[0].trim()}
                </button>
              ))}
            </div>
            <div style={S.diaCard(cor)}>
              <div style={S.diaLabel(cor)}>{dia.label}</div>
              <div style={S.diaTitle}>{dia.titulo}</div>
              <div style={S.diaMeta}>
                <span>🏋️ {dia.exercicios.length} exercícios</span>
                <span>🔁 {totalSeries} séries</span>
                <span>⏱ {dia.descanso}s descanso</span>
              </div>
            </div>
            <div style={S.exList}>
              {dia.exercicios.map(ex => (
                <div key={ex.id} style={S.exItem}>
                  <div style={S.exBar(cor)} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={S.exNome}>{ex.nome}</div>
                    <div style={S.exReps(cor)}>{ex.series}x {ex.reps}</div>
                  </div>
                  {ex.obs && <div style={S.exObs}>{ex.obs}</div>}
                </div>
              ))}
            </div>
            <button style={S.btnStart(cor)} onClick={() => setModoAtivo(true)}>▶ Iniciar treino</button>
            {dia.alongamento.length > 0 && (
              <div style={S.alongBox}>
                <div style={S.alongLabel}>Alongamento pós-treino</div>
                {dia.alongamento.map((a, i) => <div key={i} style={S.alongItem}>• {a}</div>)}
              </div>
            )}
          </>
        )}

        {!modoAtivo && tab === "historico" && (
          <>
            <div style={S.histHeader}>
              <span style={S.histTitle}>Histórico — {config.nome}</span>
              <span style={S.histCount}>{historico.length} treinos</span>
            </div>
            {historico.length === 0
              ? <div style={S.histEmpty}>Nenhum treino finalizado ainda.<br />Inicia um treino e finaliza pra aparecer aqui.</div>
              : <div style={S.histList}>
                {historico.map((h, i) => (
                  <div key={i} style={S.histItem}>
                    <div style={S.histRow}>
                      <div>
                        <div style={S.histDia(cor)}>{h.dia}</div>
                        <div style={S.histNome}>{h.titulo}</div>
                      </div>
                      <div>
                        <div style={S.histData}>{h.data}</div>
                        <div style={S.histSem(cor)}>Sem. {h.semana}</div>
                      </div>
                    </div>
                    <div style={S.histBarWrap}>
                      <div style={S.histBar}><div style={S.histBarFill(cor)} /></div>
                      <span style={S.histSeries}>{h.exerciciosFeitos} séries</span>
                    </div>
                    {h.nota && <div style={S.histNota}>"{h.nota}"</div>}
                  </div>
                ))}
              </div>
            }
          </>
        )}
      </div>
    </div>
  );
}
