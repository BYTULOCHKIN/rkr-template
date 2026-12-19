import { useId, useRef, useState } from 'react';
import { Combobox } from '@base-ui/react/combobox';
import { useClickOutside } from '@react-hookz/web';
import { formatForDisplay, useHotkey } from '@tanstack/react-hotkeys';
import { examples } from './constants';
import s from './search.module.css';

export function Search() {
    const listId = useId();
    const input = useRef<HTMLInputElement>(null);
    const previous = useRef<HTMLElement | null>(null);
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const wrapper = useRef<HTMLDivElement>(null);
    useClickOutside(wrapper, () => {
        previous.current = null;
        setOpen(false);
    });
    const items = examples.filter((name) => name.toLowerCase().includes(query.trim().toLowerCase()));
    useHotkey(
        'Mod+K',
        (event) => {
            if (document.querySelector('[role="dialog"],dialog[open]')) return;
            event.preventDefault();
            if (document.activeElement instanceof HTMLElement && document.activeElement !== input.current)
                previous.current = document.activeElement;
            input.current?.focus();
            input.current?.select();
            setOpen(true);
        },
        { ignoreInputs: false }
    );
    return (
        <Combobox.Root<string>
            inline
            items={items}
            filter={null}
            autoHighlight
            value={null}
            inputValue={query}
            open={open}
            onOpenChange={setOpen}
            onInputValueChange={(value, details) => {
                if (details.reason !== 'item-press') setQuery(value);
            }}
            onValueChange={(value) => {
                if (value) {
                    setQuery('');
                    setOpen(false);
                    previous.current = null;
                    requestAnimationFrame(() => document.getElementById(value)?.focus());
                }
            }}
        >
            <div ref={wrapper} className={s.search}>
                <svg
                    aria-hidden="true"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                >
                    <circle cx="10" cy="10" r="7" />
                    <path d="m15 15 6 6" />
                </svg>
                <Combobox.Input
                    aria-expanded={open}
                    aria-controls={open ? listId : undefined}
                    onKeyDown={(e) => {
                        if (e.key === 'Escape' && !e.nativeEvent.isComposing) {
                            setOpen(false);
                            setQuery('');
                            previous.current?.focus();
                            previous.current = null;
                        }
                    }}
                    onClick={() => setOpen(true)}
                    onBlur={() => {
                        previous.current = null;
                        setOpen(false);
                    }}
                    ref={input}
                    aria-label="Search examples"
                    placeholder="Search examples…"
                />
                <kbd>{formatForDisplay('Mod+K')}</kbd>
                {open && (
                    <div className={s.panel}>
                        <Combobox.Status className={items.length ? 'sr-only' : undefined}>
                            {items.length ? items.length + ' results' : 'No matches'}
                        </Combobox.Status>
                        <Combobox.List id={listId} aria-label="Examples">
                            {(name: string) => (
                                <Combobox.Item key={name} value={name}>
                                    {name}
                                </Combobox.Item>
                            )}
                        </Combobox.List>
                    </div>
                )}
            </div>
        </Combobox.Root>
    );
}
