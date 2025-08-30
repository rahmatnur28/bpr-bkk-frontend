export default function PublicFooter() {
  return (
    <footer className="mt-16 border-t">
      <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-slate-600">
        © {new Date().getFullYear()} BPR BKK Grogol. All rights reserved.
      </div>
    </footer>
  );
}