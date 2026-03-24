export default function LoadingSpinner() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-stone-200 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-gray-900 border-t-transparent rounded-full animate-spin"></div>
      </div>
      <p className="mt-6 text-xs font-montserrat tracking-widest text-stone-400 uppercase">
        Loading...
      </p>
    </div>
  );
}
