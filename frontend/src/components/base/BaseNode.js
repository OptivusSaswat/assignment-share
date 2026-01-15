// BaseNode.js

export const BaseNode = ({ children, className = '', nodeHeader, handles }) => {

  const baseClasses = 'min-w-[280px] w-auto bg-white border border-gray-300 rounded-lg shadow-sm relative';

  // This is incase in future a developer wants add some custome classes to the node
  const combinedClasses = `${baseClasses} ${className}`.trim();

  return (
    <div className={combinedClasses}>

      {nodeHeader && (
        <div className="bg-gray-50 border-b border-gray-200 px-4 py-2 rounded-t-lg">
          <span className="text-sm font-semibold text-gray-700">{nodeHeader}</span>
        </div>
      )}


      <div className="p-4">
        {children}
      </div>

      {/* u pass in the handles and they will be taken care of here  */}
      {handles}
    </div>
  );
};
