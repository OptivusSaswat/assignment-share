// databaseNode.js
// Database node with Postgres connection and table name fields

import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode, NodeTextField } from '../components/base';

export const DatabaseNode = ({ id, data }) => {
  const [postgres, setPostgres] = useState(data?.postgres || '');
  const [tableName, setTableName] = useState(data?.tableName || '');

  const handlePostgresChange = (e) => {
    setPostgres(e.target.value);
  };

  const handleTableNameChange = (e) => {
    setTableName(e.target.value);
  };

  const nodeHandles = (
    <>
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-query`}
      />
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-result`}
      />
    </>
  );

  return (
    <BaseNode nodeHeader="Database" className="bg-red-50 border-red-400" handles={nodeHandles}>
      <div className="flex flex-col gap-3">
        <NodeTextField 
        label="Postgres" 
        value={postgres} 
        onChange={handlePostgresChange} 
        placeholder="connection string"
        />
        <NodeTextField
          label="Table Name"
          value={tableName}
          onChange={handleTableNameChange}
          placeholder="i.e. EMPLOYEE"
        />
      </div>
    </BaseNode>
  );
};
