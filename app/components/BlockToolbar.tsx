'use client';

import { useMemoStore } from '../lib/store';
import { BlockType } from '../types';
import {
    Trash2,
    Settings,
    Type,
    BarChart2,
    LineChart,
    PieChart,
    Table2,
    Plus,
    Minus,
    Palette,
    Layout
} from 'lucide-react';

interface BlockToolbarProps {
    blockId: string;
    blockType: BlockType;
    sectionId: string;
}

export function BlockToolbar({ blockId, blockType, sectionId }: BlockToolbarProps) {
    const { deleteBlock, selectBlock } = useMemoStore();

    // Define buttons based on block type
    const getButtons = () => {
        const commonButtons = [
            {
                id: 'delete',
                icon: <Trash2 size={14} />,
                label: 'Delete Block',
                action: () => deleteBlock(sectionId, blockId),
                className: 'toolbar-btn-danger'
            },
        ];

        switch (blockType) {
            case 'text':
                return [
                    {
                        id: 'format',
                        icon: <Type size={14} />,
                        label: 'Format Text',
                        action: () => selectBlock(blockId),
                        className: ''
                    },
                    ...commonButtons
                ];

            case 'chart':
                return [
                    {
                        id: 'chartType',
                        icon: <BarChart2 size={14} />,
                        label: 'Chart Type',
                        action: () => selectBlock(blockId),
                        className: ''
                    },
                    {
                        id: 'settings',
                        icon: <Settings size={14} />,
                        label: 'Chart Settings',
                        action: () => selectBlock(blockId),
                        className: ''
                    },
                    ...commonButtons
                ];

            case 'table':
                return [
                    {
                        id: 'addRow',
                        icon: <Plus size={14} />,
                        label: 'Add Row',
                        action: () => selectBlock(blockId),
                        className: ''
                    },
                    {
                        id: 'settings',
                        icon: <Table2 size={14} />,
                        label: 'Table Settings',
                        action: () => selectBlock(blockId),
                        className: ''
                    },
                    ...commonButtons
                ];

            case 'infographic':
                return [
                    {
                        id: 'style',
                        icon: <Palette size={14} />,
                        label: 'Style',
                        action: () => selectBlock(blockId),
                        className: ''
                    },
                    {
                        id: 'layout',
                        icon: <Layout size={14} />,
                        label: 'Layout Type',
                        action: () => selectBlock(blockId),
                        className: ''
                    },
                    ...commonButtons
                ];

            default:
                return commonButtons;
        }
    };

    const buttons = getButtons();

    return (
        <div className="block-toolbar">
            <span className="toolbar-label">{blockType}</span>
            <div className="toolbar-buttons">
                {buttons.map((button) => (
                    <button
                        key={button.id}
                        className={`toolbar-btn ${button.className}`}
                        onClick={(e) => {
                            e.stopPropagation();
                            button.action();
                        }}
                        title={button.label}
                    >
                        {button.icon}
                    </button>
                ))}
            </div>
        </div>
    );
}
