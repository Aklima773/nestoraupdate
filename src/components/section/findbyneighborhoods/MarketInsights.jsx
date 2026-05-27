'use client'
import Title from '@/components/title/Title';
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Home, Ruler, TrendingUp, Calendar, Percent, Banknote } from 'lucide-react';

// Sample chart data - you would fetch this based on the neighborhood
const chartData = [
    { name: 'Jan', value: 830000 },
    { name: 'Feb', value: 835000 },
    { name: 'Mar', value: 855000 },
    { name: 'Apr', value: 865000 },
    { name: 'May', value: 880000 },
    { name: 'Jun', value: 875000 },
    { name: 'Jul', value: 910000 },
    { name: 'Aug', value: 935000 },
    { name: 'Sep', value: 925000 },
    { name: 'Oct', value: 980000 },
    { name: 'Nov', value: 1010000 },
    { name: 'Dec', value: 1030000 },
];

const StatCard = ({ icon: Icon, title, value, unit = '', positiveGrowth, customClass }) => (
    <div className={`bg-slate-50 border border-slate-100 p-6 rounded-3xl flex flex-col items-start gap-4 ${customClass}`}>
        <div className={`p-3 rounded-xl ${positiveGrowth ? 'bg-emerald-50' : 'bg-blue-50'}`}>
            <Icon size={24} className={`${positiveGrowth ? 'text-emerald-500' : 'text-blue-600'}`} />
        </div>
        <div>
            <span className="block text-sm text-slate-500 mb-1">{title}</span>
            <span className={`block text-3xl font-bold ${positiveGrowth ? 'text-emerald-600' : 'text-slate-900'}`}>
                {positiveGrowth && '+'}
                {value}
                {unit && <span className="text-xl font-medium ml-1">{unit}</span>}
            </span>
        </div>
    </div>
);

const formatYAxisValue = (value) => {
    if (value >= 1000000) {
        return `$${(value / 1000000).toFixed(2)}M`;
    } else if (value >= 1000) {
        return `$${value / 1000}k`;
    }
    return `$${value}`;
};

const MarketInsights = () => {
    return (
        <section className='container-section flex flex-col lg:flex-row items-start gap-20 py-20'>
            {/* Left Side: Title */}
            <div className='left-side flex-1 max-w-xl'>
                <Title>Market Insights for Brooklyn Heights</Title>
            </div>

            {/* Right Side: Stats & Chart */}
            <div className='right-side flex-1 flex flex-col gap-10'>
                {/* Stats Grid */}
                <div className='stats-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'>
                    <StatCard icon={Home} title="Median Home Price" value="$1.2M" />
                    <StatCard icon={Ruler} title="Price per SqFt" value="$890" />
                    <StatCard
                        icon={TrendingUp}
                        title="Yearly Growth"
                        value="5.8"
                        unit="%"
                        positiveGrowth
                    />
                    <StatCard icon={Calendar} title="Average Days on Market" value="26 Days" customClass="md:col-span-1 xl:col-span-1" />
                    <StatCard icon={Percent} title="Rental Yield" value="6.6" unit="%" />
                    <StatCard icon={Banknote} title="Avg. Rent" value="$3,200" unit="/mo" customClass="md:col-span-1 xl:col-span-1" />
                </div>

                {/* Chart Section */}
                <div className='chart-section bg-slate-50 border border-slate-100 p-8 rounded-[32px]'>
                    <h4 className="text-lg font-medium text-slate-700 mb-8">Home Value Trend (Last 12 Months)</h4>
                    <ResponsiveContainer width="100%" height={350}>
                        <AreaChart
                            data={chartData}
                            margin={{ top: 10, right: 30, left: 10, bottom: 0 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} stroke="#64748B" />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                stroke="#64748B"
                                tickFormatter={formatYAxisValue}
                                ticks={[800000, 850000, 900000, 950000, 1000000, 1050000]} // Explicit ticks for cleaner look
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#FFFFFF',
                                    borderRadius: '12px',
                                    border: '1px solid #E2E8F0',
                                    padding: '12px 16px',
                                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
                                }}
                                formatter={(value) => formatYAxisValue(value)}
                                labelStyle={{ color: '#0F172A', fontWeight: 600 }}
                                cursor={{ stroke: '#2563EB', strokeDasharray: '5 5' }}
                            />
                            <Area
                                type="monotone"
                                dataKey="value"
                                stroke="#2563EB"
                                strokeWidth={2.5}
                                fill="#D9E7F9"
                                fillOpacity={1}
                                activeDot={{ r: 6, stroke: '#FFFFFF', strokeWidth: 2 }}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </section>
    );
};

export default MarketInsights;