// submit.js

import { useState } from 'react';
import { useStore } from './store';
import api from './api/api';

const ResultModal = ({ isOpen, onClose, inNodes, ouNodes }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">

            <div
                className="absolute inset-0 bg-black/40"
                onClick={onClose}
            />


            <div className="relative bg-white border border-gray-200 rounded-lg shadow-lg w-full max-w-md mx-4">

                <div className="bg-gray-50 border-b border-gray-200 px-4 py-3">
                    <h2 className="text-sm font-semibold text-gray-700">
                        NUmber of input and outout nodes
                    </h2>
                    <p className="text-xs text-gray-500 mt-0.5">
                        Results from parsing your pipeline
                    </p>
                </div>


                <div className="p-4">
                    <div className="flex flex-col gap-3">

                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md border border-gray-200">
                            <span className="text-xs font-medium text-gray-700">Number of Input Nodes</span>
                            <span className="text-sm font-semibold text-gray-900">{inNodes}</span>
                        </div>


                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md border border-gray-200">
                            <span className="text-xs font-medium text-gray-700">Number of Output Nodes</span>
                            <span className="text-sm font-semibold text-gray-900">{ouNodes}</span>
                        </div>

{/* 
                        <div className={`flex items-center justify-between p-3 rounded-md border ${
                            result?.is_d
                                ? 'bg-green-50 border-green-200'
                                : 'bg-red-50 border-red-200'
                        }`}> */}
                            {/* <span className="text-xs font-medium text-gray-700">Is DAG(Directed Acyclic Graph)</span>
                            <span className={`text-sm font-semibold ${
                                result?.is_dag ? 'text-green-700' : 'text-red-700'
                            }`}>
                                {result?.is_dag ? 'Yes' : 'No'}
                            </span> */}
                        {/* </div> */}
                    </div>
                </div>


                <div className="flex justify-end gap-2 px-4 py-3 bg-gray-50 border-t border-gray-200 rounded-b-lg">
                    <button
                        onClick={onClose}
                        className="inline-flex items-center justify-center rounded-md text-sm font-medium h-9 px-4 py-2 bg-gray-900 text-white shadow-sm hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-950 focus:ring-offset-2 transition-colors"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export const CountButton = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [inputCounter, setInput] = useState(0)
    const [ouputCounter, setOutput] = useState(0)

    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);

    const handleCount = async () => {
       const inputNodes = nodes.filter((node) => node.type === 'customInput');
       const outputNodes = nodes.filter((node) => node.type === 'customOutput');

       setInput(inputNodes.length);
       setOutput(outputNodes.length);

       if(inputNodes.length){
        setIsModalOpen(true);
       }
    };

    return (
        <>
            <div className="flex items-center justify-center">
                <button
                    type="button"
                    onClick={handleCount}
                    disabled={isLoading}
                    className="hover:cursor-pointer inline-flex items-center justify-center rounded-md text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 h-10 px-6 py-2 shadow-sm"
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-gray-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Processing...
                        </>
                    ) : (
                        'Count'
                    )}
                </button>
            </div>

            <ResultModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                // result={result}
                inNodes={inputCounter}
                ouNodes={ouputCounter}
            />
        </>
    );
}
