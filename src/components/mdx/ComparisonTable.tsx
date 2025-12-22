import React from 'react';

interface Row {
  f: string; // Feature
  ai: string;
  human: string;
}

interface Props {
  data: Row[];
  feature: string;
  ai: string;
  human: string;
}

export const ComparisonTable = ({ data, feature, ai, human }: Props) => {
  return (
    <div className="my-8 overflow-hidden rounded-xl border border-gray-200 shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-900">
              <th className="p-4 font-semibold border-b">{feature}</th>
              <th className="p-4 font-semibold border-b">{ai}</th>
              <th className="p-4 font-semibold border-b bg-blue-50 text-blue-900">
                ✨ {human}
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors">
                <td className="p-4 border-b font-medium text-gray-700">{row.f}</td>
                <td className="p-4 border-b text-gray-600 italic">{row.ai}</td>
                <td className="p-4 border-b bg-blue-50/30 text-gray-900 font-medium">
                  {row.human}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
