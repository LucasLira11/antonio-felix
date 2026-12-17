import { cn } from "@/lib/cn";

/**
 * DESENHOS ESQUEMÁTICOS
 * ---------------------------------------------------------------
 * Plantas e cortes simplificados que ilustram os exemplos de projeto.
 * São desenhos explicativos (não são obras reais): o traço preto é o que
 * já existe, o vermelho é o que o projeto muda.
 *
 * Para usar um desenho, referencie a chave (ex.: "andar-depois") em
 * src/content/projects.ts.
 */

export type DrawingKey =
  | "andar-antes"
  | "andar-depois"
  | "cozinha-antes"
  | "cozinha-depois"
  | "terreno"
  | "casa-nova"
  | "legal-antes"
  | "legal-depois";

const RED = "var(--color-redline)";

function Label({ x, y, children, anchor = "middle", red = false, size = 13 }: {
  x: number;
  y: number;
  children: React.ReactNode;
  anchor?: "start" | "middle" | "end";
  red?: boolean;
  size?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      letterSpacing="0.06em"
      fill={red ? RED : "currentColor"}
      stroke="none"
      style={{ fontFamily: "var(--font-mono)" }}
    >
      {children}
    </text>
  );
}

function Level({ x, y, label, red = false }: { x: number; y: number; label: string; red?: boolean }) {
  const c = red ? RED : "currentColor";
  return (
    <g>
      <path d={`M${x - 5} ${y - 8} h10 l-5 8 z`} fill="none" stroke={c} strokeWidth="1.2" />
      <line x1={x - 14} y1={y} x2={x + 14} y2={y} stroke={c} strokeWidth="1" />
      <Label x={x + 18} y={y + 4} anchor="start" red={red} size={12}>
        {label}
      </Label>
    </g>
  );
}

function Ground({ y = 260 }: { y?: number }) {
  const ticks = Array.from({ length: 19 }, (_, i) => 30 + i * 20);
  return (
    <g stroke="currentColor">
      <line x1="20" y1={y} x2="400" y2={y} strokeWidth="1.5" />
      {ticks.map((t) => (
        <line key={t} x1={t} y1={y + 2} x2={t - 8} y2={y + 10} strokeWidth="0.75" opacity="0.6" />
      ))}
    </g>
  );
}

/* ---------- Corte: mais um andar ---------- */

function AndarBase() {
  return (
    <g stroke="currentColor" fill="none">
      <Ground />
      <line x1="120" y1="260" x2="120" y2="162" strokeWidth="5" />
      <line x1="360" y1="260" x2="360" y2="162" strokeWidth="5" />
      <line x1="240" y1="260" x2="240" y2="162" strokeWidth="2.5" />
      <rect x="110" y="150" width="260" height="12" fill="currentColor" stroke="none" />
      {/* janelas */}
      <line x1="357" y1="190" x2="357" y2="225" stroke="var(--color-paper)" strokeWidth="6" />
      <line x1="360" y1="190" x2="360" y2="225" strokeWidth="1" />
      <Label x={180} y={215}>QUARTO</Label>
      <Label x={300} y={215}>SALA</Label>
      <Level x={420} y={260} label="±0,00" />
      <Level x={420} y={150} label="+2,90" />
    </g>
  );
}

function AndarAntes() {
  return (
    <>
      <AndarBase />
      <Label x={240} y={128} size={12}>LAJE SEM USO</Label>
    </>
  );
}

function AndarDepois() {
  return (
    <>
      <AndarBase />
      <g stroke={RED} fill="none">
        <line x1="120" y1="150" x2="120" y2="72" strokeWidth="5" />
        <line x1="360" y1="150" x2="360" y2="72" strokeWidth="5" />
        <line x1="250" y1="150" x2="250" y2="72" strokeWidth="2.5" />
        <rect x="110" y="60" width="260" height="12" fill={RED} stroke="none" />
        {/* escada externa */}
        <path d="M40 260 V245 H54 V230 H68 V215 H82 V200 H96 V185 H110 V170 H120" strokeWidth="1.5" />
        <line x1="40" y1="262" x2="120" y2="162" strokeWidth="0.75" strokeDasharray="3 3" />
      </g>
      <Label x={185} y={120} red>QUARTO</Label>
      <Label x={305} y={112} red>QUARTO</Label>
      <Label x={305} y={126} red size={11}>+ BANHEIRO</Label>
      <Label x={62} y={150} red size={11}>ESCADA</Label>
      <Level x={420} y={60} label="+5,80" red />
    </>
  );
}

