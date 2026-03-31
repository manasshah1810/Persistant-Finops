'use client';

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Info } from 'lucide-react';

interface CostTrendChartProps {
    chartData: any[];
    initiatives: string[];
}

export const CostTrendChart: React.FC<CostTrendChartProps> = ({ chartData, initiatives }) => {
    const colors = ['#0ea5e9', '#6366f1', '#f43f5e', '#10b981', '#f59e0b'];

    return (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:border-blue-300 transition-all">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Cost Trend by Initiative</h3>
                    <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wide">Daily unblended cost attribution</p>
                </div>
                <div className="relative group/info">
                    <Info size={16} className="text-slate-400 hover:text-blue-600 cursor-help transition-colors" />
                    <div className="absolute right-0 top-6 w-64 p-3 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover/info:opacity-100 group-hover/info:visible transition-all z-10 text-[10px] text-slate-600 leading-relaxed font-normal normal-case tracking-normal">
                        <p className="font-bold text-blue-600 mb-1">Chart Information</p>
                        This chart visualizes the daily unblended cost attribution across multiple initiatives, showing how costs trend over time for each department.
                    </div>
                </div>
            </div>
            <div className="flex h-[300px]">
                <div className="flex items-center -mr-2">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest -rotate-90 whitespace-nowrap">Unblended Cost ($)</span>
                </div>
                <div className="flex-1 flex flex-col">
                    <div className="flex-1">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 0 }}>
                                <defs>
                                    {initiatives.map((init, i) => (
                                        <linearGradient key={`grad-${i}`} id={`color-${i}`} x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={colors[i % colors.length]} stopOpacity={0.2} />
                                            <stop offset="95%" stopColor={colors[i % colors.length]} stopOpacity={0} />
                                        </linearGradient>
                                    ))}
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                                <XAxis dataKey="displayName" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} width={50} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', color: '#0f172a' }}
                                    itemStyle={{ fontSize: '11px', fontWeight: '500' }}
                                    labelStyle={{ color: '#64748b', marginBottom: '4px', fontWeight: 'bold' }}
                                />
                                {initiatives.map((init, i) => (
                                    <Area
                                        key={init}
                                        type="monotone"
                                        dataKey={init}
                                        stackId="1"
                                        stroke={colors[i % colors.length]}
                                        fillOpacity={1}
                                        fill={`url(#color-${i})`}
                                        strokeWidth={2}
                                    />
                                ))}
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="text-center mt-1">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Timeline</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
