type PreviewTableProps = {
  data: any[];
};

export default function PreviewTable({ data }: PreviewTableProps) {
  if (!data.length) return null;

  return (
    <div className="mt-10">
      <h2 className="text-3xl font-bold text-blue-700 mb-6">
        CSV Preview
      </h2>

      <div className="overflow-x-auto rounded-xl border border-gray-300 shadow-lg bg-white">
        <table className="min-w-full">
          <thead className="bg-blue-600 sticky top-0">
            <tr>
              {Object.keys(data[0]).map((key) => (
                <th
                  key={key}
                  className="px-5 py-3 text-left text-sm font-bold text-white border whitespace-nowrap"
                >
                  {key}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="odd:bg-white even:bg-gray-50 hover:bg-blue-50"
              >
                {Object.values(row).map((value: any, colIndex) => (
                  <td
                    key={colIndex}
                    className="px-5 py-3 border text-gray-800 whitespace-nowrap"
                  >
                    {String(value)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}