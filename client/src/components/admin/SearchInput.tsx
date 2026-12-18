import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { inputClass } from './ui';
import { cn } from '../../utils/helpers';

interface Props {
    label: string;
    value: string;
    onSearch: (query: string) => void;
}

export default function SearchInput({ label, value, onSearch }: Props) {
    const [draft, setDraft] = useState(value);
    const input = useRef<HTMLInputElement>(null);
    const timer = useRef<number | undefined>(undefined);
    const submitted = useRef(value);

    useEffect(() => () => window.clearTimeout(timer.current), []);
    useEffect(() => {
        // A search can finish updating the URL after the user has typed more.
        if (value === submitted.current) return;
        window.clearTimeout(timer.current);
        submitted.current = value;
        setDraft(value);
    }, [value]);

    const update = (query: string, immediate = false) => {
        setDraft(query);
        window.clearTimeout(timer.current);
        if (query === submitted.current) return;
        const submit = () => {
            submitted.current = query;
            onSearch(query);
        };
        if (immediate || !query) submit();
        else timer.current = window.setTimeout(submit, 300);
    };

    return (
        <div className="relative w-full sm:w-64">
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
            <input
                ref={input}
                type="search"
                aria-label={label}
                placeholder={`${label}…`}
                className={cn(inputClass(), 'pl-9 pr-9 [&::-webkit-search-cancel-button]:hidden')}
                maxLength={200}
                value={draft}
                onChange={(event) => update(event.target.value)}
                onKeyDown={(event) => {
                    if (event.nativeEvent.isComposing) return;
                    if (event.key === 'Enter') update(draft, true);
                    if (event.key === 'Escape') update('');
                }}
            />
            {draft && (
                <button
                    type="button"
                    aria-label="Clear search"
                    className="absolute inset-y-0 right-0 grid w-9 place-items-center rounded-lg text-slate-500 hover:text-slate-900"
                    onClick={() => {
                        update('');
                        input.current?.focus();
                    }}
                >
                    <X aria-hidden className="size-4" />
                </button>
            )}
        </div>
    );
}
