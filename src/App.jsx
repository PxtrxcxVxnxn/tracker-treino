import { useState, useEffect, useRef } from "react";

const TREINOS = {
  patrick: {
    nome: "Patrick",
    cor: "#3B82F6",
    dias: [
      {
        id: "d1", label: "Dia 1 — Terça", titulo: "Empurrar + Core",
        descanso: 60,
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
        id: "d2", label: "Dia 2 — Quinta", titulo: "Agachar + Puxar",
        descanso: 75,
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
        id: "d3", label: "Dia 3 — Sábado", titulo: "Full Body + Estabilidade",
        descanso: 60,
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
        id: "d4", label: "Dia 4 — Mobilidade", titulo: "Recuperação Ativa",
        descanso: 30,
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
    nome: "Vicenza",
    cor: "#EC4899",
    dias: [
      {
        id: "d1", label: "Dia 1 — Terça", titulo: "Empurrar + Core",
        descanso: 60,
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
        id: "d2", label: "Dia 2 — Quinta", titulo: "Agachar + Puxar",
        descanso: 75,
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
        id: "d3", label: "Dia 3 — Sábado", titulo: "Full Body + Estabilidade",
        descanso: 60,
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
        id: "d4", label: "Dia 4 — Mobilidade", titulo: "Recuperação Ativa",
        descanso: 30,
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
    for (let s = 0; s < ex.series; s++) {
      steps.push({ exIdx, serieIdx: s });
    }
  });
  return steps;
}

function RestTimer({ segundos, cor, onComplete, onSkip }) {
  const [restante, setRestante] = useState(segundos);
  const [pausado, setPausado] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!pausado && restante > 0) {
      ref.current = setTimeout(() => setRestante((r) => r - 1), 1000);
    } else if (restante === 0) {
      onComplete?.();
    }
    return () => clearTimeout(ref.current);
  }, [pausado, restante]);

  const pct = (restante / segundos) * 100;
  const r = 54;
  const circ = 2 * Math.PI * r;

  return (
    <div className="flex flex-col items-center gap-4 py-6">
      <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#64748b" }}>Descansando</p>
      <div className="relative" style={{ width: 140, height: 140 }}>
        <svg width="140" height="140" style={{ transform: "rotate(-90deg)" }}>
          <circle cx="70" cy="70" r={r} fill="none" stroke="#1e293b" strokeWidth="8" />
          <circle
            cx="70" cy="70" r={r} fill="none" stroke={cor} strokeWidth="8"
            strokeDasharray={circ}
            strokeDashoffset={circ * (1 - pct / 100)}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 1s linear" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-white">{restante}</span>
          <span className="text-xs text-slate-400">seg</span>
        </div>
      </div>
      <div className="flex gap-3">
        <button
          onClick={() => setPausado((p) => !p)}
          className="px-5 py-2 rounded-full text-sm font-semibold"
          style={{ background: pausado ? "#22c55e" : "#ef4444", color: "#fff" }}
        >
          {pausado ? "Retomar" : "Pausar"}
        </button>
        <button onClick={onSkip} className="px-5 py-2 rounded-full text-sm font-semibold bg-slate-700 text-white">
          Pular
        </button>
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
    if (isUltimoStep) {
      setFase("concluido");
    } else {
      setStepIdx((i) => i + 1);
      setFase("descansar");
      setTimerKey((k) => k + 1);
    }
  };

  const pularDescanso = () => {
    if (isUltimoStep) {
      setFase("concluido");
    } else {
      setStepIdx((i) => i + 1);
      setFase("executar");
    }
  };

  const handleFinalizar = () => {
    onFinalizar({ nota, exerciciosFeitos: totalSteps, exerciciosTotal: totalSteps });
  };

  if (fase === "concluido") {
    return (
      <div className="flex flex-col items-center gap-6 py-10 px-2">
        <div className="text-5xl">🎉</div>
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: cor }}>Treino concluído</p>
          <h2 className="text-xl font-bold text-white">{dia.titulo}</h2>
          <p className="text-sm text-slate-400 mt-1">Semana {semana} — {totalSteps} séries completadas</p>
        </div>
        {dia.alongamento.length > 0 && (
          <div className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Alongamento agora</p>
            {dia.alongamento.map((a, i) => (
              <p key={i} className="text-sm text-slate-300 mb-1">• {a}</p>
            ))}
          </div>
        )}
        <div className="w-full">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Anotação do treino</p>
          <textarea
            value={nota}
            onChange={(e) => setNota(e.target.value)}
            placeholder="O que travou? O que foi fácil? Como o corpo chegou e como saiu..."
            rows={3}
            className="w-full rounded-xl p-3 text-sm text-slate-200 resize-none"
            style={{ background: "#1e293b", border: "1.5px solid #334155", outline: "none" }}
          />
        </div>
        <button
          onClick={handleFinalizar}
          className="w-full py-3 rounded-xl font-bold text-white text-sm"
          style={{ background: cor }}
        >
          Salvar e avançar para o próximo dia →
        </button>
        <button onClick={onCancelar} className="text-xs text-slate-500 underline">Voltar sem salvar</button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex justify-between text-xs text-slate-400 mb-1">
          <span>Série {stepIdx + 1} de {totalSteps}</span>
          <span>{progresso}%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-slate-800">
          <div className="h-2 rounded-full transition-all" style={{ width: `${progresso}%`, background: cor }} />
        </div>
      </div>

      <div className="flex gap-1 overflow-x-auto pb-1">
        {dia.exercicios.map((e, i) => {
          const feito = steps.slice(0, stepIdx).filter(s => s.exIdx === i).length === e.series;
          const ativo = step && step.exIdx === i;
          return (
            <div
              key={e.id}
              className="flex-shrink-0 px-2 py-1 rounded-md text-xs font-medium"
              style={{
                background: feito ? "#14532d" : ativo ? cor : "#1e293b",
                color: feito ? "#86efac" : ativo ? "#fff" : "#64748b",
                border: `1px solid ${ativo ? cor : "transparent"}`,
              }}
            >
              {feito ? "✓ " : ""}{e.nome.split(" ")[0]}
            </div>
          );
        })}
      </div>

      {fase === "executar" && ex && (
        <div className="flex flex-col gap-4">
          <div className="p-5 rounded-2xl" style={{ background: "#1e293b", border: `2px solid ${cor}` }}>
            <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: cor }}>{ex.nome}</p>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-4xl font-bold text-white">Série {step.serieIdx + 1}</span>
              <span className="text-slate-400 text-sm">de {ex.series}</span>
            </div>
            <div className="flex gap-3 mt-2">
              <div className="px-3 py-1.5 rounded-lg text-sm font-semibold" style={{ background: "#0f172a", color: "#e2e8f0" }}>
                {ex.reps}
              </div>
            </div>
            {ex.obs && (
              <p className="text-xs text-slate-400 mt-3 border-t border-slate-700 pt-3">{ex.obs}</p>
            )}
          </div>
          {!isUltimoStep && (
            <p className="text-xs text-slate-500 text-center">
              {step.serieIdx === ex.series - 1
                ? `Próximo: ${dia.exercicios[steps[stepIdx + 1].exIdx].nome}`
                : `Próxima série: ${step.serieIdx + 2}/${ex.series}`}
            </p>
          )}
          <button
            onClick={avancar}
            className="w-full py-4 rounded-2xl font-bold text-white text-base"
            style={{ background: cor }}
          >
            {isUltimoStep ? "Concluir treino ✓" : "Série concluída →"}
          </button>
        </div>
      )}

      {fase === "descansar" && (
        <div className="rounded-2xl" style={{ background: "#1e293b", border: `2px solid ${cor}` }}>
          <RestTimer
            key={timerKey}
            segundos={dia.descanso}
            cor={cor}
            onComplete={() => setFase("executar")}
            onSkip={pularDescanso}
          />
          {ex && (
            <div className="px-4 pb-4 text-center">
              <p className="text-xs text-slate-400">
                {step.serieIdx === ex.series - 1
                  ? `Próximo: ${dia.exercicios[steps[stepIdx].exIdx].nome}`
                  : `Próxima série: ${steps[stepIdx].serieIdx + 1}/${ex.series} — ${ex.nome}`}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function getHistoryKey(pessoa) { return `historico_${pessoa}`; }

export default function App() {
  const [pessoa, setPessoa] = useState("patrick");
  const [diaIdx, setDiaIdx] = useState(0);
  const [semana, setSemana] = useState(1);
  const [tab, setTab] = useState("treino");
  const [modoAtivo, setModoAtivo] = useState(false);
  const [historico, setHistorico] = useState([]);

  const config = TREINOS[pessoa];
  const dia = config.dias[diaIdx];
  const accentColor = config.cor;
  const histKey = getHistoryKey(pessoa);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(histKey);
      setHistorico(saved ? JSON.parse(saved) : []);
    } catch { setHistorico([]); }
    setModoAtivo(false);
  }, [pessoa, histKey]);

  const handleFinalizar = ({ nota, exerciciosFeitos, exerciciosTotal }) => {
    const entrada = {
      data: new Date().toLocaleDateString("pt-BR"),
      semana,
      dia: dia.label,
      titulo: dia.titulo,
      nota,
      exerciciosFeitos,
      exerciciosTotal,
    };
    const novo = [entrada, ...historico].slice(0, 60);
    setHistorico(novo);
    try { localStorage.setItem(histKey, JSON.stringify(novo)); } catch {}
    setModoAtivo(false);
    const nextIdx = (diaIdx + 1) % config.dias.length;
    setDiaIdx(nextIdx);
    if (nextIdx === 0) setSemana((s) => s + 1);
  };

  const totalSeries = dia.exercicios.reduce((acc, e) => acc + e.series, 0);

  return (
    <div style={{ background: "#0f172a", minHeight: "100vh", color: "#e2e8f0", fontFamily: "'Inter', sans-serif" }}>
      <div style={{ background: "#1e293b", borderBottom: "1px solid #334155" }} className="px-4 py-4">
        <div className="max-w-lg mx-auto">
          <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#64748b" }}>Tracker de Treino</p>
          <h1 className="text-xl font-bold text-white mt-0.5">Patrick & Vicenza</h1>
          <div className="flex gap-2 mt-3">
            {["patrick", "vicenza"].map((p) => (
              <button
                key={p}
                onClick={() => { setPessoa(p); setDiaIdx(0); setModoAtivo(false); }}
                className="px-4 py-1.5 rounded-full text-sm font-semibold transition-all"
                style={{
                  background: pessoa === p ? TREINOS[p].cor : "transparent",
                  color: pessoa === p ? "#fff" : "#94a3b8",
                  border: `2px solid ${pessoa === p ? TREINOS[p].cor : "#334155"}`,
                }}
              >
                {TREINOS[p].nome}
              </button>
            ))}
          </div>
          {!modoAtivo && (
            <div className="flex gap-1 mt-3 bg-slate-900 rounded-lg p-1">
              {[["treino", "Treino"], ["historico", "Histórico"]].map(([val, label]) => (
                <button
                  key={val}
                  onClick={() => setTab(val)}
                  className="flex-1 py-1.5 rounded-md text-sm font-medium transition-all"
                  style={{
                    background: tab === val ? "#334155" : "transparent",
                    color: tab === val ? "#fff" : "#64748b",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-5">

        {modoAtivo && (
          <ModoAtivo
            dia={dia}
            cor={accentColor}
            semana={semana}
            onFinalizar={handleFinalizar}
            onCancelar={() => setModoAtivo(false)}
          />
        )}

        {!modoAtivo && tab === "treino" && (
          <>
            <div className="flex items-center justify-between mb-4">
              <button onClick={() => setSemana((s) => Math.max(1, s - 1))} className="w-8 h-8 rounded-full bg-slate-700 text-white flex items-center justify-center text-lg">‹</button>
              <span className="text-sm font-semibold text-slate-300">Semana {semana}</span>
              <button onClick={() => setSemana((s) => s + 1)} className="w-8 h-8 rounded-full bg-slate-700 text-white flex items-center justify-center text-lg">›</button>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1 mb-5">
              {config.dias.map((d, i) => (
                <button
                  key={d.id}
                  onClick={() => setDiaIdx(i)}
                  className="flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                  style={{
                    background: diaIdx === i ? accentColor : "#1e293b",
                    color: diaIdx === i ? "#fff" : "#94a3b8",
                    border: `1.5px solid ${diaIdx === i ? accentColor : "#334155"}`,
                  }}
                >
                  {d.label.split("—")[0].trim()}
                </button>
              ))}
            </div>

            <div className="p-4 rounded-2xl mb-5" style={{ background: "#1e293b", border: "1.5px solid #334155" }}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: accentColor }}>{dia.label}</p>
              <h2 className="text-lg font-bold text-white mb-3">{dia.titulo}</h2>
              <div className="flex gap-3 text-xs text-slate-400">
                <span>🏋️ {dia.exercicios.length} exercícios</span>
                <span>🔁 {totalSeries} séries</span>
                <span>⏱ {dia.descanso}s descanso</span>
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-5">
              {dia.exercicios.map((ex) => (
                <div key={ex.id} className="flex items-center gap-3 px-3 py-2.5 rounded-xl" style={{ background: "#1e293b", border: "1px solid #334155" }}>
                  <div className="w-1.5 h-8 rounded-full flex-shrink-0" style={{ background: accentColor }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{ex.nome}</p>
                    <p className="text-xs mt-0.5" style={{ color: accentColor }}>{ex.series}x {ex.reps}</p>
                  </div>
                  {ex.obs && <p className="text-xs text-slate-500 max-w-28 text-right leading-tight">{ex.obs}</p>}
                </div>
              ))}
            </div>

            <button
              onClick={() => setModoAtivo(true)}
              className="w-full py-4 rounded-2xl font-bold text-white text-base mb-3"
              style={{ background: accentColor }}
            >
              ▶ Iniciar treino
            </button>

            {dia.alongamento.length > 0 && (
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-700">
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Alongamento pós-treino</p>
                {dia.alongamento.map((a, i) => (
                  <p key={i} className="text-sm text-slate-300 mb-1">• {a}</p>
                ))}
              </div>
            )}
          </>
        )}

        {!modoAtivo && tab === "historico" && (
          <>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-white">Histórico — {config.nome}</h2>
              <span className="text-xs text-slate-400">{historico.length} treinos</span>
            </div>
            {historico.length === 0 ? (
              <div className="text-center py-16 text-slate-500 text-sm">
                Nenhum treino finalizado ainda.<br />Inicia um treino e finaliza pra aparecer aqui.
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {historico.map((h, i) => (
                  <div key={i} className="p-4 rounded-xl" style={{ background: "#1e293b", border: "1.5px solid #334155" }}>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: accentColor }}>{h.dia}</p>
                        <p className="font-bold text-white text-sm">{h.titulo}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-400">{h.data}</p>
                        <p className="text-xs font-semibold mt-0.5" style={{ color: accentColor }}>Sem. {h.semana}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-slate-700">
                        <div className="h-1.5 rounded-full" style={{ width: "100%", background: accentColor }} />
                      </div>
                      <span className="text-xs text-slate-400">{h.exerciciosFeitos} séries</span>
                    </div>
                    {h.nota && (
                      <p className="text-xs text-slate-400 mt-2 italic border-t border-slate-700 pt-2">"{h.nota}"</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
