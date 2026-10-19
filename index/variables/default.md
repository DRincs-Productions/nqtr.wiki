[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / default

# Variable: default

> `const` **default**: `object`

Defined in: [src/index.ts:24](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/index.ts#L24)

## Type Declaration

### handlers

> **handlers**: `__module`

### registries

> **registries**: `__module`

### testing

> **testing**: `object`

Opt-in browser testing bridge. Keep props and overrides fresh in the application.

#### testing.disable

> **disable**: () => `void`

##### Returns

`void`

#### testing.enable

> **enable**: (`options?`) => [`NqtrTestingAPI`](../interfaces/NqtrTestingAPI.md)

##### Parameters

###### options?

###### windowKey?

`string`

##### Returns

[`NqtrTestingAPI`](../interfaces/NqtrTestingAPI.md)

#### testing.isEnabled

> **isEnabled**: () => `boolean`

##### Returns

`boolean`

#### testing.setActions()

> **setActions**(`value`): `void`

##### Parameters

###### value

`Partial`\<[`NqtrTestingActions`](../interfaces/NqtrTestingActions.md)\>

##### Returns

`void`

#### testing.setProps()

> **setProps**(`value`): `void`

##### Parameters

###### value

[`OnRunProps`](../interfaces/OnRunProps.md)

##### Returns

`void`

### ActivityBaseModel

Re-exports [ActivityBaseModel](../classes/ActivityBaseModel.md)

### ActivityStoredClass

Re-exports [ActivityStoredClass](../classes/ActivityStoredClass.md)

### CommitmentBaseModel

Re-exports [CommitmentBaseModel](../classes/CommitmentBaseModel.md)

### CommitmentStoredClass

Re-exports [CommitmentStoredClass](../classes/CommitmentStoredClass.md)

### LocationBaseModel

Re-exports [LocationBaseModel](../classes/LocationBaseModel.md)

### LocationStoredClass

Re-exports [LocationStoredClass](../classes/LocationStoredClass.md)

### MapBaseModel

Re-exports [MapBaseModel](../classes/MapBaseModel.md)

### MapStoredClass

Re-exports [MapStoredClass](../classes/MapStoredClass.md)

### QuestBaseModel

Re-exports [QuestBaseModel](../classes/QuestBaseModel.md)

### QuestStoredClass

Re-exports [QuestStoredClass](../classes/QuestStoredClass.md)

### RoomBaseModel

Re-exports [RoomBaseModel](../classes/RoomBaseModel.md)

### RoomStoredClass

Re-exports [RoomStoredClass](../classes/RoomStoredClass.md)

### StageBaseModel

Re-exports [StageBaseModel](../classes/StageBaseModel.md)

### StageStoredClass

Re-exports [StageStoredClass](../classes/StageStoredClass.md)
