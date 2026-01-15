// filterNode.js
// Filter node with custom filter condition field

import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode, NodeTextField } from '../components/base';

export const FilterNode = ({ id, data }) => {
  const [customFilter, setCustomFilter] = useState(data?.customFilter || '');

  const handleFilterChange = (e) => {
    setCustomFilter(e.target.value);
  };

  const nodeHandles = (
    <>
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-data`}
      />
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-filtered`}
      />
    </>
  );

  return (
    <BaseNode nodeHeader="Filter" className="bg-pink-50 border-pink-500" handles={nodeHandles}>
      <NodeTextField
        label="Custom Filter"
        value={customFilter}
        onChange={handleFilterChange}
        placeholder="your condition here"
      />
    </BaseNode>
  );
};
