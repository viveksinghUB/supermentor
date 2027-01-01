"use client";

import type { Block } from "@/lib/chapters/types";
import { Canvas } from "./figures/ui";
import { useText } from "./lang";
import { Rich } from "./Rich";
import styles from "./diagram.module.css";

/** Round values for an axis, about four steps apart. */
function ticks(low: number, high: number) {
  const rough = (high - low) / 4;
  const unit = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 2.5, 5, 10].map((size) => size * unit).find((size) => size >= rough) ?? rough;
  const values: number[] = [];
  for (let value = Math.floor(low / step) * step; value < high + step * 0.999; value += step) values.push(Number(value.toPrecision(6)));
  return values;
}

function Graph({ graph, caption }: { graph: { x: string; y: string; points: [number, number][] }; caption: string }) {
  const { points } = graph;
  const xs = ticks(Math.min(0, ...points.map(([x]) => x)), Math.max(...points.map(([x]) => x)));
  const ys = ticks(Math.min(0, ...points.map(([, y]) => y)), Math.max(0, ...points.map(([, y]) => y)));
  const at = (value: number, all: number[], from: number, to: number) =>
    from + ((value - all[0]) / (all[all.length - 1] - all[0])) * (to - from);
  const px = (x: number) => at(x, xs, 84, 616);
  const py = (y: number) => at(y, ys, 290, 44);
  return (
    <Canvas label={`Graph of ${graph.y} against ${graph.x}. ${caption}`}>
      <g className={styles.graph}>
        {xs.map((x) => (
          <g key={x}>
            <path d={`M${px(x)} 44V290`} className={styles.grid} />
            <text x={px(x)} y="311" textAnchor="middle">{x}</text>
          </g>
        ))}
        {ys.map((y) => (
          <g key={y}>
            <path d={`M84 ${py(y)}H616`} className={styles.grid} />
            <text x="74" y={py(y) + 5} textAnchor="end">{y}</text>
          </g>
        ))}
        <path d={`M${px(Math.max(xs[0], 0))} 44V290M84 ${py(Math.max(ys[0], 0))}H616`} className={styles.axis} />
        <polyline points={points.map(([x, y]) => `${px(x)},${py(y)}`).join(" ")} className={styles.line} />
        {points.map(([x, y]) => <circle key={`${x},${y}`} cx={px(x)} cy={py(y)} r="5" className={styles.dot} />)}
        <text x="350" y="344" textAnchor="middle" className={styles.name}>{graph.x}</text>
        <text x="84" y="26" className={styles.name}>{graph.y}</text>
      </g>
    </Canvas>
  );
}

/** A diagram drawn from plain data: stages in a row, stages that repeat, or a line graph. */
export function Diagram({ block }: { block: Extract<Block, { type: "diagram" }> }) {
  const t = useText();
  if (block.graph) return <Graph graph={block.graph} caption={block.caption} />;
  return (
    <ol className={styles.stages} data-kind={block.kind}>
      {(block.stages ?? []).map((stage, index) => (
        <li key={index}>
          <b aria-hidden="true">{index + 1}</b>
          <span><Rich>{stage}</Rich></span>
        </li>
      ))}
      {block.kind === "cycle" && <li className={styles.again}><span>↺ {t("Back to 1", "फिर 1 से")}</span></li>}
    </ol>
  );
}
