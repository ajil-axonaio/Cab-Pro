import React from 'react';
import { X } from 'lucide-react';

export function RatingModal({ visible, onClose }) {
  if (!visible) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-96 max-w-sm mx-4 animate-scale-in">
        <div className="flex items-center justify-between mb-4">
          <div className="flex space-x-2">
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full">
            <X size={20} className="text-gray-400" />
          </button>
        </div>
        <div className="text-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Review rating</h3>
          <h2 className="text-xl font-bold text-gray-900 mb-1">How is your taxi management going?</h2>
        </div>
        <div className="flex justify-center space-x-4 mb-6">
          {[1,2,3,4,5].map(r => (
            <button key={r} className="w-12 h-12 rounded-full border-2 border-gray-200 hover:border-blue-500 flex items-center justify-center">
              {r <= 2 ? '😔' : r <= 4 ? '😐' : '😊'}
            </button>
          ))}
        </div>
        <div className="flex space-x-3">
          <button className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50">Skip</button>
          <button className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700">Submit</button>
        </div>
      </div>
    </div>
  );
}