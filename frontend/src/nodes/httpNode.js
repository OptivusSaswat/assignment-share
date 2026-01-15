// httpNode.js
// HTTP node with method dropdown and endpoint/payload fields

import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode, NodeTextField, NodeSelectField } from '../components/base';

export const APINode = ({ id, data }) => {
  const [httpMethod, setHttpMethod] = useState(data?.httpMethod || 'GET');
  const [apiEndpoint, setApiEndpoint] = useState(data?.apiEndpoint || '');
  const [payload, setPayload] = useState(data?.payload || '{}');

  const handleMethodChange = (e) => {
    setHttpMethod(e.target.value);
  };

  const handleEndpointChange = (e) => {
    setApiEndpoint(e.target.value);
  };

  const handlePayloadChange = (e) => {
    setPayload(e.target.value);
  };

  const nodeHandles = (
    <>
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-request`}
      />
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-response`}
      />
    </>
  );

  const requestOptions = [
    { value: 'GET', label: 'GET' },
    { value: 'POST', label: 'POST' },
    { value: 'PUT', label: 'PUT' },
    { value: 'DELETE', label: 'DELETE' }
  ]

  return (
    <BaseNode nodeHeader="HTTP Node" className="bg-green-50 border-green-500" handles={nodeHandles}>
      <div className="flex flex-col gap-3">
        <NodeSelectField label="Method" value={httpMethod} onChange={handleMethodChange} options={requestOptions}/>
        <NodeTextField
          label="Endpoint"
          value={apiEndpoint}
          onChange={handleEndpointChange}
          placeholder="/api/endpoint"
        />
        <NodeTextField
          label="Payload"
          value={payload}
          onChange={handlePayloadChange}
        />
      </div>
    </BaseNode>
  );
};
