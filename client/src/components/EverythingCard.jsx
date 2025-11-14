import React from 'react';

function EverythingCard({ title, description, imgUrl, publishedAt, author, source, url }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 duration-300 overflow-hidden flex flex-col">
      <img
        className="w-full h-48 object-cover"
        src={imgUrl || 'https://via.placeholder.com/400x200'}
        alt={title}
      />
      <div className="p-4 flex flex-col justify-between flex-1">
        <h2 className="font-bold text-lg text-gray-900 dark:text-white mb-2">{title}</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">{description}</p>
        <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
          <a href={url} target="_blank" rel="noopener noreferrer" className="underline">{source}</a>
          <span>{new Date(publishedAt).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
}

export default EverythingCard;
