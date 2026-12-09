[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [ink](../index.md) / createNqtrHandler

# Function: createNqtrHandler()

> **createNqtrHandler**(`options?`): `void`

Defined in: [src/ink/nqtrHandler.ts:90](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/ink/nqtrHandler.ts#L90)

Registers all NQTR-specific Ink hashtag command handlers for managing rooms, time, date,
activities, routines, and quests. Supports commands like `enter room`, `set time`, `set date`,
`add/remove activity`, `add/remove routine`, `start/continue quest`, and `wait`.

## Parameters

### options?

`NqtrHandlerOptions` = `{}`

Optional configuration for time/date conversion, wait logic, and known entity IDs.

## Returns

`void`

## Example

```ts
import { createNqtrHandler } from '@drincs/nqtr/ink';

createNqtrHandler();
```
