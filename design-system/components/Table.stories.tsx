import preview from "../../.storybook/preview";
import { EmptyState } from "./EmptyState";
import { StatusBadge, type Status } from "./StatusBadge";
import { Table, type TableColumn } from "./Table";

type Row = { id: string; name: string; type: string; site: string; status: Status };

const rows: Row[] = [
  { id: "INS-001", name: "Sequencer Bay 2", type: "Sequencer", site: "Cambridge", status: "running" },
  { id: "INS-002", name: "Liquid handler 1", type: "Liquid handler", site: "Cambridge", status: "idle" },
  { id: "INS-003", name: "Sequencer 4", type: "Sequencer", site: "Basel", status: "calibration" },
  { id: "INS-004", name: "Liquid handler 7", type: "Liquid handler", site: "Basel", status: "error" },
  { id: "INS-005", name: "Sequencer 1", type: "Sequencer", site: "Boston", status: "offline" },
];

const columns: TableColumn<Row>[] = [
  { key: "name", header: "Instrument", isRowHeader: true, cell: (r) => r.name },
  { key: "type", header: "Type", cell: (r) => r.type },
  { key: "site", header: "Site", cell: (r) => r.site },
  { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
];

const meta = preview.meta({
  title: "Components/Table",
  component: Table<Row>,
  args: { caption: "Instruments", columns, rows, rowKey: (r: Row) => r.id },
});

export const Default = meta.story({});
export const HiddenCaption = meta.story({ args: { captionHidden: true } });
export const Empty = meta.story({
  args: {
    rows: [],
    empty: <EmptyState title="No instruments match these filters" description="Try another site." />,
  },
});
