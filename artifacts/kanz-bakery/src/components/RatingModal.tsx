import { useState } from "react";
import { X, Loader2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { submitRating, type MenuItem } from "@/lib/api";
import StarRating from "./StarRating";
import { cn } from "@/lib/utils";

interface RatingModalProps {
  item: MenuItem;
  onClose: () => void;
}

export default function RatingModal({ item, onClose }: RatingModalProps) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const queryClient = useQueryClient();

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: submitRating,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu"] });
      setSubmitted(true);
      setTimeout(onClose, 2000);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    mutate({
      menuItemId: item.id,
      rating,
      comment: comment.trim() || undefined,
      customerName: name.trim() || undefined,
    });
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 z-10">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-stone-100 text-stone-400 hover:text-stone-600 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <span className="text-5xl mb-4 block">🌟</span>
            <h3 className="font-serif text-xl font-semibold text-stone-800 mb-2">
              Thank you!
            </h3>
            <p className="text-stone-500 text-sm">Your rating has been submitted.</p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                {item.imageEmoji || "🍞"}
              </div>
              <div>
                <h3 className="font-serif font-semibold text-stone-800">{item.name}</h3>
                <p className="text-sm text-amber-600">{item.category}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  Your Rating <span className="text-red-400">*</span>
                </label>
                <StarRating value={rating} onChange={setRating} size="lg" />
                {rating === 0 && (
                  <p className="text-xs text-stone-400 mt-1">Click a star to rate</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">
                  Your Name <span className="text-stone-400 font-normal">(optional)</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Anonymous"
                  maxLength={100}
                  className="w-full border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">
                  Comment <span className="text-stone-400 font-normal">(optional)</span>
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your experience..."
                  rows={3}
                  maxLength={500}
                  className="w-full border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none"
                />
              </div>

              {isError && (
                <p className="text-red-500 text-sm">
                  {error instanceof Error ? error.message : "Failed to submit rating"}
                </p>
              )}

              <button
                type="submit"
                disabled={rating === 0 || isPending}
                className={cn(
                  "w-full py-3 rounded-xl font-semibold text-sm transition-all",
                  rating > 0
                    ? "bg-amber-500 hover:bg-amber-400 text-white shadow-sm"
                    : "bg-stone-100 text-stone-400 cursor-not-allowed",
                )}
              >
                {isPending ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </span>
                ) : (
                  "Submit Rating"
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
