import { defineRailway, github, project, service } from 'railway/iac'

export const partial = 'agentic-chat'

const deployTargets: Record<string, { branch: string; mode: string }> = {
  production: { branch: 'main', mode: 'production' },
}

const sharedWatchPatterns = ['packages/**', '.nvmrc', 'package.json', 'bun.lock', 'tsconfig.json', 'tsconfig.base.json']

export default defineRailway(ctx => {
  const environment = ctx.environment ?? ''

  const target = deployTargets[environment]
  if (!target) throw new Error(`No agentic-chat deploy target for Railway environment "${environment}"`)

  const { branch, mode } = target
  const source = github('shapeshift/agentic-chat', { branch, checkSuites: true })

  const server = service('agentic-server', {
    source,
    build: {
      builder: 'RAILPACK',
      buildCommand: 'bun run build:server',
      watchPatterns: ['apps/agentic-server/**', ...sharedWatchPatterns],
    },
    deploy: {
      startCommand: 'bun apps/agentic-server/dist/server.js',
      healthcheckPath: '/health',
      healthcheckTimeout: 100,
      restartPolicyType: 'ON_FAILURE',
    },
    replicas: { 'us-west2': 1 },
  })

  const chat = service('agentic-chat', {
    source,
    build: {
      builder: 'RAILPACK',
      buildCommand: `bun run build:chat -- --mode ${mode}`,
      watchPatterns: ['apps/agentic-chat/**', 'apps/agentic-server/**', ...sharedWatchPatterns],
    },
    deploy: {
      healthcheckPath: '/',
      restartPolicyType: 'ALWAYS',
    },
    replicas: { 'us-west2': 1 },
  })

  return project('agentic-chat', {
    // @ts-expect-error project() passes this through to Railway, but railway@3.20.3's types omit it
    variables: { managed: false },
    resources: [server, chat],
  })
})
