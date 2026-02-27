import Link from "next/link";

export default function Inicio(){
  return(
    <div>
      <h1>MasterClass Next - Inicio</h1>

      <nav>
          <Link href="/primeiro">Primeiro Componente</Link>
      </nav>
    </div>
  )
}