import { env } from '@/app/env';
import { useEntrance } from '@/hooks/useEntrance';
import { Examples } from './Examples';
import { Search } from './Search';
import s from './style.module.css';
import { Theme } from './Theme';

export default function Home() {
    const art = useEntrance(12, 0.32);
    return (
        <div className={s.page}>
            <header className={s.bar}>
                <strong>
                    <img src={import.meta.env.BASE_URL + 'icon.svg'} width="36" height="36" alt="" />
                    {env.VITE_APP_NAME}
                </strong>
                <Search />
                <Theme />
            </header>
            <main id="main" tabIndex={-1}>
                <div className={s.hero}>
                    <small>REACT / TYPESCRIPT</small>
                    <h1>
                        Component
                        <br />
                        playground<span>.</span>
                    </h1>
                    <p>Try the building blocks of your next project.</p>
                    <div ref={art} className={s.art} aria-hidden="true">
                        <i />
                        <i />
                        <i />
                    </div>
                </div>
                <Examples />
            </main>
        </div>
    );
}
