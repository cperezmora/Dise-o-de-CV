export function FormSkeleton() {
  return (
    <div className="space-y-4 animate-pulse p-4">
      <div className="h-5 w-36 bg-muted rounded" />
      <div className="h-9 w-full bg-muted rounded-md" />
      <div className="h-9 w-full bg-muted rounded-md" />
      <div className="grid grid-cols-2 gap-3">
        <div className="h-9 bg-muted rounded-md" />
        <div className="h-9 bg-muted rounded-md" />
      </div>
      <div className="h-5 w-28 bg-muted rounded mt-6" />
      <div className="h-24 w-full bg-muted rounded-lg" />
      <div className="h-24 w-full bg-muted rounded-lg" />
      <div className="h-5 w-24 bg-muted rounded mt-6" />
      <div className="h-24 w-full bg-muted rounded-lg" />
    </div>
  );
}

export function PreviewSkeleton() {
  return (
    <div className="flex items-center justify-center h-full p-8">
      <div className="w-full max-w-[210mm] aspect-[210/297] bg-muted rounded-lg animate-pulse" />
    </div>
  );
}
