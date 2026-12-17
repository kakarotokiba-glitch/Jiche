const ORDER_STEPS = [
  {
    num: '01.',
    title: 'Explora el catálogo',
    detail: 'Filtra por categoría y revisa cada prenda en modelo, frente, espalda y vista limpia.',
  },
  {
    num: '02.',
    title: 'Elige tu talla',
    detail: 'Añade una o varias prendas a Mi Pedido con tu talla o consulta directamente desde la tarjeta.',
  },
  {
    num: '03.',
    title: 'Confirma por WhatsApp',
    detail: 'Toca el botón de WhatsApp para hablar directamente con nuestro equipo y cerrar tu envío.',
  },
];

const SIZE_CHART = [
  { size: 'S', chest: '104 – 108 cm', length: '68 cm', shoulder: '47 cm' },
  { size: 'M', chest: '110 – 114 cm', length: '71 cm', shoulder: '49 cm' },
  { size: 'L', chest: '116 – 120 cm', length: '74 cm', shoulder: '51 cm' },
  { size: 'XL', chest: '122 – 126 cm', length: '77 cm', shoulder: '53 cm' },
];

export function SizeAndProcessSection() {
  return (
    <section
      id="guia-tallas"
      className="bg-[#F3EAE0] border-t border-b border-[#D4C0AA] py-16 sm:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Proceso en 3 pasos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#7C583B]">
              Cómo Comprar
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C140E] leading-tight text-balance">
              Pedido directo, claro y sin intermediarios.
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {ORDER_STEPS.map((step) => (
              <div
                key={step.num}
                className="p-6 bg-[#E8DACB] border border-[#CEB79D] space-y-2.5"
              >
                <p className="font-display text-2xl font-semibold text-[#593D28] tabular-nums">
                  {step.num}
                </p>
                <h3 className="text-base font-semibold text-[#1C140E]">{step.title}</h3>
                <p className="text-sm text-[#3D2A1C] leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabla de tallas orientativa */}
        <div className="pt-10 border-t border-[#D4C0AA] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-2.5">
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#7C583B]">
              Referencia de Medidas
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C140E]">
              Guía de Tallas
            </h3>
            <p className="text-sm text-[#3D2A1C] leading-relaxed">
              Medidas aproximadas de la prenda en plano. Si dudas entre dos tallas, consúltanos por WhatsApp antes de confirmar.
            </p>
          </div>

          <div className="lg:col-span-8 overflow-x-auto border border-[#C9AF94]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#7C583B] text-white">
                  <th className="py-3 px-4 font-semibold">Talla</th>
                  <th className="py-3 px-4 font-semibold">Contorno de pecho</th>
                  <th className="py-3 px-4 font-semibold">Largo total</th>
                  <th className="py-3 px-4 font-semibold">Hombros</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D4C0AA] bg-white">
                {SIZE_CHART.map((row) => (
                  <tr key={row.size} className="hover:bg-[#F3EAE0] transition-colors">
                    <td className="py-3 px-4 font-semibold text-[#1C140E]">{row.size}</td>
                    <td className="py-3 px-4 text-[#593D28] tabular-nums">{row.chest}</td>
                    <td className="py-3 px-4 text-[#593D28] tabular-nums">{row.length}</td>
                    <td className="py-3 px-4 text-[#593D28] tabular-nums">{row.shoulder}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
