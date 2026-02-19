import { ReactFlowProvider } from "@xyflow/react";
import { useEffect, useReducer } from "react";
import { useLocation } from "react-router-dom";
import { FlowCanvas } from "../components/FlowCanvas";
import { useFlowOperations } from "../hooks/useFlowOperations";
import { flowReducer, initialFlowState } from "../store/flowReducer";
import type { FlowEdge, FlowNode } from "../types/flow";

async function fetchFlowData(packageId: string | null, mapId: string | null) {
    try {
        const response = await fetch(`${import.meta.env.VITE_APP_APIBaseUrl}/SPClientAnonymous/68`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                PackageId: packageId,
                MapId: mapId
            })
        });
        const data = await response.json();
        return data
    } catch (error) {
        console.log(error)
        console.log('Error fetching flow data, loading local data.');
    }
}

const View = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const packageId = queryParams.get('packageId');
    const mapId = queryParams.get('mapId');

    const [state, dispatch] = useReducer(flowReducer, initialFlowState);
    const operations = useFlowOperations({ state, dispatch });


    useEffect(() => {
        fetchFlowData(packageId, mapId)
            .then((data) => {
                const result = JSON.parse(data?.result)
                console.log(result)
                if (!!result) {
                    const flowData = {
                        nodes: result?.Nodes,
                        edges: result?.Edges
                    }
                    operations.loadFlow(flowData)
                } else {
                    const mockData = {
                        nodes,
                        edges
                    }
                    operations.loadFlow(mockData)
                }
            }).catch((err) => {
                const mockData = {
                    nodes,
                    edges
                }
                operations.loadFlow(mockData)
                console.log(err)
            })

    }, [packageId, mapId])


    return (
        <ReactFlowProvider>
            <div style={{ width: '95vw', height: '100vh', position: 'relative' }}>
                <FlowCanvas
                    nodes={state.nodes}
                    edges={state.edges}
                    onNodesChange={() => { }}
                    onEdgesChange={() => { }}
                    onConnect={() => { }}
                    onNodeClick={() => { }}
                    onEdgeClick={() => { }}
                    onPaneClick={() => { }}
                    onNodeDoubleClick={() => { }}
                    onEdgeDoubleClick={() => { }}
                />


            </div>
        </ReactFlowProvider>
    )
}

const nodes: FlowNode[] = [
    {
        id: 'loaded-root',
        position: { x: 250, y: 0 },
        data: { label: 'Waning', description: 'No map data found with requested id', type: 'root' as const, color: '#28a745' },
        type: 'default'
    },
    {
        id: 'loaded-1',
        position: { x: 250, y: 150 },
        data: { label: 'Invalid !!', type: 'child' as const, description: 'Please provide valid id', color: '#007bff' },
        type: 'default'
    }
]

const edges: FlowEdge[] = [
    {
        id: 'e-loaded-root-loaded-1',
        source: 'loaded-root',
        target: 'loaded-1',
        data: { relationType: '1:1' as const, label: '1:1', type: 'Bezier', color: '#999' },
    }
]

export default View