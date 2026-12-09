[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / StageInterface

# Interface: StageInterface

Defined in: [src/interface/quest/StageInterface.ts:5](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/interface/quest/StageInterface.ts#L5)

## Extends

- `StageBaseInternalInterface`

## Properties

### canStart

> `readonly` **canStart**: `boolean`

Defined in: [src/interface/quest/StageInterface.ts:72](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/interface/quest/StageInterface.ts#L72)

Check if the stage can start.

#### Example

```ts
export default class Stage extends StageStoredClass {
	override get canStart(): boolean {
		if (this.flagsRequired.length > 0 && !this.flagsRequired.every((flag) => storage.flags.get(flag.flag))) {
			return false;
		}
		return super.canStart;
	}
}
```

#### Inherited from

`StageBaseInternalInterface.canStart`

***

### completed

> **completed**: `boolean`

Defined in: [src/interface/quest/StageInterface.ts:46](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/interface/quest/StageInterface.ts#L46)

Check if the flag and goals are completed.
You can force the completion of the stage by setting the completed property to true.

#### Example

```ts
export default class Stage extends StageStoredClass {
	override get completed(): boolean {
		if (super.completed) {
			return true;
		}
		if (this.flags.length > 0) {
			if (!this.flags.every((flag) => storage.flags.get(flag.flag))) {
				return false;
			}
			return true;
		}
		return false;
	}
	override set completed(value: boolean) {
		super.completed = value;
	}
}
```

#### Inherited from

`StageBaseInternalInterface.completed`

***

### deltaDateRequired

> `readonly` **deltaDateRequired**: `number`

Defined in: [src/interface/quest/StageInterface.ts:82](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/interface/quest/StageInterface.ts#L82)

The number of day/date required to start the stage.

#### Inherited from

`StageBaseInternalInterface.deltaDateRequired`

***

### id

> `readonly` **id**: `string`

Defined in: [src/interface/quest/StageInterface.ts:11](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/interface/quest/StageInterface.ts#L11)

The id of the stage.

#### Inherited from

`StageBaseInternalInterface.id`

***

### onEnd?

> `readonly` `optional` **onEnd?**: [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<`StageInterface`\>

Defined in: [src/interface/quest/StageInterface.ts:20](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/interface/quest/StageInterface.ts#L20)

The function that will be called when the stage ends.

#### Inherited from

`StageBaseInternalInterface.onEnd`

***

### onStart?

> `readonly` `optional` **onStart?**: [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<`StageInterface`\>

Defined in: [src/interface/quest/StageInterface.ts:15](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/interface/quest/StageInterface.ts#L15)

The function that will be called when the stage starts.

#### Inherited from

`StageBaseInternalInterface.onStart`

***

### questsRequired

> `readonly` **questsRequired**: [`QuestsRequiredType`](../type-aliases/QuestsRequiredType.md)[]

Defined in: [src/interface/quest/StageInterface.ts:87](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/interface/quest/StageInterface.ts#L87)

The list of quests required to start the stage.

#### Inherited from

`StageBaseInternalInterface.questsRequired`

***

### startDate?

> `readonly` `optional` **startDate?**: `number`

Defined in: [src/interface/quest/StageInterface.ts:56](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/interface/quest/StageInterface.ts#L56)

The date when the stage starts.

#### Inherited from

`StageBaseInternalInterface.startDate`

***

### started

> **started**: `boolean`

Defined in: [src/interface/quest/StageInterface.ts:51](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/interface/quest/StageInterface.ts#L51)

If the stage is started.

#### Inherited from

`StageBaseInternalInterface.started`

## Methods

### start()

> **start**(`props`): `Promise`\<`void`\>

Defined in: [src/interface/quest/StageInterface.ts:77](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/interface/quest/StageInterface.ts#L77)

The function that will be called when the stage starts.

#### Parameters

##### props

[`OnRunProps`](OnRunProps.md)

#### Returns

`Promise`\<`void`\>

#### Inherited from

`StageBaseInternalInterface.start`
