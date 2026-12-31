import preview from "../../.storybook/preview";
import { jobs, paletteIn } from "./colours.mjs";
import tokens from "./tokens.json";

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-8 w-8 shrink-0 rounded-md border border-line-default" style={{ background: `var(--palette-${name})` }} />
      <span className="text-sm">
        <code className="font-mono text-fg-primary">{name}</code>
        <span className="ml-2 text-fg-muted">{value}</span>
      </span>
    </div>
  );
}

function Tokens() {
  const dark = paletteIn(tokens, "dark");
  const palette = Object.entries(paletteIn(tokens, "light"));
  return (
    <div className="flex flex-col gap-8 text-fg-primary">
      <section>
        <h2 className="mb-4 text-xl font-semibold">Colour</h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {palette.map(([k, v]) => (
            <Swatch key={k} name={k} value={dark[k] === v ? v : `${v} light, ${dark[k]} dark`} />
          ))}
        </div>
      </section>
      <section>
        <h2 className="mb-1 text-xl font-semibold">Names to use</h2>
        <p className="mb-4 text-sm">Add a Tailwind prefix, for example bg-surface-raised or text-fg-primary.</p>
        <ul className="grid grid-cols-1 gap-1 font-mono text-xs md:grid-cols-2">
          {jobs(tokens).map(([name, value]) => (
            <li key={name}>
              {name} <span className="text-fg-muted">{value}</span>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="mb-4 text-xl font-semibold">Type scale</h2>
        <div className="flex flex-col gap-2">
          {Object.entries(tokens.font.size).map(([k, v]) => (
            <p key={k} style={{ fontSize: v.size, lineHeight: v.lineHeight }}>
              text-{k}: LDL cholesterol 3.6 mmol/L
            </p>
          ))}
        </div>
      </section>
      <section>
        <h2 className="mb-4 text-xl font-semibold">Radius</h2>
        <div className="flex gap-4">
          {Object.entries(tokens.radius).map(([k, v]) => (
            <div key={k} className="flex flex-col items-center gap-1 text-sm">
              <span className="h-12 w-12 border border-line-default bg-brand-light" style={{ borderRadius: v }} />
              rounded-{k}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const meta = preview.meta({ title: "Foundations/Tokens", component: Tokens, parameters: { layout: "padded" } });

export const All = meta.story({});
