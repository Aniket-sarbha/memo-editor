// Core Types for Memo Editor

export type ChartType = 'line' | 'bar' | 'area' | 'pie';
export type MetricType = 'revenue' | 'expense' | 'salesVolumes' | 'marketSize' | 'fundraiseTarget';
export type TimeInterval = 'monthly' | 'quarterly' | 'yearly';
export type Vintage = '3months' | '6months' | '12months';

export interface ChartConfig {
    chartType: ChartType;
    metrics: MetricType[];
    vintage: Vintage;
    interval: TimeInterval;
    title: string;
}

export interface TableColumn {
    id: string;
    header: string;
    inputType: 'text' | 'number' | 'currency' | 'percentage' | 'date' | 'select';
    options?: string[]; // For select type
    width?: number;
}

export interface TableRow {
    id: string;
    cells: Record<string, string | number>;
}

export interface TableConfig {
    columns: TableColumn[];
    rows: TableRow[];
    title: string;
}

export interface InfographicElement {
    id: string;
    label: string;
    value: string | number;
    icon?: string;
    color?: string;
}

export type InfographicType = 'timeline' | 'metrics' | 'process' | 'comparison' | 'funnel' | 'radial';

export interface InfographicConfig {
    type: InfographicType;
    elements: InfographicElement[];
    title: string;
}

export type BlockType = 'text' | 'chart' | 'table' | 'infographic';

export interface BlockDimensions {
    width: number; // 1-4 units (columns)
    height: number; // in pixels or units
}

export interface Block {
    id: string;
    type: BlockType;
    dimensions: BlockDimensions;
    content: {
        text?: string;
        chartConfig?: ChartConfig;
        tableConfig?: TableConfig;
        infographicConfig?: InfographicConfig;
    };
}

export interface Section {
    id: string;
    title: string;
    blocks: Block[];
    order: number;
}

export interface Memo {
    id: string;
    title: string;
    subtitle?: string;
    sections: Section[];
    createdAt: Date;
    updatedAt: Date;
}

// Toolbar button types
export interface ToolbarButton {
    id: string;
    icon: string;
    label: string;
    action: string;
    visible: boolean;
}

export interface ToolbarConfig {
    section: ToolbarButton[];
    block: Record<BlockType, ToolbarButton[]>;
}

// API Response types
export interface MetricDataPoint {
    date: string;
    value: number;
    metric: MetricType;
}

export interface MetricSnapshot {
    metric: MetricType;
    currentValue: number;
    previousValue: number;
    change: number;
    changePercent: number;
}
