import './style.css'
import typescriptLogo from './typescript.svg'
import viteLogo from '/vite.svg'

// 1. Import ALTCHA assets
import 'altcha/external';
import 'altcha/altcha.css';

// 2. Create `altcha_worker.ts` file

// 3. Set `workerurl="./altcha_worker.js"` on the widget or alternatively define `altchaCreateWorker`, see below:

/*
globalThis.altchaCreateWorker = () => new Worker(new URL('./altcha_worker.js', import.meta.url), {
  type: 'module',
});
*/

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://www.typescriptlang.org/" target="_blank">
      <img src="${typescriptLogo}" class="logo vanilla" alt="TypeScript logo" />
    </a>
    <h1>Vite + TypeScript</h1>
    <div class="card">


      <altcha-widget
        workerurl="./altcha_worker.js"
        test
      ></altcha-widget>


    </div>
    <p class="read-the-docs">
      Click on the Vite and TypeScript logos to learn more
    </p>
  </div>
`
