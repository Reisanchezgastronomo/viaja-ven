'use client';

interface FiltersBarProps {
    activeCategory: string;
    onCategoryChange: (category: string) => void;
    options?: { value: string; label: string }[];
    label?: string;
    wrap?: boolean;
}

const categories = [
    { value: 'all', label: 'Todos' },
    { value: 'comida típica', label: 'Comida típica' },
    { value: 'café y postres', label: 'Café, pan y dulces' },
    { value: 'cerveza artesanal', label: 'Cerveza' },
    { value: 'alemana', label: 'Alemana' },
    { value: 'paseos cortos', label: 'Paisajes' },
    { value: 'familiar', label: 'Mercado local' },
];

export default function FiltersBar({
    activeCategory,
    onCategoryChange,
    options = categories,
    label = "Filtrar por categoría",
    wrap = false,
}: FiltersBarProps) {
    return (
        <div className={wrap ? "flex flex-wrap gap-2 pb-2" : "flex gap-2 overflow-x-auto pb-2 scrollbar-hide"} role="tablist" aria-label={label}>
            {options.map((cat) => {
                const isActive = activeCategory === cat.value;
                return (
                    <button
                        key={cat.value}
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => onCategoryChange(cat.value)}
                        className={`whitespace-nowrap px-4 py-2.5 text-sm font-medium transition-colors duration-200 cursor-pointer flex items-center gap-1.5 ${isActive
                            ? 'border-b-2 border-primary-dark text-primary-dark'
                            : 'border-b-2 border-transparent text-text-main hover:border-primary-dark hover:text-primary-dark'
                            }`}
                    >
                        {cat.label}
                    </button>
                );
            })}
        </div>
    );
}
