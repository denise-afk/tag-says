import { NewsletterForm } from "@/components/NewsletterForm";

export function NewsletterSection() {
  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto max-w-content px-5 sm:px-8 py-16 sm:py-20 grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="font-display font-black uppercase text-3xl sm:text-4xl">
            Be first to rep it.
          </h2>
          <p className="mt-4 text-paper/70 max-w-[44ch]">
            New designs, holiday order deadlines, and deals for the list only.
            A few emails a month. Unsubscribe anytime.
          </p>
        </div>
        <div className="max-w-md w-full md:justify-self-end">
          <NewsletterForm id="newsletter-home" buttonLabel="Join the List" dark />
        </div>
      </div>
    </section>
  );
}
