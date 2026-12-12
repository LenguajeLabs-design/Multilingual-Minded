import { Info } from "lucide-react";
import { Button } from "./ui/button";

export function StorageNotice({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="storage-warning" role="status">
      <Info size={20} />
      <p>
        <strong>Latest changes are kept for this session only.</strong> Browser
        storage is unavailable. Leaving or reloading may lose these changes.
        Copy your ideas, plan, or reflection to keep them.
      </p>
      <Button variant="outline" onClick={onRetry}>
        Retry saving
      </Button>
    </div>
  );
}
