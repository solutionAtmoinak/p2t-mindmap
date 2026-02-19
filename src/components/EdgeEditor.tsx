import React, { useEffect, useState } from 'react';
import type { EdgeType, FlowEdge, FlowEdgeData, RelationType } from '../types/flow';


interface EdgeEditorProps {
    edge: FlowEdge | null;
    onUpdate: (edgeId: string, data: FlowEdgeData) => void;
    onClose: () => void;
}

const relationTypes: { value: RelationType; label: string; description: string }[] = [
    { value: '1:1', label: '1:1 (One to One)', description: 'Each source connects to exactly one target' },
    { value: '1:n', label: '1:n (One to Many)', description: 'One source can connect to multiple targets' },
    { value: 'n:1', label: 'n:1 (Many to One)', description: 'Multiple sources connect to one target' },
    { value: 'n:n', label: 'n:m (Many to Many)', description: 'Many sources connect to many target' }
];

export const EdgeEditor: React.FC<EdgeEditorProps> = ({
    edge,
    onUpdate,
    onClose
}) => {
    const [relationType, setRelationType] = useState<RelationType>('1:n');
    const [edgeType, setEdgeType] = useState<EdgeType>('Bezier')
    const [color, setColor] = useState('#999')

    useEffect(() => {
        if (edge?.data) {
            setRelationType(edge.data.relationType);
            setEdgeType(edge.data.type)
            setColor(edge.data.color)
        }
    }, [edge]);

    if (!edge) return null;

    const handleSave = () => {
        onUpdate(
            edge.id,
            {
                color,
                relationType: relationType,
                label: relationType,
                type: edgeType
            }
        );
        onClose();
    };

    const selectedRelation = relationTypes.find(r => r.value === relationType);

    return (
        <div style={styles.overlay} onClick={onClose}>
            <div style={styles.editor} onClick={(e) => e.stopPropagation()}>
                <div style={styles.header}>
                    <h3 style={styles.title}>Edit Edge Relation</h3>
                    <button style={styles.closeButton} onClick={onClose}>
                        ✕
                    </button>
                </div>

                <div style={styles.content}>
                    <div style={styles.field}>
                        <label style={styles.label}>Edge ID</label>
                        <input
                            type="text"
                            value={edge.id}
                            disabled
                            style={{ ...styles.input, ...styles.inputDisabled }}
                        />
                    </div>

                    <div style={styles.field}>
                        <label style={styles.label}>Source → Target</label>
                        <input
                            type="text"
                            value={`${edge.source} → ${edge.target}`}
                            disabled
                            style={{ ...styles.input, ...styles.inputDisabled }}
                        />
                    </div>

                    <div style={styles.field}>
                        <label style={styles.label}>Type</label>
                        <select
                            value={edgeType}
                            onChange={(e) => setEdgeType(e.target.value as EdgeType)}
                            style={styles.select}
                        // disabled={isRoot}
                        >
                            <option value="Straight">Straight</option>
                            <option value="Bezier">Bezier</option>
                            <option value="Straight-Dashed">Straight-Dashed</option>
                            <option value="Bezier-Dashed">Bezier-Dashed</option>
                        </select>
                    </div>

                    <div style={styles.field}>
                        <label style={styles.label}>Relation Type</label>
                        <div style={styles.radioGroup}>
                            {relationTypes.map((rt) => (
                                <div key={rt.value} style={styles.radioOption}>
                                    <label style={styles.radioLabel}>
                                        <input
                                            type="radio"
                                            value={rt.value}
                                            checked={relationType === rt.value}
                                            onChange={(e) => setRelationType(e.target.value as RelationType)}
                                            style={styles.radio}
                                        />
                                        <div>
                                            <div style={styles.radioTitle}>{rt.label}</div>
                                            <div style={styles.radioDescription}>{rt.description}</div>
                                        </div>
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    {selectedRelation && (
                        <div style={styles.preview}>
                            <strong>Selected:</strong> {selectedRelation.label}
                        </div>
                    )}

                    <div style={styles.field}>
                        <label style={styles.label}>Color</label>
                        <input value={color} onChange={(e) => setColor(e.target.value)} type='color' />
                    </div>
                </div>

                <div style={styles.footer}>
                    <button style={styles.buttonSecondary} onClick={onClose}>
                        Cancel
                    </button>
                    <button style={styles.buttonPrimary} onClick={handleSave}>
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

const styles = {
    overlay: {
        position: 'fixed' as const,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000
    },
    editor: {
        background: 'white',
        borderRadius: '8px',
        width: '600px',
        maxWidth: '90vw',
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
        maxHeight: '90vh',
        overflow: 'auto'
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px',
        borderBottom: '1px solid #eee'
    },
    title: {
        margin: 0,
        fontSize: '20px',
        fontWeight: 'bold' as const,
        color: '#333'
    },
    closeButton: {
        background: 'none',
        border: 'none',
        fontSize: '24px',
        cursor: 'pointer',
        color: '#999',
        padding: '0',
        width: '30px',
        height: '30px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    content: {
        padding: '20px',
        display: 'flex',
        flexDirection: 'column' as const,
        gap: '16px'
    },
    field: {
        display: 'flex',
        flexDirection: 'column' as const,
        gap: '10px'
    },
    label: {
        fontSize: '14px',
        fontWeight: '600' as const,
        color: '#333'
    },
    input: {
        padding: '10px',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '14px',
        outline: 'none'
    },
    inputDisabled: {
        background: '#f5f5f5',
        color: '#999',
        cursor: 'not-allowed'
    },
    select: {
        padding: '10px',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '14px',
        outline: 'none',
        cursor: 'pointer'
    },
    radioGroup: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)', // 2 columns
        gap: '10px',
        gridColumn: 'span 2', // only needed if inside a parent grid form
    },
    radioOption: {
        border: '1px solid #ddd',
        borderRadius: '6px',
        padding: '12px',
        cursor: 'pointer',
        transition: 'all 0.2s'
    },
    radioLabel: {
        display: 'flex',
        gap: '12px',
        cursor: 'pointer',
        alignItems: 'flex-start'
    },
    radio: {
        marginTop: '4px',
        cursor: 'pointer'
    },
    radioTitle: {
        fontSize: '14px',
        fontWeight: '600' as const,
        color: '#333',
        marginBottom: '4px'
    },
    radioDescription: {
        fontSize: '12px',
        color: '#666'
    },
    preview: {
        padding: '12px',
        background: '#f0f8ff',
        borderRadius: '6px',
        fontSize: '14px',
        color: '#333'
    },
    footer: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '10px',
        padding: '20px',
        borderTop: '1px solid #eee'
    },
    buttonPrimary: {
        padding: '10px 20px',
        border: 'none',
        borderRadius: '4px',
        background: '#007bff',
        color: 'white',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '600' as const
    },
    buttonSecondary: {
        padding: '10px 20px',
        border: '1px solid #ddd',
        borderRadius: '4px',
        background: 'white',
        color: '#333',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '600' as const
    }
};