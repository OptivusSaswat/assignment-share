// outputNode.js
import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode, NodeFieldGroup } from '../components/base';
import { NODE_TYPE_OPTIONS } from '../constants/nodeConstants';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };

  const nodeHandles = (
    <Handle
      type="target"
      position={Position.Left}
      id={`${id}-value`}
      
    />
  );

  return (
    <BaseNode nodeHeader="Output" handles={nodeHandles}>
      <NodeFieldGroup
        nameValue={currName}
        onNameChange={handleNameChange}
        typeValue={outputType}
        onTypeChange={handleTypeChange}
        typeOptions={NODE_TYPE_OPTIONS.OUTPUT}
      />
    </BaseNode>
  );
}
