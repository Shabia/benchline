import preview from "../../.storybook/preview";
import tokens from "./tokens.json";

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-8 w-8 shrink-0 rounded-md border border-line-default" style={{ background: value }} />
      <span className="text-sm">
        <code className="font-mono text-fg-primary">{name}</code>
        <span className="ml-2 text-fg-muted">{value}</span>
      </span>
    </div>
  );
}

function Tokens() {
  const colourGroups = Object.entries(tokens.color);
  const statuses = Object.entries(tokens.status).filter(([k]) => !k.startsWith("$")) as [string, Record<string, string>][];
  return (
    <div className="flex flex-col gap-8 text-fg-primary">
      <section>
        <h2 className="mb-1 text-xl font-semibold">Colour</h2>
        <p className="mb-4 text-sm text-fg-muted">Use with a Tailwind prefix, for example bg-surface-raised or text-fg-primary.</p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {colourGroups.map(([group, values]) => (
            <div key={group} className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold">{group}</h3>
              {Object.entries(values).filter(([k]) => !k.startsWith("$")).map(([k, v]) => (
                <Swatch key={k} name={`${group}-${k}`} value={v} />
              ))}
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="mb-4 text-xl font-semibold">Status colours</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {statuses.map(([status, values]) => (
            <div key={status} className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold">{status}</h3>
              {Object.entries(values).map(([k, v]) => (
                <Swatch key={k} name={`status-${status}-${k}`} value={v} />
              ))}
            </div>
          ))}
        </div>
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
              <span className="h-12 w-12 border border-line-strong bg-brand-subtle" style={{ borderRadius: v }} />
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
