import React from 'react';

export function HighchartsChart({ options }) {
  const { series = [], chart } = options;
  const data = series[0]?.data || [];
  const max = Math.max(...data, 1);

  if (chart.type === 'line') {
    return (
      <div className="relative h-32 flex items-end justify-between px-2">
        {data.map((v,i) => (
          <div key={i} className="w-1 bg-gradient-to-t from-green-500 to-green-300 rounded-t" style={{ height: `${(v/max)*100}px` }} />
        ))}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <polyline
            fill="none"
            stroke="rgb(34,197,94)"
            strokeWidth="2"
            points={data.map((v,i) => `${(i/(data.length-1))*100}%,${100-(v/max)*100}%`).join(' ')}
          />
        </svg>
      </div>
    );
  }

  const days = ['S','M','T','W','T','F','S'];
  return (
    <div className="relative h-40 flex items-end justify-between px-4">
      {data.map((v,i) => (
        <div key={i} className="flex flex-col items-center space-y-2">
          <div className={`w-8 rounded-t transition-all duration-300 ${i===4?'bg-red-500':'bg-gray-200'}`} style={{ height: `${(v/max)*120}px` }} />
          <span className={`text-sm font-medium ${i===4?'text-red-500':'text-gray-500'}`}>{days[i]}</span>
        </div>
      ))}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
        $5,607
      </div>
    </div>
  );
}