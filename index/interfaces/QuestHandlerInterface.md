[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / QuestHandlerInterface

# Interface: QuestHandlerInterface

Defined in: [src/interface/quest/QuestHandlerInterface.ts:7](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/interface/quest/QuestHandlerInterface.ts#L7)

Handler that manages the quests registered in the game.

## Properties

### completedQuests

> `readonly` **completedQuests**: [`QuestInterface`](QuestInterface.md)[]

Defined in: [src/interface/quest/QuestHandlerInterface.ts:23](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/interface/quest/QuestHandlerInterface.ts#L23)

The quests that are completed.

***

### failedQuests

> `readonly` **failedQuests**: [`QuestInterface`](QuestInterface.md)[]

Defined in: [src/interface/quest/QuestHandlerInterface.ts:27](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/interface/quest/QuestHandlerInterface.ts#L27)

The quests that are failed.

***

### inProgressQuests

> `readonly` **inProgressQuests**: [`QuestInterface`](QuestInterface.md)[]

Defined in: [src/interface/quest/QuestHandlerInterface.ts:19](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/interface/quest/QuestHandlerInterface.ts#L19)

The quests that are in progress.

***

### notStartedQuests

> `readonly` **notStartedQuests**: [`QuestInterface`](QuestInterface.md)[]

Defined in: [src/interface/quest/QuestHandlerInterface.ts:31](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/interface/quest/QuestHandlerInterface.ts#L31)

The quests that are not started.

***

### quests

> `readonly` **quests**: [`QuestInterface`](QuestInterface.md)[]

Defined in: [src/interface/quest/QuestHandlerInterface.ts:11](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/interface/quest/QuestHandlerInterface.ts#L11)

The quests registered in the game.

***

### startedQuests

> `readonly` **startedQuests**: [`QuestInterface`](QuestInterface.md)[]

Defined in: [src/interface/quest/QuestHandlerInterface.ts:15](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/interface/quest/QuestHandlerInterface.ts#L15)

The quests that are started, so they are in progress or completed or failed.

## Methods

### find()

> **find**(`id`): [`QuestInterface`](QuestInterface.md) \| `undefined`

Defined in: [src/interface/quest/QuestHandlerInterface.ts:37](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/interface/quest/QuestHandlerInterface.ts#L37)

Get the quest by the id.

#### Parameters

##### id

`string`

The id of the quest.

#### Returns

[`QuestInterface`](QuestInterface.md) \| `undefined`

The quest with the id, or `undefined` if not found.

***

### startsStageMustBeStarted()

> **startsStageMustBeStarted**(`props`): `Promise`\<`void`\>

Defined in: [src/interface/quest/QuestHandlerInterface.ts:42](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/interface/quest/QuestHandlerInterface.ts#L42)

Start the current stage of every quest whose current stage must be started automatically.

#### Parameters

##### props

`OnRunProps`

The props passed to the functions triggered by the stages. See [OnRunProps](OnRunProps.md).

#### Returns

`Promise`\<`void`\>
