/**
 * Número que rueda dígito a dígito como un odómetro (inspiración: 21st.dev "Number Flow").
 * Solo CSS: rueda cuando un ancestro con `data-reveal` recibe `data-visible`.
 */
export function NumeroRodante({ valor, className }: { valor: number; className?: string }) {
  const texto = new Intl.NumberFormat("es-CL").format(valor);
  return (
    <span className={className}>
      <span className="sr-only">{texto}</span>
      <span aria-hidden="true" className="inline-flex">
        {[...texto].map((c, i) =>
          /\d/.test(c) ? (
            <span key={i} className="odo-ventana">
              <span className="odo-columna" style={{ "--d": Number(c), "--i": i } as React.CSSProperties}>
                {"0123456789".split("").map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </span>
            </span>
          ) : (
            <span key={i}>{c}</span>
          ),
        )}
      </span>
    </span>
  );
}
