// emailNode.js
// Email node with read from and oauth token fields

import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode, NodeTextField } from '../components/base';

export const ValidatorNode = ({ id, data }) => {
  const [email, setEmail] = useState(data?.email || '');
  const [oauthToken, setOauthToken] = useState(data?.oauthToken || '');

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handleOauthTokenChange = (e) => {
    setOauthToken(e.target.value);
  };

  const nodeHandles = (
    <>
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-input`}
      />
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
      />
    </>
  );

  return (
    <BaseNode nodeHeader="Email" className="bg-yellow-50 border-yellow-500" handles={nodeHandles}>
      <div className="flex flex-col gap-3">
        <NodeTextField
          label="Read from"
          value={email}
          onChange={handleEmailChange}
          placeholder="your email"
        />
        <NodeTextField
          label="OAuth Token"
          value={oauthToken}
          onChange={handleOauthTokenChange}
          placeholder="your oauth token here"
        />
      </div>
    </BaseNode>
  );
};
