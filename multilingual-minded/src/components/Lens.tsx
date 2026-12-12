import { createContext, useContext, useState, type ReactNode } from "react";
import { Languages, Layers3 } from "lucide-react";
export type Lens = "eal" | "both" | "learning";
const LensContext = createContext({
  lens: "both" as Lens,
  setLens: (_v: Lens) => {},
  available: true,
});
export function LensProvider({ children }: { children: ReactNode }) {
  const [lens, setValue] = useState<Lens>(() => {
    try {
      const v = localStorage.getItem("mm.lens");
      return v === "eal" || v === "learning" ? v : "both";
    } catch {
      return "both";
    }
  });
  const [available, setAvailable] = useState(true);
  const setLens = (v: Lens) => {
    setValue(v);
    try {
      localStorage.setItem("mm.lens", v);
      setAvailable(true);
    } catch {
      setAvailable(false);
    }
  };
  return (
    <LensContext.Provider value={{ lens, setLens, available }}>
      {children}
    </LensContext.Provider>
  );
}
export const useLens = () => useContext(LensContext);
export function LensSwitch() {
  const { lens, setLens, available } = useLens();
  return (
    <div className="lens-sticky">
      <div
        className="lens-switch"
        role="group"
        aria-label="Choose a perspective"
      >
        {(["eal", "both", "learning"] as const).map((v, i, all) => (
          <button
            key={v}
            data-lens={v}
            aria-pressed={v === lens}
            onClick={() => setLens(v)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault();
                const next = all[(i + (e.key === "ArrowRight" ? 1 : 2)) % 3];
                setLens(next);
                (
                  e.currentTarget.parentElement?.children[
                    all.indexOf(next)
                  ] as HTMLElement
                )?.focus();
              }
            }}
          >
            {v === "eal"
              ? "EAL lens"
              : v === "learning"
                ? "Learning lens"
                : "Both"}
          </button>
        ))}
      </div>
      {!available && (
        <p className="small-note" role="status">
          Lens preference is for this session only.
        </p>
      )}
    </div>
  );
}
export function LensBlocks({
  eal,
  learning,
  situation = false,
}: {
  eal: string;
  learning: string;
  situation?: boolean;
}) {
  const { lens } = useLens();
  const [expanded, setExpanded] = useState<Lens | null>(null);
  const block = (v: "eal" | "learning") => (
    <div className={`lens-block ${v}`} key={v}>
      <h3>
        {v === "eal" ? <Languages size={20} /> : <Layers3 size={20} />}{" "}
        {situation
          ? v === "eal"
            ? "If it’s mostly language"
            : "If it may go beyond language"
          : v === "eal"
            ? "EAL lens"
            : "Learning lens"}
      </h3>
      <p>{v === "eal" ? eal : learning}</p>
    </div>
  );
  return (
    <div className={`lens-blocks lens-${lens}`} key={lens}>
      {lens === "both" ? (
        <>
          {block("eal")}
          {block("learning")}
        </>
      ) : (
        <>
          {block(lens)}
          {expanded === lens ? (
            block(lens === "eal" ? "learning" : "eal")
          ) : (
            <button className="other-lens" onClick={() => setExpanded(lens)}>
              Show {lens === "eal" ? "learning" : "EAL"} lens
            </button>
          )}
        </>
      )}
    </div>
  );
}
export function LensSummary({
  eal,
  learning,
}: {
  eal: string;
  learning: string;
}) {
  const { lens } = useLens();
  return (
    <p className={`lens-summary ${lens}`}>
      {lens === "eal"
        ? eal
        : lens === "learning"
          ? learning
          : `${eal} ${learning}`}
    </p>
  );
}
