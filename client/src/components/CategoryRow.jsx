import React from 'react';

const RATING_COLORS = {
  "Poor": "bg-red-100 text-red-800 border-red-200",
  "Average": "bg-yellow-100 text-yellow-800 border-yellow-200",
  "Needs Prayer": "bg-orange-100 text-orange-800 border-orange-200"
};

const CategoryRow = ({ label, data }) => {
  if (!data) return null;
  
  return (
    <div className="border-b border-black/10 py-4 flex flex-col md:flex-row md:items-center justify-between gap-2">
      <div className="flex-1">
        <h4 className="font-bold uppercase text-sm tracking-widest text-black/60">{label}</h4>
        <p className="text-lg font-medium italic">"{data.roast}"</p>
      </div>
      <div className={`px-3 py-1 rounded border text-xs font-bold uppercase ${RATING_COLORS[data.rating] || "bg-gray-100"}`}>
        {data.rating}
      </div>
    </div>
  );
};

export default CategoryRow;
