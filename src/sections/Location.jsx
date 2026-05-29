const Location = () => {
  return (
    <section id="location" className="py-32 px-6 bg-card">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16">
        <div className="flex-1">
          <h3 className="font-display text-4xl uppercase mb-12 border-b-2 border-foreground pb-4">Cari Kami</h3>
          <div className="space-y-8">
            <div>
              <span className="font-mono text-xs text-primary uppercase">Alamat</span>
              <p className="text-2xl font-bold mt-2 uppercase">12/A Jalan Bangsar Utama,<br /> Kuala Lumpur, 59000</p>
            </div>
            <div>
              <span className="font-mono text-xs text-primary uppercase">Waktu Operasi</span>
              <div className="grid grid-cols-2 gap-4 mt-2 font-bold">
                <div>Isn - Kha</div><div className="text-right">11 pagi - 10 malam</div>
                <div>Jum - Aha</div><div className="text-right">11 pagi - 11 malam</div>
              </div>
            </div>
            <div>
              <span className="font-mono text-xs text-primary uppercase">Tempahan</span>
              <p className="text-xl font-bold mt-2">+60 3 2284 9000</p>
            </div>
          </div>
        </div>
        <div className="flex-1 min-h-[400px] rounded-2xl overflow-hidden ring-1 ring-border">
          <iframe title="Lokasi Rezeky Tom Yam"
            src="https://www.google.com/maps?q=Bangsar+Utama+Kuala+Lumpur&output=embed"
            className="w-full h-full min-h-[400px] border-0" loading="lazy" />
        </div>
      </div>
    </section>
  );
};

export default Location
