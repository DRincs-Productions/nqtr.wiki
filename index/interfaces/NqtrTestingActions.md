[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / NqtrTestingActions

# Interface: NqtrTestingActions

Defined in: [src/testing.ts:11](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L11)

Actions applications can replace with their UI-aware implementations.

## Extended by

- [`NqtrTestingAPI`](NqtrTestingAPI.md)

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

***

### continueQuest()

> **continueQuest**(`questId`): `Promise`\<`boolean`\>

Defined in: [src/testing.ts:22](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L22)

#### Parameters

##### questId

`string`

#### Returns

`Promise`\<`boolean`\>

***

### goToRoom()

> **goToRoom**(`roomId`): `Promise`\<`void`\>

Defined in: [src/testing.ts:12](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L12)

#### Parameters

##### roomId

`string`

#### Returns

`Promise`\<`void`\>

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

***

### increaseTime()

> **increaseTime**(`amount`): `Promise`\<`void`\>

Defined in: [src/testing.ts:13](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L13)

#### Parameters

##### amount

`number`

#### Returns

`Promise`\<`void`\>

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

***

### removeRoutine()

> **removeRoutine**(`commitmentId`): `Promise`\<`void`\>

Defined in: [src/testing.ts:18](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L18)

#### Parameters

##### commitmentId

`string`

#### Returns

`Promise`\<`void`\>

***

### runActivity()

> **runActivity**(`activityId`): `Promise`\<`unknown`\>

Defined in: [src/testing.ts:19](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L19)

#### Parameters

##### activityId

`string`

#### Returns

`Promise`\<`unknown`\>

***

### runCommitment()

> **runCommitment**(`commitmentId`): `Promise`\<`unknown`\>

Defined in: [src/testing.ts:20](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L20)

#### Parameters

##### commitmentId

`string`

#### Returns

`Promise`\<`unknown`\>

***

### startQuest()

> **startQuest**(`questId`): `Promise`\<`void`\>

Defined in: [src/testing.ts:21](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L21)

#### Parameters

##### questId

`string`

#### Returns

`Promise`\<`void`\>
