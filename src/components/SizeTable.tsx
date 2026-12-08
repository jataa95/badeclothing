import { sizeGuide } from "@/content/site";

export function SizeTable() {
  return (
    <div className="table-scroll">
      <table className="size-table">
        <caption className="sr-only">Bade Clothing size guide, measurements in inches</caption>
        <thead>
          <tr>
            {sizeGuide.columns.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sizeGuide.rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) => (
                <td key={i}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
