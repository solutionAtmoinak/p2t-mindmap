import React, { useState, useEffect } from 'react';
import type { FlowNode, NodeType } from '../types/flow';

interface NodeEditorProps {
    node: FlowNode | null;
    onUpdate: (nodeId: string, data: Partial<FlowNode['data']>) => void;
    onClose: () => void;
}

export const NodeEditor: React.FC<NodeEditorProps> = ({
    node,
    onUpdate,
    onClose
}) => {
    const [label, setLabel] = useState('');
    const [description, setDescription] = useState('');
    const [nodeType, setNodeType] = useState<NodeType>('child');
    const [color, setColor] = useState(node?.data.type === 'root' ? '#28a745' : '#007bff')

    useEffect(() => {
        if (node) {
            setLabel(node.data.label);
            setDescription(node.data.description || '');
            setNodeType(node.data.type);
            setColor(node.data.color)
        }
    }, [node]);

    if (!node) return null;

    const handleSave = () => {
        onUpdate(node.id, {
            label,
            description,
            type: nodeType,
            color
        });
        onClose();
    };

    const isRoot = node.data.type === 'root';

    return (
        <div style={styles.overlay} onClick={onClose}>
            <div style={styles.editor} onClick={(e) => e.stopPropagation()}>
                <div style={styles.header}>
                    <h3 style={styles.title}>Edit Node</h3>
                    <button style={styles.closeButton} onClick={onClose}>
                        ✕
                    </button>
                </div>

                <div style={styles.content}>
                    <div style={styles.field}>
                        <label style={styles.label}>Node ID</label>
                        <input
                            type="text"
                            value={node.id}
                            disabled
                            style={{ ...styles.input, ...styles.inputDisabled }}
                        />
                    </div>

                    <div style={styles.field}>
                        <label style={styles.label}>Label</label>
                        <input
                            type="text"
                            value={label}
                            onChange={(e) => setLabel(e.target.value)}
                            style={styles.input}
                            placeholder="Enter node label"
                        />
                    </div>

                    <div style={styles.field}>
                        <label style={styles.label}>Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            style={styles.textarea}
                            placeholder="Enter node description (optional)"
                            rows={3}
                        />
                    </div>

                    <div style={styles.field}>
                        <label style={styles.label}>Color</label>
                        <input value={color} onChange={(e) => setColor(e.target.value)} type='color' />
                    </div>

                    <div style={styles.field}>
                        <label style={styles.label}>Type</label>
                        <select
                            value={nodeType}
                            onChange={(e) => setNodeType(e.target.value as NodeType)}
                            style={styles.select}
                        // disabled={isRoot}
                        >
                            <option value="root">Root</option>
                            <option value="child">Child</option>
                        </select>
                        {isRoot && (
                            <span style={styles.hint}>Root node type cannot be changed</span>
                        )}
                    </div>

                    <div style={styles.position}>
                        <span>Position: x={Math.round(node.position.x)}, y={Math.round(node.position.y)}</span>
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

export const styles = {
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
        width: '500px',
        maxWidth: '90vw',
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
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
        gap: '6px'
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
    textarea: {
        padding: '10px',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '14px',
        outline: 'none',
        fontFamily: 'inherit',
        resize: 'vertical' as const
    },
    select: {
        padding: '10px',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '14px',
        outline: 'none',
        cursor: 'pointer'
    },
    hint: {
        fontSize: '12px',
        color: '#999',
        fontStyle: 'italic' as const
    },
    position: {
        fontSize: '12px',
        color: '#666',
        paddingTop: '8px',
        borderTop: '1px solid #eee'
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