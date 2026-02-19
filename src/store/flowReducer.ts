import type { FlowAction, FlowEdgeData, FlowState } from '../types/flow';


export const initialFlowState: FlowState = {
    nodes: [],
    edges: [],
    selectedNode: null,
    selectedEdge: null
};

export function flowReducer(state: FlowState, action: FlowAction): FlowState {
    switch (action.type) {
        case 'ADD_NODE':
            return {
                ...state,
                nodes: [...state.nodes, action.payload]
            };

        case 'DELETE_NODE': {
            const nodeId = action.payload;
            return {
                ...state,
                nodes: state.nodes.filter(node => node.id !== nodeId),
                edges: state.edges.filter(
                    edge => edge.source !== nodeId && edge.target !== nodeId
                ),
                selectedNode: state.selectedNode === nodeId ? null : state.selectedNode
            };
        }

        case 'UPDATE_NODE': {
            const { id, data } = action.payload;
            return {
                ...state,
                nodes: state.nodes.map(node =>
                    node.id === id
                        ? { ...node, data: { ...node.data, ...data } }
                        : node
                )
            };
        }

        case 'UPDATE_NODE_POSITION': {
            const { id, position } = action.payload;
            return {
                ...state,
                nodes: state.nodes.map(node =>
                    node.id === id ? { ...node, position } : node
                )
            };
        }

        case 'ADD_EDGE':
            return {
                ...state,
                edges: [...state.edges, action.payload]
            };

        case 'DELETE_EDGE':
            return {
                ...state,
                edges: state.edges.filter(edge => edge.id !== action.payload),
                selectedEdge: state.selectedEdge === action.payload ? null : state.selectedEdge
            };

        case 'UPDATE_EDGE': {
            const { id, data } = action.payload;
            return {
                ...state,
                edges: state.edges.map(edge =>
                    edge.id === id
                        ? {
                            ...edge,
                            data: {
                                ...edge.data,
                                ...data,
                                relationType: data.relationType ?? edge.data?.relationType
                            } as FlowEdgeData
                        }
                        : edge
                )
            };
        }

        case 'SET_NODES':
            return {
                ...state,
                nodes: action.payload
            };

        case 'SET_EDGES':
            return {
                ...state,
                edges: action.payload
            };

        case 'SELECT_NODE':
            return {
                ...state,
                selectedNode: action.payload,
                selectedEdge: null
            };

        case 'SELECT_EDGE':
            return {
                ...state,
                selectedEdge: action.payload,
                selectedNode: null
            };

        case 'LOAD_FLOW':
            return {
                ...state,
                nodes: action.payload.nodes,
                edges: action.payload.edges,
                selectedNode: null,
                selectedEdge: null
            };

        case 'CLEAR_FLOW':
            return initialFlowState;

        default:
            return state;
    }
}