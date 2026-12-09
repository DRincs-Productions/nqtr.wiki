[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / QuestProps

# Interface: QuestProps

Defined in: [src/interface/quest/QuestProps.ts:4](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/interface/quest/QuestProps.ts#L4)

## Properties

### description?

> `optional` **description?**: `string`

Defined in: [src/interface/quest/QuestProps.ts:14](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/interface/quest/QuestProps.ts#L14)

The description of the quest.

#### Default

```ts
""
```

***

### icon?

> `optional` **icon?**: `string`

Defined in: [src/interface/quest/QuestProps.ts:19](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/interface/quest/QuestProps.ts#L19)

The icon of the quest.

#### Default

```ts
undefined
```

***

### image?

> `optional` **image?**: `string`

Defined in: [src/interface/quest/QuestProps.ts:23](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/interface/quest/QuestProps.ts#L23)

The image of the quest.

***

### inDevelopment?

> `optional` **inDevelopment?**: `boolean`

Defined in: [src/interface/quest/QuestProps.ts:28](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/interface/quest/QuestProps.ts#L28)

If the quest is in development.

#### Default

```ts
false
```

***

### name?

> `optional` **name?**: `string`

Defined in: [src/interface/quest/QuestProps.ts:9](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/interface/quest/QuestProps.ts#L9)

The name of the quest.

#### Default

```ts
""
```

***

### onContinue?

> `optional` **onContinue?**: [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`QuestInterface`](QuestInterface.md)\>

Defined in: [src/interface/quest/QuestProps.ts:36](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/interface/quest/QuestProps.ts#L36)

The function that will be executed when a stage end in the quest.

***

### onStart?

> `optional` **onStart?**: [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`QuestInterface`](QuestInterface.md)\>

Defined in: [src/interface/quest/QuestProps.ts:32](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/interface/quest/QuestProps.ts#L32)

The function that will be executed when the quest starts.
