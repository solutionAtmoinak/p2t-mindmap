import React from 'react';
import {
    Background,
    Controls,
    MiniMap,
    Panel,
    ReactFlow
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import type { FlowNode, FlowEdge } from '../types/flow';
import { CustomNode } from './CustomNode';
import { CustomEdge } from './CustomEdge';
import { useLocation } from 'react-router-dom';

interface FlowCanvasProps {
    nodes: FlowNode[];
    edges: FlowEdge[];
    onNodesChange: (changes: any) => void;
    onEdgesChange: (changes: any) => void;
    onConnect: (connection: any) => void;
    onNodeClick: (event: React.MouseEvent, node: FlowNode) => void;
    onEdgeClick: (event: React.MouseEvent, edge: FlowEdge) => void;
    onPaneClick: () => void;
    onNodeDoubleClick: (event: React.MouseEvent, node: FlowNode) => void;
    onEdgeDoubleClick: (event: React.MouseEvent, edge: FlowEdge) => void;
}

const nodeTypes = {
    default: CustomNode,
    custom: CustomNode
};

const edgeTypes = {
    default: CustomEdge
};

export const FlowCanvas: React.FC<FlowCanvasProps> = ({
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onNodeClick,
    onEdgeClick,
    onPaneClick,
    onNodeDoubleClick,
    onEdgeDoubleClick
}) => {
    const location = useLocation()

    return (
        <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onEdgeClick={onEdgeClick}
            onPaneClick={onPaneClick}
            onNodeDoubleClick={onNodeDoubleClick}
            onEdgeDoubleClick={onEdgeDoubleClick}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            fitView
            fitViewOptions={{ padding: 0.2, includeHiddenNodes: false }}
            attributionPosition="bottom-right"
        >
            <Background />
            <Controls />
            <MiniMap
                nodeColor={(node) => {
                    if (node.data.type === 'root') return '#28a745';
                    return '#007bff';
                }}
            />

            {location.pathname?.includes('play') && (
                <Panel position="top-center">
                    <div style={styles.hint}>
                        💡 Double-click nodes/edges to edit • Drag to connect • Click to select
                    </div>
                </Panel>
            )}
        </ReactFlow>
    );
};

const styles = {
    hint: {
        background: 'white',
        padding: '8px 16px',
        borderRadius: '6px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        fontSize: '12px',
        color: '#666',
        textAlign: 'center' as const
    }
};