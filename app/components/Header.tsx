'use client';

import { useMemoStore } from '../lib/store';
import {
    Eye,
    Edit3,
    LogOut,
    Plus,
    GripVertical,
    Save,
    FileText
} from 'lucide-react';

export function Header() {
    const { memo, isEditMode, toggleEditMode, logout, addSection } = useMemoStore();

    if (!memo) return null;

    return (
        <header className="memo-header">
            <div className="memo-header-content">
                <div className="memo-header-left">
                    <div className="memo-header-logo">
                        <FileText size={24} strokeWidth={1.5} />
                    </div>
                    <div className="memo-header-info">
                        <h1 className="memo-header-title">{memo.title}</h1>
                        {memo.subtitle && (
                            <p className="memo-header-subtitle">{memo.subtitle}</p>
                        )}
                    </div>
                </div>

                <div className="memo-header-actions">
                    {isEditMode && (
                        <button
                            onClick={addSection}
                            className="header-btn header-btn-secondary"
                            title="Add Section"
                        >
                            <Plus size={18} />
                            <span>Add Section</span>
                        </button>
                    )}

                    <button
                        onClick={toggleEditMode}
                        className={`header-btn ${isEditMode ? 'header-btn-active' : 'header-btn-primary'}`}
                        title={isEditMode ? 'Switch to View Mode' : 'Switch to Edit Mode'}
                    >
                        {isEditMode ? (
                            <>
                                <Eye size={18} />
                                <span>View Mode</span>
                            </>
                        ) : (
                            <>
                                <Edit3 size={18} />
                                <span>Edit Mode</span>
                            </>
                        )}
                    </button>

                    <button
                        onClick={logout}
                        className="header-btn header-btn-ghost"
                        title="Logout"
                    >
                        <LogOut size={18} />
                    </button>
                </div>
            </div>

            {isEditMode && (
                <div className="memo-header-edit-bar">
                    <div className="edit-bar-hint">
                        <GripVertical size={16} />
                        <span>Drag sections to reorder</span>
                    </div>
                    <div className="edit-bar-status">
                        <span className="status-dot"></span>
                        <span>Edit Mode Active</span>
                    </div>
                </div>
            )}
        </header>
    );
}
