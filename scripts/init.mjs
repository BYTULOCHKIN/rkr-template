import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { parseArgs } from 'node:util';
import { format, resolveConfig } from 'prettier';

const root = resolve(import.meta.dirname, '..');
const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
        demo: { type: 'boolean' },
        auth: { type: 'boolean' },
        pages: { type: 'boolean' },
        title: { type: 'string' },
        api: { type: 'string', default: '/api/' },
    },
});
let [name] = positionals;
if (positionals.length > 1) throw new Error('Expected one project name');
if (!name && process.stdin.isTTY) {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    try {
        name = await rl.question('Project slug > ');
        values.title = (await rl.question('Title (defaults to slug) > ')) || name;
        values.api = (await rl.question('API base [/api/] > ')) || values.api;
        for (const key of ['demo', 'auth', 'pages'])
            values[key] = /^y(es)?$/i.test(await rl.question('Include ' + key + '? [y/N] '));
    } finally {
        rl.close();
    }
}
const title = values.title ?? name;
const api = values.api;
if (
    !name ||
    !URL.canParse(api, 'https://example.org') ||
    /[\s$#@\\?]/.test(api) ||
    !/^[a-z][a-z0-9-]{0,100}$/.test(name) ||
    !title.trim() ||
    /[\r\n<>$#&"']/u.test(title) ||
    !/^(?:https?:\/\/[^/]+\/|\/(?!\/))[a-z0-9/_-]*$/i.test(api)
)
    throw new Error('Use a lowercase project slug, plain title and API base ending in /');
const target = resolve(process.cwd() === root ? '..' : '.', name);
process.chdir(root);
const output = (f) => join(target, f);
async function write(f, data) {
    const contents = /\.(ts|tsx|json|html)$/.test(f)
        ? await format(data, { ...(await resolveConfig(join(root, f))), filepath: join(root, f) })
        : data;
    writeFileSync(output(f), contents);
}
mkdirSync(target);
const omit = [
    ...(values.demo ? [] : ['src/modules/Home', 'e2e/accessibility.spec.ts', 'e2e/home.spec.ts']),
    ...(values.auth ? [] : ['src/services/auth']),
    'scripts/init.mjs',
    'scripts/init.test.mjs',
    ...(values.pages ? [] : ['.github/workflows/deploy.yml']),
];
for (const f of [
    'src',
    'public',
    'scripts',
    'e2e',
    '.github',
    '.husky',
    '.editorconfig',
    '.gitattributes',
    '.gitignore',
    '.npmrc',
    '.nvmrc',
    '.prettierignore',
    '.stylelintrc',
    'index.html',
    'knip.json',
    'package.json',
    'package-lock.json',
    'vite.config.ts',
    'vitest.config.ts',
    'playwright.config.ts',
    'tsconfig.app.json',
    'tsconfig.node.json',
    'tsconfig.json',
    'postcss.config.cjs',
    'prettier.config.js',
    'eslint.config.js',
    'commitlint.config.cjs',
    'AGENTS.md',
    'docs',
]) {
    const source = join(root, f);
    if (existsSync(source))
        cpSync(source, output(f), {
            recursive: true,
            filter: (path) => !omit.includes(relative(root, path).split(sep).join('/')),
        });
}
for (const f of ['package.json', 'package-lock.json']) {
    const pkg = JSON.parse(readFileSync(output(f), 'utf8'));
    pkg.name = name;
    if (pkg.packages) pkg.packages[''].name = name;
    if (pkg.scripts) {
        delete pkg.scripts.init;
        delete pkg.scripts['test:cli'];
        pkg.scripts.test = 'vitest run';
    }
    await write(f, JSON.stringify(pkg));
}
await write(
    'index.html',
    readFileSync(output('index.html'), 'utf8').replace('<title>RKR Starter</title>', '<title>' + title + '</title>')
);
const env = 'VITE_API_URL=' + api + '\nVITE_APP_NAME=' + title + '\n';
await write('.env.example', env);
await write('.env', env);
if (!values.demo) {
    const knip = JSON.parse(readFileSync(output('knip.json'), 'utf8'));
    knip.entry.push('src/components/Dialog/Dialog.tsx', 'src/components/Field/TextField.tsx');
    knip.ignoreDependencies = ['@react-hookz/web', '@tanstack/react-hotkeys'];
    await write('knip.json', JSON.stringify(knip));
    mkdirSync(output('src/modules/Home'), { recursive: true });
    await write(
        'src/modules/Home/index.tsx',
        "import {env} from '@/app/env';export default function Home(){return <main id='main' tabIndex={-1}><h1>{env.VITE_APP_NAME}</h1></main>}"
    );
    await write(
        'e2e/home.spec.ts',
        "import AxeBuilder from '@axe-core/playwright';import {test,expect} from '@playwright/test';test('opens the application',async({page})=>{await page.goto('./');await expect(page.getByRole('heading',{level:1})).toBeVisible();expect((await new AxeBuilder({page}).analyze()).violations).toEqual([])})"
    );
}
await write(
    'README.md',
    '# ' +
        title +
        '\n\nUse Node 24. Run npm ci, then npm run dev. Run npm run tsc, npm run lint, npm test and npm run build before release.\n'
);
console.log('Created ' + target);
