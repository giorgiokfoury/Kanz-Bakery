import { useState } from "react";
import { X } from "lucide-react";
import StarRating from "./StarRating";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { submitRating } from "@/lib/api";
import { toast } from "sonner";

interface RatingModalProps {
  isOpen: boolean;
  onClose: () => void;
  menuItemId: number;
  menuItemName: string;
}

export default function RatingModal({
  isOpen,
  onClose,
  menuItemId,
  menuItemName,
}: RatingModalProps) {
  const [rating, setRating] = useState(5);
  const [customerName, setCustomerName] = useState("");
  const [comment, setComment] = useState("");

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: submitRating,
    onSuccess: () => {
      toast.success("Thank you for your rating!");
      queryClient.invalidateQueries({ queryKey: ["menu"] });
      queryClient.invalidateQueries({ queryKey: ["menuItem", menuItemId] });
      onClose();
      // Reset form
      setRating(5);
      setCustomerName("");
      setComment("");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to submit rating");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({
      menuItemId,
      rating,
      comment: comment.trim() || undefined,
      customerName: customerName.trim() || undefined,
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Rate {menuItemName}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Star Rating */}
          <div className="flex flex-col items-center gap-3 py-4">
            <p className="text-sm text-muted-foreground">How would you rate this item?</p>
            <StarRating
              rating={rating}
              size="lg"
              interactive
              onRatingChange={setRating}
            />
          </div>

          {/* Name (Optional) */}
          <div>
            <label htmlFor="customerName" className="block text-sm font-medium text-foreground mb-2">
              Your Name <span className="text-muted-foreground">(optional)</span>
            </label>
            <input
              id="customerName"
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Anonymous"
              className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
              data-testid="input-customer-name"
            />
          </div>

          {/* Comment (Optional) */}
          <div>
            <label htmlFor="comment" className="block text-sm font-medium text-foreground mb-2">
              Comment <span className="text-muted-foreground">(optional)</span>
            </label>
            <textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your thoughts..."
              rows={4}
              className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow resize-none"
              data-testid="input-comment"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 border-2 border-border rounded-lg font-ui font-medium hover:bg-secondary transition-colors"
              data-testid="button-cancel-rating"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={mutation.isPending}
              className="flex-1 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg font-ui font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="button-submit-rating"
            >
              {mutation.isPending ? "Submitting..." : "Submit Rating"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
