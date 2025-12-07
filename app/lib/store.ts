'use client';

import { create } from 'zustand';
import { Memo, Section, Block, BlockType, ChartConfig, TableConfig, InfographicConfig } from '../types';

interface MemoStore {
    // Authentication
    isAuthenticated: boolean;
    authenticate: (password: string) => boolean;
    logout: () => void;

    // Mode
    isEditMode: boolean;
    toggleEditMode: () => void;

    // Memo data
    memo: Memo | null;
    setMemo: (memo: Memo) => void;

    // Selection
    selectedSectionId: string | null;
    selectedBlockId: string | null;
    selectSection: (id: string | null) => void;
    selectBlock: (id: string | null) => void;

    // Section operations
    addSection: () => void;
    updateSectionTitle: (sectionId: string, title: string) => void;
    deleteSection: (sectionId: string) => void;
    reorderSections: (sourceIndex: number, destIndex: number) => void;

    // Block operations
    addBlock: (sectionId: string, type: BlockType) => void;
    updateBlock: (sectionId: string, blockId: string, updates: Partial<Block>) => void;
    deleteBlock: (sectionId: string, blockId: string) => void;
    resizeBlock: (sectionId: string, blockId: string, width: number, height: number) => void;

    // Content operations
    updateBlockText: (sectionId: string, blockId: string, text: string) => void;
    updateChartConfig: (sectionId: string, blockId: string, config: ChartConfig) => void;
    updateTableConfig: (sectionId: string, blockId: string, config: TableConfig) => void;
    updateInfographicConfig: (sectionId: string, blockId: string, config: InfographicConfig) => void;
}

const generateId = () => Math.random().toString(36).substring(2, 11);

