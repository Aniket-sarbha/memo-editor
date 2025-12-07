'use client';

import { useState } from 'react';
import { Section, BlockType } from '../types';
import { useMemoStore } from '../lib/store';
import { BlockRenderer } from './BlockRenderer';
import { SectionToolbar } from './SectionToolbar';
import { DraggableProvided } from '@hello-pangea/dnd';
import {
    GripVertical,
    Plus,
    Type,
    BarChart2,
    Table,
    PieChart,
    ChevronDown,
    ChevronUp
} from 'lucide-react';

interface SectionRendererProps {
    section: Section;
    index: number;
    provided?: DraggableProvided;
}

export function SectionRenderer({ section, index, provided }: SectionRendererProps) {
    const { isEditMode, addBlock, updateSectionTitle } = useMemoStore();
    const [showAddMenu, setShowAddMenu] = useState(false);
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isEditingTitle, setIsEditingTitle] = useState(false);

    const handleAddBlock = (type: BlockType) => {
        addBlock(section.id, type);
        setShowAddMenu(false);
    };

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        updateSectionTitle(section.id, e.target.value);
    };

    const handleTitleDoubleClick = () => {
        if (isEditMode) {
            setIsEditingTitle(true);
        }
    };

    const handleTitleBlur = () => {
        setIsEditingTitle(false);
    };

    const blockTypes: { type: BlockType; icon: React.ReactNode; label: string; desc: string }[] = [
        { type: 'text', icon: <Type size={20} />, label: 'Text', desc: 'Add paragraphs' },
        { type: 'chart', icon: <BarChart2 size={20} />, label: 'Chart', desc: 'Data visualization' },
        { type: 'table', icon: <Table size={20} />, label: 'Table', desc: 'Rows and columns' },
        { type: 'infographic', icon: <PieChart size={20} />, label: 'Infographic', desc: 'Visual stats' },
    ];

    return (
        <div
            ref={provided?.innerRef}
            {...provided?.draggableProps}
            className={`section-wrapper ${isEditMode ? 'editable' : ''} ${isHovered && isEditMode ? 'hovered' : ''}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {isEditMode && isHovered && (
                <SectionToolbar sectionId={section.id} index={index} />
            )}

            <div className="section-header">
                {isEditMode && (
                    <div className="section-drag-handle" {...provided?.dragHandleProps}>
                        <GripVertical size={18} />
                    </div>
                )}

                <div className="section-title-wrapper" onDoubleClick={handleTitleDoubleClick}>
                    {isEditMode && isEditingTitle ? (
                        <input
                            type="text"
                            value={section.title}
                            onChange={handleTitleChange}
                            onBlur={handleTitleBlur}
                            className="section-title-input"
                            autoFocus
                            placeholder="Section title..."
                        />
                    ) : (
                        <h2 className="section-title">
                            {section.title}
                            {isEditMode && isHovered && <span className="edit-hint">Double-click to edit</span>}
                        </h2>
                    )}
                </div>

                <button
                    className="section-collapse-btn"
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsCollapsed(!isCollapsed);
                    }}
                >
                    {isCollapsed ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
                </button>
            </div>

            {!isCollapsed && (
                <div className="section-content">
                    <div className="blocks-container">
                        {section.blocks.map((block) => (
                            <BlockRenderer
                                key={block.id}
                                block={block}
                                sectionId={section.id}
                            />
                        ))}
                    </div>

                    {isEditMode && (
                        <div className="section-add-block">
                            {!showAddMenu ? (
                                <button
                                    className="add-block-trigger"
                                    onClick={() => setShowAddMenu(true)}
                                >
                                    <Plus size={16} />
                                    <span>Add Block</span>
                                </button>
                            ) : (
                                <div className="add-block-menu">
                                    <div className="add-block-menu-header">
                                        <span>Choose Block Type</span>
                                        <button onClick={() => setShowAddMenu(false)} className="add-block-close">
                                            &times;
                                        </button>
                                    </div>
                                    <div className="add-block-options">
                                        {blockTypes.map(({ type, icon, label, desc }) => (
                                            <button
                                                key={type}
                                                className="add-block-option"
                                                onClick={() => handleAddBlock(type)}
                                            >
                                                {icon}
                                                <span className="option-label">{label}</span>
                                                <span className="option-desc">{desc}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {section.blocks.length === 0 && !isEditMode && (
                        <div className="section-empty">
                            <p>This section is empty</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
