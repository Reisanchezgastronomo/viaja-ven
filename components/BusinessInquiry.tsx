'use client';

import { useRef, useState, type FormEvent } from 'react';
import { captureAttribution } from '@/lib/sci-attribution';
import { whatsappUrl } from '@/lib/contact';
import Button from './ui/Button';

const profiles = [
    { name: 'Empresa ancla', action: 'Evaluar una implantación', detail: 'Articula productores y establecimientos alrededor de una experiencia. Evalúa la inversión con ventas adicionales, costes y contribución por visitante.' },
    { name: 'Inversor estratégico', action: 'Conocer el modelo de inversión', detail: 'Examina los ingresos propios por implantación y operación, el capital por etapa y el punto de equilibrio. La demanda y el retorno requieren validación.' },
    { name: 'Operador turístico', action: 'Evaluar una colaboración comercial', detail: 'Integra una experiencia a tu oferta. Contrasta capacidad, cupos, distribución y margen por salida antes de acordar condiciones.' },
];

export default function BusinessInquiry() {
    const [profile, select] = useState('');
    const [receipt, setReceipt] = useState('');
    const [error, setError] = useState(false);
    const [pending, setPending] = useState(false);
    const attempt = useRef({ key: '', id: '' });
    const sending = useRef(false);

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (sending.current) return;
        const data = Object.fromEntries(new FormData(event.currentTarget));
        const payload = { ...captureAttribution('viaja'), ...data, experience: profile, source: 'viaja' };
        const key = JSON.stringify(payload);
        if (attempt.current.key !== key) attempt.current = { key, id: crypto.randomUUID() };
        sending.current = true;
        setPending(true);
        setError(false);
        try {
            const response = await fetch('/api/sci/capture', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...payload, eventId: attempt.current.id }),
            });
            if (!response.ok || !(await response.json()).ok) throw new Error();
            setReceipt(attempt.current.id);
        } catch { setError(true); }
        finally { sending.current = false; setPending(false); }
    }

    return <div className="my-6">
        <div className="grid gap-4 md:grid-cols-3">{profiles.map(item =>
            <article key={item.name} className="rounded-xl border border-line p-4">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="my-3 text-sm text-text-muted">{item.detail}</p>
                <Button variant="secondary" disabled={pending} aria-pressed={profile === item.name}
                    onClick={() => { if (profile !== item.name) { select(item.name); setReceipt(''); setError(false); } }}>
                    {item.action}
                </Button>
            </article>
        )}</div>
        {profile && (receipt ? <div role="status" className="mt-4">
            <p>Consulta registrada · {profile} · Referencia {receipt}</p>
            <Button className="mt-3" href={whatsappUrl('VIAJA · ' + profile + ' · Quisiera conversar sobre mi consulta ' + receipt)} target="_blank" rel="noopener noreferrer">Continuar por WhatsApp</Button>
        </div> : <form key={profile} onSubmit={submit} className="mt-5 grid max-w-xl gap-3">
            <h3 className="font-semibold">Tu consulta · {profile}</h3>
            <label>Correo de contacto<input className="mt-1 block w-full rounded border p-2" required name="email" type="email" maxLength={254}/></label>
            <label>¿Qué oportunidad quieres evaluar?<textarea className="mt-1 block w-full rounded border p-2" required name="context" maxLength={1000}/></label>
            <label><input required name="consent" type="checkbox" value="yes"/> Autorizo el registro de estos datos para atender esta consulta.</label>
            <Button type="submit" disabled={pending}>{pending ? 'Registrando…' : 'Registrar mi consulta'}</Button>
            {error && <p role="alert">No pudimos verificar el registro. Puedes reintentarlo.</p>}
        </form>)}
    </div>;
}
