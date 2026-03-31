'use client';

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Info } from 'lucide-react';

interface OwnershipDonutProps {
    data: {
        dedicated: number;
        shared: number;
        unassigned: number;
    };
}

export const OwnershipDonut: React.FC<OwnershipDonutProps> = ({ data }) => {
    const chartData = [
        { name: 'Dedicated', value: data.dedicated, color: '#0ea5e9' },
        { name: 'Shared', value: data.shared, color: '#6366f1' },
        { name: 'Unassigned', value: data.unassigned, color: '#e2e8f0' },
    ];

    return (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm h-[400px] hover:border-blue-300 transition-all group relative">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Model Ownership Mix</h3>
                    <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wide">Distribution of model reuse patterns</p>
                </div>
                <div className="relative group/info">
                    <Info size={16} className="text-slate-400 hover:text-blue-600 cursor-help transition-colors" />
                    <div className="absolute right-0 top-6 w-64 p-3 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover/info:opacity-100 group-hover/info:visible transition-all z-10 text-[10px] text-slate-600 leading-relaxed font-normal normal-case tracking-normal">
                        <p className="font-bold text-blue-600 mb-1">Chart Information</p>
                        This donut chart shows the distribution of model ownership patterns, categorized into Dedicated, Shared, and Unassigned resources.
                    </div>
                </div>
            </div>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="45%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                    >
                        {chartData.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={entry.color}
                            />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', color: '#0f172a' }}
                        itemStyle={{ fontSize: '11px', fontWeight: '500', color: '#0f172a' }}
                    />

                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};
