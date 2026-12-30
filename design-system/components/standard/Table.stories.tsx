import preview from "../../../.storybook/preview";
import { EmptyState } from "./EmptyState";
import { StatusBadge, type BiomarkerStatus } from "../optimal/StatusBadge";
import { Table, type TableColumn } from "./Table";

type Row = { id: string; name: string; value: string; category: string; date: string; status: BiomarkerStatus };

const rows: Row[] = [
  { id: "ldl", name: "LDL cholesterol", value: "3.6 mmol/L", category: "Lipids", date: "3 Dec 2026", status: "above_range" },
  { id: "vitd", name: "Vitamin D", value: "48 nmol/L", category: "Vitamins and minerals", date: "3 Dec 2026", status: "below_range" },
  { id: "glucose", name: "Fasting glucose", value: "5.4 mmol/L", category: "Metabolic", date: "3 Dec 2026", status: "borderline" },
  { id: "ferritin", name: "Ferritin", value: "88 µg/L", category: "Vitamins and minerals", date: "12 Oct 2025", status: "no_recent_data" },
  { id: "hba1c", name: "HbA1c", value: "34 mmol/mol", category: "Metabolic", date: "3 Dec 2026", status: "optimal" },
];

const columns: TableColumn<Row>[] = [
  { key: "name", header: "Biomarker", isRowHeader: true, cell: (r) => r.name },
  { key: "value", header: "Latest result", cell: (r) => r.value },
  { key: "category", header: "Category", cell: (r) => r.category },
  { key: "state", header: "State", cell: (r) => <StatusBadge status={r.status} /> },
  { key: "date", header: "Date", align: "end", cell: (r) => r.date },
];

const meta = preview.meta({
  title: "Standard/Table",
  component: Table<Row>,
  args: { caption: "Biomarkers", columns, rows, rowKey: (r: Row) => r.id },
});

export const Default = meta.story({});
export const HiddenCaption = meta.story({ args: { captionHidden: true } });
export const Flush = meta.story({ args: { captionHidden: true, flush: true } });
export const Empty = meta.story({
  args: {
    rows: [],
    empty: <EmptyState title="No biomarkers match these filters" description="Try another category." />,
  },
});
