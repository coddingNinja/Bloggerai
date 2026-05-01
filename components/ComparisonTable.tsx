import AffiliateButton from './AffiliateButton';

interface ComparisonFeature {
  name: string;
  tool1Value: string | boolean;
  tool2Value: string | boolean;
}

interface ComparisonTableProps {
  tool1Name: string;
  tool2Name: string;
  features: ComparisonFeature[];
  tool1Link: string;
  tool2Link: string;
}

export default function ComparisonTable({ tool1Name, tool2Name, features, tool1Link, tool2Link }: ComparisonTableProps) {
  const renderValue = (val: string | boolean) => {
    if (typeof val === 'boolean') {
      return val ? (
        <span className="text-green-600 font-bold">✓</span>
      ) : (
        <span className="text-red-500 font-bold">✗</span>
      );
    }
    return val;
  };

  return (
    <div className="mt-8 flow-root">
      <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
          <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg border border-slate-200">
            <table className="min-w-full divide-y divide-slate-300">
              <thead className="bg-slate-50">
                <tr>
                  <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-slate-900 sm:pl-6">Features</th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900">{tool1Name}</th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900">{tool2Name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {features.map((feature, idx) => (
                  <tr key={idx}>
                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-slate-900 sm:pl-6">{feature.name}</td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500">{renderValue(feature.tool1Value)}</td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500">{renderValue(feature.tool2Value)}</td>
                  </tr>
                ))}
                <tr>
                  <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-slate-900 sm:pl-6">Link</td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm">
                    <AffiliateButton href={tool1Link} className="py-1 px-3 text-sm">Get {tool1Name}</AffiliateButton>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm">
                    <AffiliateButton href={tool2Link} className="py-1 px-3 text-sm">Get {tool2Name}</AffiliateButton>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
