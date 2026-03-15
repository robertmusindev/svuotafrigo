import React from 'react';

const RecipeCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 h-full flex flex-col overflow-hidden">
      {/* Header Skeleton */}
      <div className="flex justify-between items-start mb-4">
        <div className="h-5 w-16 bg-gray-200 rounded-full animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]"></div>
        <div className="h-4 w-12 bg-gray-200 rounded-full animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]"></div>
      </div>
      
      {/* Title Skeleton */}
      <div className="h-7 w-3/4 bg-gray-200 rounded-lg mb-2 animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]"></div>
      <div className="h-7 w-1/2 bg-gray-200 rounded-lg mb-5 animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]"></div>

      {/* Time Skeleton */}
      <div className="h-4 w-20 bg-gray-200 rounded animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] mb-5"></div>

      {/* Ingredients Skeleton */}
      <div className="flex flex-wrap gap-2 mt-auto">
        <div className="h-6 w-14 bg-gray-200 rounded-md animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]"></div>
        <div className="h-6 w-16 bg-gray-200 rounded-md animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]"></div>
        <div className="h-6 w-12 bg-gray-200 rounded-md animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]"></div>
      </div>
    </div>
  );
};

export default RecipeCardSkeleton;