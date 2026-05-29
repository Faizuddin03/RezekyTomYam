const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-background/80 backdrop-blur-md border-b border-border">
      <span className="font-display text-2xl tracking-tighter uppercase text-primary">Rezeky</span>
      <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest">
        <a href="#menu" className="hover:text-primary transition-colors">Menu</a>
        <a href="#story" className="hover:text-primary transition-colors">Kisah Kami</a>
        <a href="#location" className="hover:text-primary transition-colors">Lokasi</a>
      </div>
      <button className="bg-primary text-primary-foreground px-5 py-2 text-xs font-bold uppercase tracking-tighter rounded-full hover:scale-105 transition-transform">
        Pesan Sekarang
      </button>
    </nav>
  );
};

export default Navbar
