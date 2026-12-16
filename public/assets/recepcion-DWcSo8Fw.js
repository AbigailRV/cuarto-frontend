import{rate,_ as e,a as t,b as n,c as r,d as i,f as a,g as o,h as s,i as c,l,m as u,n as d,o as f,p,r as m,s as h,t as g,u as _,v,y}from"./index-DHU1MSLE.js";var b=n(o(),1),x=a();function w({habitaciones:e,inicial:t}){return x.jsxs(`label`,{children:[x.jsx(`span`,{className:`mb-1.5 block font-medium`,children:`Habitación`}),x.jsx(`select`,{name:`habitacionId`,className:`campo`,defaultValue:t,children:e.map(e=>x.jsxs(`option`,{value:e.id,children:[e.numero,`, `,e.tipo,`, `,h(e.capacidad)]},e.id))})]})}function T({nombre:e,texto:t,...n}){return x.jsxs(`label`,{className:`min-w-0`,children:[x.jsx(`span`,{className:`mb-1.5 block font-medium`,children:t}),x.jsx(`input`,{name:e,type:`date`,className:`campo read-only:bg-papel`,required:!0,...n})]})}var E={confirmada:`Por llegar`,alojada:`Alojado`,finalizada:`Terminada`,cancelada:`Cancelada`},D=[`efectivo`,`yape`,`plin`,`tarjeta`,`transferencia`];function O({id:n,hoy:i,habitaciones:a,alCambiar:o,alCerrar:c}){let[f,p]=b.useState(null),[m,g]=b.useState(``),[v,y]=b.useState(!1),[S,C]=b.useState(null);b.useEffect(()=>{u.detalle(n).then(p,e=>g(s(e)))},[n]);let O=async e=>{y(!0),g(``);try{p(await e()),C(null),o()}catch(e){g(s(e))}finally{y(!1)}},k=e=>{g(``),C(S===e?null:e)},A=e=>{e.preventDefault();let t=new FormData(e.currentTarget);O(()=>u.pagar(n,Number(t.get(`monto`)),t.get(`medio`)))},j=e=>{e.preventDefault();let t=new FormData(e.currentTarget);O(()=>u.mover(n,Number(t.get(`habitacionId`)),String(t.get(`entrada`)),String(t.get(`salida`))))};if(!f)return x.jsx(d,{titulo:`Reserva`,alCerrar:c,children:x.jsx(`p`,{className:`mt-6 text-suave`,children:m||`Cargando…`})});let M=f.estado===`confirmada`||f.estado===`alojada`,N=f.estado===`confirmada`&&f.entrada<=i&&f.salida>i;return x.jsxs(d,{titulo:f.huesped,alCerrar:c,children:[x.jsxs(`p`,{className:`mt-1 text-suave`,children:[E[f.estado],`, código `,f.codigo]}),x.jsx(`dl`,{className:`mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-y border-linea py-5`,children:[[`Habitación`,`${f.habitacion}, ${f.tipo}`],[`Llegada`,r(t(f.entrada))],[`Salida`,`${r(t(f.salida))}, ${l(e(f.entrada,f.salida))}`],[`Personas`,h(f.personas)],[`Contacto`,[f.correo,f.telefono].filter(Boolean).join(`, `)]].map(([e,t])=>x.jsxs(`div`,{className:`contents`,children:[x.jsx(`dt`,{className:`text-suave`,children:e}),x.jsx(`dd`,{className:`text-right`,children:t})]},e))}),x.jsx(`dl`,{className:`mt-5 grid grid-cols-3 gap-4`,children:[[`Total`,f.total],[`Pagado`,f.pagado],[`Saldo`,f.saldo]].map(([e,t])=>x.jsxs(`div`,{children:[x.jsx(`dt`,{className:`text-sm text-suave`,children:e}),x.jsx(`dd`,{className:`text-lg font-semibold`,children:_(Number(t))})]},e))}),f.pagos.length>0&&x.jsx(`ul`,{className:`mt-3 text-[0.9375rem] text-suave`,children:f.pagos.map(e=>x.jsxs(`li`,{children:[_(e.monto),` con `,e.medio]},e.id))}),m&&x.jsx(`p`,{role:`alert`,className:`mt-5 rounded-lg bg-[#fbe9e5] px-4 py-3 text-aviso`,children:m}),x.jsxs(`div`,{className:`mt-6 grid gap-3`,children:[N&&x.jsx(`button`,{type:`button`,className:`boton`,disabled:v,onClick:()=>void O(()=>u.accion(n,`ingreso`)),children:`Registrar ingreso`}),f.estado===`alojada`&&x.jsx(`button`,{type:`button`,className:f.saldo>0?`boton-borde`:`boton`,disabled:v,onClick:()=>void O(()=>u.accion(n,`salida`)),children:`Registrar salida`}),f.estado!==`cancelada`&&f.saldo>0&&x.jsx(`button`,{type:`button`,className:f.estado===`alojada`?`boton order-first`:`boton-borde`,"aria-expanded":S===`pago`,onClick:()=>k(`pago`),children:`Registrar pago`}),S===`pago`&&x.jsxs(`form`,{onSubmit:A,className:`grid gap-4 rounded-xl bg-papel p-4 ${f.estado===`alojada`?`order-first`:``}`,children:[x.jsxs(`div`,{className:`grid grid-cols-2 gap-4`,children:[x.jsxs(`label`,{className:`min-w-0`,children:[x.jsx(`span`,{className:`mb-1.5 block font-medium`,children:`Monto en soles`}),x.jsx(`input`,{name:`monto`,type:`number`,className:`campo`,min:`0.01`,step:`0.01`,max:f.saldo,defaultValue:f.saldo,required:!0})]}),x.jsxs(`label`,{className:`min-w-0`,children:[x.jsx(`span`,{className:`mb-1.5 block font-medium`,children:`Medio`}),x.jsx(`select`,{name:`medio`,className:`campo`,children:D.map(e=>x.jsx(`option`,{value:e,children:r(e)},e))})]})]}),x.jsx(`button`,{className:`boton`,disabled:v,children:`Guardar pago`})]}),M&&x.jsx(`button`,{type:`button`,className:`boton-borde`,"aria-expanded":S===`cambio`,onClick:()=>k(`cambio`),children:`Cambiar habitación o fechas`}),S===`cambio`&&x.jsxs(`form`,{onSubmit:j,className:`grid gap-4 rounded-xl bg-papel p-4`,children:[x.jsx(w,{habitaciones:a,inicial:f.habitacionId}),x.jsxs(`div`,{className:`grid grid-cols-2 gap-4`,children:[x.jsx(T,{nombre:`entrada`,texto:`Llegada`,defaultValue:f.entrada,readOnly:f.estado===`alojada`}),x.jsx(T,{nombre:`salida`,texto:`Salida`,defaultValue:f.salida,min:i})]}),x.jsx(`button`,{className:`boton`,disabled:v,children:`Guardar cambio`})]}),f.estado===`confirmada`&&f.pagado===0&&x.jsx(`button`,{type:`button`,className:`enlace justify-self-start py-2 text-aviso`,onClick:()=>k(`cancelar`),children:`Cancelar reserva`}),S===`cancelar`&&x.jsxs(`div`,{className:`rounded-xl bg-papel p-4`,children:[x.jsxs(`p`,{children:[`La habitación `,f.habitacion,` quedará libre en esas fechas.`]}),x.jsx(`button`,{type:`button`,className:`boton boton-aviso mt-3`,disabled:v,onClick:()=>void O(()=>u.accion(n,`cancelacion`)),children:`Sí, cancelar`})]})]})]})}function k({habitaciones:e,inicial:t,alCrear:n,alCerrar:r}){let[i,a]=b.useState(``),[o,c]=b.useState(!1);return x.jsx(d,{titulo:`Nueva reserva`,alCerrar:r,children:x.jsxs(`form`,{onSubmit:async e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));c(!0),a(``);try{n((await u.crear({habitacionId:Number(t.habitacionId),entrada:t.entrada??``,salida:t.salida??``,personas:Number(t.personas),nombre:t.nombre??``,correo:t.correo??``,telefono:t.telefono})).id)}catch(e){a(s(e)),c(!1)}},className:`mt-6 grid gap-5`,children:[x.jsx(w,{habitaciones:e,inicial:t.habitacionId}),x.jsxs(`div`,{className:`grid grid-cols-2 gap-4`,children:[x.jsx(T,{nombre:`entrada`,texto:`Llegada`,defaultValue:t.entrada,min:v()}),x.jsx(T,{nombre:`salida`,texto:`Salida`,defaultValue:y(t.entrada,1),min:v()})]}),x.jsxs(`label`,{children:[x.jsx(`span`,{className:`mb-1.5 block font-medium`,children:`Personas`}),x.jsx(`input`,{name:`personas`,type:`number`,min:1,max:8,defaultValue:1,className:`campo`,required:!0})]}),x.jsxs(`label`,{children:[x.jsx(`span`,{className:`mb-1.5 block font-medium`,children:`Nombre completo`}),x.jsx(`input`,{name:`nombre`,className:`campo`,autoComplete:`off`,minLength:3,maxLength:80,required:!0})]}),x.jsxs(`label`,{children:[x.jsx(`span`,{className:`mb-1.5 block font-medium`,children:`Correo`}),x.jsx(`input`,{name:`correo`,type:`email`,className:`campo`,autoComplete:`off`,maxLength:120,required:!0})]}),x.jsxs(`label`,{children:[x.jsxs(`span`,{className:`mb-1.5 block font-medium`,children:[`Teléfono `,x.jsx(`span`,{className:`font-normal text-suave`,children:`(opcional)`})]}),x.jsx(`input`,{name:`telefono`,type:`tel`,className:`campo`,autoComplete:`off`,maxLength:20})]}),i&&x.jsx(`p`,{role:`alert`,className:`rounded-lg bg-[#fbe9e5] px-4 py-3 text-aviso`,children:i}),x.jsx(`button`,{className:`boton`,disabled:o,children:o?`Guardando…`:`Crear reserva`})]})})}function j(){let[e,t]=b.useState(void 0);return b.useEffect(()=>{u.sesion().then(e=>t(e.nombre),()=>t(null))},[]),e===void 0?null:e===null?x.jsx(M,{alEntrar:t}):x.jsx(N,{nombre:e,alSalir:()=>t(null)})}function M({alEntrar:e}){let[t,n]=b.useState(``),[r,a]=b.useState(!1),o=async(t,r)=>{a(!0),n(``);try{e((await u.entrar(t,r)).nombre)}catch(e){n(s(e)),a(!1)}};return x.jsx(`main`,{className:`software grid min-h-svh place-items-center bg-noche px-5 py-10 text-cal`,children:x.jsxs(`div`,{className:`w-full max-w-sm`,children:[x.jsx(`div`,{className:`flex justify-center`,children:x.jsx(i,{})}),x.jsxs(`form`,{onSubmit:e=>{e.preventDefault();let t=new FormData(e.currentTarget);o(String(t.get(`correo`)),String(t.get(`clave`)))},className:`mt-8 grid gap-5 rounded-2xl bg-white p-6 text-tinta sm:p-8`,children:[x.jsx(`h1`,{className:`titulo text-2xl`,children:`Entrar a recepción`}),x.jsxs(`label`,{children:[x.jsx(`span`,{className:`mb-1.5 block font-medium`,children:`Correo`}),x.jsx(`input`,{name:`correo`,type:`email`,className:`campo`,autoComplete:`username`,required:!0})]}),x.jsxs(`label`,{children:[x.jsx(`span`,{className:`mb-1.5 block font-medium`,children:`Contraseña`}),x.jsx(`input`,{name:`clave`,type:`password`,className:`campo`,autoComplete:`current-password`,required:!0})]}),t&&x.jsx(`p`,{role:`alert`,className:`text-aviso`,children:t}),x.jsx(`button`,{className:`boton`,disabled:r,children:`Entrar`}),x.jsx(`button`,{type:`button`,className:`boton-borde`,disabled:r,onClick:()=>void o(`recepcion@demo.test`,`demo1234`),children:`Probar sin cuenta`})]})]})})}const Logo = i, Detail = O, Create = NewStay, money = _, dateText = c, shift = y, diff = e, stateText = E;
const paths = {
    calendar: "M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 14h2m4 0h2M8 17h2", plus: "M12 4v16M4 12h16", out: "M10 4H4v16h6m-1-8h12m-5-5 5 5-5 5", find: "M17 17l5 5M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0", prev: "M15 5l-7 7 7 7", next: "M9 5l7 7-7 7", in: "M4 6l14 14M6 20h12V8", up: "M4 19L18 5M6 5h12v12", tick: "M4 12l5 5 11-11", close: "M6 6l12 12M6 18L18 6"
};
function Icon({ name }) { return b.createElement("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
    b.createElement("path", { d: paths[name] })); }
