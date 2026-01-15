// NodeFieldGroup.js

import { NodeTextField } from './NodeTextField';
import { NodeSelectField } from './NodeSelectField';

export const NodeFieldGroup = ({
  nameLabel = 'Name',
  nameValue,
  onNameChange,
  typeLabel = 'Type',
  typeValue,
  onTypeChange,
  typeOptions = [],
  className = ''
}) => {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <NodeTextField
        label={nameLabel}
        value={nameValue}
        onChange={onNameChange}
      />
      <NodeSelectField
        label={typeLabel}
        value={typeValue}
        onChange={onTypeChange}
        options={typeOptions}
      />
    </div>
  );
};


// Used by Input and Output nodes to reduce code repeat
