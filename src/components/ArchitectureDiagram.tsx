import { View } from 'react-native';
import Svg, { G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { ArchRow, Tone } from '@/content/projects';
import { fontFamily, useColors } from '@/theme/tokens';

const tones: Record<Tone, string> = {
  slate: '#64748b',
  green: '#16a34a',
  blue: '#3b82f6',
  violet: '#8b5cf6',
  amber: '#d97706',
};

const WIDTH = 340;
const MARGIN = 10;
const GAP_X = 10;
const GAP_Y = 16;
const PAD = 8;
const TITLE_SIZE = 11;
const DETAIL_SIZE = 10;
const TITLE_LINE = 13;
const DETAIL_LINE = 12;
const MIN_HEIGHT = 32;
const LINE = '#94a3b8';

/** Greedy word wrap by an estimated character width. */
function wrap(text: string, maxChars: number) {
  const lines: string[] = [];
  let current = '';
  for (const word of text.split(' ')) {
    if (current && `${current} ${word}`.length > maxChars) {
      lines.push(current);
      current = word;
    } else {
      current = current ? `${current} ${word}` : word;
    }
  }
  return [...lines, current];
}

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  titleLines: string[];
  detailLines: string[];
}

/** Lays rows out top to bottom; nodes in a row share its height and split its width. */
function layout(rows: readonly ArchRow[]) {
  const rowBoxes: Box[][] = [];
  let y = 2;
  for (const row of rows) {
    const n = row.nodes.length;
    const w = n === 1 ? 230 : (WIDTH - 2 * MARGIN - (n - 1) * GAP_X) / n;
    const titleChars = Math.floor((w - 14) / (TITLE_SIZE * 0.6));
    const detailChars = Math.floor((w - 14) / (DETAIL_SIZE * 0.56));
    const boxes = row.nodes.map((node, i) => ({
      x: (WIDTH - (n * w + (n - 1) * GAP_X)) / 2 + i * (w + GAP_X),
      y,
      w,
      h: 0,
      color: tones[node.tone ?? 'slate'],
      titleLines: wrap(node.title, titleChars),
      detailLines: node.detail ? wrap(node.detail, detailChars) : [],
    }));
    const h = Math.max(
      MIN_HEIGHT,
      ...boxes.map((b) => PAD * 2 + b.titleLines.length * TITLE_LINE + b.detailLines.length * DETAIL_LINE),
    );
    for (const b of boxes) b.h = h;
    rowBoxes.push(boxes);
    y += h + GAP_Y;
  }
  return { rowBoxes, height: y - GAP_Y + 2 };
}

function connectors(rows: readonly ArchRow[], rowBoxes: Box[][]) {
  const paths: string[] = [];
  for (let r = 1; r < rows.length; r++) {
    const upper = rowBoxes[r - 1];
    const lower = rowBoxes[r];
    const join = rows[r].join ?? (upper.length === lower.length && upper.length > 1 ? 'pair' : 'all');
    const yBottom = upper[0].y + upper[0].h;
    const yTop = lower[0].y;
    const yMid = yBottom + GAP_Y / 2;
    upper.forEach((from, i) =>
      lower.forEach((to, j) => {
        if (join === 'pair' && i !== j) return;
        const x1 = from.x + from.w / 2;
        const x2 = to.x + to.w / 2;
        paths.push(
          x1 === x2 ? `M${x1} ${yBottom}V${yTop}` : `M${x1} ${yBottom}V${yMid}H${x2}V${yTop}`,
          `M${x2 - 3} ${yTop - 4}L${x2} ${yTop}L${x2 + 3} ${yTop - 4}`,
        );
      }),
    );
  }
  return paths.join('');
}

/** Spoken equivalent of the diagram for screen readers. */
function describe(rows: readonly ArchRow[]) {
  return rows.map((row) => row.nodes.map((n) => n.title).join(' and ')).join(', then ');
}

export function ArchitectureDiagram({ rows }: { rows: readonly ArchRow[] }) {
  const colors = useColors();
  const { rowBoxes, height } = layout(rows);
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Architecture: ${describe(rows)}.`}
      style={{ width: '100%', maxWidth: 480 }}
    >
      <Svg viewBox={`0 0 ${WIDTH} ${height}`} width="100%" style={{ aspectRatio: WIDTH / height }}>
        <Path d={connectors(rows, rowBoxes)} stroke={LINE} strokeWidth={1} fill="none" />
        {rowBoxes.flat().map((b, k) => {
          const hasDetail = b.detailLines.length > 0;
          const block = b.titleLines.length * TITLE_LINE + b.detailLines.length * DETAIL_LINE;
          const top = b.y + (b.h - block) / 2;
          return (
            <G key={k}>
              <Rect x={b.x} y={b.y} width={b.w} height={b.h} rx={5} fill={b.color} fillOpacity={0.12} stroke={b.color} />
              {b.titleLines.map((line, i) => (
                <SvgText
                  key={`t${i}`}
                  x={b.x + b.w / 2}
                  y={top + 10 + i * TITLE_LINE}
                  fontSize={TITLE_SIZE}
                  fontFamily={fontFamily}
                  fontWeight={hasDetail ? '600' : '400'}
                  textAnchor="middle"
                  fill={colors.text}
                >
                  {line}
                </SvgText>
              ))}
              {b.detailLines.map((line, i) => (
                <SvgText
                  key={`d${i}`}
                  x={b.x + b.w / 2}
                  y={top + b.titleLines.length * TITLE_LINE + 9 + i * DETAIL_LINE}
                  fontSize={DETAIL_SIZE}
                  fontFamily={fontFamily}
                  textAnchor="middle"
                  fill={colors.muted}
                >
                  {line}
                </SvgText>
              ))}
            </G>
          );
        })}
      </Svg>
    </View>
  );
}
