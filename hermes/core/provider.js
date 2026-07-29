/**
 * Leverandørabstraksjon.
 *
 * HERMES kjører fullt ut uten API-nøkkel: agentene genererer deterministisk fra
 * korpuset i hermes/data. Er ANTHROPIC_API_KEY satt, brukes modellen i tillegg
 * til å berike og skrive om utvalgte felt. Feiler kallet, faller vi tilbake til
 * det deterministiske resultatet — en syklus skal aldri stoppe på nettverksfeil.
 */

import { createAnthropicProvider } from './anthropic.js';

const nullProvider = {
  name: 'corpus',
  enabled: false,
  async complete() {
    return null;
  },
  stats: { calls: 0, failures: 0, tokensIn: 0, tokensOut: 0 }
};

export function createProvider(env = process.env, options = {}) {
  if (options.forceLocal || env.HERMES_PROVIDER === 'corpus') return nullProvider;
  if (env.ANTHROPIC_API_KEY) return createAnthropicProvider(env);
  return nullProvider;
}

export { nullProvider };
