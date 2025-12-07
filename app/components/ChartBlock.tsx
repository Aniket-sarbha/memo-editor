'use client';

import { useState, useEffect, useCallback } from 'react';
import {
    LineChart,
    BarChart,
    AreaChart,
    Line,
    Bar,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from 'recharts';
import { ChartConfig, MetricType, ChartType, Vintage, TimeInterval, MetricDataPoint } from '../types';
import { fetchMetricData, metricLabels, metricColors, formatMetricValue } from '../lib/mockApi';
import { useMemoStore } from '../lib/store';
import { Settings, ChevronDown } from 'lucide-react';

interface ChartBlockProps {
    config: ChartConfig;
    sectionId: string;
    blockId: string;
    width: number;
    height: number;
    showSettings?: boolean;
    onToggleSettings?: () => void;
}

export function ChartBlock({ config, sectionId, blockId, width, height, showSettings = false, onToggleSettings }: ChartBlockProps) {
    const [data, setData] = useState<MetricDataPoint[]>([]);
    const [loading, setLoading] = useState(true);
    const { isEditMode, updateChartConfig } = useMemoStore();

    const loadData = useCallback(async () => {
        setLoading(true);
        try {
            const result = await fetchMetricData(config.metrics, config.vintage, config.interval);
            setData(result);
        } catch (error) {
            console.error('Failed to fetch chart data:', error);
        }
        setLoading(false);
    }, [config.metrics, config.vintage, config.interval]);

    useEffect(() => {
        loadData();
    }, [loadData]);

    // Transform data for recharts
    const chartData = data.reduce((acc, point) => {
        const existing = acc.find(d => d.date === point.date);
        if (existing) {
            existing[point.metric] = point.value;
        } else {
            acc.push({ date: point.date, [point.metric]: point.value });
        }
        return acc;
    }, [] as Record<string, string | number>[]);

    const handleConfigChange = (key: keyof ChartConfig, value: ChartConfig[keyof ChartConfig]) => {
        updateChartConfig(sectionId, blockId, { ...config, [key]: value });
    };

    const handleMetricToggle = (metric: MetricType) => {
        const newMetrics = config.metrics.includes(metric)
            ? config.metrics.filter(m => m !== metric)
            : [...config.metrics, metric];
        if (newMetrics.length > 0) {
            handleConfigChange('metrics', newMetrics);
        }
    };

    const renderChart = () => {
        if (loading) {
            return (
                <div className="chart-loading">
                    <div className="chart-spinner"></div>
                    <span>Loading data...</span>
                </div>
            );
        }

        if (chartData.length === 0) {
            return <div className="chart-empty">No data available</div>;
        }

        const chartHeight = height - 80;

        const commonProps = {
            data: chartData,
            margin: { top: 10, right: 20, left: 10, bottom: 5 },
        };

        switch (config.chartType) {
            case 'line':
                return (
                    <ResponsiveContainer width="100%" height={chartHeight}>
                        <LineChart {...commonProps}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                            <XAxis
                                dataKey="date"
                                tick={{ fontSize: 11, fill: 'var(--text-secondary)' }}
                                tickFormatter={(value) => {
                                    const date = new Date(value);
                                    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                                }}
                            />
                            <YAxis
                                tick={{ fontSize: 11, fill: 'var(--text-secondary)' }}
                                tickFormatter={(value) => {
                                    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
                                    if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
                                    return value;
                                }}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'var(--surface-elevated)',
                                    border: '1px solid var(--border-default)',
                                    borderRadius: '8px',
                                    boxShadow: 'var(--shadow-md)'
                                }}
                                formatter={(value: number, name: string) => [
                                    formatMetricValue(value, name as MetricType),
                                    metricLabels[name as MetricType],
                                ]}
                            />
                            <Legend />
                            {config.metrics.map(metric => (
                                <Line
                                    key={metric}
                                    type="monotone"
                                    dataKey={metric}
                                    name={metricLabels[metric]}
                                    stroke={metricColors[metric]}
                                    strokeWidth={2}
                                    dot={{ r: 3 }}
                                    activeDot={{ r: 5 }}
                                />
                            ))}
                        </LineChart>
                    </ResponsiveContainer>
                );

            case 'bar':
                return (
                    <ResponsiveContainer width="100%" height={chartHeight}>
                        <BarChart {...commonProps}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                            <XAxis
                                dataKey="date"
                                tick={{ fontSize: 11, fill: 'var(--text-secondary)' }}
                                tickFormatter={(value) => {
                                    const date = new Date(value);
                                    return date.toLocaleDateString('en-US', { month: 'short' });
                                }}
                            />
                            <YAxis
                                tick={{ fontSize: 11, fill: 'var(--text-secondary)' }}
                                tickFormatter={(value) => {
                                    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
                                    if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
                                    return value;
                                }}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'var(--surface-elevated)',
                                    border: '1px solid var(--border-default)',
                                    borderRadius: '8px',
                                }}
                                formatter={(value: number, name: string) => [
                                    formatMetricValue(value, name as MetricType),
                                    metricLabels[name as MetricType],
                                ]}
                            />
                            <Legend />
                            {config.metrics.map(metric => (
                                <Bar
                                    key={metric}
                                    dataKey={metric}
                                    name={metricLabels[metric]}
                                    fill={metricColors[metric]}
                                    radius={[4, 4, 0, 0]}
                                />
                            ))}
                        </BarChart>
                    </ResponsiveContainer>
                );

            case 'area':
                return (
                    <ResponsiveContainer width="100%" height={chartHeight}>
                        <AreaChart {...commonProps}>
                            <defs>
                                {config.metrics.map(metric => (
                                    <linearGradient key={metric} id={`gradient-${metric}`} x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={metricColors[metric]} stopOpacity={0.3} />
                                        <stop offset="95%" stopColor={metricColors[metric]} stopOpacity={0} />
                                    </linearGradient>
                                ))}
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                            <XAxis
                                dataKey="date"
                                tick={{ fontSize: 11, fill: 'var(--text-secondary)' }}
                            />
                            <YAxis tick={{ fontSize: 11, fill: 'var(--text-secondary)' }} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'var(--surface-elevated)',
                                    border: '1px solid var(--border-default)',
                                    borderRadius: '8px',
                                }}
                            />
                            <Legend />
                            {config.metrics.map(metric => (
                                <Area
                                    key={metric}
                                    type="monotone"
                                    dataKey={metric}
                                    name={metricLabels[metric]}
                                    stroke={metricColors[metric]}
                                    fill={`url(#gradient-${metric})`}
                                    strokeWidth={2}
                                />
                            ))}
                        </AreaChart>
                    </ResponsiveContainer>
                );

            case 'pie':
                const pieData = config.metrics.map(metric => {
                    const values = chartData.map(d => d[metric] as number).filter(Boolean);
                    const sum = values.reduce((a, b) => a + b, 0);
                    return { name: metricLabels[metric], value: sum, color: metricColors[metric] };
                });
                return (
                    <ResponsiveContainer width="100%" height={chartHeight}>
                        <PieChart>
                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                innerRadius={50}
                                outerRadius={80}
                                paddingAngle={2}
                                dataKey="value"
                            >
                                {pieData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                );
        }
    };

    return (
        <div className="chart-block">
            <div className="chart-header">
                <h4 className="chart-title">{config.title}</h4>
            </div>

            {showSettings && isEditMode && (
                <div className="chart-settings">
                    <div className="chart-setting-group">
                        <label>Chart Title</label>
                        <p className="setting-desc">Name displayed above the chart</p>
                        <input
                            type="text"
                            value={config.title}
                            onChange={(e) => handleConfigChange('title', e.target.value)}
                            className="chart-title-input"
                            placeholder="e.g., Monthly Revenue Trend"
                        />
                    </div>

                    <div className="chart-setting-group">
                        <label>Visualization Style</label>
                        <p className="setting-desc">Choose how your data is displayed</p>
                        <div className="chart-setting-options">
                            {[
                                { type: 'line' as ChartType, label: 'Line', desc: 'Trends over time' },
                                { type: 'bar' as ChartType, label: 'Bar', desc: 'Compare values' },
                                { type: 'area' as ChartType, label: 'Area', desc: 'Volume trends' },
                                { type: 'pie' as ChartType, label: 'Pie', desc: 'Proportions' },
                            ].map(({ type, label }) => (
                                <button
                                    key={type}
                                    className={`chart-type-btn ${config.chartType === type ? 'active' : ''}`}
                                    onClick={() => handleConfigChange('chartType', type)}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="chart-setting-group">
                        <label>Data to Display</label>
                        <p className="setting-desc">Select one or more metrics (click to toggle)</p>
                        <div className="chart-metric-options">
                            {[
                                { metric: 'revenue' as MetricType, label: 'Revenue', desc: 'Total income' },
                                { metric: 'expense' as MetricType, label: 'Expenses', desc: 'Total costs' },
                                { metric: 'salesVolumes' as MetricType, label: 'Sales', desc: 'Units sold' },
                                { metric: 'marketSize' as MetricType, label: 'Market', desc: 'Market value' },
                                { metric: 'fundraiseTarget' as MetricType, label: 'Fundraise %', desc: 'Target progress' },
                            ].map(({ metric, label }) => (
                                <button
                                    key={metric}
                                    className={`chart-metric-btn ${config.metrics.includes(metric) ? 'active' : ''}`}
                                    onClick={() => handleMetricToggle(metric)}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="chart-setting-row">
                        <div className="chart-setting-group">
                            <label>Date Range</label>
                            <p className="setting-desc">How far back to show</p>
                            <select
                                value={config.vintage}
                                onChange={(e) => handleConfigChange('vintage', e.target.value as Vintage)}
                                className="chart-select"
                            >
                                <option value="3months">3 Months</option>
                                <option value="6months">6 Months</option>
                                <option value="12months">12 Months</option>
                            </select>
                        </div>

                        <div className="chart-setting-group">
                            <label>Group By</label>
                            <p className="setting-desc">Data aggregation</p>
                            <select
                                value={config.interval}
                                onChange={(e) => handleConfigChange('interval', e.target.value as TimeInterval)}
                                className="chart-select"
                            >
                                <option value="monthly">Monthly</option>
                                <option value="quarterly">Quarterly</option>
                                <option value="yearly">Yearly</option>
                            </select>
                        </div>
                    </div>
                </div>
            )}

            <div className="chart-content">
                {renderChart()}
            </div>
        </div>
    );
}
