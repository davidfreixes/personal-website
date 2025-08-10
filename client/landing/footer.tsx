export default function Footer() {
  return (
    <footer className="mt-20 py-8 border-t border-slate-200 bg-white/50 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-slate-600">
          © 2024 Antoni Galí Gimeno. Crafted with passion and precision.
        </p>
        <div className="mt-4 flex justify-center space-x-6 text-sm text-slate-500">
          <a href="#" className="hover:text-slate-700 transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-slate-700 transition-colors">
            Terms of Service
          </a>
          <a href="#" className="hover:text-slate-700 transition-colors">
            Sitemap
          </a>
        </div>
      </div>
    </footer>
  );
}
