'use client';

import { useState } from 'react';
import { InfographicConfig, InfographicElement, InfographicType } from '../types';
import { useMemoStore } from '../lib/store';
import {
    Settings,
    Plus,
    Trash2,
    DollarSign,
    TrendingUp,
    Users,
    Shield,
    Flag,
    Globe,
    Rocket,
    BarChart3,
    PieChart,
    Target,
    Award,
    Star,
    Zap,
    Clock,
    Calendar,
    CheckCircle,
    ArrowRight
} from 'lucide-react';

interface InfographicBlockProps {
    config: InfographicConfig;
    sectionId: string;
    blockId: string;
    width: number;
    height: number;
    showSettings?: boolean;
    onToggleSettings?: () => void;
}

const iconMap: Record<string, React.ReactNode> = {
    dollar: <DollarSign size={24} />,
    'trending-up': <TrendingUp size={24} />,
    users: <Users size={24} />,
    shield: <Shield size={24} />,
    flag: <Flag size={24} />,
    globe: <Globe size={24} />,
    rocket: <Rocket size={24} />,
    chart: <BarChart3 size={24} />,
    pie: <PieChart size={24} />,
    target: <Target size={24} />,
    award: <Award size={24} />,
    star: <Star size={24} />,
    zap: <Zap size={24} />,
    clock: <Clock size={24} />,
    calendar: <Calendar size={24} />,
    check: <CheckCircle size={24} />,
};

const iconOptions = Object.keys(iconMap);

const colorOptions = [
    '#22c55e', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444',
    '#ec4899', '#14b8a6', '#6366f1', '#84cc16', '#f97316'
];

