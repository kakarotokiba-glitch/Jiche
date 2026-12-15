import { useState } from 'react';
import { ArrowUpRight, Check, Copy, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/catalog';

const QUICK_TOPICS = [
  {
    id: 'disponibilidad',
    label: 'Consultar disponibilidad',
    message: 'Hola JSL, me gustaría consultar la disponibilidad de prendas y tallas del catálogo.',
  },
  {
    id: 'pedido',
    label: 'Hacer un pedido',
    message: 'Hola JSL, quiero realizar un pedido del catálogo. ¿Cómo gestionamos el envío?',
  },
  {
    id: 'tallas',
    label: 'Asesoramiento de tallas',
    message: 'Hola JSL, necesito ayuda para elegir la talla correcta antes de pedir.',
  },
  {
    id: 'envios',
    label: 'Información de envíos',
    message: 'Hola JSL, ¿me podéis indicar plazos y condiciones de envío?',
  },
];

export function WhatsAppSection() {
  const [selectedTopic, setSelectedTopic] = useState(QUICK_TOPICS[0].id);
  const [customNote, setCustomNote] = useState('');
  const [copied, setCopied] = useState(false);

  const activeTopic =
    QUICK_TOPICS.find((t) => t.id === selectedTopic) ?? QUICK_TOPICS[0];

  const finalMessage = customNote.trim()
    ? `${activeTopic.message}\n\nNota: ${customNote.trim()}`
    : activeTopic.message;

  const whatsappHref = buildWhatsAppUrl(finalMessage);

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_NUMBER_DISPLAY);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencioso si el portapapeles no está disponible
    }
  };

  return (
    <section
      id="whatsapp"
      className="bg-[#14110F] text-white py-16 sm:py-24 border-b border-[#2D221A]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Columna izquierda: información directa de empresa */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-4">
              <BrandLogo size="md" variant="framed" />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#C4A484] font-semibold">
                  Atención al Cliente
                </p>
                <p className="font-display text-2xl font-semibold text-white">
                  Chat Directo de Empresa
                </p>
              </div>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-tight text-balance">
              Habla directamente con JSL por WhatsApp.
            </h2>

            <p className="text-[#E6DDD3]/85 text-base leading-relaxed max-w-lg">
              Toca el botón para abrir el chat oficial de la empresa. Resolvemos tus dudas sobre tallas, stock en tiempo real, precios y envíos al momento.
            </p>

            {/* Tarjeta de número oficial */}
            <div className="p-5 bg-[#1F1915] border border-[#3B2C22] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 bg-[#4A3222] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-white" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#C4A484]">
                    Número Oficial WhatsApp
                  </p>
                  <p className="text-lg font-semibold tracking-wide text-white tabular-nums">
                    {WHATSAPP_NUMBER_DISPLAY}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyNumber}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#2B221B] text-[#FAF8F5] border border-[#4A3222] hover:bg-[#4A3222] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar número</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Columna derecha: selector de consulta y botón directo al chat */}
          <div className="lg:col-span-6 bg-[#FAF8F5] text-[#14110F] p-6 sm:p-8 border border-[#E5DDD3] space-y-6">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#6F4E37]">
                Mensaje Rápido
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#14110F]">
                Iniciar conversación ahora
              </h3>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4A3222]">
                1. Selecciona el motivo (opcional)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setSelectedTopic(topic.id)}
                    className={`px-3.5 py-2.5 text-left text-xs font-medium border transition-colors cursor-pointer ${
                      selectedTopic === topic.id
                        ? 'bg-[#14110F] text-white border-[#14110F]'
                        : 'bg-white text-[#4A3222] border-[#D7CBBF] hover:border-[#4A3222]'
                    }`}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="whatsapp-custom-note"
                className="block text-xs font-semibold uppercase tracking-wider text-[#4A3222]"
              >
                2. Añade detalles de prenda o talla (opcional)
              </label>
              <textarea
                id="whatsapp-custom-note"
                rows={3}
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="Ej: Me interesa el Plumífero Icon2 Blanco en talla M..."
                className="w-full px-3.5 py-2.5 text-sm bg-white text-[#14110F] border border-[#D7CBBF] focus:outline-none focus:border-[#4A3222] placeholder:text-[#8E7C6B]"
              />
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 text-sm sm:text-base font-semibold bg-[#4A3222] text-white hover:bg-[#14110F] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A3222]"
            >
              <MessageCircle className="w-5 h-5" strokeWidth={1.75} />
              <span>Ir al Chat de WhatsApp ({WHATSAPP_NUMBER_DISPLAY})</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
