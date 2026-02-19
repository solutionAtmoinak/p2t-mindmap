import type { Connection, EdgeChange, NodeChange } from '@xyflow/react';
import { applyEdgeChanges, applyNodeChanges } from '@xyflow/react';
import { useCallback } from 'react';
import { v4 } from 'uuid';
import type { FlowAction, FlowEdge, FlowEdgeData, FlowNode, FlowState } from '../types/flow';

interface UseFlowOperationsProps {
    state: FlowState;
    dispatch: React.Dispatch<FlowAction>;
}

export function useFlowOperations({ state, dispatch }: UseFlowOperationsProps) {
    const now = new Date().toISOString()


    const onNodesChange = useCallback(
        (changes: NodeChange[]) => {
            const updatedNodes = applyNodeChanges(changes, state.nodes) as FlowNode[];
            dispatch({ type: 'SET_NODES', payload: updatedNodes });

            changes.forEach(change => {
                if (change.type === 'position' && change.position && !change.dragging) {
                    dispatch({
                        type: 'UPDATE_NODE_POSITION',
                        payload: { id: change.id, position: change.position }
                    });
                }
            });
        },
        [state.nodes, dispatch]
    );

    const onEdgesChange = useCallback(
        (changes: EdgeChange[]) => {
            const updatedEdges = applyEdgeChanges(changes, state.edges) as FlowEdge[];
            dispatch({ type: 'SET_EDGES', payload: updatedEdges });
        },
        [state.edges, dispatch]
    );

    const onConnect = useCallback(
        (connection: Connection) => {
            if (!connection.source || !connection.target) return;

            const newEdge: FlowEdge = {
                id: `e-${connection.source}-${connection.target}`,
                source: connection.source,
                target: connection.target,
                data: {
                    relationType: '1:1',
                    label: '1:1',
                    type: 'Straight',
                    color: '#999'
                },
                type: 'default'
            };

            dispatch({ type: 'ADD_EDGE', payload: newEdge });
        },
        [dispatch]
    );

    const addNode = useCallback(
        (parentId?: string) => {
            const newNodeId = v4();
            const nodeCount = state.nodes.length;


            const newNode: FlowNode = {
                id: newNodeId,
                position: {
                    x: 100 + (nodeCount * 50) % 600,
                    y: 150 + Math.floor(nodeCount / 10) * 100
                },
                data: {
                    label: nodeCount === 0 ? 'Root Node' : `Node ${nodeCount}`,
                    type: nodeCount === 0 ? 'root' : 'child',
                    metadata: {
                        createdAt: now,
                        updatedAt: now
                    },
                    color: nodeCount === 0 ? '#28a745' : '#007bff'
                },
                type: 'default',
            };

            dispatch({ type: 'ADD_NODE', payload: newNode });

            if (parentId) {
                const newEdge: FlowEdge = {
                    id: v4(),
                    source: parentId,
                    target: newNodeId,
                    data: {
                        relationType: '1:1',
                        label: '1:1',
                        type: 'Bezier',
                        color: '#999'
                    }
                };

                dispatch({ type: 'ADD_EDGE', payload: newEdge });
            }

            return newNodeId;
        },
        [state.nodes, dispatch]
    );

    const deleteNode = useCallback(
        (nodeId: string) => {
            const node = state.nodes.find(n => n.id === nodeId);
            if (node?.data.type === 'root') {
                alert('Cannot delete the root node');
                return;
            }

            dispatch({ type: 'DELETE_NODE', payload: nodeId });
        },
        [state.nodes, dispatch]
    );

    const updateNode = useCallback(
        (nodeId: string, data: Partial<FlowNode['data']>) => {
            dispatch({
                type: 'UPDATE_NODE', payload: {
                    id: nodeId,
                    data: {
                        ...data,
                        metadata: {
                            ...data.metadata,
                            updatedAt: now
                        }
                    }
                }
            });
        },
        [dispatch]
    );

    const deleteEdge = useCallback(
        (edgeId: string) => {
            dispatch({ type: 'DELETE_EDGE', payload: edgeId });
        },
        [dispatch]
    );

    const updateEdge = useCallback(
        (edgeId: string, data: FlowEdgeData) => {
            dispatch({
                type: 'UPDATE_EDGE',
                payload: {
                    id: edgeId,
                    data: data
                }
            });
        },
        [dispatch]
    );

    const selectNode = useCallback(
        (nodeId: string | null) => {
            dispatch({ type: 'SELECT_NODE', payload: nodeId });
        },
        [dispatch]
    );

    const selectEdge = useCallback(
        (edgeId: string | null) => {
            dispatch({ type: 'SELECT_EDGE', payload: edgeId });
        },
        [dispatch]
    );

    const clearSelection = useCallback(() => {
        dispatch({ type: 'SELECT_NODE', payload: null });
        dispatch({ type: 'SELECT_EDGE', payload: null });
    }, [dispatch]);

    const getFlowData = useCallback(() => {
        return {
            nodes: state.nodes,
            edges: state.edges,
            metadata: {
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            }
        };
    }, [state.nodes, state.edges]);

    const loadFlow = useCallback(
        (flowData: { nodes: FlowNode[]; edges: FlowEdge[] }) => {
            dispatch({ type: 'LOAD_FLOW', payload: flowData });
        },
        [dispatch]
    );

    const clearFlow = useCallback(() => {
        if (confirm('Are you sure you want to clear the entire flow?')) {
            dispatch({ type: 'CLEAR_FLOW' });
        }
    }, [dispatch]);

    return {
        onNodesChange,
        onEdgesChange,
        onConnect,
        addNode,
        deleteNode,
        updateNode,
        deleteEdge,
        updateEdge,
        selectNode,
        selectEdge,
        clearSelection,
        getFlowData,
        loadFlow,
        clearFlow
    };
}