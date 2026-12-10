
export default function ProductBottle() {
  return (
    <div className="relative w-[230px] md:w-[310px] xl:w-[350px]">

      {/* Bottle lid */}
      <div className="relative z-10 h-[50px] rounded-[18px] border-b-4 border-neutral-400 bg-gradient-to-r from-neutral-400 via-white to-neutral-300 shadow-lg md:h-[65px]" />

      {/* Bottle body */}
      <div className="relative -mt-1 overflow-hidden rounded-b-[40px] rounded-t-xl bg-gradient-to-r from-neutral-400 via-neutral-100 to-neutral-300 pb-6 pt-8 text-black shadow-2xl">

        {/* Brand */}
        <div className="px-4 text-center">
          <p className="font-heading text-3xl font-black leading-none md:text-4xl">
            Deepmuscle
          </p>

          <p className="mt-1 text-[7px] uppercase tracking-[0.5em]">
            Nutrition
          </p>

          <p className="mt-8 font-heading text-5xl font-black leading-none md:text-7xl">
            CREATINE
          </p>

          <p className="font-heading text-xl font-semibold tracking-wider text-neutral-600 md:text-3xl">
            MONOHYDRATE
          </p>
        </div>

        {/* Flavour */}
        <div className="mt-5 bg-neutral-600 py-2 text-center text-[9px] font-bold tracking-[0.35em] text-white">
          UNFLAVOURED
        </div>

        {/* Product details */}
        <div className="grid grid-cols-3 px-4 py-5 text-center">
          {[
            { value: "3g", label: "Per serve" },
            { value: "100", label: "Servings" },
            { value: "300g", label: "Net weight" },
          ].map((item) => (
            <div key={item.label}>
              <p className="font-heading text-2xl font-bold">
                {item.value}
              </p>

              <p className="text-[8px] uppercase">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom label */}
        <div className="bg-neutral-900 py-3 text-center text-[7px] tracking-[0.2em] text-white">
          STRENGTH REFINED BY SILENCE
        </div>
      </div>
    </div>
  );
}
