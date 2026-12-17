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
      className="bg-[#9C7656] text-white py-16 sm:py-24 border-b border-[#836043]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Columna izquierda: información directa de empresa */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-4">
              <BrandLogo size="md" variant="framed" />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#FAF0E4] font-semibold">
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

            <p className="text-[#FAF0E4] text-base leading-relaxed max-w-lg">
              Toca el botón para abrir el chat oficial de la empresa. Resolvemos tus dudas sobre tallas, stock en tiempo real, precios y envíos al momento.
            </p>

            {/* Tarjeta de número oficial */}
            <div className="p-5 bg-[#836043] border border-[#B99678] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 bg-[#593D28] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-white" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#F3EAE0]">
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
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white text-[#1C140E] hover:bg-[#1C140E] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
          <div className="lg:col-span-6 bg-[#FAF5EF] text-[#1C140E] p-6 sm:p-8 border border-[#DFCEBC] space-y-6 shadow-sm">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#7C583B]">
                Mensaje Rápido
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#1C140E]">
                Iniciar conversación ahora
              </h3>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#593D28]">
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
                        ? 'bg-[#7C583B] text-white border-[#7C583B]'
                        : 'bg-white text-[#593D28] border-[#D4C0AA] hover:border-[#7C583B]'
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
                className="block text-xs font-semibold uppercase tracking-wider text-[#593D28]"
              >
                2. Añade detalles de prenda o talla (opcional)
              </label>
              <textarea
                id="whatsapp-custom-note"
                rows={3}
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="Ej: Me interesa la Sudadera Stencil OFF Blanca en talla M..."
                className="w-full px-3.5 py-2.5 text-sm bg-white text-[#1C140E] border border-[#D4C0AA] focus:outline-none focus:border-[#7C583B] placeholder:text-[#8E7C6B]"
              />
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 text-sm sm:text-base font-semibold bg-[#1C140E] text-white hover:bg-[#593D28] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#593D28]"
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
