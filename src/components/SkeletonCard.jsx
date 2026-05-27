import React from "react";

const SkeletonCard = () => {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-700 bg-slate-800 p-5">
      <div className="mb-4 flex items-center gap-3">
        <div className="h-12 w-12 rounded-full bg-slate-700"></div>

        <div className="space-y-2">
          <div className="h-4 w-24 rounded bg-slate-700"></div>
          <div className="h-3 w-16 rounded bg-slate-700"></div>
        </div>

        <div className="mb-3 h-6 w-3/4 rounded bg-slate-700"></div>

        <div className="space-y-2">
          <div className="h-4 rounded bg-slate-700"></div>
          <div className="h-4 rounded bg-slate-700"></div>
          <div className="h-4 w-5/6 rounded bg-slate-700"></div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
