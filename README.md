# windsurf-malibu

Windsurf MCP and custom endpoint setup for Malibu for [Malibu](https://malibu.tech), an OpenAI-compatible router serving 52+ uncensored, hardware-attested Intel TDX / NVIDIA TEE, and frontier models from `https://api.malibu.tech/v1`.

Get an API key at [malibu.tech/console/keys](https://malibu.tech/console/keys/?ref=ghwindsurf) (1M free tokens/day on `zai-org/glm-5.3-flash-uncensored`, plus Malibu Plans: Starter Plan, Builder Plan, Pro Plan, Max Plan).

## Install

```bash
npm install @malibu-ai/windsurf
```

## Quick Start (Windsurf)

```js
import { generateWithMalibu } from "@malibu-ai/windsurf";

const text = await generateWithMalibu("Draft a concise product intro.", { tee: true });
console.log(text);
```

## Featured Models

- `deepseek/deepseek-v4.1-flash` (default)
- `deepseek/deepseek-v4.1-flash-uncensored`
- `deepseek/deepseek-v4.1-flash-uncensored-tee`
- `zai-org/glm-5.3-flash-uncensored`
- `moonshotai/kimi-k3.1-pro-uncensored`
- `claude-sonnet-5-5`
- `gpt-6.2-astra`

## Links

- API Keys: https://malibu.tech/console/keys/?ref=ghwindsurf
- Endpoint: `https://api.malibu.tech/v1`
- Agent Skill: https://get.malibu.tech/skill.md