function Queue({ title, rows, open, mode }) {
    return b.createElement("section", { className: 'queue ' + mode, "aria-labelledby": 'today-' + mode },
        b.createElement("h2", { id: 'today-' + mode },
            b.createElement(Icon, { name: mode }),
            title,
            b.createElement("small", null,
                "(",
                rows.length,
                ")")),
        rows.length === 0 ? b.createElement("p", { className: "quiet" },
            "No hay ",
            title.toLowerCase(),
            " pendientes.") : rows.map(z => b.createElement("button", { key: z.id, onClick: () => open(z.id), className: "guest" },
            b.createElement("strong", { "aria-label": 'Habitación ' + z.habitacion }, z.habitacion),
            b.createElement("span", null, z.huesped),
            z.saldo > 0 ? b.createElement("b", null,
                b.createElement("span", { className: "pending" }, "Por cobrar "),
                money(z.saldo)) : b.createElement("b", { className: "paid" },
                b.createElement(Icon, { name: "tick" }),
                "Pagado"),
            b.createElement(Icon, { name: "next" }))));
}
const clean = str => str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
function N({ nombre, alSalir }) {
    const [data, set] = b.useState(null), [error, fail] = b.useState(''), [id, open] = b.useState(null), [draft, create] = b.useState(null), [query, search] = b.useState(''), [owing, debt] = b.useState(false), [type, filter] = b.useState(''), [count, size] = b.useState(7), [small, resize] = b.useState(innerWidth < 650), [start, go] = b.useState(shift(v(), innerWidth < 650 ? 0 : -1));
    async function load() { try {
        set(await u.resumen());
        fail('');
    }
    catch (err) {
        if (err.estado === 401)
            alSalir();
        else
            fail(s(err));
    } }
    b.useEffect(() => { load(); function sync() { resize(innerWidth < 650); } window.addEventListener('resize', sync); return () => window.removeEventListener('resize', sync); }, []);
    if (error)
        return b.createElement("main", { role: "alert" },
            error,
            " ",
            b.createElement("button", { onClick: load }, "Reintentar"));
    if (!data)
        return b.createElement("p", { role: "status" }, "Abriendo recepci\u00F3n\u2026");
    const { hoy, rooms, bookings, ocupadas, porCobrar, llegadas, salidas } = data;
    const days = small ? 3 : count, dates = Array.from({ length: days }, (_, idx) => shift(start, idx)), types = [...new Set(rooms.slice().sort((a, b) => a.precioNoche - b.precioNoche).map(z => z.tipo))];
    const results = bookings.filter(z => owing ? z.estado === 'alojada' && z.saldo > 0 : clean(z.huesped + ' ' + z.habitacion + ' ' + z.codigo).includes(clean(query))).sort((a, b) => a.entrada.localeCompare(b.entrada));
    function reset() { search(''); debt(false); }
    function newBooking() { const first = rooms.find(room => !bookings.some(z => z.habitacionId === room.id && z.entrada <= hoy && z.salida > hoy && z.estado !== 'cancelada')); create({ habitacionId: (first || rooms[0]).id, entrada: hoy }); }
    return b.createElement("div", { className: "software desk" },
        b.createElement("header", null,
            b.createElement("div", { className: "wrap" },
                b.createElement(Logo, null),
                b.createElement("span", { className: "area" }, "Recepci\u00F3n"),
                b.createElement("span", { className: "staff" }, nombre),
                b.createElement("button", { onClick: async () => { await u.salir().catch(() => { }); alSalir(); } },
                    "Salir ",
                    b.createElement(Icon, { name: "out" })))),
        b.createElement("main", { className: "wrap" },
            b.createElement("div", { className: "heading" },
                b.createElement("div", null,
                    b.createElement("h1", null, r(f(hoy)))),
                b.createElement("label", { className: "find" },
                    b.createElement(Icon, { name: "find" }),
                    b.createElement("input", { type: "search", "aria-label": "Buscar por hu\u00E9sped, habitaci\u00F3n o c\u00F3digo", placeholder: "Hu\u00E9sped, habitaci\u00F3n o c\u00F3digo", value: query, onChange: ev => { debt(false); search(ev.target.value); }, onKeyDown: ev => { if (ev.key === 'Escape')
                            reset(); } })),
                b.createElement("button", { className: "add", onClick: newBooking },
                    b.createElement(Icon, { name: "plus" }),
                    "Nueva reserva")),
            (owing || query) && b.createElement("section", { className: "matches" },
                b.createElement("h2", { "aria-live": "polite" },
                    owing ? 'Saldos de huéspedes alojados' : 'Resultados',
                    " (",
                    results.length,
                    ")",
                    b.createElement("button", { onClick: reset },
                        "Cerrar ",
                        b.createElement(Icon, { name: "close" }))),
                !results.length && b.createElement("p", { className: "quiet" }, owing ? 'Todos los huéspedes alojados están al día.' : 'No encontramos reservas. Prueba con el apellido o el número de habitación.'),
                results.map(z => b.createElement("button", { className: "result", key: z.id, onClick: () => open(z.id) },
                    b.createElement("strong", null,
                        z.habitacion,
                        " \u00B7 ",
                        z.huesped),
                    b.createElement("span", null,
                        dateText(z.entrada),
                        " \u2013 ",
                        dateText(z.salida)),
                    b.createElement("span", null, stateText[z.estado]),
                    b.createElement("b", null, owing ? money(z.saldo) : z.codigo),
                    b.createElement(Icon, { name: "next" })))),
            b.createElement("section", { className: "balance", "aria-label": "Resumen de hoy" },
                b.createElement("div", null,
                    b.createElement("span", null,
                        b.createElement("strong", null,
                            ocupadas,
                            " de ",
                            rooms.length),
                        " habitaciones ocupadas"),
                    b.createElement("meter", { min: "0", max: rooms.length, value: ocupadas, "aria-label": "Ocupaci\u00F3n" })),
                b.createElement("button", { onClick: () => { search(''); debt(!owing); }, "aria-expanded": owing },
                    b.createElement("span", null, "Saldo de alojados"),
                    b.createElement("strong", null, money(porCobrar)),
                    b.createElement(Icon, { name: "next" }))),
            b.createElement("div", { className: "queues" },
                b.createElement(Queue, { title: "Llegadas de hoy", mode: "in", rows: llegadas, open: open }),
                b.createElement(Queue, { title: "Salidas de hoy", mode: "up", rows: salidas, open: open })),
            b.createElement("section", { className: "planner", "aria-labelledby": "calendar-title" },
                b.createElement("div", { className: "tools" },
                    b.createElement("h2", { id: "calendar-title" },
                        b.createElement(Icon, { name: "calendar" }),
                        "Calendario de reservas"),
                    b.createElement("select", { "aria-label": "Tipo de habitaci\u00F3n", value: type, onChange: ev => filter(ev.target.value) },
                        b.createElement("option", { value: "" }, "Todas las habitaciones"),
                        types.map(t => b.createElement("option", { key: t }, t))),
                    !small && b.createElement("select", { value: days, "aria-label": "D\u00EDas visibles", onChange: ev => size(+ev.target.value) },
                        b.createElement("option", { value: "7" }, "7 d\u00EDas"),
                        b.createElement("option", { value: "14" }, "14 d\u00EDas")),
                    b.createElement("div", { className: "turn" },
                        b.createElement("button", { "aria-label": "Periodo anterior", onClick: () => go(shift(start, -days)) },
                            b.createElement(Icon, { name: "prev" })),
                        b.createElement("button", { onClick: () => go(shift(hoy, small ? 0 : -1)) }, "Hoy"),
                        b.createElement("button", { "aria-label": "Periodo siguiente", onClick: () => go(shift(start, days)) },
                            b.createElement(Icon, { name: "next" })))),
                b.createElement("div", { className: "guide" },
                    b.createElement("strong", { "aria-live": "polite" },
                        dateText(start),
                        " \u2013 ",
                        dateText(dates[days - 1]),
                        " \u00B7 ",
                        dates[days - 1].slice(0, 4)),
                    b.createElement("span", { className: "alojada" }, "Alojado"),
                    b.createElement("span", { className: "confirmada" }, "Por llegar"),
                    b.createElement("span", { className: "finalizada" }, "Terminada")),
                b.createElement("div", { className: "sheet" },
                    b.createElement("div", { style: { minWidth: days === 14 ? 960 : 0 } },
                        b.createElement("div", { className: "line dates" },
                            b.createElement("b", null, "Hab."),
                            dates.map(day => b.createElement("div", { key: day, className: day === hoy ? 'today' : '' },
                                day === hoy ? 'Hoy' : m(day),
                                " ",
                                b.createElement("strong", null, +day.slice(-2))))),
                        types.filter(t => !type || type === t).map(t => b.createElement("section", { key: t },
                            b.createElement("h3", null,
                                b.createElement("span", null, t)),
                            rooms.filter(room => room.tipo === t).map(room => {
                                const stays = bookings.filter(z => z.habitacionId === room.id && z.estado !== 'cancelada' && z.entrada <= dates[days - 1] && z.salida >= start);
                                return b.createElement("div", { className: "line", key: room.id },
                                    b.createElement("b", null, room.numero),
                                    b.createElement("div", { className: "track" },
                                        dates.map(day => {
                                            const taken = stays.some(z => z.entrada <= day && z.salida > day);
                                            return b.createElement("button", { key: day, className: 'cell ' + (day === hoy ? 'now' : ''), disabled: day < hoy || taken, "aria-label": 'Reservar ' + room.numero + ' desde el ' + f(day), onClick: () => create({ habitacionId: room.id, entrada: day }) },
                                                b.createElement("span", null, "+"));
                                        }),
                                        stays.map(z => {
                                            const left = Math.max(0, diff(start, z.entrada) + .5), end = Math.min(days, diff(start, z.salida) + .5), description = z.huesped + ' · Hab. ' + room.numero + ' · ' + stateText[z.estado] + ' · ' + dateText(z.entrada) + ' – ' + dateText(z.salida);
                                            return b.createElement("button", { key: z.id, className: 'stay ' + z.estado, "aria-label": description, title: description, onClick: () => open(z.id), style: { left: 'calc(' + left * 100 / days + '% + 2px)', width: 'calc(' + (end - left) * 100 / days + '% - 4px)' } }, end - left < .8 ? z.huesped[0] : end - left < 2 ? z.huesped.split(' ')[0] : z.huesped);
                                        })));
                            }))))),
                b.createElement("p", { className: "quiet" }, "Selecciona un espacio libre para reservar o un nombre para ver la reserva.")),
            b.createElement("footer", null, "Modo de prueba \u00B7 Los cambios se pierden al recargar la p\u00E1gina.")),
        id !== null && b.createElement(Detail, { key: id, id: id, hoy: hoy, habitaciones: rooms, alCambiar: load, alCerrar: () => open(null) }),
        draft && b.createElement(Create, { bookings: bookings, habitaciones: rooms, inicial: draft, alCrear: key => { create(null); open(key); load(); }, alCerrar: () => create(null) }));
}
const Dialog = d;
function NewStay({ bookings, habitaciones, inicial, alCrear, alCerrar }) {
    const [arrival, arrive] = b.useState(inicial.entrada), [end, leave] = b.useState(shift(inicial.entrada, 1)), [people, num] = b.useState(1), [room, pick] = b.useState(inicial.habitacionId), [error, fail] = b.useState(''), [busy, lock] = b.useState(false);
    const nights = arrival && end ? diff(arrival, end) : 0;
    const available = habitaciones.filter(z => z.capacidad >= people && !bookings.some(q => q.habitacionId === z.id && q.estado !== 'cancelada' && q.entrada < end && q.salida > arrival));
    const selected = available.find(z => z.id === room);
    async function save(ev) {
        ev.preventDefault();
        if (!selected || busy)
            return;
        lock(true);
        const form = new FormData(ev.currentTarget);
        try {
            const res = await u.crear({ habitacionId: room, entrada: arrival, salida: end, personas: people, nombre: form.get('nombre').trim(), correo: form.get('correo').trim(), telefono: form.get('telefono').trim() });
            alCrear(res.id);
        }
        catch (err) {
            lock(false);
            fail(s(err));
        }
    }
    return b.createElement(Dialog, { titulo: "Nueva reserva", alCerrar: alCerrar },
        b.createElement("form", { className: "stayform", onSubmit: save },
            b.createElement("div", null,
                b.createElement("label", null,
                    "Llegada",
                    b.createElement("input", { type: "date", required: true, className: "campo", min: v(), value: arrival, onChange: ev => { let day = ev.target.value; arrive(day); if (day && day >= end)
                            leave(shift(day, 1)); } })),
                b.createElement("label", null,
                    "Salida",
                    b.createElement("input", { type: "date", required: true, className: "campo", value: end, min: arrival ? shift(arrival, 1) : v(), onChange: ev => leave(ev.target.value) }))),
            b.createElement("label", null,
                "Hu\u00E9spedes",
                b.createElement("select", { className: "campo", value: people, onChange: ev => num(+ev.target.value) }, [1, 2, 3, 4].map(z => b.createElement("option", { value: z, key: z }, z === 1 ? '1 persona' : z + ' personas')))),
            b.createElement("label", null,
                "Habitaci\u00F3n disponible",
                b.createElement("select", { required: true, className: "campo", value: selected ? room : '', onChange: ev => pick(+ev.target.value) },
                    b.createElement("option", { value: "" }, "Elige una habitaci\u00F3n"),
                    available.map(z => b.createElement("option", { key: z.id, value: z.id },
                        z.numero,
                        " \u00B7 ",
                        z.tipo,
                        " \u00B7 ",
                        z.camas)))),
            b.createElement("p", { "aria-live": "polite" }, nights <= 0 ? 'Revisa las fechas de llegada y salida.' : !available.length ? 'No hay habitaciones libres. Prueba otras fechas.' : !selected ? 'Selecciona una habitación para ver el total.' : b.createElement(b.Fragment, null,
                l(nights),
                " \u00B7 Total ",
                b.createElement("strong", null, money(rate(selected.precioNoche, arrival, end))))),
            b.createElement("label", null,
                "Nombre completo",
                b.createElement("input", { className: "campo", required: true, minLength: "3", maxLength: "80", name: "nombre", autoComplete: "off", pattern: ".*\\S.*" })),
            b.createElement("label", null,
                "Correo electr\u00F3nico",
                b.createElement("input", { className: "campo", required: true, type: "email", name: "correo", maxLength: "120", autoComplete: "off" })),
            b.createElement("label", null,
                "Tel\u00E9fono (opcional)",
                b.createElement("input", { className: "campo", type: "tel", name: "telefono", maxLength: "20", autoComplete: "off" })),
            error && b.createElement("span", { role: "alert" }, error),
            b.createElement("button", { className: "boton", disabled: busy || !selected || nights <= 0 }, busy ? 'Guardando…' : 'Crear reserva')));
}
export default j;
