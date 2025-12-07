'use client';

import { useState } from 'react';
import { Block } from '../types';
import { useMemoStore } from '../lib/store';
import { ChartBlock } from './ChartBlock';
import { TableBlock } from './TableBlock';
import { InfographicBlock } from './InfographicBlock';
import { Minus, Plus, Trash2, Settings, Type, BarChart2, Table2, Palette, Layout } from 'lucide-react';

interface BlockRendererProps {
    block: Block;
    sectionId: string;
}

const BLOCK_WIDTH_MAP: Record<number, string> = {
    1: 'calc(25% - 15px)',
    2: 'calc(50% - 10px)',
    3: 'calc(75% - 5px)',
    4: '100%',
};

const BLOCK_HEIGHT_MAP: Record<number, number> = {
    1: 200,
    2: 300,
    3: 400,
    4: 500,
};

export function BlockRenderer({ block, sectionId }: BlockRendererProps) {
    const { isEditMode, updateBlockText, resizeBlock, deleteBlock } = useMemoStore();
    const [isHovered, setIsHovered] = useState(false);
    const [isEditingText, setIsEditingText] = useState(false);
    const [showSettings, setShowSettings] = useState(false);

    const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        updateBlockText(sectionId, block.id, e.target.value);
    };

    const handleResize = (delta: number) => {
        const currentWidth = block.dimensions.width;
        const newWidth = Math.max(1, Math.min(4, currentWidth + delta));
        resizeBlock(sectionId, block.id, newWidth, block.dimensions.height);
    };

    const handleDelete = () => {
        deleteBlock(sectionId, block.id);
    };

    const handleTextDoubleClick = () => {
        if (isEditMode) {
            setIsEditingText(true);
        }
    };

    const toggleSettings = () => {
        setShowSettings(!showSettings);
    };

    // Get toolbar buttons based on block type
    const getToolbarButtons = () => {
        switch (block.type) {
            case 'text':
                return [
                    { id: 'edit', icon: <Type size={14} />, label: 'Edit Text', action: () => setIsEditingText(true) },
                    { id: 'delete', icon: <Trash2 size={14} />, label: 'Delete', action: handleDelete, danger: true },
                ];
            case 'chart':
                return [
                    { id: 'settings', icon: <Settings size={14} />, label: 'Chart Settings', action: toggleSettings },
                    { id: 'delete', icon: <Trash2 size={14} />, label: 'Delete', action: handleDelete, danger: true },
                ];
            case 'table':
                return [
                    { id: 'settings', icon: <Table2 size={14} />, label: 'Table Settings', action: toggleSettings },
                    { id: 'delete', icon: <Trash2 size={14} />, label: 'Delete', action: handleDelete, danger: true },
                ];
            case 'infographic':
                return [
                    { id: 'settings', icon: <Palette size={14} />, label: 'Style Settings', action: toggleSettings },
                    { id: 'delete', icon: <Trash2 size={14} />, label: 'Delete', action: handleDelete, danger: true },
                ];
            default:
                return [
                    { id: 'delete', icon: <Trash2 size={14} />, label: 'Delete', action: handleDelete, danger: true },
                ];
        }
    };

    const renderContent = () => {
        const contentHeight = BLOCK_HEIGHT_MAP[block.dimensions.width] || 300;

        switch (block.type) {
            case 'text':
                const textContent = block.content.text || '';
                if (isEditMode && isEditingText) {
                    return (
                        <div className="text-block">
                            <textarea
                                className="text-block-editor"
                                value={textContent}
                                onChange={handleTextChange}
                                onBlur={() => setIsEditingText(false)}
                                autoFocus
                                placeholder="Start typing your content here..."
                            />
                        </div>
                    );
                }
                return (
                    <div className="text-block" onDoubleClick={handleTextDoubleClick}>
                        <div className="text-block-content">
                            {textContent.split('\n').map((p, i) => (
                                <p key={i}>{p || '\u00A0'}</p>
                            ))}
                            {isEditMode && isHovered && (
                                <span className="edit-hint-inline">Double-click to edit</span>
                            )}
                        </div>
                    </div>
                );

            case 'chart':
                if (!block.content.chartConfig) {
                    return <div className="block-empty">No chart configured</div>;
                }
                return (
                    <ChartBlock
                        config={block.content.chartConfig}
                        sectionId={sectionId}
                        blockId={block.id}
                        width={400}
                        height={contentHeight}
                        showSettings={showSettings}
                        onToggleSettings={toggleSettings}
                    />
                );

            case 'table':
                if (!block.content.tableConfig) {
                    return <div className="block-empty">No table configured</div>;
                }
                return (
                    <TableBlock
                        config={block.content.tableConfig}
                        sectionId={sectionId}
                        blockId={block.id}
                        height={contentHeight}
                        showSettings={showSettings}
                        onToggleSettings={toggleSettings}
                    />
                );

            case 'infographic':
                if (!block.content.infographicConfig) {
                    return <div className="block-empty">No infographic configured</div>;
                }
                return (
                    <InfographicBlock
                        config={block.content.infographicConfig}
                        sectionId={sectionId}
                        blockId={block.id}
                        width={block.dimensions.width}
                        height={contentHeight}
                        showSettings={showSettings}
                        onToggleSettings={toggleSettings}
                    />
                );

            default:
                return <div>Unknown block type</div>;
        }
    };

    const toolbarButtons = getToolbarButtons();

    return (
        <div
            className={`block-wrapper ${isEditMode ? 'editable' : ''} ${isHovered && isEditMode ? 'hovered' : ''}`}
            style={{ width: BLOCK_WIDTH_MAP[block.dimensions.width] }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {isEditMode && isHovered && (
                <div className="block-toolbar">
                    <span className="toolbar-label">{block.type}</span>
                    <div className="toolbar-buttons">
                        {toolbarButtons.map((btn) => (
                            <button
                                key={btn.id}
                                className={`toolbar-btn ${btn.danger ? 'toolbar-btn-danger' : ''}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    btn.action();
                                }}
                                title={btn.label}
                            >
                                {btn.icon}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <div className="block-content">
                {renderContent()}
            </div>

            {isEditMode && isHovered && (
                <div className="block-resizer">
                    <button
                        className="resize-btn"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleResize(-1);
                        }}
                        disabled={block.dimensions.width <= 1}
                        title="Narrower"
                    >
                        <Minus size={14} />
                    </button>
                    <span className="resize-indicator">{block.dimensions.width}/4</span>
                    <button
                        className="resize-btn"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleResize(1);
                        }}
                        disabled={block.dimensions.width >= 4}
                        title="Wider"
                    >
                        <Plus size={14} />
                    </button>
                </div>
            )}
        </div>
    );
}
