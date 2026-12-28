'use client';

import {useState, type FormEvent} from 'react';
import Button from '@/components/ui/Button';
import {foodWhatsAppHref, type FoodRequest} from '@/lib/mock/food-directory';

export default function CatalogRequest({title, description, buildMessage, validate, dateOptional = false, note = "Demostración: no verifica disponibilidad, no confirma una reserva y no procesa ningún pago."}: {title:string; description:string; buildMessage:(request:FoodRequest)=>string; validate:(request:FoodRequest)=>string; dateOptional?:boolean; note?:string}) {
  const [request, setRequest] = useState<FoodRequest>({fecha:'',hora:'',personas:'2',notas:''});
  const [message,setMessage] = useState('');
  const [error,setError] = useState('');
  const [copied,setCopied] = useState('');
  const update = (field: keyof FoodRequest, value: string) => {setRequest(v=>({...v,[field]:value}));setMessage('');setCopied('');setError('');};
  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const issue=validate(request);
    setError(issue);setCopied('');setMessage(issue ? '' : buildMessage(request));
  }
  const input="block w-full border border-[#DCD2C8] bg-white p-3 text-[#30231E] focus-visible:outline-primary-dark";
  return <section className="order-first lg:order-none border border-line bg-[#FFFCF8] p-6 sm:p-8 text-[#30231E]">
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-primary-dark">Solicitud en VIAJA</p>
    <h2 className="text-2xl font-normal text-[#30231E]">{title}</h2>
    <p className="mt-3 text-sm text-text-muted">{description}</p>
    <form className="mt-6 space-y-4" onSubmit={prepare}>
      <label className="block text-sm font-medium">{dateOptional ? "Fecha preferida (opcional)" : "Fecha"}<input className={input} type="date" value={request.fecha} onChange={e=>update('fecha', e.target.value)} required={!dateOptional}/></label>
      <label className="block text-sm font-medium">Hora preferida (opcional)<input className={input} type="time" value={request.hora} onChange={e=>update('hora',e.target.value)}/></label>
      <label className="block text-sm font-medium">Personas<input className={input} type="number" min="1" max="200" value={request.personas} onChange={e=>update('personas',e.target.value)} required/></label>
      <label className="block text-sm font-medium">Comentarios (opcional)<textarea className={input} maxLength={300} value={request.notas} onChange={e=>update('notas',e.target.value)}/></label>
      {error && <p role="alert" className="text-sm text-primary-dark">{error}</p>}
      <Button type="submit" fullWidth>Preparar solicitud</Button>
    </form>
    {message && <div className="mt-6">
      <p className="text-sm text-text-muted mb-3">Solicitud de prueba. Puedes revisarla y abrir WhatsApp; no se envía automáticamente.</p>
      <textarea aria-label="Mensaje de WhatsApp" readOnly value={message} rows={10} className="w-full bg-surface p-4 text-sm text-text-main whitespace-pre-wrap mb-4 border border-line"/>
      <a href={foodWhatsAppHref(message)} target="_blank" rel="noopener noreferrer" className="flex min-h-12 w-full items-center justify-center bg-primary-dark px-5 py-3 font-medium text-white hover:bg-primary">Abrir WhatsApp</a>
      <Button variant="ghost" size="sm" fullWidth onClick={async()=>{try{await navigator.clipboard.writeText(message);setCopied('Mensaje copiado. No enviado.');}catch{setCopied('Selecciona y copia el texto manualmente.');}}}>Copiar mensaje</Button>
      <p className="mt-2 text-xs text-text-muted" role="status">{copied}</p>
    </div>}
    <p className="mt-4 text-xs text-text-muted">{note}</p>
  </section>;
}
