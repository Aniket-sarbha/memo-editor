'use client';

import { useMemoStore } from '../lib/store';
import { Trash2, MoveUp, MoveDown, Edit } from 'lucide-react';

interface SectionToolbarProps {
    sectionId: string;
    index: number;
}

export function SectionToolbar({ sectionId, index }: SectionToolbarProps) {
    const { deleteSection, memo, reorderSections, selectSection } = useMemoStore();

    const sectionIndex = index;
    const canMoveUp = sectionIndex > 0;
    const canMoveDown = memo ? sectionIndex < memo.sections.length - 1 : false;

    const handleMoveUp = () => {
        if (canMoveUp) {
            reorderSections(sectionIndex, sectionIndex - 1);
        }
    };

    const handleMoveDown = () => {
        if (canMoveDown) {
            reorderSections(sectionIndex, sectionIndex + 1);
        }
    };

    const buttons = [
        {
            id: 'moveUp',
            icon: <MoveUp size={14} />,
            label: 'Move Up',
            action: handleMoveUp,
            disabled: !canMoveUp
        },
        {
            id: 'moveDown',
            icon: <MoveDown size={14} />,
            label: 'Move Down',
            action: handleMoveDown,
            disabled: !canMoveDown
        },
        {
            id: 'delete',
            icon: <Trash2 size={14} />,
            label: 'Delete Section',
            action: () => deleteSection(sectionId),
            disabled: false
        },
    ];

    return (
        <div className="section-toolbar">
            {buttons.map((button) => (
                <button
                    key={button.id}
                    className={`toolbar-btn ${button.disabled ? 'disabled' : ''}`}
                    onClick={(e) => {
                        e.stopPropagation();
                        if (!button.disabled) {
                            button.action();
                        }
                    }}
                    title={button.label}
                    disabled={button.disabled}
                >
                    {button.icon}
                </button>
            ))}
        </div>
    );
}
