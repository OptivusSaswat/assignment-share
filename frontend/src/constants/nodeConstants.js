// nodeConstants.js


// Here basically I have described the constants for node configurations
// In this project well we had constants either in input or output and limited choices

export const NODE_TYPE_OPTIONS = {
  INPUT: [
    { value: 'Text', label: 'Text' },
    { value: 'File', label: 'File' }
  ],
  OUTPUT: [
    { value: 'Text', label: 'Text' },
    { value: 'File', label: 'Image' }
  ],
};


// In case if we want to add more options in future we don't have to configure every other
// nmode we just have to do it here and it will be reflected in all the nodes in use