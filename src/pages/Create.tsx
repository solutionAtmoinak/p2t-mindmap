import { ReactFlowProvider } from '@xyflow/react';
import { useCallback, useReducer, useState } from 'react';
import { EdgeEditor } from '../components/EdgeEditor';
import { FlowCanvas } from '../components/FlowCanvas';
import { NodeEditor } from '../components/NodeEditor';
import { Toolbar } from '../components/Toolbar';
import { useFlowOperations } from '../hooks/useFlowOperations';
import { flowReducer, initialFlowState } from '../store/flowReducer';
import type { FlowEdge, FlowNode } from '../types/flow';

function Create() {
    const [state, dispatch] = useReducer(flowReducer, initialFlowState);
    const [nodeEditorOpen, setNodeEditorOpen] = useState(false);
    const [edgeEditorOpen, setEdgeEditorOpen] = useState(false);

    const operations = useFlowOperations({ state, dispatch });

    // Handle node click
    const handleNodeClick = useCallback(
        (_event: React.MouseEvent, node: FlowNode) => {
            operations.selectNode(node.id);
        },
        [operations]
    );

    // Handle edge click
    const handleEdgeClick = useCallback(
        (_event: React.MouseEvent, edge: FlowEdge) => {
            operations.selectEdge(edge.id);
        },
        [operations]
    );

    // Handle pane click (canvas background)
    const handlePaneClick = useCallback(() => {
        operations.clearSelection();
    }, [operations]);

    // Handle node double-click
    const handleNodeDoubleClick = useCallback(
        (_event: React.MouseEvent, node: FlowNode) => {
            operations.selectNode(node.id);
            setNodeEditorOpen(true);
        },
        [operations]
    );

    // Handle edge double-click
    const handleEdgeDoubleClick = useCallback(
        (_event: React.MouseEvent, edge: FlowEdge) => {
            operations.selectEdge(edge.id);
            setEdgeEditorOpen(true);
        },
        [operations]
    );

    // Save flow to console (will be replaced with API call)
    const handleSaveFlow = useCallback(() => {
        const flowData = operations.getFlowData();
        console.log('Saving flow:', JSON.stringify(flowData, null, 2));
        alert('Flow data logged to console! Check the browser console (F12).');
    }, [operations]);

    // Load flow (mock function for now)
    const handleLoadFlow = useCallback(() => {
        const nodes: FlowNode[] = [
            {
                id: 'loaded-root',
                position: { x: 250, y: 50 },
                data: { label: 'Loaded Root', type: 'root' as const, color: '#28a745' },
                type: 'default'
            },
            {
                id: 'loaded-1',
                position: { x: 100, y: 200 },
                data: { label: 'Loaded Node 1', type: 'child' as const, color: '#007bff' },
                type: 'default'
            },
            {
                id: 'loaded-2',
                position: { x: 400, y: 200 },
                data: { label: 'Loaded Node 2', type: 'child' as const, color: '#007bff' },
                type: 'default'
            }
        ]

        const edges: FlowEdge[] = [
            {
                id: 'e-loaded-root-loaded-1',
                source: 'loaded-root',
                target: 'loaded-1',
                data: { relationType: '1:1' as const, label: '1:1', type: 'Bezier', color: '#999' },
            },
            {
                id: 'e-loaded-root-loaded-2',
                source: 'loaded-root',
                target: 'loaded-2',
                data: { relationType: '1:1' as const, label: '1:1', type: 'Straight', color: '#999' },
            }
        ]

        const mockFlowData = {
            nodes,
            edges
        };

        operations.loadFlow(mockFlowData);
        alert('Mock flow data loaded!');
    }, [operations]);

    // Get selected node and edge for editors
    const selectedNode = state.nodes.find(n => n.id === state.selectedNode) || null;
    const selectedEdge = state.edges.find(e => e.id === state.selectedEdge) || null;

    return (
        <ReactFlowProvider>
            <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
                <Toolbar
                    state={state}
                    onAddNode={operations.addNode}
                    onDeleteNode={operations.deleteNode}
                    onDeleteEdge={operations.deleteEdge}
                    onSaveFlow={handleSaveFlow}
                    onLoadFlow={handleLoadFlow}
                    onClearFlow={operations.clearFlow}
                />

                <FlowCanvas
                    nodes={state.nodes}
                    edges={state.edges}
                    onNodesChange={operations.onNodesChange}
                    onEdgesChange={operations.onEdgesChange}
                    onConnect={operations.onConnect}
                    onNodeClick={handleNodeClick}
                    onEdgeClick={handleEdgeClick}
                    onPaneClick={handlePaneClick}
                    onNodeDoubleClick={handleNodeDoubleClick}
                    onEdgeDoubleClick={handleEdgeDoubleClick}
                />

                {nodeEditorOpen && (
                    <NodeEditor
                        node={selectedNode}
                        onUpdate={operations.updateNode}
                        onClose={() => setNodeEditorOpen(false)}
                    />
                )}

                {edgeEditorOpen && (
                    <EdgeEditor
                        edge={selectedEdge}
                        onUpdate={operations.updateEdge}
                        onClose={() => setEdgeEditorOpen(false)}
                    />
                )}
            </div>
        </ReactFlowProvider>
    );
}

export default Create;
