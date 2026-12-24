export default function SectionHeading({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <h2 className="flex items-center gap-2 font-serif text-xl font-medium">
      <span className="h-3 w-1 rounded-full bg-accent" />
      {children}
    </h2>
  );
}
