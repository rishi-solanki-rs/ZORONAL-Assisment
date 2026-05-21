const EmptyState = ({ message = 'No results found', subMessage = '', icon }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center px-4">
    <div className="w-16 h-16 rounded-full bg-primary/8 flex items-center justify-center mb-4">
      {icon || (
        <svg className="w-8 h-8 text-primary/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )}
    </div>
    <p className="text-gray-700 font-semibold text-base">{message}</p>
    {subMessage && <p className="text-gray-400 text-sm mt-1">{subMessage}</p>}
  </div>
);

export default EmptyState;
