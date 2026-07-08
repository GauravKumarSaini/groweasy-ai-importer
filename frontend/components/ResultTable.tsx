type ResultTableProps = {
  records: any[];
};

export default function ResultTable({ records }: ResultTableProps) {
  if (!records.length) return null;

  return (
    <div className="mt-10">
      <h2 className="text-3xl font-bold text-green-700 mb-6">
        AI Extracted CRM Records
      </h2>

      <div className="overflow-x-auto rounded-xl border border-gray-300 shadow-lg bg-white">
        <table className="min-w-full">
          <thead className="bg-green-600 sticky top-0">
            <tr>
              {Object.keys(records[0]).map((key) => (
                <th
                  key={key}
                  className="px-5 py-3 text-left text-sm font-bold text-white border whitespace-nowrap"
                >
                  {key.replace(/_/g, " ").toUpperCase()}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {records.map((row, index) => (
              <tr
                key={index}
                className="odd:bg-white even:bg-gray-50 hover:bg-green-50"
              >
                {Object.values(row).map((value: any, i) => (
                  <td
                    key={i}
                    className="px-5 py-3 border text-gray-800 whitespace-nowrap"
                  >
                    {value || "-"}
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