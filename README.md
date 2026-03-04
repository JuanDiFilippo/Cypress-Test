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
npm test
```

Notas:
- Ajusta `cypress.config.js` `baseUrl` según la aplicación que estés probando.
- No subas `node_modules` ni las carpetas `cypress/videos`/`cypress/screenshots`.
