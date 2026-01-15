// inputNode.js

import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode, NodeFieldGroup } from '../components/base';
import { NODE_TYPE_OPTIONS } from '../constants/nodeConstants';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  const nodeHandles = (
    <Handle
      type="source"
      position={Position.Right}
      id={`${id}-value`}
    />
  );

  return (
    <BaseNode nodeHeader="Input" handles={nodeHandles}>
      <NodeFieldGroup
        nameValue={currName}
        onNameChange={handleNameChange}
        typeValue={inputType}
        onTypeChange={handleTypeChange}
        typeOptions={NODE_TYPE_OPTIONS.INPUT}
      />
    </BaseNode>
  );
}
