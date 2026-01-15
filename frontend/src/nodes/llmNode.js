// llmNode.js

import { Handle, Position } from 'reactflow';
import { BaseNode } from '../components/base';

export const LLMNode = ({ id, data }) => {

  const nodeHandles = (
    <>
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-system`}
        style={{top: `${100/3}%`}}
      />
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-prompt`}
        style={{top: `${200/3}%`}}
      />
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-response`}
      />
    </>
  );

  return (
    <BaseNode nodeHeader="LLM" handles={nodeHandles}>
      <div>
        <span>This is a LLM.</span>
      </div>
    </BaseNode>
  );
}