/* ---------- Planta: cozinha aberta ---------- */

function CozinhaShell() {
  return (
    <g stroke="currentColor" fill="none">
      <rect x="60" y="40" width="360" height="240" strokeWidth="6" />
      {/* porta de entrada */}
      <line x1="120" y1="280" x2="160" y2="280" stroke="var(--color-paper)" strokeWidth="8" />
      <path d="M120 280 A40 40 0 0 1 160 240" strokeWidth="0.75" />
      <line x1="120" y1="280" x2="120" y2="240" strokeWidth="1" />
    </g>
  );
}

function CozinhaAntes() {
  return (
    <>
      <CozinhaShell />
      <g stroke="currentColor" fill="none">
        <line x1="250" y1="40" x2="250" y2="120" strokeWidth="4" />
        <line x1="250" y1="152" x2="250" y2="280" strokeWidth="4" />
        <line x1="250" y1="190" x2="420" y2="190" strokeWidth="4" />
        <rect x="380" y="44" width="36" height="140" strokeWidth="1" />
      </g>
      <Label x={155} y={165}>SALA</Label>
      <Label x={315} y={110}>COZINHA</Label>
      <Label x={315} y={124} size={11}>ESCURA</Label>
      <Label x={335} y={240} size={12}>ÁREA DE SERVIÇO</Label>
    </>
  );
}

function CozinhaDepois() {
  return (
    <>
      <CozinhaShell />
      <g fill="none">
        <line x1="250" y1="40" x2="250" y2="200" stroke={RED} strokeWidth="1.5" strokeDasharray="6 5" />
        <rect x="270" y="105" width="70" height="36" stroke={RED} strokeWidth="1.5" />
        <rect x="380" y="44" width="36" height="150" stroke="currentColor" strokeWidth="1" />
        <line x1="300" y1="205" x2="420" y2="205" stroke={RED} strokeWidth="4" />
        <line x1="300" y1="205" x2="300" y2="280" stroke={RED} strokeWidth="4" />
        {/* janela nova */}
        <line x1="280" y1="40" x2="350" y2="40" stroke="var(--color-paper)" strokeWidth="8" />
        <line x1="280" y1="37" x2="350" y2="37" stroke={RED} strokeWidth="1.2" />
        <line x1="280" y1="43" x2="350" y2="43" stroke={RED} strokeWidth="1.2" />
      </g>
      <Label x={160} y={150}>SALA + COZINHA</Label>
      <Label x={305} y={163} red size={12}>BANCADA</Label>
      <Label x={315} y={28} red size={12}>JANELA NOVA</Label>
      <Label x={244} y={222} anchor="end" red size={11}>PAREDE</Label>
      <Label x={244} y={234} anchor="end" red size={11}>REMOVIDA</Label>
      <Label x={360} y={246} size={12}>SERVIÇO</Label>
    </>
  );
}

/* ---------- Casa nova no terreno ---------- */

function Lote({ dashed = false }: { dashed?: boolean }) {
  return (
    <g stroke="currentColor" fill="none">
      <rect x="60" y="70" width="380" height="160" strokeWidth="1.2" strokeDasharray={dashed ? "6 4" : undefined} />
      {/* cotas */}
      <line x1="60" y1="50" x2="440" y2="50" strokeWidth="0.75" />
      <line x1="60" y1="44" x2="60" y2="56" strokeWidth="0.75" />
      <line x1="440" y1="44" x2="440" y2="56" strokeWidth="0.75" />
      <line x1="460" y1="70" x2="460" y2="230" strokeWidth="0.75" />
      <line x1="454" y1="70" x2="466" y2="70" strokeWidth="0.75" />
      <line x1="454" y1="230" x2="466" y2="230" strokeWidth="0.75" />
      <line x1="20" y1="70" x2="20" y2="230" strokeWidth="1.5" />
    </g>
  );
}

function LoteLabels() {
  return (
    <>
      <Label x={250} y={42} size={12}>25,00 m</Label>
      <text x={474} y={150} fontSize="12" fill="currentColor" transform="rotate(90 474 150)" textAnchor="middle" style={{ fontFamily: "var(--font-mono)" }}>
        10,00 m
      </text>
      <text x={12} y={150} fontSize="12" fill="currentColor" transform="rotate(-90 12 150)" textAnchor="middle" style={{ fontFamily: "var(--font-mono)" }}>
        RUA
      </text>
    </>
  );
}

