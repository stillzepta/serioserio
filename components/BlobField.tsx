export default function BlobField({ variant = "hero" }: { variant?: "hero" | "section" }) {
  if (variant === "section") {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10" aria-hidden="true">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-signal/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-teal/10 rounded-full blur-3xl" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10" aria-hidden="true">
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-signal/15 rounded-full blur-3xl" />
      <div className="absolute top-40 right-0 w-80 h-80 bg-teal/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 left-10 w-72 h-72 bg-blush/10 rounded-full blur-3xl" />
    </div>
  );
}
