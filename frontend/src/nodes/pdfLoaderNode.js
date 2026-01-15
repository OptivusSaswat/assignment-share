// pdfLoaderNode.js
// PDF Loader node with file selection dropdown and input field

import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode, NodeSelectField, NodeTextField } from '../components/base';

export const TransformNode = ({ id, data }) => {
  const [pdfSource, setPdfSource] = useState(data?.pdfSource || 'file');
  const [pdfPath, setPdfPath] = useState(data?.pdfPath || '');

  const handlePdfSourceChange = (e) => {
    setPdfSource(e.target.value);
  };

  const handlePdfPathChange = (e) => {
    setPdfPath(e.target.value);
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
    <BaseNode nodeHeader="PDF Loader" className="bg-purple-50 border-purple-500" handles={nodeHandles}>
      <div className="flex flex-col gap-3">
        <NodeSelectField
          label="Chose a pdf"
          value={pdfSource}
          onChange={handlePdfSourceChange}
          options={[{ value: 'file', label: 'upload from pc' }]}
        />
        <NodeTextField
          label="Path"
          value={pdfPath}
          onChange={handlePdfPathChange}
          placeholder="upload from pc"
        />
      </div>
    </BaseNode>
  );
};
