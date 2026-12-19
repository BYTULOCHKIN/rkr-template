import { useRef, useState } from 'react';
import { env } from '@/app/env';
import { motion, useReducedMotion } from 'motion/react';
import { toast } from 'sonner';
import { Button } from '@/components/Button/Button';
import { examples } from './constants';
import { Search } from './Search';
import s from './style.module.css';

export default function Home() {
    const reduced = useReducedMotion();
    const [count, setCount] = useState(0);
    const dialog = useRef<HTMLDialogElement>(null);
    return (
        <div className={s.page}>
            <header className={s.bar}>
                <strong>
                    <img src={import.meta.env.BASE_URL + 'icon.svg'} width="36" height="36" alt="" />
                    {env.VITE_APP_NAME}
                </strong>
                <Search />
            </header>
            <main>
                <div className={s.hero}>
                    <small>REACT / TYPESCRIPT</small>
                    <h1>
                        Component
                        <br />
                        playground<span>.</span>
                    </h1>
                    <p>Try the building blocks of your next project.</p>
                    <motion.div
                        initial={reduced ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.32, ease: 'easeOut' }}
                        className={s.art}
                        aria-hidden="true"
                    >
                        <i />
                        <i />
                        <i />
                    </motion.div>
                </div>
                <div className={s.grid}>
                    {examples.map((name, index) => (
                        <section key={name} id={name} tabIndex={-1} aria-label={name}>
                            <small>0{index + 1}</small>
                            <h2>{name}</h2>
                            {index === 0 ? (
                                <div className={s.row}>
                                    <Button
                                        size="medium"
                                        aria-label="Decrease"
                                        disabled={!count}
                                        onClick={() => setCount(count - 1)}
                                    >
                                        −
                                    </Button>
                                    <output aria-label="Count">{count}</output>
                                    <Button size="medium" aria-label="Increase" onClick={() => setCount(count + 1)}>
                                        +
                                    </Button>
                                </div>
                            ) : index === 1 ? (
                                <form
                                    className={s.row}
                                    onSubmit={(event) => {
                                        event.preventDefault();
                                        toast.success('Valid email. Nothing was sent.');
                                    }}
                                >
                                    <input type="email" required aria-label="Email" placeholder="you@example.com" />
                                    <Button size="medium" type="submit">
                                        Check
                                    </Button>
                                </form>
                            ) : (
                                <>
                                    <Button size="medium" onClick={() => dialog.current?.showModal()}>
                                        Open dialog
                                    </Button>
                                    <dialog ref={dialog} aria-labelledby="dialog-title">
                                        <h2 id="dialog-title">Native dialog</h2>
                                        <p>Press Escape or use the close button.</p>
                                        <Button onClick={() => dialog.current?.close()}>Close</Button>
                                    </dialog>
                                </>
                            )}
                        </section>
                    ))}
                </div>
            </main>
        </div>
    );
}
