"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Star, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { useEscapeDialog } from "@/lib/useEscapeDialog";
import type { ProductReview } from "@/types/product";

interface ProductReviewsProps {
  rating: number;
  reviewCount: number;
  initialReviews: ProductReview[];
  productName: string;
}

export function ProductReviews({
  rating,
  reviewCount,
  initialReviews,
  productName,
}: ProductReviewsProps) {
  const [reviews, setReviews] = useState<ProductReview[]>(initialReviews);
  const [showAll, setShowAll] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [author, setAuthor] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [error, setError] = useState<string | null>(null);
  useEscapeDialog(modalOpen, () => setModalOpen(false));

  const totalReviews = reviews.length;
  const displayCount = totalReviews > 0 ? totalReviews : reviewCount;
  const displayRating =
    totalReviews > 0
      ? Number(
          (
            reviews.reduce((sum, item) => sum + item.rating, 0) / totalReviews
          ).toFixed(1)
        )
      : rating;

  const ratingBreakdown = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((item) => item.rating === stars).length;
    const percent =
      totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
    return { stars, percent };
  });

  const visibleReviews = showAll ? reviews : reviews.slice(0, 2);

  const handleSubmitReview = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !title.trim() || !body.trim()) {
      setError("Please fill in your name, headline, and review.");
      return;
    }

    const created: ProductReview = {
      id: `rev-${Date.now()}`,
      productId: "custom",
      author: author.trim(),
      initial: author.trim().charAt(0).toUpperCase(),
      rating: newRating,
      title: `“${title.trim()}”`,
      body: body.trim(),
      dateLabel: "Just now",
      variantLabel: "Demo review · Session preview",
    };

    setReviews((prev) => [created, ...prev]);
    setAuthor("");
    setTitle("");
    setBody("");
    setNewRating(5);
    setError(null);
    setModalOpen(false);
  };

  return (
    <>
      <Section id="reviews">
        <SectionHeader
          title={
            <>
              What customers <span className="italic">say</span>
            </>
          }
          action={
            <Button
              variant="outline"
              showIcon={false}
              onClick={() => setModalOpen(true)}
            >
              Write a review
            </Button>
          }
          className="mb-10"
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex flex-col gap-5 rounded-[28px] bg-surface p-8 lg:col-span-4 lg:self-start">
            <p className="font-serif text-[88px] leading-none tracking-[-3.36px] text-primary md:text-[112px]">
              {displayRating.toFixed(1)}
            </p>

            <div className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="size-5 fill-primary text-primary"
                />
              ))}
            </div>

            <p className="text-[14px] leading-[1.5] text-secondary">
              Based on {displayCount}{" "}
              {displayCount === 1 ? "sample review" : "sample reviews"} · Fictional demo content
            </p>

            <div className="flex flex-col gap-3 pt-1">
              {ratingBreakdown.map((row) => (
                <div key={row.stars} className="flex items-center gap-3">
                  <span className="w-8 shrink-0 text-[13px] font-medium leading-[1.2] text-primary">
                    {row.stars} ★
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-[4px] bg-muted">
                    <div
                      className="h-full rounded-[4px] bg-inverse"
                      style={{ width: `${row.percent}%` }}
                    />
                  </div>
                  <span className="w-9 shrink-0 text-right text-[13px] font-medium leading-[1.2] text-secondary">
                    {row.percent}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-8">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {visibleReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between gap-4 rounded-[28px] bg-surface p-8"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5" aria-hidden="true">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="size-[14px] fill-primary text-primary"
                        />
                      ))}
                    </div>
                    <span className="text-[14px] leading-[1.5] text-secondary">
                      {review.dateLabel}
                    </span>
                  </div>

                  <h3 className="text-[24px] font-semibold leading-[1.3] tracking-[-0.24px] text-primary">
                    {review.title}
                  </h3>

                  <p className="text-[16px] leading-[1.5] text-secondary">
                    {review.body}
                  </p>

                  {review.photos && review.photos.length > 0 && (
                    <div className="flex items-center gap-2">
                      {review.photos.map((photo, idx) => (
                        <div
                          key={idx}
                          className="relative size-[72px] overflow-hidden rounded-[14px] bg-muted"
                        >
                          <Image
                            src={photo}
                            alt={`Customer photo ${idx + 1} for ${productName}`}
                            fill
                            sizes="72px"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-clay text-[15px] font-medium text-primary">
                    {review.initial}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[15px] font-medium leading-[1.2] text-primary">
                      {review.author}
                    </span>
                    <span className="text-[14px] leading-[1.5] text-secondary">
                      {review.variantLabel}
                    </span>
                  </div>
                </div>
              </article>
              ))}
            </div>

            {reviews.length > 2 && (
              <div className="flex justify-start pt-1">
                <Button
                  variant="outline"
                  showIcon={false}
                  onClick={() => setShowAll((prev) => !prev)}
                  className="px-5 py-2.5 text-[14px]"
                >
                  {showAll
                    ? "Show fewer reviews"
                    : `Show all ${reviews.length} reviews`}
                </Button>
              </div>
            )}
          </div>
        </div>
      </Section>

      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs dark:bg-black/70"
            />
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              role="dialog"
              aria-modal="true"
              aria-label="Write a review"
              className="relative z-10 w-full max-w-[500px] rounded-[28px] bg-surface p-7 shadow-xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-serif text-[32px] leading-[1.1] text-primary">
                  Write a review
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close review form"
                  className="flex size-10 items-center justify-center rounded-full bg-canvas text-primary cursor-pointer"
                >
                  <X className="size-5" />
                </button>
              </div>

              <form onSubmit={handleSubmitReview} className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="cursor-pointer"
                    >
                      <Star
                        className={`size-6 ${
                          star <= newRating
                            ? "fill-primary text-primary"
                            : "text-border"
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Your name (e.g., Sofia M.)"
                  className="rounded-[14px] bg-canvas px-4 py-3 text-[15px] text-primary placeholder:text-secondary focus:outline-none"
                />

                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Review headline"
                  className="rounded-[14px] bg-canvas px-4 py-3 text-[15px] text-primary placeholder:text-secondary focus:outline-none"
                />

                <textarea
                  rows={3}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Share your thoughts on fit, feel, and craft…"
                  className="rounded-[14px] bg-canvas px-4 py-3 text-[15px] text-primary placeholder:text-secondary focus:outline-none"
                />

                {error && <p className="text-[14px] text-sale">{error}</p>}

                <p className="text-[13px] leading-[1.4] text-secondary">
                  Fictional demo preview — reviews stay in this session only.
                </p>

                <Button type="submit" variant="primary" showIcon={false}>
                  Submit review
                </Button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
