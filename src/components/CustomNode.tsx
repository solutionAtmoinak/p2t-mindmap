import type { Node, NodeProps } from '@xyflow/react';
import { Handle, Position } from '@xyflow/react';
import React from 'react';
import type { FlowNodeData } from '../types/flow';

export const CustomNode: React.FC<NodeProps<Node<FlowNodeData>>> = ({ data, selected }) => {
    const isRoot = data.type === 'root';

    return (
        <div
            style={{
                ...styles.node,
                ...(selected ? styles.nodeSelected : {}),
                ...(isRoot ? styles.nodeRoot : {}),
                border: `2px solid ${data.color}`,

            }}
        >
            <Handle
                type="target"
                position={Position.Top}
                style={styles.handle}
            />

            <div style={styles.content}>
                <div style={styles.label}>{data.label}</div>
                {data.description && (
                    <div style={styles.description}>{data.description}</div>
                )}
                {/* <div style={styles.badge}>{data.type}</div> */}
            </div>

            <Handle
                type="source"
                position={Position.Bottom}
                style={styles.handle}
            />
        </div>
    );
};

const styles = {
    node: {
        padding: '12px 16px',
        borderRadius: '8px',
        // border: '2px solid #007bff',
        background: 'white',
        minWidth: '150px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        transition: 'all 0.2s',
        textAlign: 'center' as const
    },
    nodeSelected: {
        // border: '2px solid #0056b3',
        boxShadow: '0 4px 16px rgba(0,123,255,0.3)'
    },
    nodeRoot: {
        // border: '2px solid #28a745',
        background: '#f0fff4'
    },
    content: {
        display: 'flex',
        flexDirection: 'column' as const,
        gap: '6px',
        alignItems: 'center' as const,
        justifyContent: 'center' as const
    },
    label: {
        fontSize: '14px',
        fontWeight: '600' as const,
        color: '#333',
        wordBreak: 'break-word' as const
    },
    description: {
        fontSize: '0.75rem',
        lineHeight: '1rem',
        maxWidth: '180px'
    },
    badge: {
        fontSize: '10px',
        color: '#999',
        textTransform: 'uppercase' as const,
        fontWeight: '800' as const,
        letterSpacing: '0.5px'
    },
    handle: {
        width: '10px',
        height: '10px',
        background: '#007bff',
        border: '2px solid white'
    }
};