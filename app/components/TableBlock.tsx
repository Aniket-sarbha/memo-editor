'use client';

import { useState } from 'react';
import { TableConfig, TableColumn, TableRow } from '../types';
import { useMemoStore } from '../lib/store';
import { Plus, Trash2, Settings, GripVertical } from 'lucide-react';

interface TableBlockProps {
    config: TableConfig;
    sectionId: string;
    blockId: string;
    height: number;
    showSettings?: boolean;
    onToggleSettings?: () => void;
}

export function TableBlock({ config, sectionId, blockId, height, showSettings = false, onToggleSettings }: TableBlockProps) {
    const [editingCell, setEditingCell] = useState<{ rowId: string; colId: string } | null>(null);
    const { isEditMode, updateTableConfig } = useMemoStore();

    const generateId = () => Math.random().toString(36).substring(2, 11);

    const handleCellChange = (rowId: string, colId: string, value: string | number) => {
        const newRows = config.rows.map(row => {
            if (row.id === rowId) {
                return { ...row, cells: { ...row.cells, [colId]: value } };
            }
            return row;
        });
        updateTableConfig(sectionId, blockId, { ...config, rows: newRows });
    };

    const handleHeaderChange = (colId: string, header: string) => {
        const newColumns = config.columns.map(col => {
            if (col.id === colId) {
                return { ...col, header };
            }
            return col;
        });
        updateTableConfig(sectionId, blockId, { ...config, columns: newColumns });
    };

    const handleColumnTypeChange = (colId: string, inputType: TableColumn['inputType']) => {
        const newColumns = config.columns.map(col => {
            if (col.id === colId) {
                return { ...col, inputType };
            }
            return col;
        });
        updateTableConfig(sectionId, blockId, { ...config, columns: newColumns });
    };

    const addColumn = () => {
        const newColId = `col-${generateId()}`;
        const newColumn: TableColumn = {
            id: newColId,
            header: `Column ${config.columns.length + 1}`,
            inputType: 'text',
            width: 120,
        };
        const newRows = config.rows.map(row => ({
            ...row,
            cells: { ...row.cells, [newColId]: '' },
        }));
        updateTableConfig(sectionId, blockId, {
            ...config,
            columns: [...config.columns, newColumn],
            rows: newRows,
        });
    };

    const removeColumn = (colId: string) => {
        if (config.columns.length <= 1) return;
        const newColumns = config.columns.filter(col => col.id !== colId);
        const newRows = config.rows.map(row => {
            const { [colId]: removed, ...rest } = row.cells;
            return { ...row, cells: rest };
        });
        updateTableConfig(sectionId, blockId, { ...config, columns: newColumns, rows: newRows });
    };

    const addRow = () => {
        const newRow: TableRow = {
            id: `row-${generateId()}`,
            cells: config.columns.reduce((acc, col) => {
                acc[col.id] = col.inputType === 'number' || col.inputType === 'currency' || col.inputType === 'percentage' ? 0 : '';
                return acc;
            }, {} as Record<string, string | number>),
        };
        updateTableConfig(sectionId, blockId, { ...config, rows: [...config.rows, newRow] });
    };

    const removeRow = (rowId: string) => {
        if (config.rows.length <= 1) return;
        updateTableConfig(sectionId, blockId, {
            ...config,
            rows: config.rows.filter(row => row.id !== rowId),
        });
    };

    const formatCellValue = (value: string | number, inputType: TableColumn['inputType']): string => {
        if (value === null || value === undefined) return '';
        switch (inputType) {
            case 'currency':
                return typeof value === 'number' ? `$${value.toLocaleString()}` : value;
            case 'percentage':
                return typeof value === 'number' ? `${value}%` : value;
            case 'date':
                return value.toString();
            default:
                return value.toString();
        }
    };

    const getCellInput = (row: TableRow, column: TableColumn) => {
        const value = row.cells[column.id] ?? '';
        const isEditing = editingCell?.rowId === row.id && editingCell?.colId === column.id;

        if (!isEditMode) {
            return (
                <span className="table-cell-value">
                    {formatCellValue(value, column.inputType)}
                </span>
            );
        }

        if (column.inputType === 'select' && column.options) {
            return (
                <select
                    value={value}
                    onChange={(e) => handleCellChange(row.id, column.id, e.target.value)}
                    className="table-cell-select"
                >
                    <option value="">Select...</option>
                    {column.options.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                    ))}
                </select>
            );
        }

        return (
            <input
                type={column.inputType === 'number' || column.inputType === 'currency' || column.inputType === 'percentage' ? 'number' : 'text'}
                value={isEditing ? value : formatCellValue(value, column.inputType)}
                onChange={(e) => {
                    const newValue = column.inputType === 'number' || column.inputType === 'currency' || column.inputType === 'percentage'
                        ? parseFloat(e.target.value) || 0
                        : e.target.value;
                    handleCellChange(row.id, column.id, newValue);
                }}
                onFocus={() => setEditingCell({ rowId: row.id, colId: column.id })}
                onBlur={() => setEditingCell(null)}
                className="table-cell-input"
            />
        );
    };

    return (
        <div className="table-block" style={{ maxHeight: height }}>
            <div className="table-header-bar">
                <h4 className="table-title">{config.title}</h4>
            </div>

            {showSettings && isEditMode && (
                <div className="table-settings">
                    <div className="table-setting-group">
                        <label>Table Title</label>
                        <input
                            type="text"
                            value={config.title}
                            onChange={(e) => updateTableConfig(sectionId, blockId, { ...config, title: e.target.value })}
                            className="table-title-input"
                        />
                    </div>
                    <div className="table-setting-group">
                        <label>Column Types</label>
                        <div className="column-type-settings">
                            {config.columns.map(col => (
                                <div key={col.id} className="column-type-row">
                                    <input
                                        type="text"
                                        value={col.header}
                                        onChange={(e) => handleHeaderChange(col.id, e.target.value)}
                                        className="column-header-input"
                                        placeholder="Header"
                                    />
                                    <select
                                        value={col.inputType}
                                        onChange={(e) => handleColumnTypeChange(col.id, e.target.value as TableColumn['inputType'])}
                                        className="column-type-select"
                                    >
                                        <option value="text">Text</option>
                                        <option value="number">Number</option>
                                        <option value="currency">Currency</option>
                                        <option value="percentage">Percentage</option>
                                        <option value="date">Date</option>
                                        <option value="select">Select</option>
                                    </select>
                                    <button
                                        onClick={() => removeColumn(col.id)}
                                        className="column-remove-btn"
                                        disabled={config.columns.length <= 1}
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            {isEditMode && <th className="table-grip-col"></th>}
                            {config.columns.map(col => (
                                <th key={col.id} style={{ width: col.width }}>
                                    <span className="table-header-text">{col.header}</span>
                                </th>
                            ))}
                            {isEditMode && <th className="table-action-col"></th>}
                        </tr>
                    </thead>
                    <tbody>
                        {config.rows.map((row, rowIndex) => (
                            <tr key={row.id}>
                                {isEditMode && (
                                    <td className="table-grip-col">
                                        <GripVertical size={14} className="table-grip-icon" />
                                    </td>
                                )}
                                {config.columns.map(col => (
                                    <td key={col.id}>
                                        {getCellInput(row, col)}
                                    </td>
                                ))}
                                {isEditMode && (
                                    <td className="table-action-col">
                                        <button
                                            onClick={() => removeRow(row.id)}
                                            className="row-remove-btn"
                                            disabled={config.rows.length <= 1}
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isEditMode && (
                <div className="table-actions">
                    <button onClick={addRow} className="table-add-btn">
                        <Plus size={14} />
                        <span>Add Row</span>
                    </button>
                    <button onClick={addColumn} className="table-add-btn">
                        <Plus size={14} />
                        <span>Add Column</span>
                    </button>
                </div>
            )}
        </div>
    );
}
