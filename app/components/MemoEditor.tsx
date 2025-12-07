'use client';

import { useMemoStore } from '../lib/store';
import { SectionRenderer } from './SectionRenderer';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';

export function MemoEditor() {
    const { memo, isEditMode, reorderSections } = useMemoStore();

    if (!memo) return null;

    const handleDragEnd = (result: DropResult) => {
        if (!result.destination) return;
        if (result.source.index === result.destination.index) return;

        reorderSections(result.source.index, result.destination.index);
    };

    return (
        <div className="memo-editor">
            <div className="memo-container">
                {isEditMode ? (
                    <DragDropContext onDragEnd={handleDragEnd}>
                        <Droppable droppableId="sections">
                            {(provided, snapshot) => (
                                <div
                                    ref={provided.innerRef}
                                    {...provided.droppableProps}
                                    className={`sections-container ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
                                >
                                    {memo.sections.map((section, index) => (
                                        <Draggable key={section.id} draggableId={section.id} index={index}>
                                            {(provided, snapshot) => (
                                                <div className={snapshot.isDragging ? 'dragging' : ''}>
                                                    <SectionRenderer
                                                        section={section}
                                                        index={index}
                                                        provided={provided}
                                                    />
                                                </div>
                                            )}
                                        </Draggable>
                                    ))}
                                    {provided.placeholder}
                                </div>
                            )}
                        </Droppable>
                    </DragDropContext>
                ) : (
                    <div className="sections-container">
                        {memo.sections.map((section, index) => (
                            <SectionRenderer
                                key={section.id}
                                section={section}
                                index={index}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