export function InfographicBlock({ config, sectionId, blockId, width, height, showSettings = false, onToggleSettings }: InfographicBlockProps) {
    const [editingElement, setEditingElement] = useState<string | null>(null);
    const { isEditMode, updateInfographicConfig } = useMemoStore();

    const generateId = () => Math.random().toString(36).substring(2, 11);

    const handleElementChange = (elementId: string, updates: Partial<InfographicElement>) => {
        const newElements = config.elements.map(el =>
            el.id === elementId ? { ...el, ...updates } : el
        );
        updateInfographicConfig(sectionId, blockId, { ...config, elements: newElements });
    };

    const addElement = () => {
        const newElement: InfographicElement = {
            id: `elem-${generateId()}`,
            label: 'New Item',
            value: '0',
            icon: 'chart',
            color: colorOptions[config.elements.length % colorOptions.length],
        };
        updateInfographicConfig(sectionId, blockId, {
            ...config,
            elements: [...config.elements, newElement],
        });
    };

    const removeElement = (elementId: string) => {
        if (config.elements.length <= 1) return;
        updateInfographicConfig(sectionId, blockId, {
            ...config,
            elements: config.elements.filter(el => el.id !== elementId),
        });
    };

    const renderMetricsInfographic = () => {
        const cols = Math.min(config.elements.length, width >= 3 ? 4 : width >= 2 ? 3 : 2);

        return (
            <div
                className="infographic-metrics"
                style={{
                    gridTemplateColumns: `repeat(${cols}, 1fr)`,
                }}
            >
                {config.elements.map(element => (
                    <div
                        key={element.id}
                        className={`metric-card ${editingElement === element.id ? 'editing' : ''}`}
                        style={{ '--accent-color': element.color } as React.CSSProperties}
                        onClick={() => isEditMode && setEditingElement(editingElement === element.id ? null : element.id)}
                    >
                        <div className="metric-icon" style={{ backgroundColor: `${element.color}15`, color: element.color }}>
                            {iconMap[element.icon || 'chart']}
                        </div>
                        <div className="metric-value">{element.value}</div>
                        <div className="metric-label">{element.label}</div>

                        {isEditMode && editingElement === element.id && (
                            <div className="metric-edit-overlay">
                                <input
                                    type="text"
                                    value={element.label}
                                    onChange={(e) => handleElementChange(element.id, { label: e.target.value })}
                                    className="metric-edit-input"
                                    placeholder="Label"
                                    onClick={(e) => e.stopPropagation()}
                                />
                                <input
                                    type="text"
                                    value={element.value}
                                    onChange={(e) => handleElementChange(element.id, { value: e.target.value })}
                                    className="metric-edit-input"
                                    placeholder="Value"
                                    onClick={(e) => e.stopPropagation()}
                                />
                                <select
                                    value={element.icon}
                                    onChange={(e) => handleElementChange(element.id, { icon: e.target.value })}
                                    className="metric-edit-select"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {iconOptions.map(icon => (
                                        <option key={icon} value={icon}>{icon}</option>
                                    ))}
                                </select>
                                <div className="metric-color-picker" onClick={(e) => e.stopPropagation()}>
                                    <input
                                        type="color"
                                        value={element.color}
                                        onChange={(e) => handleElementChange(element.id, { color: e.target.value })}
                                        className="color-picker-input"
                                        title="Choose color"
                                    />
                                </div>
                                <button
                                    className="metric-remove-btn"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeElement(element.id);
                                        setEditingElement(null);
                                    }}
                                >
                                    <Trash2 size={14} />
                                    Remove
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        );
    };

    const renderTimelineInfographic = () => {
        return (
            <div className="infographic-timeline">
                {config.elements.map((element, index) => (
                    <div
                        key={element.id}
                        className={`timeline-item ${editingElement === element.id ? 'editing' : ''}`}
                        style={{ '--accent-color': element.color } as React.CSSProperties}
                        onClick={() => isEditMode && setEditingElement(editingElement === element.id ? null : element.id)}
                    >
                        <div className="timeline-connector">
                            <div className="timeline-dot" style={{ backgroundColor: element.color }}>
                                {iconMap[element.icon || 'flag']}
                            </div>
                            {index < config.elements.length - 1 && (
                                <div className="timeline-line">
                                    <ArrowRight size={16} />
                                </div>
                            )}
                        </div>
                        <div className="timeline-content">
                            <div className="timeline-label">{element.label}</div>
                            <div className="timeline-value">{element.value}</div>
                        </div>

                        {isEditMode && editingElement === element.id && (
                            <div className="timeline-edit-overlay">
                                <input
                                    type="text"
                                    value={element.label}
                                    onChange={(e) => handleElementChange(element.id, { label: e.target.value })}
                                    className="timeline-edit-input"
                                    placeholder="Label"
                                    onClick={(e) => e.stopPropagation()}
                                />
                                <input
                                    type="text"
                                    value={element.value}
                                    onChange={(e) => handleElementChange(element.id, { value: e.target.value })}
                                    className="timeline-edit-input"
                                    placeholder="Date/Value"
                                    onClick={(e) => e.stopPropagation()}
                                />
                                <select
                                    value={element.icon}
                                    onChange={(e) => handleElementChange(element.id, { icon: e.target.value })}
                                    className="timeline-edit-select"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {iconOptions.map(icon => (
                                        <option key={icon} value={icon}>{icon}</option>
                                    ))}
                                </select>
                                <div className="timeline-color-picker">
                                    {colorOptions.map(color => (
                                        <button
                                            key={color}
                                            className={`color-option ${element.color === color ? 'active' : ''}`}
                                            style={{ backgroundColor: color }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleElementChange(element.id, { color });
                                            }}
                                        />
                                    ))}
                                </div>
                                <button
                                    className="timeline-remove-btn"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeElement(element.id);
                                        setEditingElement(null);
                                    }}
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        );
    };

    const renderProcessInfographic = () => {
        return (
            <div className="infographic-process">
                {config.elements.map((element, index) => (
                    <div
                        key={element.id}
                        className={`process-step ${editingElement === element.id ? 'editing' : ''}`}
                        style={{ '--accent-color': element.color } as React.CSSProperties}
                        onClick={() => isEditMode && setEditingElement(editingElement === element.id ? null : element.id)}
                    >
                        <div className="process-number" style={{ backgroundColor: element.color }}>
                            {index + 1}
                        </div>
                        <div className="process-content">
                            <div className="process-label">{element.label}</div>
                            <div className="process-value">{element.value}</div>
                        </div>
                        {index < config.elements.length - 1 && (
                            <div className="process-arrow">
                                <ArrowRight size={20} />
                            </div>
                        )}

                        {isEditMode && editingElement === element.id && (
                            <div className="process-edit-overlay">
                                <input
                                    type="text"
                                    value={element.label}
                                    onChange={(e) => handleElementChange(element.id, { label: e.target.value })}
                                    className="process-edit-input"
                                    placeholder="Label"
                                    onClick={(e) => e.stopPropagation()}
                                />
                                <input
                                    type="text"
                                    value={element.value}
                                    onChange={(e) => handleElementChange(element.id, { value: e.target.value })}
                                    className="process-edit-input"
                                    placeholder="Description"
                                    onClick={(e) => e.stopPropagation()}
                                />
                                <div className="process-color-picker">
                                    {colorOptions.map(color => (
                                        <button
                                            key={color}
                                            className={`color-option ${element.color === color ? 'active' : ''}`}
                                            style={{ backgroundColor: color }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleElementChange(element.id, { color });
                                            }}
                                        />
                                    ))}
                                </div>
                                <button
                                    className="process-remove-btn"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeElement(element.id);
                                        setEditingElement(null);
                                    }}
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        );
    };

    const renderFunnelInfographic = () => {
        const maxValue = Math.max(...config.elements.map(e => parseFloat(String(e.value)) || 100));

        return (
            <div className="infographic-funnel">
                {config.elements.map((element, index) => {
                    const numericValue = parseFloat(String(element.value)) || 100;
                    const widthPercent = (numericValue / maxValue) * 100;

                    return (
                        <div
                            key={element.id}
                            className={`funnel-stage ${editingElement === element.id ? 'editing' : ''}`}
                            onClick={() => isEditMode && setEditingElement(editingElement === element.id ? null : element.id)}
                        >
                            <div
                                className="funnel-bar"
                                style={{
                                    width: `${widthPercent}%`,
                                    backgroundColor: element.color,
                                }}
                            >
                                <span className="funnel-label">{element.label}</span>
                                <span className="funnel-value">{element.value}</span>
                            </div>

                            {isEditMode && editingElement === element.id && (
                                <div className="funnel-edit-overlay">
                                    <input
                                        type="text"
                                        value={element.label}
                                        onChange={(e) => handleElementChange(element.id, { label: e.target.value })}
                                        className="funnel-edit-input"
                                        placeholder="Label"
                                        onClick={(e) => e.stopPropagation()}
                                    />
                                    <input
                                        type="text"
                                        value={element.value}
                                        onChange={(e) => handleElementChange(element.id, { value: e.target.value })}
                                        className="funnel-edit-input"
                                        placeholder="Value"
                                        onClick={(e) => e.stopPropagation()}
                                    />
                                    <div className="funnel-color-picker">
                                        {colorOptions.map(color => (
                                            <button
                                                key={color}
                                                className={`color-option ${element.color === color ? 'active' : ''}`}
                                                style={{ backgroundColor: color }}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleElementChange(element.id, { color });
                                                }}
                                            />
                                        ))}
                                    </div>
                                    <button
                                        className="funnel-remove-btn"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            removeElement(element.id);
                                            setEditingElement(null);
                                        }}
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        );
    };

    const renderRadialInfographic = () => {
        const total = config.elements.reduce((sum, el) => sum + (parseFloat(String(el.value)) || 0), 0);
        let currentAngle = 0;

        return (
            <div className="infographic-radial">
                <svg viewBox="0 0 100 100" className="radial-chart">
                    {config.elements.map((element, index) => {
                        const value = parseFloat(String(element.value)) || 0;
                        const percentage = total > 0 ? (value / total) * 100 : 0;
                        const angle = (percentage / 100) * 360;

                        const startAngle = currentAngle;
                        const endAngle = currentAngle + angle;
                        currentAngle = endAngle;

                        const largeArc = angle > 180 ? 1 : 0;
                        const startRad = (startAngle - 90) * (Math.PI / 180);
                        const endRad = (endAngle - 90) * (Math.PI / 180);

                        const x1 = 50 + 40 * Math.cos(startRad);
                        const y1 = 50 + 40 * Math.sin(startRad);
                        const x2 = 50 + 40 * Math.cos(endRad);
                        const y2 = 50 + 40 * Math.sin(endRad);

                        return (
                            <path
                                key={element.id}
                                d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`}
                                fill={element.color}
                                className="radial-segment"
                                onClick={() => isEditMode && setEditingElement(editingElement === element.id ? null : element.id)}
                            />
                        );
                    })}
                    <circle cx="50" cy="50" r="20" fill="var(--surface-primary)" />
                </svg>
                <div className="radial-legend">
                    {config.elements.map(element => (
                        <div
                            key={element.id}
                            className={`radial-legend-item ${editingElement === element.id ? 'editing' : ''}`}
                            onClick={() => isEditMode && setEditingElement(editingElement === element.id ? null : element.id)}
                        >
                            <span className="radial-legend-dot" style={{ backgroundColor: element.color }}></span>
                            <span className="radial-legend-label">{element.label}</span>
                            <span className="radial-legend-value">{element.value}</span>

                            {isEditMode && editingElement === element.id && (
                                <div className="radial-edit-overlay">
                                    <input
                                        type="text"
                                        value={element.label}
                                        onChange={(e) => handleElementChange(element.id, { label: e.target.value })}
                                        placeholder="Label"
                                        onClick={(e) => e.stopPropagation()}
                                    />
                                    <input
                                        type="text"
                                        value={element.value}
                                        onChange={(e) => handleElementChange(element.id, { value: e.target.value })}
                                        placeholder="Value"
                                        onClick={(e) => e.stopPropagation()}
                                    />
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            removeElement(element.id);
                                            setEditingElement(null);
                                        }}
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    const renderComparisonInfographic = () => {
        return (
            <div className="infographic-comparison">
                {config.elements.map((element, index) => (
                    <div
                        key={element.id}
                        className={`comparison-item ${editingElement === element.id ? 'editing' : ''}`}
                        style={{ '--accent-color': element.color } as React.CSSProperties}
                        onClick={() => isEditMode && setEditingElement(editingElement === element.id ? null : element.id)}
                    >
                        <div className="comparison-icon" style={{ color: element.color }}>
                            {iconMap[element.icon || 'chart']}
                        </div>
                        <div className="comparison-data">
                            <div className="comparison-value">{element.value}</div>
                            <div className="comparison-label">{element.label}</div>
                        </div>
                        {index < config.elements.length - 1 && (
                            <div className="comparison-divider"></div>
                        )}

                        {isEditMode && editingElement === element.id && (
                            <div className="comparison-edit-overlay">
                                <input
                                    type="text"
                                    value={element.label}
                                    onChange={(e) => handleElementChange(element.id, { label: e.target.value })}
                                    placeholder="Label"
                                    onClick={(e) => e.stopPropagation()}
                                />
                                <input
                                    type="text"
                                    value={element.value}
                                    onChange={(e) => handleElementChange(element.id, { value: e.target.value })}
                                    placeholder="Value"
                                    onClick={(e) => e.stopPropagation()}
                                />
                                <select
                                    value={element.icon}
                                    onChange={(e) => handleElementChange(element.id, { icon: e.target.value })}
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {iconOptions.map(icon => (
                                        <option key={icon} value={icon}>{icon}</option>
                                    ))}
                                </select>
                                <div className="comparison-color-picker">
                                    {colorOptions.map(color => (
                                        <button
                                            key={color}
                                            className={`color-option ${element.color === color ? 'active' : ''}`}
                                            style={{ backgroundColor: color }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleElementChange(element.id, { color });
                                            }}
                                        />
                                    ))}
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeElement(element.id);
                                        setEditingElement(null);
                                    }}
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        );
    };

    const renderInfographic = () => {
        switch (config.type) {
            case 'metrics':
                return renderMetricsInfographic();
            case 'timeline':
                return renderTimelineInfographic();
            case 'process':
                return renderProcessInfographic();
            case 'funnel':
                return renderFunnelInfographic();
            case 'radial':
                return renderRadialInfographic();
            case 'comparison':
                return renderComparisonInfographic();
            default:
                return renderMetricsInfographic();
        }
    };

    return (
        <div className="infographic-block" style={{ minHeight: height - 60 }}>
            <div className="infographic-header">
                <h4 className="infographic-title">{config.title}</h4>
                {isEditMode && (
                    <span className="element-count">{config.elements.length} elements</span>
                )}
            </div>

            {showSettings && isEditMode && (
                <div className="infographic-settings">
                    <div className="infographic-setting-group">
                        <label>Title</label>
                        <input
                            type="text"
                            value={config.title}
                            onChange={(e) => updateInfographicConfig(sectionId, blockId, { ...config, title: e.target.value })}
                            className="infographic-title-input"
                            placeholder="Enter infographic title..."
                        />
                    </div>
                    <div className="infographic-setting-group">
                        <label>Layout Type</label>
                        <div className="infographic-type-options">
                            {(['metrics', 'timeline', 'process', 'funnel', 'radial', 'comparison'] as InfographicType[]).map(type => (
                                <button
                                    key={type}
                                    className={`infographic-type-btn ${config.type === type ? 'active' : ''}`}
                                    onClick={() => updateInfographicConfig(sectionId, blockId, { ...config, type })}
                                >
                                    {type.charAt(0).toUpperCase() + type.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Element List Editor */}
                    <div className="infographic-setting-group">
                        <div className="element-list-header">
                            <label>Elements ({config.elements.length})</label>
                            <button onClick={addElement} className="element-add-inline-btn">
                                <Plus size={14} />
                                Add
                            </button>
                        </div>
                        <div className="element-list">
                            {config.elements.map((element, index) => (
                                <div key={element.id} className="element-list-item">
                                    <div className="element-item-header">
                                        <span className="element-item-number">{index + 1}</span>
                                        <div
                                            className="element-item-color"
                                            style={{ backgroundColor: element.color }}
                                        />
                                        <span className="element-item-label">{element.label}</span>
                                        <button
                                            className="element-remove-inline-btn"
                                            onClick={() => removeElement(element.id)}
                                            disabled={config.elements.length <= 1}
                                            title="Remove element"
                                        >
                                            <Trash2 size={12} />
                                        </button>
                                    </div>
                                    <div className="element-item-fields">
                                        <input
                                            type="text"
                                            value={element.label}
                                            onChange={(e) => handleElementChange(element.id, { label: e.target.value })}
                                            className="element-field-input"
                                            placeholder="Label"
                                        />
                                        <input
                                            type="text"
                                            value={element.value}
                                            onChange={(e) => handleElementChange(element.id, { value: e.target.value })}
                                            className="element-field-input element-field-value"
                                            placeholder="Value"
                                        />
                                        <select
                                            value={element.icon}
                                            onChange={(e) => handleElementChange(element.id, { icon: e.target.value })}
                                            className="element-field-select"
                                        >
                                            {iconOptions.map(icon => (
                                                <option key={icon} value={icon}>{icon}</option>
                                            ))}
                                        </select>
                                        <div className="element-color-picker">
                                            <input
                                                type="color"
                                                value={element.color}
                                                onChange={(e) => handleElementChange(element.id, { color: e.target.value })}
                                                className="color-picker-input"
                                                title="Choose color"
                                            />
                                            <span className="color-picker-label">{element.color}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            <div className="infographic-content" onClick={() => setEditingElement(null)}>
                {renderInfographic()}
            </div>

            {isEditMode && !showSettings && (
                <div className="infographic-actions">
                    <button onClick={addElement} className="infographic-add-btn">
                        <Plus size={16} />
                        <span>Add Element</span>
                    </button>
                </div>
            )}
        </div>
    );
}