// Default memo with sample content
const defaultMemo: Memo = {
    id: 'memo-1',
    title: 'Q4 2024 Business Review',
    subtitle: 'Quarterly Performance Analysis and Strategic Outlook',
    sections: [
        {
            id: 'section-1',
            title: 'Executive Summary',
            order: 0,
            blocks: [
                {
                    id: 'block-1',
                    type: 'text',
                    dimensions: { width: 4, height: 150 },
                    content: {
                        text: 'This quarterly review presents a comprehensive analysis of our performance across key business metrics. We have achieved significant growth in revenue while maintaining operational efficiency. The following sections detail our financial performance, market position, and strategic initiatives for the upcoming quarter.',
                    },
                },
            ],
        },
        {
            id: 'section-2',
            title: 'Financial Performance',
            order: 1,
            blocks: [
                {
                    id: 'block-2',
                    type: 'chart',
                    dimensions: { width: 2, height: 300 },
                    content: {
                        chartConfig: {
                            chartType: 'line',
                            metrics: ['revenue', 'expense'],
                            vintage: '12months',
                            interval: 'monthly',
                            title: 'Revenue vs Expenses',
                        },
                    },
                },
                {
                    id: 'block-3',
                    type: 'chart',
                    dimensions: { width: 2, height: 300 },
                    content: {
                        chartConfig: {
                            chartType: 'bar',
                            metrics: ['salesVolumes'],
                            vintage: '6months',
                            interval: 'monthly',
                            title: 'Monthly Sales Volume',
                        },
                    },
                },
            ],
        },
        {
            id: 'section-3',
            title: 'Key Metrics',
            order: 2,
            blocks: [
                {
                    id: 'block-4',
                    type: 'infographic',
                    dimensions: { width: 4, height: 200 },
                    content: {
                        infographicConfig: {
                            type: 'metrics',
                            title: 'Performance Highlights',
                            elements: [
                                { id: 'elem-1', label: 'Total Revenue', value: '$2.4M', icon: 'dollar', color: '#22c55e' },
                                { id: 'elem-2', label: 'Growth Rate', value: '24%', icon: 'trending-up', color: '#3b82f6' },
                                { id: 'elem-3', label: 'New Customers', value: '1,250', icon: 'users', color: '#8b5cf6' },
                                { id: 'elem-4', label: 'Retention Rate', value: '94%', icon: 'shield', color: '#f59e0b' },
                            ],
                        },
                    },
                },
            ],
        },
        {
            id: 'section-4',
            title: 'Data Overview',
            order: 3,
            blocks: [
                {
                    id: 'block-5',
                    type: 'table',
                    dimensions: { width: 4, height: 300 },
                    content: {
                        tableConfig: {
                            title: 'Quarterly Revenue by Region',
                            columns: [
                                { id: 'col-1', header: 'Region', inputType: 'text', width: 150 },
                                { id: 'col-2', header: 'Q1 Revenue', inputType: 'currency', width: 120 },
                                { id: 'col-3', header: 'Q2 Revenue', inputType: 'currency', width: 120 },
                                { id: 'col-4', header: 'Q3 Revenue', inputType: 'currency', width: 120 },
                                { id: 'col-5', header: 'Growth %', inputType: 'percentage', width: 100 },
                            ],
                            rows: [
                                { id: 'row-1', cells: { 'col-1': 'North America', 'col-2': 450000, 'col-3': 520000, 'col-4': 580000, 'col-5': 28.9 } },
                                { id: 'row-2', cells: { 'col-1': 'Europe', 'col-2': 320000, 'col-3': 350000, 'col-4': 395000, 'col-5': 23.4 } },
                                { id: 'row-3', cells: { 'col-1': 'Asia Pacific', 'col-2': 280000, 'col-3': 340000, 'col-4': 420000, 'col-5': 50.0 } },
                                { id: 'row-4', cells: { 'col-1': 'Latin America', 'col-2': 95000, 'col-3': 110000, 'col-4': 135000, 'col-5': 42.1 } },
                            ],
                        },
                    },
                },
            ],
        },
        {
            id: 'section-5',
            title: 'Growth Journey',
            order: 4,
            blocks: [
                {
                    id: 'block-6',
                    type: 'infographic',
                    dimensions: { width: 4, height: 180 },
                    content: {
                        infographicConfig: {
                            type: 'timeline',
                            title: 'Company Milestones',
                            elements: [
                                { id: 'mile-1', label: 'Series A', value: 'Jan 2023', icon: 'flag', color: '#3b82f6' },
                                { id: 'mile-2', label: '100K Users', value: 'Jun 2023', icon: 'users', color: '#22c55e' },
                                { id: 'mile-3', label: 'Global Launch', value: 'Dec 2023', icon: 'globe', color: '#8b5cf6' },
                                { id: 'mile-4', label: 'Series B', value: 'Sep 2024', icon: 'rocket', color: '#f59e0b' },
                            ],
                        },
                    },
                },
            ],
        },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
};

const CORRECT_PASSWORD = 'memo2024';

export const useMemoStore = create<MemoStore>((set, get) => ({
    // Authentication
    isAuthenticated: false,
    authenticate: (password: string) => {
        const isValid = password === CORRECT_PASSWORD;
        if (isValid) {
            set({ isAuthenticated: true, memo: defaultMemo });
        }
        return isValid;
    },
    logout: () => set({ isAuthenticated: false, memo: null }),

    // Mode
    isEditMode: false,
    toggleEditMode: () => set(state => ({ isEditMode: !state.isEditMode })),

    // Memo
    memo: null,
    setMemo: (memo) => set({ memo }),

    // Selection
    selectedSectionId: null,
    selectedBlockId: null,
    selectSection: (id) => set({ selectedSectionId: id, selectedBlockId: null }),
    selectBlock: (id) => set({ selectedBlockId: id }),

    // Section operations
    addSection: () => set(state => {
        if (!state.memo) return state;
        const newSection: Section = {
            id: generateId(),
            title: 'New Section',
            order: state.memo.sections.length,
            blocks: [],
        };
        return {
            memo: {
                ...state.memo,
                sections: [...state.memo.sections, newSection],
                updatedAt: new Date(),
            },
            selectedSectionId: newSection.id,
        };
    }),

    updateSectionTitle: (sectionId, title) => set(state => {
        if (!state.memo) return state;
        return {
            memo: {
                ...state.memo,
                sections: state.memo.sections.map(s =>
                    s.id === sectionId ? { ...s, title } : s
                ),
                updatedAt: new Date(),
            },
        };
    }),

    deleteSection: (sectionId) => set(state => {
        if (!state.memo) return state;
        return {
            memo: {
                ...state.memo,
                sections: state.memo.sections.filter(s => s.id !== sectionId),
                updatedAt: new Date(),
            },
            selectedSectionId: null,
        };
    }),

    reorderSections: (sourceIndex, destIndex) => set(state => {
        if (!state.memo) return state;
        const sections = [...state.memo.sections];
        const [removed] = sections.splice(sourceIndex, 1);
        sections.splice(destIndex, 0, removed);
        return {
            memo: {
                ...state.memo,
                sections: sections.map((s, i) => ({ ...s, order: i })),
                updatedAt: new Date(),
            },
        };
    }),

    // Block operations
    addBlock: (sectionId, type) => set(state => {
        if (!state.memo) return state;

        const newBlock: Block = {
            id: generateId(),
            type,
            dimensions: { width: type === 'text' ? 4 : 2, height: type === 'text' ? 120 : 300 },
            content: getDefaultContent(type),
        };

        return {
            memo: {
                ...state.memo,
                sections: state.memo.sections.map(s =>
                    s.id === sectionId
                        ? { ...s, blocks: [...s.blocks, newBlock] }
                        : s
                ),
                updatedAt: new Date(),
            },
            selectedBlockId: newBlock.id,
        };
    }),

    updateBlock: (sectionId, blockId, updates) => set(state => {
        if (!state.memo) return state;
        return {
            memo: {
                ...state.memo,
                sections: state.memo.sections.map(s =>
                    s.id === sectionId
                        ? {
                            ...s,
                            blocks: s.blocks.map(b =>
                                b.id === blockId ? { ...b, ...updates } : b
                            ),
                        }
                        : s
                ),
                updatedAt: new Date(),
            },
        };
    }),

    deleteBlock: (sectionId, blockId) => set(state => {
        if (!state.memo) return state;
        return {
            memo: {
                ...state.memo,
                sections: state.memo.sections.map(s =>
                    s.id === sectionId
                        ? { ...s, blocks: s.blocks.filter(b => b.id !== blockId) }
                        : s
                ),
                updatedAt: new Date(),
            },
            selectedBlockId: null,
        };
    }),

    resizeBlock: (sectionId, blockId, width, height) => set(state => {
        if (!state.memo) return state;
        return {
            memo: {
                ...state.memo,
                sections: state.memo.sections.map(s =>
                    s.id === sectionId
                        ? {
                            ...s,
                            blocks: s.blocks.map(b =>
                                b.id === blockId
                                    ? { ...b, dimensions: { width, height } }
                                    : b
                            ),
                        }
                        : s
                ),
                updatedAt: new Date(),
            },
        };
    }),

    // Content operations
    updateBlockText: (sectionId, blockId, text) => set(state => {
        if (!state.memo) return state;
        return {
            memo: {
                ...state.memo,
                sections: state.memo.sections.map(s =>
                    s.id === sectionId
                        ? {
                            ...s,
                            blocks: s.blocks.map(b =>
                                b.id === blockId
                                    ? { ...b, content: { ...b.content, text } }
                                    : b
                            ),
                        }
                        : s
                ),
                updatedAt: new Date(),
            },
        };
    }),

    updateChartConfig: (sectionId, blockId, config) => set(state => {
        if (!state.memo) return state;
        return {
            memo: {
                ...state.memo,
                sections: state.memo.sections.map(s =>
                    s.id === sectionId
                        ? {
                            ...s,
                            blocks: s.blocks.map(b =>
                                b.id === blockId
                                    ? { ...b, content: { ...b.content, chartConfig: config } }
                                    : b
                            ),
                        }
                        : s
                ),
                updatedAt: new Date(),
            },
        };
    }),

    updateTableConfig: (sectionId, blockId, config) => set(state => {
        if (!state.memo) return state;
        return {
            memo: {
                ...state.memo,
                sections: state.memo.sections.map(s =>
                    s.id === sectionId
                        ? {
                            ...s,
                            blocks: s.blocks.map(b =>
                                b.id === blockId
                                    ? { ...b, content: { ...b.content, tableConfig: config } }
                                    : b
                            ),
                        }
                        : s
                ),
                updatedAt: new Date(),
            },
        };
    }),

    updateInfographicConfig: (sectionId, blockId, config) => set(state => {
        if (!state.memo) return state;
        return {
            memo: {
                ...state.memo,
                sections: state.memo.sections.map(s =>
                    s.id === sectionId
                        ? {
                            ...s,
                            blocks: s.blocks.map(b =>
                                b.id === blockId
                                    ? { ...b, content: { ...b.content, infographicConfig: config } }
                                    : b
                            ),
                        }
                        : s
                ),
                updatedAt: new Date(),
            },
        };
    }),
}));

function getDefaultContent(type: BlockType): Block['content'] {
    switch (type) {
        case 'text':
            return { text: 'Enter your text here...' };
        case 'chart':
            return {
                chartConfig: {
                    chartType: 'line',
                    metrics: ['revenue'],
                    vintage: '6months',
                    interval: 'monthly',
                    title: 'New Chart',
                },
            };
        case 'table':
            return {
                tableConfig: {
                    title: 'New Table',
                    columns: [
                        { id: 'col-1', header: 'Column 1', inputType: 'text', width: 150 },
                        { id: 'col-2', header: 'Column 2', inputType: 'number', width: 120 },
                    ],
                    rows: [
                        { id: 'row-1', cells: { 'col-1': 'Value 1', 'col-2': 100 } },
                    ],
                },
            };
        case 'infographic':
            return {
                infographicConfig: {
                    type: 'metrics',
                    title: 'New Infographic',
                    elements: [
                        { id: 'elem-1', label: 'Metric 1', value: '100', icon: 'chart', color: '#3b82f6' },
                        { id: 'elem-2', label: 'Metric 2', value: '200', icon: 'chart', color: '#22c55e' },
                    ],
                },
            };
        default:
            return {};
    }
}
