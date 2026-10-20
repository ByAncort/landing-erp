import { cn } from "@/lib/utils";

/**
 * El antes tachado y el después (inspiración: 21st.dev "Strikethrough Replace").
 * La línea se dibuja y el texto nuevo entra cuando un ancestro con `data-reveal` es visible.
 */
export function Tachado({ antes, despues, className }: { antes: string; despues: React.ReactNode; className?: string }) {
  return (
    <span className={cn("block", className)}>
      <span className="tachado-antes">
        <span className="sr-only">Antes: </span>
        {antes}
      </span>
      <span className="tachado-despues block">
        <span className="sr-only">Ahora: </span>
        {despues}
      </span>
    </span>
  );
}
