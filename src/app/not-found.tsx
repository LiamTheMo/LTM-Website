import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-24">
      <h1 className="text-6xl font-extrabold tracking-tight">Nothing here.</h1>
      <Link href="/" className="mt-6 inline-flex min-h-11 items-center text-lg font-bold text-accent underline underline-offset-4">
        See what I&rsquo;ve built
      </Link>
    </div>
  );
}
