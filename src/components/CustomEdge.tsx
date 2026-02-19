import React from 'react';
import { BaseEdge, EdgeLabelRenderer, getBezierPath, getStraightPath } from '@xyflow/react';
import type { EdgeProps, Edge } from '@xyflow/react';
import type { FlowEdgeData } from '../types/flow';

export const CustomEdge: React.FC<EdgeProps<Edge<FlowEdgeData>>> = ({
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    data,
    selected
}) => {

    const isBezier = data?.type.includes('Bezier');
    const isDashed = data?.type.includes('Dashed')

    const [edgePath, labelX, labelY] = isBezier ? getBezierPath({
        sourceX,
        sourceY,
        sourcePosition,
        targetX,
        targetY,
        targetPosition
    }) : getStraightPath({
        sourceX,
        sourceY,
        targetX,
        targetY
    })

    return (
        <>
            <BaseEdge
                id={id}
                path={edgePath}
                style={{
                    stroke: data?.color,
                    strokeWidth: selected ? 3 : 2,
                    strokeDasharray: isDashed ? '5,5' : 'none'
                }}
            />
            <EdgeLabelRenderer>
                <div
                    style={{
                        position: 'absolute',
                        transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
                        pointerEvents: 'all'
                    }}
                >
                    <div
                        style={{
                            ...styles.label,
                            color: data?.color ?? '#999',
                            ...(selected ? {
                                background: '#e3f2fd',
                                border: `2px solid ${data?.color ?? '#999'}`,
                            } : {
                                background: '#fff',
                                border: `1px solid ${data?.color ?? '#999'}`,
                            })
                        }}
                    >
                        {data?.label || data?.relationType || '1:n'}
                    </div>
                </div>
            </EdgeLabelRenderer>
        </>
    );
};

const styles = {
    label: {
        padding: '4px 8px',
        borderRadius: '4px',
        // background: 'white',
        // border: '1px solid #ddd',
        fontSize: '11px',
        fontWeight: '600' as const,
        // color: '#666',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        whiteSpace: 'nowrap' as const
    }
};