// Mock API for fetching metrics data
import { MetricType, MetricDataPoint, MetricSnapshot, Vintage, TimeInterval } from '../types';

// Generate realistic mock data
const generateTimeSeriesData = (
    metric: MetricType,
    vintage: Vintage,
    interval: TimeInterval
): MetricDataPoint[] => {
    const now = new Date();
    const points: MetricDataPoint[] = [];

    let monthsBack = vintage === '3months' ? 3 : vintage === '6months' ? 6 : 12;
    let step = interval === 'monthly' ? 1 : interval === 'quarterly' ? 3 : 12;

    const baseValues: Record<MetricType, { base: number; variance: number; trend: number }> = {
        revenue: { base: 850000, variance: 100000, trend: 1.05 },
        expense: { base: 420000, variance: 50000, trend: 1.02 },
        salesVolumes: { base: 12500, variance: 2000, trend: 1.08 },
        marketSize: { base: 25000000, variance: 1000000, trend: 1.03 },
        fundraiseTarget: { base: 75, variance: 10, trend: 1.1 },
    };

    const config = baseValues[metric];

    for (let i = monthsBack; i >= 0; i -= step) {
        const date = new Date(now);
        date.setMonth(date.getMonth() - i);

        const trendMultiplier = Math.pow(config.trend, (monthsBack - i) / 12);
        const randomVariance = (Math.random() - 0.5) * 2 * config.variance;
        const value = Math.round((config.base * trendMultiplier + randomVariance) * 100) / 100;

        points.push({
            date: date.toISOString().split('T')[0],
            value: metric === 'fundraiseTarget' ? Math.min(100, Math.max(0, value)) : value,
            metric,
        });
    }

    return points;
};

const getSnapshot = (metric: MetricType): MetricSnapshot => {
    const baseValues: Record<MetricType, number> = {
        revenue: 925000,
        expense: 445000,
        salesVolumes: 14200,
        marketSize: 27500000,
        fundraiseTarget: 82,
    };

    const currentValue = baseValues[metric];
    const previousValue = currentValue * (0.85 + Math.random() * 0.1);
    const change = currentValue - previousValue;
    const changePercent = (change / previousValue) * 100;

    return {
        metric,
        currentValue,
        previousValue,
        change,
        changePercent: Math.round(changePercent * 100) / 100,
    };
};

// Simulated API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// API Functions
export const fetchMetricData = async (
    metrics: MetricType[],
    vintage: Vintage,
    interval: TimeInterval
): Promise<MetricDataPoint[]> => {
    await delay(300); // Simulate network delay

    const allData: MetricDataPoint[] = [];
    metrics.forEach(metric => {
        allData.push(...generateTimeSeriesData(metric, vintage, interval));
    });

    return allData;
};

export const fetchMetricSnapshot = async (
    metrics: MetricType[]
): Promise<MetricSnapshot[]> => {
    await delay(200);
    return metrics.map(getSnapshot);
};

// Metric display helpers
export const metricLabels: Record<MetricType, string> = {
    revenue: 'Revenue',
    expense: 'Expense',
    salesVolumes: 'Sales Volumes',
    marketSize: 'Market Size',
    fundraiseTarget: 'Fundraise Target (%)',
};

export const metricColors: Record<MetricType, string> = {
    revenue: '#22c55e',
    expense: '#ef4444',
    salesVolumes: '#3b82f6',
    marketSize: '#8b5cf6',
    fundraiseTarget: '#f59e0b',
};

export const formatMetricValue = (value: number, metric: MetricType): string => {
    if (metric === 'fundraiseTarget') {
        return `${value.toFixed(1)}%`;
    }
    if (metric === 'marketSize' || metric === 'revenue' || metric === 'expense') {
        if (value >= 1000000) {
            return `$${(value / 1000000).toFixed(2)}M`;
        }
        return `$${value.toLocaleString()}`;
    }
    return value.toLocaleString();
};
