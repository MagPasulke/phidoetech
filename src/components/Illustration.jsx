import './Illustration.css';

// Eigene Strichzeichnungen zu den drei Schwerpunkten, rein dekorativ.

// Architektur: Ebenen eines Systems, durch Stützen verbunden.
function Layers() {
    const plane = (y) => `M240 ${y - 62} 374 ${y} 240 ${y + 62} 106 ${y}Z`;

    return (
        <>
            <path className="illustration__sheet" d={plane(262)} />
            <path
                className="illustration__fine"
                d="M151 262 240 221M173 272l58-27M195 282l89-41M217 293l45-21M284 262l45-21M240 303l67-31"
            />
            <path className="illustration__shape illustration__shape--blue" d={plane(194)} transform="translate(16 10)" />
            <path className="illustration__sheet" d={plane(182)} fillOpacity="0" />
            <path className="illustration__fine" d="M173 151 307 213M307 151 173 213" />
            <path className="illustration__sheet" d={plane(102)} />
            <path d="M240 58 288 80v22l-48 22-48-22V80Z" className="illustration__sheet" />
            <path d="M192 80l48 22 48-22M240 102v22" />
            <path d="M106 102v160M374 102v160M240 164v160" />
        </>
    );
}

// Übersetzung: eine Linie beginnt als Welle und endet als Rechtecksignal.
function Signal() {
    const line = (y) =>
        `M48 ${y}${'q16-40 32 0q16 40 32 0'.repeat(3)}v-20h32${'v40h32v-40h32'.repeat(2)}v40h32v-20`;

    return (
        <>
            <circle className="illustration__shape illustration__shape--yellow" cx="256" cy="190" r="104" />
            {[72, 126, 180, 234, 288].map((y) => (
                <path key={y} d={line(y)} />
            ))}
        </>
    );
}

// Entwicklung: Codeblock zwischen Klammern, eine Zeile ist markiert.
function Code() {
    return (
        <>
            <rect className="illustration__shape illustration__shape--green" x="176" y="156" width="212" height="48" rx="4" />
            <path d="M136 60c-34 0-44 16-44 46v36c0 24-10 38-34 38 24 0 34 14 34 38v36c0 30 10 46 44 46" />
            <path d="M344 60c34 0 44 16 44 46v36c0 24 10 38 34 38-24 0-34 14-34 38v36c0 30-10 46-44 46" />
            <path d="M144 100h74M234 100h40M168 140h112M192 180h52M260 180h66M168 220h38M222 220h72M144 260h96" />
            <path d="M254 248v24" />
        </>
    );
}

const DRAWINGS = { layers: Layers, signal: Signal, code: Code };

export default function Illustration({ name }) {
    const Drawing = DRAWINGS[name];

    return (
        <svg className="illustration" viewBox="0 0 480 360" aria-hidden="true" focusable="false">
            <Drawing />
        </svg>
    );
}
