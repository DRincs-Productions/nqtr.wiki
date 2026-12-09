[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / NqtrTestingAPI

# Interface: NqtrTestingAPI

Defined in: [src/testing.ts:128](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L128)

Direct reads return registered domain objects; no React hook or cache is involved.

## Extends

- [`NqtrTestingActions`](NqtrTestingActions.md)

## Methods

### addActivity()

> **addActivity**(`roomId`, `activityId`): `Promise`\<`void`\>

Defined in: [src/testing.ts:15](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L15)

#### Parameters

##### roomId

`string`

##### activityId

`string`

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`NqtrTestingActions`](NqtrTestingActions.md).[`addActivity`](NqtrTestingActions.md#addactivity)

***

### addCommitment()

> **addCommitment**(`roomId`, `commitmentId`): `Promise`\<`void`\>

Defined in: [src/testing.ts:17](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L17)

#### Parameters

##### roomId

`string`

##### commitmentId

`string`

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`NqtrTestingActions`](NqtrTestingActions.md).[`addCommitment`](NqtrTestingActions.md#addcommitment)

***

### continueQuest()

> **continueQuest**(`questId`): `Promise`\<`boolean`\>

Defined in: [src/testing.ts:22](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L22)

#### Parameters

##### questId

`string`

#### Returns

`Promise`\<`boolean`\>

#### Inherited from

[`NqtrTestingActions`](NqtrTestingActions.md).[`continueQuest`](NqtrTestingActions.md#continuequest)

***

### getActivities()

> **getActivities**(): [`ActivityInterface`](ActivityInterface.md)[]

Defined in: [src/testing.ts:131](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L131)

#### Returns

[`ActivityInterface`](ActivityInterface.md)[]

***

### getCommitments()

> **getCommitments**(): [`CommitmentInterface`](CommitmentInterface.md)[]

Defined in: [src/testing.ts:132](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L132)

#### Returns

[`CommitmentInterface`](CommitmentInterface.md)[]

***

### getCurrentRoom()

> **getCurrentRoom**(): [`RoomInterface`](RoomInterface.md) \| `undefined`

Defined in: [src/testing.ts:129](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L129)

#### Returns

[`RoomInterface`](RoomInterface.md) \| `undefined`

***

### getQuests()

> **getQuests**(): [`QuestInterface`](QuestInterface.md)[]

Defined in: [src/testing.ts:134](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L134)

#### Returns

[`QuestInterface`](QuestInterface.md)[]

***

### getRooms()

> **getRooms**(): [`RoomInterface`](RoomInterface.md)[]

Defined in: [src/testing.ts:130](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L130)

#### Returns

[`RoomInterface`](RoomInterface.md)[]

***

### getRoutine()

> **getRoutine**(): [`CommitmentInterface`](CommitmentInterface.md)[]

Defined in: [src/testing.ts:133](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L133)

#### Returns

[`CommitmentInterface`](CommitmentInterface.md)[]

***

### goToRoom()

> **goToRoom**(`roomId`): `Promise`\<`void`\>

Defined in: [src/testing.ts:12](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L12)

#### Parameters

##### roomId

`string`

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`NqtrTestingActions`](NqtrTestingActions.md).[`goToRoom`](NqtrTestingActions.md#gotoroom)

***

### increaseDate()

> **increaseDate**(`days`, `hour?`): `Promise`\<`void`\>

Defined in: [src/testing.ts:14](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L14)

#### Parameters

##### days

`number`

##### hour?

`number`

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`NqtrTestingActions`](NqtrTestingActions.md).[`increaseDate`](NqtrTestingActions.md#increasedate)

***

### increaseTime()

> **increaseTime**(`amount`): `Promise`\<`void`\>

Defined in: [src/testing.ts:13](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L13)

#### Parameters

##### amount

`number`

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`NqtrTestingActions`](NqtrTestingActions.md).[`increaseTime`](NqtrTestingActions.md#increasetime)

***

### removeActivity()

> **removeActivity**(`roomId`, `activityId`): `Promise`\<`void`\>

Defined in: [src/testing.ts:16](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L16)

#### Parameters

##### roomId

`string`

##### activityId

`string`

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`NqtrTestingActions`](NqtrTestingActions.md).[`removeActivity`](NqtrTestingActions.md#removeactivity)

***

### removeRoutine()

> **removeRoutine**(`commitmentId`): `Promise`\<`void`\>

Defined in: [src/testing.ts:18](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L18)

#### Parameters

##### commitmentId

`string`

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`NqtrTestingActions`](NqtrTestingActions.md).[`removeRoutine`](NqtrTestingActions.md#removeroutine)

***

### runActivity()

> **runActivity**(`activityId`): `Promise`\<`unknown`\>

Defined in: [src/testing.ts:19](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L19)

#### Parameters

##### activityId

`string`

#### Returns

`Promise`\<`unknown`\>

#### Inherited from

[`NqtrTestingActions`](NqtrTestingActions.md).[`runActivity`](NqtrTestingActions.md#runactivity)

***

### runCommitment()

> **runCommitment**(`commitmentId`): `Promise`\<`unknown`\>

Defined in: [src/testing.ts:20](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L20)

#### Parameters

##### commitmentId

`string`

#### Returns

`Promise`\<`unknown`\>

#### Inherited from

[`NqtrTestingActions`](NqtrTestingActions.md).[`runCommitment`](NqtrTestingActions.md#runcommitment)

***

### startQuest()

> **startQuest**(`questId`): `Promise`\<`void`\>

Defined in: [src/testing.ts:21](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L21)

#### Parameters

##### questId

`string`

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`NqtrTestingActions`](NqtrTestingActions.md).[`startQuest`](NqtrTestingActions.md#startquest)
