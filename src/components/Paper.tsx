/** One paper piece from the book, as a still. Decorative: the words beside it always say what it is. */
// eslint-disable-next-line @next/next/no-img-element -- already sized and compressed
export const Paper = ({ name, w, h, className }: { name: string; w: number; h: number; className?: string }) => <img src={`/cut/${name}.webp`} width={w} height={h} alt="" loading="lazy" decoding="async" className={className} />;
