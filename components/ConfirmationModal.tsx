'use client';

import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { whatsappUrl } from '@/lib/contact';
import { getAnchorProposal } from '@/lib/anchor-proposals';
import type { Itinerary } from '@/lib/types';

interface ConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    itinerary: Itinerary | null;
}

export default function ConfirmationModal({ isOpen, onClose, itinerary }: ConfirmationModalProps) {
    if (!itinerary) return null;
    const anchor = getAnchorProposal(itinerary.proposalSlug);
    const message = [
        anchor ? 'VIAJA con ' + anchor.company + ' | Propuesta demostrativa, no reserva' : 'Venezuela Auténtica · VIAJA | Consulta de disponibilidad',
        'Referencia: ' + itinerary.id + ' · Canal: WhatsApp',
        'Fecha: ' + itinerary.date + ' · Personas: ' + itinerary.groupSize,
        'Ritmo: ' + itinerary.pace + ' · Presupuesto: ' + itinerary.budget,
        'Duración aproximada: ' + itinerary.totalDuration + ' minutos',
        ...itinerary.items.map(({ time, experience, notes }) =>
            [time, experience.title, experience.locationName, notes].filter(Boolean).join(' · ')
        ),
        anchor ? 'Me interesa conversar sobre la implantación de este modelo como empresa ancla.' : '¿Podrían confirmar la recepción de esta consulta e indicarme disponibilidad y condiciones?',
    ].join('\n');

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={anchor ? "Conversar sobre la propuesta" : "Consultar disponibilidad"}>
            <p className="mb-4 text-sm text-text-muted">
                {anchor ? 'Envía voluntariamente esta demostración desde tu WhatsApp para conversar con Dirección Ejecutiva. No es una solicitud de reserva.' : 'Revisa tu plan y envíalo desde tu WhatsApp. El equipo deberá confirmar la recepción, los cupos y las condiciones antes de cualquier reserva.'}
            </p>
            <div className="mb-4 max-h-60 overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-line bg-surface p-4 text-sm">{message}</div>
            <Button href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" fullWidth>
                Abrir mi solicitud en WhatsApp
            </Button>
        </Modal>
    );
}
