import { SIZE_CHART } from '../data/content.js';
import { cx } from '../utils/format.js';

const HEADINGS = ['Size', 'Chest (in)', 'Length (in)', 'Sleeve (in)'];

export default function SizeChart() {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[420px] border-collapse text-left">
        <thead>
          <tr className="border-b-2 border-raw">
            {HEADINGS.map((heading, index) => (
              <th
                key={heading}
                scope="col"
                className={cx(
                  'py-2 font-heading text-[11px] uppercase tracking-[0.16em]',
                  index < HEADINGS.length - 1 && 'pr-3',
                )}
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="font-mono text-xs">
          {SIZE_CHART.map((row) => (
            <tr key={row.size} className="border-b border-raw/15">
              <td className="py-2.5 pr-3 font-bold">{row.size}</td>
              <td className="py-2.5 pr-3">{row.chest}</td>
              <td className="py-2.5 pr-3">{row.length}</td>
              <td className="py-2.5">{row.sleeve}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-raw/45">
        Measured flat, garment only. Placeholder numbers — final specs confirmed with the client.
      </p>
    </div>
  );
}
