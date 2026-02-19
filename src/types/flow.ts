import type { Node, Edge } from '@xyflow/react';

export type NodeType = 'root' | 'child';
export type EdgeType = 'Straight' | 'Bezier' | 'Straight-Dashed' | 'Bezier-Dashed';


export type RelationType = '1:1' | '1:n' | 'n:1' | 'n:n';

export interface FlowNodeData extends Record<string, unknown> {
    label: string;
    type: NodeType;
    description?: string;
    color: string;
    metadata?: {
        createdAt?: string;
        updatedAt?: string;
    };
}

export type FlowNode = Node<FlowNodeData>;

export interface FlowEdgeData extends Record<string, unknown> {
    relationType: RelationType;
    label?: string;
    color: string;
    type: EdgeType
}

export type FlowEdge = Edge<FlowEdgeData>;

export interface FlowSchema {
    nodes: FlowNode[];
    edges: FlowEdge[];
    metadata?: {
        name?: string;
        description?: string;
        createdAt?: string;
        updatedAt?: string;
    };
}

export interface FlowState {
    nodes: FlowNode[];
    edges: FlowEdge[];
    selectedNode: string | null;
    selectedEdge: string | null;
}

export type FlowAction =
    | { type: 'ADD_NODE'; payload: FlowNode }
    | { type: 'DELETE_NODE'; payload: string }
    | { type: 'UPDATE_NODE'; payload: { id: string; data: Partial<FlowNodeData> } }
    | { type: 'UPDATE_NODE_POSITION'; payload: { id: string; position: { x: number; y: number } } }
    | { type: 'ADD_EDGE'; payload: FlowEdge }
    | { type: 'DELETE_EDGE'; payload: string }
    | { type: 'UPDATE_EDGE'; payload: { id: string; data: Partial<FlowEdgeData> } }
    | { type: 'SET_NODES'; payload: FlowNode[] }
    | { type: 'SET_EDGES'; payload: FlowEdge[] }
    | { type: 'SELECT_NODE'; payload: string | null }
    | { type: 'SELECT_EDGE'; payload: string | null }
    | { type: 'LOAD_FLOW'; payload: FlowSchema }
    | { type: 'CLEAR_FLOW' };