type ContentLoaderProps = {
  message?: string;
  minHeightClass?: string;
  className?: string;
};

const ContentLoader = ({
  message = "Loading content...",
  minHeightClass = "min-h-[220px]",
  className = "",
}: ContentLoaderProps) => {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 ${minHeightClass} ${className}`}>
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
      <p className="text-sm text-muted-foreground">{message}</p>
    </div>
  );
};

export default ContentLoader;
