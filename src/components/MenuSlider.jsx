import { useState } from "react";

const HeatLevel = ({ heat }) => (
  <div className="flex gap-1" aria-label={`Tahap pedas ${Math.min(heat, 3)} daripada 3`}>
    {[0, 1, 2].map((i) => (
      <svg
        key={i}
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`size-4 ${i < Math.min(heat, 3) ? "text-primary" : "text-primary/20"}`}
        fill="currentColor"
      >
        <path d="M13.5 2.1c.6 3.4-1.7 5.1-3.2 6.9-1.1 1.3-1.7 2.5-1.3 4.3.9-.7 1.5-1.7 1.8-2.8 2.4 1.3 3.9 3.4 3.9 6.1 0 3-2.3 5.4-5.4 5.4-3.3 0-5.8-2.6-5.8-6.2 0-3.1 1.7-5.7 4.2-8.3 1.8-1.9 3.7-3.6 5.8-5.4Z" />
        <path d="M14.8 7.1c3.7 2.4 5.7 5.3 5.7 8.6 0 3.4-2.5 6.3-6 6.3-1 0-1.9-.2-2.7-.7 2.4-.9 4-3.1 4-5.9 0-2.3-.9-4.2-2.7-5.8.6-.8 1.2-1.6 1.7-2.5Z" />
      </svg>
    ))}
  </div>
);

const MenuSlider = ({ items, sliderRef }) => {
  const [showAll, setShowAll] = useState(false);
  const mobileItems = showAll ? items : items.slice(0, 4);

  const columns = [];
  for (let i = 0; i < items.length; i += 4) {
    columns.push(items.slice(i, i + 4));
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 gap-px bg-border ring-1 ring-border lg:hidden">
        {mobileItems.map((item) => (
          <div key={item.n} className="bg-background p-6">
            <div className="flex justify-between items-start mb-6">
              <span className="font-mono text-xs px-2 py-1 bg-primary/10 text-primary">{item.n}</span>
            </div>
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-44 object-cover mb-4 border border-border"
            />
            <h4 className="font-display text-2xl uppercase mb-2">{item.name}</h4>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{item.desc}</p>
            <div className="flex flex-col gap-2">
              <HeatLevel heat={item.heat} />
              <span className="font-mono text-2xl font-bold">{item.price}</span>
            </div>
          </div>
        ))}
      </div>

      {items.length > 4 && (
        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="mt-5 font-mono text-xs uppercase tracking-wider text-primary lg:hidden"
        >
          {showAll ? "Tunjuk sedikit" : "Baca lagi"}
        </button>
      )}

      <div className="hidden w-full overflow-hidden lg:block">
        <div ref={sliderRef} className="flavor-section flex w-max gap-6">
          {columns.map((column, columnIndex) => (
            <table
              key={`column-${columnIndex}`}
              className="min-w-[420px] border border-border bg-card"
            >
              <tbody>
                {column.map((item) => (
                  <tr key={item.n} className="border-b border-border last:border-b-0">
                    <td className="w-14 p-4 align-top font-mono text-xs text-primary">
                      {item.n}
                    </td>
                    <td className="w-28 p-4 align-top">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover border border-border"
                      />
                    </td>
                    <td className="w-[240px] p-4 align-top">
                      <p className="font-display text-2xl uppercase leading-none mb-2">
                        {item.name}
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </td>
                    <td className="w-32 p-4 align-top">
                      <div className="flex flex-col items-end gap-2">
                        <HeatLevel heat={item.heat} />
                        <span className="font-mono text-2xl font-bold">
                          {item.price}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MenuSlider;
