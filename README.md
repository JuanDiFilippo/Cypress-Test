# CypressTestStore

Instrucciones rápidas para subir y ejecutar las pruebas en este repositorio:

1. Requisitos

- Node.js (v16+ recomendado)
- npm o yarn

2. Instalar dependencias

```bash
npm install
```

3. Ejecutar tests (interactivo)

```bash
npm run cypress:open
```

4. Ejecutar tests (headless / CI)

```bash
# CypressTestStore

![CI](https://github.com/JuanDiFilippo/Cypress-Test/actions/workflows/cypress.yml/badge.svg?branch=main)

Repositorio con pruebas Cypress. Contiene la suite de ejemplo y el test principal `SmokeTestBank.cy.js`.

Instrucciones rápidas:

1) Requisitos

- Node.js (v16+ recomendado)
- npm o yarn

2) Instalar dependencias

```bash
npm install
```

3) Ejecutar Cypress (interactivo)

```bash
npx cypress open
```

4) Ejecutar un test específico (headless)

```bash
npx cypress run --spec "cypress/e2e/SmokeTestBank.cy.js"
```

También puedes usar los scripts npm:

```bash
npm run cypress:open    # abre la UI
npm run cypress:run     # ejecuta todos los tests en modo headless
```

CI

Este repositorio incluye un workflow de GitHub Actions en `.github/workflows/cypress.yml` que ejecuta las pruebas en pushes a `main`.

Si querés, puedo ejecutar ahora el test `SmokeTestBank.cy.js` localmente o dejar listo todo para CI.

Test específico: OrangeHRM

El test de ejemplo `orangehrm_login.cy.js` usa el sitio de demo de OrangeHRM. Para ejecutarlo localmente en modo headless:

```bash
npx cypress run --spec "cypress/e2e/orangehrm_login.cy.js"
```

URL usada por el test: https://opensource-demo.orangehrmlive.com/

También podés abrir la UI e inspeccionar el test con:

```bash
npx cypress open
```
