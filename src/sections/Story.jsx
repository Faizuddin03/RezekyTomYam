import heritage from '../assets/heritage.jpg';

const Story = () => {
  return (
    <section id="story" className="bg-primary text-primary-foreground py-32 px-6 overflow-hidden relative">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <img src={heritage} alt="Tukang masak makanan jalanan klasik" width={800} height={1000} loading="lazy"
            className="w-full aspect-[4/5] object-cover rounded-lg grayscale" />
          <div className="absolute -bottom-8 -right-8 bg-accent text-accent-foreground size-32 rounded-full flex flex-col items-center justify-center rotate-12 shadow-xl">
            <span className="font-display text-3xl leading-none">SEJAK</span>
            <span className="font-mono font-bold text-sm mt-1">1994</span>
          </div>
        </div>
        <div>
          <h3 className="font-display text-6xl md:text-8xl leading-none uppercase mb-8">Dari Jalanan <br /> ke Jiwa</h3>
          <p className="text-lg leading-relaxed mb-8 opacity-90">
            Bermula daripada sebuah gerai kecil di sudut pasar malam yang meriah, Rezeky Tom Yam kini terus berkembang. Kami tidak percaya pada jalan pintas. Setiap pes dibuat segar, setiap limau diperah tangan, dan rasa pedasnya sentiasa wajib ada.
          </p>
          <button className="border-2 border-primary-foreground px-8 py-4 font-display uppercase tracking-widest text-xl hover:bg-primary-foreground hover:text-primary transition-all">
            Baca Kisah Kami
          </button>
        </div>
      </div>
    </section>
  );
};

export default Story