function Terreno() {
  return (
    <>
      <Lote />
      <LoteLabels />
      <Label x={250} y={150}>TERRENO VAZIO</Label>
      <Label x={250} y={166} size={12}>250 m²</Label>
      <Label x={250} y={270} size={12}>FRENTE PARA A RUA À ESQUERDA</Label>
    </>
  );
}

function CasaNova() {
  return (
    <>
      <Lote dashed />
      <LoteLabels />
      <g stroke={RED} fill="none">
        <rect x="120" y="70" width="240" height="160" strokeWidth="5" />
        <line x1="230" y1="70" x2="230" y2="230" strokeWidth="3" />
        <line x1="230" y1="150" x2="360" y2="150" strokeWidth="3" />
        <line x1="290" y1="150" x2="290" y2="230" strokeWidth="3" />
      </g>
      <Label x={90} y={146} size={11}>GARAGEM</Label>
      <Label x={175} y={146} red size={12}>SALA E</Label>
      <Label x={175} y={160} red size={12}>COZINHA</Label>
      <Label x={295} y={114} red size={12}>QUARTO 1</Label>
      <Label x={260} y={194} red size={11}>BANHO</Label>
      <Label x={325} y={194} red size={11}>QUARTO 2</Label>
      <Label x={400} y={150} size={11}>QUINTAL</Label>
      <Label x={250} y={270} size={12}>VENTILAÇÃO CRUZADA E SOL DA MANHÃ</Label>
    </>
  );
}

/* ---------- Legalização ---------- */

function LegalBase() {
  return (
    <g stroke="currentColor" fill="none">
      <rect x="60" y="60" width="240" height="200" strokeWidth="5" />
      <line x1="180" y1="60" x2="180" y2="260" strokeWidth="2.5" />
      <line x1="180" y1="160" x2="300" y2="160" strokeWidth="2.5" />
    </g>
  );
}

function LegalAntes() {
  return (
    <>
      <defs>
        <pattern id="hatch-red" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke={RED} strokeWidth="1.2" />
        </pattern>
      </defs>
      <LegalBase />
      <rect x="300" y="140" width="120" height="120" fill="url(#hatch-red)" stroke={RED} strokeWidth="2" />
      <Label x={120} y={164}>SALA</Label>
      <Label x={240} y={114}>QUARTO</Label>
      <Label x={240} y={214}>COZINHA</Label>
      <Label x={360} y={120} red size={11}>PUXADINHO</Label>
      <Label x={360} y={290} red size={11}>SEM APROVAÇÃO</Label>
      <Label x={180} y={290} size={11}>CASA ORIGINAL</Label>
    </>
  );
}

function LegalDepois() {
  return (
    <>
      <LegalBase />
      <g stroke="currentColor" fill="none">
        <line x1="300" y1="140" x2="420" y2="140" strokeWidth="5" />
        <line x1="420" y1="140" x2="420" y2="260" strokeWidth="5" />
        <line x1="300" y1="260" x2="420" y2="260" strokeWidth="5" />
      </g>
      <g stroke={RED} fill="none" transform="rotate(-8 360 85)">
        <rect x="312" y="62" width="100" height="44" strokeWidth="1.5" />
        <rect x="316" y="66" width="92" height="36" strokeWidth="0.75" />
      </g>
      <g transform="rotate(-8 360 85)">
        <Label x={362} y={82} red size={11}>PROJETO</Label>
        <Label x={362} y={95} red size={11}>APROVADO</Label>
      </g>
      <Label x={120} y={164}>SALA</Label>
      <Label x={240} y={114}>QUARTO</Label>
      <Label x={240} y={214}>COZINHA</Label>
      <Label x={360} y={204}>QUARTO</Label>
      <Label x={240} y={292} size={11}>TUDO NO PAPEL, IGUAL À CASA REAL</Label>
    </>
  );
}

const DRAWINGS: Record<DrawingKey, () => React.ReactElement> = {
  "andar-antes": AndarAntes,
  "andar-depois": AndarDepois,
  "cozinha-antes": CozinhaAntes,
  "cozinha-depois": CozinhaDepois,
  terreno: Terreno,
  "casa-nova": CasaNova,
  "legal-antes": LegalAntes,
  "legal-depois": LegalDepois,
};

/** Desenho esquemático. `title` vira o nome acessível da imagem. */
export function Drawing({ name, title, className }: { name: DrawingKey; title: string; className?: string }) {
  const Content = DRAWINGS[name];
  return (
    <svg viewBox="0 0 480 310" role="img" aria-label={title} className={cn("block h-auto w-full text-ink", className)}>
      <Content />
    </svg>
  );
}
