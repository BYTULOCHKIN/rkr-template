import { useRef, useState } from 'react';
import { useClickOutside } from '@react-hookz/web';
import { useHotkey } from '@tanstack/react-hotkeys';
import { motion, useReducedMotion } from 'motion/react';
import { examples } from './constants';
import s from './search.module.css';

export function Search() {
    const input = useRef<HTMLInputElement>(null);
    const wrap = useRef<HTMLDivElement>(null);
    const previous = useRef<HTMLElement | null>(null);
    const [text, setText] = useState('');
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);
    const reduced = useReducedMotion();
    const matches = examples.filter((name) => name.toLowerCase().includes(text.trim().toLowerCase()));
    useClickOutside(wrap, () => setOpen(false));
    useHotkey(
        'Mod+K',
        (event) => {
            event.preventDefault();
            if (document.querySelector('dialog[open]')) return;
            if (document.activeElement instanceof HTMLElement && document.activeElement !== input.current)
                previous.current = document.activeElement;
            input.current?.focus();
            input.current?.select();
            setOpen(true);
        },
        { ignoreInputs: false }
    );
    function select(name: string) {
        setText('');
        setOpen(false);
        setActive(0);
        document.getElementById(name)?.focus();
    }
    return (
        <div ref={wrap} className={s.search}>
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
            <input
                ref={input}
                role="combobox"
                aria-label="Search examples"
                placeholder="Search examples…"
                aria-expanded={open}
                aria-controls={open ? 'results' : undefined}
                aria-autocomplete="list"
                aria-activedescendant={open && matches.length ? 'result-' + active : undefined}
                value={text}
                onFocus={() => setOpen(true)}
                onClick={() => setOpen(true)}
                onBlur={() => {
                    setOpen(false);
                    previous.current = null;
                }}
                onChange={(e) => {
                    setText(e.target.value);
                    setActive(0);
                    setOpen(true);
                }}
                onKeyDown={(e) => {
                    if (e.nativeEvent.isComposing) return;
                    if (e.key === 'Escape') {
                        setOpen(false);
                        setText('');
                        setActive(0);
                        previous.current?.focus();
                        return;
                    }
                    if (e.key === 'Enter' && open && matches[active]) select(matches[active]);
                    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                        e.preventDefault();
                        setOpen(true);
                        if (matches.length)
                            setActive((active + (e.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length);
                    }
                }}
            />
            <kbd>{/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl'} K</kbd>
            {open && (
                <motion.div
                    className={s.panel}
                    initial={reduced ? false : { y: -5 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.14, ease: 'easeOut' }}
                >
                    <div role="listbox" aria-label="Examples" id="results">
                        {matches.map((name, i) => (
                            <div
                                key={name}
                                role="option"
                                id={'result-' + i}
                                aria-selected={i === active}
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => select(name)}
                            >
                                {name}
                            </div>
                        ))}
                    </div>
                    {!matches.length && <p role="status">No matches</p>}
                </motion.div>
            )}
        </div>
    );
}
