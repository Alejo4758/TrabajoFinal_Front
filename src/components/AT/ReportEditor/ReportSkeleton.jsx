// Marcador de posición del editor de informes mientras la IA genera el borrador: reproduce la forma del editor (barra de
// herramientas y hoja con título, párrafos y lista) para que el borrador aparezca en el mismo lugar y sin saltos de diseño.
// No muestra ningún avance: el backend no informa cuánto falta, así que solo indica que se está trabajando.

const Block = ({ className = "" }) => <div className={`rounded bg-border ${className}`}/>;

function Lines ({ widths }) {
    return (
        <div className="space-y-2.5">
            {widths.map ((width, index) => <Block key={index} className={`h-3 ${width}`}/>)}
        </div>
    );
}

export default function ReportSkeleton () {
    return (
        // role="status": los lectores de pantalla anuncian el texto oculto; los bloques grises son solo decoración
        <div role="status" aria-busy="true" className="overflow-hidden rounded-xl border border-border bg-surface">
            <span className="sr-only">Generando el borrador del informe…</span>

            <div aria-hidden="true" className="flex items-center gap-2 border-b border-border bg-surface-alt px-3 py-2.5 motion-safe:animate-pulse">
                {[8, 8, 8, 0, 8, 8, 8, 0, 8, 8].map ((size, index) => (
                    size === 0
                        ? <span key={index} className="mx-1 h-5 w-px bg-border"/>
                        : <Block key={index} className="size-7"/>
                ))}
            </div>

            <div aria-hidden="true" className="bg-background/60 sm:p-4">
                <div className="mx-auto max-w-[820px] bg-surface sm:rounded-lg sm:border sm:border-border sm:shadow-sm">
                    <div className="min-h-[420px] space-y-6 px-5 py-6 motion-safe:animate-pulse sm:px-10 sm:py-8">
                        <Block className="h-7 w-3/5"/>
                        <Lines widths={["w-full", "w-full", "w-11/12", "w-4/5"]}/>
                        <Block className="h-5 w-2/5"/>
                        <Lines widths={["w-full", "w-10/12", "w-full", "w-3/5"]}/>
                        <Block className="h-5 w-1/3"/>
                        <Lines widths={["w-3/4", "w-2/3", "w-4/5"]}/>
                    </div>
                </div>
            </div>
        </div>
    );
}