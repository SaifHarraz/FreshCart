export default function Loading() {
  return <div className="mx-auto max-w-screen-2xl animate-pulse px-4 py-8"><div className="h-9 w-60 rounded bg-gray-200"/><div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{Array.from({ length: 8 }, (_, index) => <div key={index} className="h-64 rounded-2xl border border-gray-100 bg-gray-100"/>)}</div></div>;
}
