import Link from "next/link";

export default function Primeiro(){

    function anoAtual(){
        return new Date().getFullYear()
    }


    function gerarLista(){
        return(
            <ul>
                <li>Java</li>
                <li>PHP</li>
                <li>JS</li>
                <li>Next</li>
            </ul>
        )
    }


    return(
        <div>
            <h1>Primeira - Página</h1>
            <br />
            <nav>
            <h2>O link abaixo: retorna para a pagina - Inicio</h2>
             <Link href="/">Volta - Pagina Home</Link>
            </nav>

            <br />
            <div className="flex flex-col">

                <h4>Soma valores</h4>
                <span>{1 + 1}</span>
                <br />

                <h4>Calculo matematico</h4>
                <span>{Math.random()}</span>
                <br />

                <h4>Chama uma função</h4>
                <span>{anoAtual()}</span>
                <br />

                <h4>Chama Funçao Lista</h4>
                <span>{gerarLista()}</span>

            </div>


            
        </div>
    )
}