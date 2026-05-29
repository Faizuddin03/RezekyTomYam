const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="font-display text-5xl uppercase text-primary">Rezeky</div>
        <div className="flex gap-12">
          <div className="flex flex-col">
            <span className="font-mono text-[10px] uppercase opacity-50 mb-4">Sosial</span>
            <a href="#" className="font-bold uppercase text-xs hover:text-primary">Instagram</a>
            <a href="#" className="font-bold uppercase text-xs hover:text-primary">Facebook</a>
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-[10px] uppercase opacity-50 mb-4">Hubungi</span>
            <a href="#" className="font-bold uppercase text-xs">hello@rezeky.com</a>
            <a href="#" className="font-bold uppercase text-xs">+60 3 2284 9000</a>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-white/10 flex justify-between font-mono text-[10px] uppercase opacity-40">
        <span>(c) 2024 Rezeky Tom Yam</span>
        <span>Dibuat dengan rasa pedas</span>
      </div>
    </footer>
  );
};

export default Footer
