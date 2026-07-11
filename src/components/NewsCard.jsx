import React from "react";

export default function NewsCard({ article }) {
  return (
    <div className="border border-gray-200 rounded-md overflow-hidden bg-white mb-6">
      {/* Top Author Row */}
      <div className="bg-gray-50 px-4 py-3 flex justify-between items-center border-b border-gray-100">
        <div className="flex items-center gap-3">
          <img
            src={article.authorImg}
            alt={article.author}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <h5 className="text-sm font-bold text-gray-800">
              {article.author}
            </h5>
            <p className="text-xs text-gray-400">{article.date}</p>
          </div>
        </div>
        <div className="flex gap-2 text-gray-500 cursor-pointer">
          <span>🔖</span>
          <span>🔗</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-3">
        <h3 className="font-bold text-xl text-gray-800 leading-tight">
          {article.title}
        </h3>
        <img
          src={article.thumbnail}
          alt="Article Thumbnail"
          className="w-full h-72 object-cover rounded"
        />
        <p className="text-xs text-gray-400 font-medium">{article.metadata}</p>
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
          {article.excerpt}
        </p>
        <button className="text-orange-500 font-bold text-sm hover:underline">
          Read More
        </button>

        <hr className="border-gray-100 my-2" />

        {/* Footer Metrics */}
        <div className="flex justify-between items-center pt-2">
          <div className="flex items-center gap-1 text-orange-400 text-sm font-bold">
            {"★".repeat(Math.floor(article.rating))}
            <span className="text-gray-600 font-semibold ml-1">
              {article.rating}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-500">
            <span>👁️</span> {article.views}
          </div>
        </div>
      </div>
    </div>
  );
}
