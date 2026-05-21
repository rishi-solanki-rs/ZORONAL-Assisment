const Loader = ({ size = 'md', fullPage = false }) => {
  const sizes = {
    sm: 'w-5 h-5 border-2',
    md: 'w-9 h-9 border-3',
    lg: 'w-14 h-14 border-4',
  };

  const spinner = (
    <div
      className={`${sizes[size]} border-primary/20 border-t-primary rounded-full animate-spin`}
      style={{ borderWidth: size === 'sm' ? 2 : size === 'md' ? 3 : 4 }}
    />
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white/80 z-50">
        {spinner}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12">
      {spinner}
    </div>
  );
};

export default Loader;
