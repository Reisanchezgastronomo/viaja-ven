export type CommercialSection='comer'|'programacion'|'experiencia'|'ruta'|'alojamiento'|'transporte'|'ofertas'|'mice'|'integral';
const descriptions:Record<CommercialSection,{unit:string;capacity:string;provider:string;includes:string}>={
 comer:{unit:'Por menú, producto o consumo acordado',capacity:'Mesa o cantidad según establecimiento',provider:'Establecimiento seleccionado; adhesión pendiente',includes:'La oferta elegida; carta, menú o merienda según acuerdo'},
 programacion:{unit:'Por persona o grupo, según actividad',capacity:'Cupo y duración según anfitrión',provider:'Anfitrión/organizador por validar',includes:'Actividad y materiales o degustación especificados en la cotización'},
 experiencia:{unit:'Por persona o servicio',capacity:'Según actividad y prestador',provider:'Anfitrión local por validar',includes:'Experiencia elegida; consumos y extras según cotización'},
 ruta:{unit:'Por persona o grupo, según etapas',capacity:'Según paradas y prestadores',provider:'Prestadores de cada etapa por validar',includes:'Solo las etapas y servicios seleccionados y acordados'},
 alojamiento:{unit:'Por noche y unidad; paquete si se acuerda',capacity:'Habitaciones y huéspedes según alojamiento',provider:'Alojamiento seleccionado; adhesión pendiente',includes:'Estancia y únicamente los servicios confirmados'},
 transporte:{unit:'Por traslado, vehículo, pasajero o recorrido',capacity:'Según vehículo, operador y condiciones de seguridad',provider:'Operador habilitado por validar',includes:'Trayecto y modalidad elegidos; extras por acuerdo'},
 ofertas:{unit:'Según el servicio y beneficio acordados',capacity:'Según prestador y vigencia',provider:'Prestador del servicio por validar',includes:'Beneficio e inclusiones únicamente si se confirman'},
 mice:{unit:'Por participante o grupo con desglose',capacity:'Según agenda, logística y anfitriones',provider:'Prestadores de cada servicio por validar',includes:'Servicios y experiencias elegidos en propuesta para el grupo'},
 integral:{unit:'Por participante o grupo con desglose',capacity:'Según obrador, anfitriones y logística',provider:'Maestros y prestadores locales por validar',includes:'Café, obrador y merienda; complementos opcionales cotizados aparte'},
};
export default function CommercialTerms({section,includes,unit,scope,curation=true}:{section:CommercialSection;includes?:string;unit?:string;scope?:string;curation?:boolean}){
 const t=descriptions[section];
 const support = section==='transporte'||section==='alojamiento';
 const criteria = section==='transporte'?'seguridad, capacidad, trayecto y cumplimiento del servicio':section==='alojamiento'?'hospitalidad, condiciones, cumplimiento e identidad territorial cuando corresponda':section==='ofertas'?'ventaja económica real, vigencia y control de los servicios incluidos':section==='mice'?'interpretación patrimonial y cultural, capacidad, coordinación y logística del programa':section==='comer'?'autenticidad, procedencia, maestría y consistencia del servicio':'investigación, interpretación patrimonial y cultural, inmersión y calidad operativa';
 return <div className="mt-6 border-y border-line py-5 text-[#30231E]">
   <h3 className="text-base font-semibold">Condiciones de contratación</h3>
   <dl className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
     <div><dt className="text-xs font-semibold text-primary-dark">Qué incluye</dt><dd className="mt-1 leading-relaxed">{includes||t.includes}</dd></div>
     <div><dt className="text-xs font-semibold text-primary-dark">Precio</dt><dd className="mt-1 leading-relaxed">Por cotizar · {unit||t.unit}</dd></div>
     <div><dt className="text-xs font-semibold text-primary-dark">Capacidad y disponibilidad</dt><dd className="mt-1 leading-relaxed">Por confirmar · {t.capacity}{scope?' · '+scope:''}</dd></div>
     <div><dt className="text-xs font-semibold text-primary-dark">Quién responde</dt><dd className="mt-1 leading-relaxed">{t.provider}. VIAJA coordina la consulta.</dd></div>
   </dl>
   {curation&&<div className="mt-4 border-l-2 border-primary-dark pl-3 text-xs leading-relaxed text-[#51443C]"><p className="font-semibold text-primary-dark">{support?'Verificación del servicio · Sello Valor':'Sello Valor · Tradición, excelencia e inmersión'}</p><p className="mt-1">Criterios: {criteria}. Preparación y seguimiento de MASTERITY OPS según el alcance; evaluación pendiente. No acredita un sello concedido.</p></div>}
   <p className="mt-3 text-xs leading-relaxed text-[#51443C]">Solicita por WhatsApp → recibe precio total y condiciones → confirma y acuerda el pago. No hay cobro ni reserva automática.</p>
 </div>;
}
