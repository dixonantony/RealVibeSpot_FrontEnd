import nextVitals from 'eslint-config-next/core-web-vitals'
const config = [...nextVitals, { ignores: ['out/**','.next/**','next-env.d.ts','test-results/**','playwright-report/**'] }]
export default config