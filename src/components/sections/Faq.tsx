import { containerClass, sectionTitleClass } from "@/components/styles";

const questions = [
  {
    question: "¿Trabajan solo en San Rafael?",
    answer:
      "No. Estamos en San Rafael, Mendoza, y trabajamos a distancia con pymes y comercios de cualquier punto del país, por WhatsApp y videollamada.",
  },
  {
    question: "¿Tengo que firmar permanencia?",
    answer:
      "No. Podés dar de baja cuando quieras. Lo que ya armamos queda funcionando a tu nombre.",
  },
  {
    question: "¿Las cuentas quedan a mi nombre?",
    answer:
      "Sí. Tu perfil de Google, tus redes, tu WhatsApp y tus cuentas de publicidad son tuyos. Nosotros entramos con los accesos que nos das, sin pedirte contraseñas.",
  },
  {
    question: "¿Me garantizan salir primero en Google?",
    answer:
      "No, y desconfiá de quien lo prometa. Nadie controla el orden de Google. Lo que sí hacemos es el trabajo que más influye: un perfil completo y activo, reseñas respondidas y contenido constante.",
  },
  {
    question: "¿El asistente de IA puede decir cualquier cosa?",
    answer:
      "No. Responde con la información que cargamos con vos: horarios, precios, servicios y condiciones. Lo que no sabe, o lo que necesita una persona, te lo pasa a vos.",
  },
  {
    question: "¿Hay costos aparte con WhatsApp?",
    answer:
      "Si el asistente usa la plataforma oficial de WhatsApp para empresas, Meta cobra algunos mensajes según su tarifa. Te lo explicamos antes de empezar.",
  },
  {
    question: "¿Los precios se actualizan?",
    answer:
      "Quedan fijos los primeros 3 meses. Después se actualizan cada 3 meses y te avisamos con 30 días de anticipación.",
  },
  {
    question: "¿Por dónde empiezo?",
    answer:
      "Escribinos por WhatsApp. En una charla corta vemos qué te conviene. A veces lo mejor es arrancar solo con Google y las reseñas.",
  },
];

export function Faq() {
  return (
    <section id="preguntas" aria-labelledby="preguntas-titulo" className="bg-cream py-16 sm:py-20">
      <div className={containerClass}>
        <h2 id="preguntas-titulo" className={sectionTitleClass}>
          Preguntas frecuentes
        </h2>
        <div className="mt-8 max-w-3xl border-t border-petroleum">
          {questions.map((item) => (
            <details key={item.question} className="group border-b border-petroleum">
              <summary className="flex min-h-12 items-center justify-between gap-4 py-4 font-medium text-petroleum">
                <span>{item.question}</span>
                <span aria-hidden="true" className="w-4 shrink-0 text-center text-xl leading-none">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="pb-4 leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
