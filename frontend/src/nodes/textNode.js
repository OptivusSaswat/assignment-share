// textNode.js

import { useState, useMemo, useEffect } from 'react';
import { Handle, Position, useUpdateNodeInternals } from 'reactflow';
import { BaseNode, NodeTextAreaField } from '../components/base';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '');
  const updateNodeInternals = useUpdateNodeInternals();

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  const variables = useMemo(() => {

    const regex = /\{\{(\s*[a-zA-Z_$][a-zA-Z0-9_$]*\s*)\}\}/g; // this is basically a regex expression to detect {{variable name pattern}}
    const matches = [];
    let match;

    while ((match = regex.exec(currText)) !== null) {

      // So how I am doing is that, first I am trimming down all the white spaces in the text and having a lookup as to detect the required
      const variableName = match[1].trim();
      if (!matches.includes(variableName)) {
        matches.push(variableName);
      }
    }

    return matches;
  }, [currText]);


  
  useEffect(() => {
    updateNodeInternals(id);
  }, [id, variables, updateNodeInternals]);



  const nodeHandles = (
    <>
      {/* // Here I have implemented dynamic target handles for each variable */}
      {variables.map((variable, index) => (
        <Handle
          key={`${id}-${variable}`}
          type="target"
          position={Position.Left}
          id={`${id}-${variable}`}
          style={{ top: `${((index + 1) * 100) / (variables.length + 1)}%` }}
        />
      ))}

      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
      />
    </>
  );

  return (
    <BaseNode nodeHeader="Text" handles={nodeHandles}>
      <NodeTextAreaField
        label="Text"
        value={currText}
        onChange={handleTextChange}
        placeholder='type "{{" to utilize variables'
      />
    </BaseNode>
  );
}
