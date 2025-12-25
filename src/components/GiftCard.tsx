
import React from 'react';
import { GiftItem } from '../types';

interface GiftCardProps {
  gift: GiftItem;
}

const GiftCard: React.FC<GiftCardProps> = ({ gift }) => {
  return (
    <div className="group relative bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-red-100 transition-all duration-500 flex flex-col h-full">
      <div className="mb-6 flex items-start justify-between">
        <div className="p-4 bg-red-50 rounded-xl text-red-600 group-hover:scale-110 transition-transform duration-500">
          {gift.icon}
        </div>
        {gift.tag && (
          <span className="text-[10px] font-bold tracking-widest text-red-500 bg-red-50 px-3 py-1 rounded-full uppercase">
            {gift.tag}
          </span>
        )}
      </div>
      
      <h3 className="text-xl font-bold text-gray-900 mb-4 leading-tight">
        {gift.title}
      </h3>
      
      <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
        {gift.description}
      </p>
      
      {gift.code && (
        <div className="mt-auto pt-6 border-t border-gray-50">
          <div className="bg-gray-50 p-4 rounded-xl border border-dashed border-gray-200">
            <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1 tracking-wider">Código de Activación</span>
            <span className="text-lg font-mono font-bold text-red-600 tracking-wider">{gift.code}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default GiftCard;
