import React from 'react';

interface Row {
  f: string;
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
    <div className="my-8 overflow-hidden rounded-lg border border-gray-200 shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-900">
              <th className="p-4 font-bold border-b border-gray-200">{feature}</th>
              <th className="p-4 font-bold border-b border-gray-200">{ai}</th>
              <th className="p-4 font-bold border-b border-gray-200 bg-brand-red/10 text-brand-red">
                {human}
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors">
                <td className="p-4 border-b border-gray-200 font-medium text-gray-700">{row.f}</td>
                <td className="p-4 border-b border-gray-200 text-gray-600">{row.ai}</td>
                <td className="p-4 border-b border-gray-200 bg-brand-red/5 text-gray-900 font-medium">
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
