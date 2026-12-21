import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-site grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <p className="text-7xl font-bold text-brand-600">404</p>
        <h1 className="mt-4 text-3xl font-semibold">We couldn’t find that page</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">It may have moved when we rebuilt our website. Try our brand directory or head back home.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            Go home
          </Link>
          <Link href="/brands/" className="btn-outline">
            Browse brands
          </Link>
        </div>
      </div>
    </section>
  );
}
