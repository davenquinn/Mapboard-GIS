/** Structured content: the YAML files in `content/data`. Server only. */
import { parse } from "yaml";

const files = import.meta.glob("/content/data/*.yaml", {
  query: "?raw",
  import: "default",
  eager: true,
});

export function readDataFile(name: string): any {
  const source = files[`/content/data/${name}.yaml`];
  if (source == null) throw new Error(`No data file content/data/${name}.yaml`);
  return parse(source as string);
}
