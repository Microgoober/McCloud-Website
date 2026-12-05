// app/games/[slug]/page.tsx
export default async function GamePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold tracking-tight">Game: {slug}</h1>
      <p className="mt-3 text-neutral-600">
        Individual game page placeholder for <code>{slug}</code>.
      </p>
    </div>
  );
}