import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';

interface ChartCardProps { title:string; data:{name:string; value:number}[]; type:'bar'|'pie'; }
export const ChartCard: React.FC<ChartCardProps> = ({title,data,type})=>{
  return (
    <div className="border border-gray-200 dark:border-gray-800 rounded p-3">
      <h3 className="font-semibold mb-2 text-sm">{title}</h3>
      <div className="w-full h-64">
        <ResponsiveContainer>
          {type==='bar'? (
            <BarChart data={data}>
              <XAxis dataKey="name" hide={data.length>15} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" />
            </BarChart>
          ):(
            <PieChart>
              <Tooltip />
              <Pie data={data} dataKey="value" nameKey="name" outerRadius={100} label={data.length<=8}>
                {data.map((_,i)=>(<Cell key={i} />))}
              </Pie>
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};
