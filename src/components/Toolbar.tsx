import React from 'react';
import type { FlowState } from '../types/flow';

interface ToolbarProps {
    state: FlowState;
    onAddNode: (parentId?: string) => void;
    onDeleteNode: (nodeId: string) => void;
    onDeleteEdge: (edgeId: string) => void;
    onSaveFlow: () => void;
    onLoadFlow: () => void;
    onClearFlow: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
    state,
    onAddNode,
    onDeleteNode,
    onDeleteEdge,
    onSaveFlow,
    onLoadFlow,
    onClearFlow
}) => {
    return (
        <div style={styles.toolbar}>
            <div style={styles.section}>
                <h3 style={styles.title}>Flow Editor</h3>
            </div>

            <div style={styles.section}>
                <button
                    style={styles.button}
                    onClick={() => onAddNode(state.selectedNode || undefined)}
                >
                    ➕ Add Node
                </button>

                {state.selectedNode && (
                    <button
                        style={styles.buttonDanger}
                        onClick={() => onDeleteNode(state.selectedNode!)}
                    >
                        🗑️ Delete Node
                    </button>
                )}

                {state.selectedEdge && (
                    <button
                        style={styles.buttonDanger}
                        onClick={() => onDeleteEdge(state.selectedEdge!)}
                    >
                        ✂️ Delete Edge
                    </button>
                )}
            </div>

            <div style={styles.section}>
                <button style={styles.button} onClick={onSaveFlow}>
                    💾 Save Flow
                </button>

                <button style={styles.button} onClick={onLoadFlow}>
                    📂 Load Flow
                </button>

                <button style={styles.buttonWarning} onClick={onClearFlow}>
                    🗑️ Clear All
                </button>
            </div>

            <div style={styles.info}>
                <span>Nodes: {state.nodes.length}</span>
                <span>Edges: {state.edges.length}</span>
                {state.selectedNode && <span>Selected: Node {state.selectedNode}</span>}
                {state.selectedEdge && <span>Selected: Edge {state.selectedEdge}</span>}
            </div>
        </div>
    );
};

const styles = {
    toolbar: {
        position: 'absolute' as const,
        top: 10,
        left: 10,
        zIndex: 10,
        background: 'white',
        padding: '15px',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        display: 'flex',
        flexDirection: 'column' as const,
        gap: '15px',
        minWidth: '200px'
    },
    section: {
        display: 'flex',
        flexDirection: 'column' as const,
        gap: '8px'
    },
    title: {
        margin: 0,
        fontSize: '18px',
        fontWeight: 'bold' as const,
        color: '#333'
    },
    button: {
        padding: '8px 12px',
        border: 'none',
        borderRadius: '4px',
        background: '#007bff',
        color: 'white',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '500' as const,
        transition: 'background 0.2s'
    },
    buttonDanger: {
        padding: '8px 12px',
        border: 'none',
        borderRadius: '4px',
        background: '#dc3545',
        color: 'white',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '500' as const,
        transition: 'background 0.2s'
    },
    buttonWarning: {
        padding: '8px 12px',
        border: 'none',
        borderRadius: '4px',
        background: '#ffc107',
        color: '#333',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '500' as const,
        transition: 'background 0.2s'
    },
    info: {
        display: 'flex',
        flexDirection: 'column' as const,
        gap: '4px',
        fontSize: '12px',
        color: '#666',
        paddingTop: '8px',
        borderTop: '1px solid #eee'
    }
};