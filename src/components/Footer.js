export default function Footer() {
  return (
    <footer id="footer" className="bg-black border-t border-white/10 relative z-20">
      <div className="py-20 px-8 md:px-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Column 1 */}
        <div>
          <div className="font-[font1] text-white text-2xl tracking-[0.3em]">APPLE<span className="text-[10px] ml-1">●</span></div>
          <div className="font-[font2] text-white/40 text-sm mt-3">From glass to grain.</div>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="font-[font2] text-white/60 text-xs uppercase tracking-widest mb-4">About the Apple</h3>
          <div className="space-y-3">
            <a href="#" className="font-[font2] text-white/40 text-sm hover:text-white/80 transition-colors block">History of Cultivation</a>
            <a href="#" className="font-[font2] text-white/40 text-sm hover:text-white/80 transition-colors block">Varieties Atlas</a>
            <a href="#" className="font-[font2] text-white/40 text-sm hover:text-white/80 transition-colors block">Nutritional Profile</a>
            <a href="#" className="font-[font2] text-white/40 text-sm hover:text-white/80 transition-colors block">Growing Seasons</a>
          </div>
        </div>

        {/* Column 3 */}
        <div>
          <h3 className="font-[font2] text-white/60 text-xs uppercase tracking-widest mb-4">The Craft</h3>
          <p className="font-[font2] text-white/40 text-sm leading-relaxed max-w-xs">
            This experience was made to explore how form transforms when we look closely enough.
          </p>
        </div>
      </div>

      <div className="border-t border-white/5 pb-8 pt-6 text-center">
        <p className="font-[font2] text-white/20 text-xs tracking-wider">
          © 2025 Apple Morph — A visual meditation. With 💘 Akshay
        </p>
      </div>
    </footer>
  );
}
