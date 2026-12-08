import { defineRailway, github, project, service } from 'railway/iac'

export const partial = 'agentic-chat'

const deployBranches: Record<string, string> = {
  production: 'main',
}

const sharedWatchPatterns = [
  'packages/**',
  '.nvmrc',
  'package.json',
  'bun.lock',
  'tsconfig.json',
  'tsconfig.base.json',
  '.env',
  '.env.production',
]

export default defineRailway(ctx => {
  const environment = ctx.environment ?? ''

  const branch = deployBranches[environment]
  if (!branch) throw new Error(`No agentic-chat deploy target for Railway environment "${environment}"`)

  const source = github('shapeshift/agentic-chat', { branch, checkSuites: true })

  const server = service('agentic-server', {
    source,
    build: {
      builder: 'RAILPACK',
      buildCommand: 'bun run build:server',
      watchPatterns: ['apps/agentic-server/**', ...sharedWatchPatterns],
    },
    deploy: {
      startCommand: 'bun --env-file=.env --env-file=.env.production apps/agentic-server/dist/server.js',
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
      buildCommand: 'bun run build:chat',
      watchPatterns: ['apps/agentic-chat/**', 'apps/agentic-server/**', ...sharedWatchPatterns],
    },
    deploy: {
      healthcheckPath: '/',
      restartPolicyType: 'ALWAYS',
    },
    replicas: { 'us-west2': 1 },
  })

  return project('agentic-chat', {
    variables: { managed: false },
    resources: [server, chat],
  })
})
