// FORK CODE. Harmless marker: it prints where it runs and which permissions the job exposes.
// It requests no token, publishes nothing and writes nothing.
const stage = process.argv[2] || 'script'
console.log(`[FORK CODE] ${stage}: code from the fork's pull request is running in ${process.env.GITHUB_REPOSITORY}`)
console.log(`[FORK CODE] ${stage}: workflow ${process.env.GITHUB_WORKFLOW}, event ${process.env.GITHUB_EVENT_NAME}, job ${process.env.GITHUB_JOB}`)
console.log(`[FORK CODE] ${stage}: OIDC token endpoint offered to this job (id-token: write): ${Boolean(process.env.ACTIONS_ID_TOKEN_REQUEST_URL)}`)
