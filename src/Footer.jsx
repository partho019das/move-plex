export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-gray-300 pt-16 pb-8 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Top Section: Brand & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-800">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-2xl font-bold tracking-wider text-white">
              <span className="bg-gradient-to-r from-red-600 to-amber-500 bg-clip-text text-transparent">
                MOVIEPLEX
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Your ultimate destination to stream free movies or buy & rent the latest blockbuster releases in 4K Ultra HD.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
            <div>
              <h4 className="text-white font-semibold text-base">Stay Updated</h4>
              <p className="text-xs text-slate-400">Get notified about new movie releases and discounts.</p>
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="flex w-full sm:w-auto gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-slate-800 text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-500 border border-slate-700 w-full sm:w-64"
                required
              />
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white font-medium text-sm px-5 py-2.5 rounded-lg transition-colors duration-200 whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Middle Section: Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12">
          
          {/* Column 1: Watch & Shop */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4 border-l-2 border-red-600 pl-2">
              Watch & Shop
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#buy" className="hover:text-red-500 transition-colors flex items-center gap-1.5">
                  <span>Buy Movies</span>
                  <span className="text-[10px] bg-amber-500/10 text-amber-500 px-1.5 py-0.5 rounded font-medium border border-amber-500/20">4K</span>
                </a>
              </li>
              <li>
                <a href="#rent" className="hover:text-red-500 transition-colors">Rent Blockbusters</a>
              </li>
              <li>
                <a href="#free" className="hover:text-red-500 transition-colors flex items-center gap-1.5">
                  <span>Free Movies</span>
                  <span className="text-[10px] bg-green-500/10 text-green-400 px-1.5 py-0.5 rounded font-medium border border-green-500/20">FREE</span>
                </a>
              </li>
              <li>
                <a href="#deals" className="hover:text-red-500 transition-colors">Special Bundles</a>
              </li>
            </ul>
          </div>

          {/* Column 2: Genres */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4 border-l-2 border-red-600 pl-2">
              Genres
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#action" className="hover:text-red-500 transition-colors">Action & Sci-Fi</a></li>
              <li><a href="#drama" className="hover:text-red-500 transition-colors">Drama & Romance</a></li>
              <li><a href="#comedy" className="hover:text-red-500 transition-colors">Comedy</a></li>
              <li><a href="#animation" className="hover:text-red-500 transition-colors">Anime & Animation</a></li>
            </ul>
          </div>

          {/* Column 3: Platform & Help */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4 border-l-2 border-red-600 pl-2">
              Support
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#faq" className="hover:text-red-500 transition-colors">Help Center & FAQ</a></li>
              <li><a href="#devices" className="hover:text-red-500 transition-colors">Supported Devices</a></li>
              <li><a href="#refund" className="hover:text-red-500 transition-colors">Purchase Policy</a></li>
              <li><a href="#contact" className="hover:text-red-500 transition-colors">Contact Support</a></li>
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4 border-l-2 border-red-600 pl-2">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#about" className="hover:text-red-500 transition-colors">About MoviePlex</a></li>
              <li><a href="#privacy" className="hover:text-red-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-red-500 transition-colors">Terms of Service</a></li>
              <li><a href="#careers" className="hover:text-red-500 transition-colors">Careers</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Section: Copyright & Badges */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} MoviePlex Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer transition-colors">Security</span>
            <span className="hover:text-slate-400 cursor-pointer transition-colors">Cookies</span>
            <span className="hover:text-slate-400 cursor-pointer transition-colors">Ad Choices</span>
          </div>
        </div>

      </div>
    </footer>
  );
}