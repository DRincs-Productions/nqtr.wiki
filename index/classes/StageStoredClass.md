[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / StageStoredClass

# Class: StageStoredClass

Defined in: [src/classes/quest/StageStoredClass.ts:30](https://github.com/DRincs-Productions/nqtr/blob/db22fe9e7612d547ff25befcc444cf095348917d/src/classes/quest/StageStoredClass.ts#L30)

## Extends

- `StoredClassModel`

## Extended by

- [`StageBaseModel`](StageBaseModel.md)

## Implements

- `StageBaseInternalInterface`

## Constructors

### Constructor

> **new StageStoredClass**(`id`, `props?`): `StageStoredClass`

Defined in: [src/classes/quest/StageStoredClass.ts:34](https://github.com/DRincs-Productions/nqtr/blob/db22fe9e7612d547ff25befcc444cf095348917d/src/classes/quest/StageStoredClass.ts#L34)

#### Parameters

##### id

`string`

##### props?

[`StageStoredClassProps`](../interfaces/StageStoredClassProps.md) = `{}`

#### Returns

`StageStoredClass`

#### Overrides

`StoredClassModel.constructor`

## Properties

### id

> `readonly` **id**: `string`

Defined in: node\_modules/@drincs/pixi-vn/dist/StoredClassModel-uMifeNzV.d.ts:41

Is id of the stored class. is unique for this class.

#### Implementation of

`StageBaseInternalInterface.id`

#### Inherited from

`StoredClassModel.id`

## Accessors

### canStart

#### Get Signature

> **get** **canStart**(): `boolean`

Defined in: [src/classes/quest/StageStoredClass.ts:81](https://github.com/DRincs-Productions/nqtr/blob/db22fe9e7612d547ff25befcc444cf095348917d/src/classes/quest/StageStoredClass.ts#L81)

Check if the stage can start.

##### Example

```ts
export default class Stage extends StageStoredClass {
	override get canStart(): boolean {
		if (this.flagsRequired.length > 0 && !this.flagsRequired.every((flag) => storage.getFlag(flag.flag))) {
			return false;
		}
		return super.canStart;
	}
}
```

##### Returns

`boolean`

#### Implementation of

`StageBaseInternalInterface.canStart`

***

### completed

#### Get Signature

> **get** **completed**(): `boolean`

Defined in: [src/classes/quest/StageStoredClass.ts:52](https://github.com/DRincs-Productions/nqtr/blob/db22fe9e7612d547ff25befcc444cf095348917d/src/classes/quest/StageStoredClass.ts#L52)

Check if the flag and goals are completed.
You can force the completion of the stage by setting the completed property to true.

##### Example

```ts
export default class Stage extends StageStoredClass {
	override get completed(): boolean {
		if (super.completed) {
			return true;
		}
		if (this.flags.length > 0) {
			if (!this.flags.every((flag) => storage.getFlag(flag.flag))) {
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

##### Returns

`boolean`

#### Set Signature

> **set** **completed**(`value`): `void`

Defined in: [src/classes/quest/StageStoredClass.ts:55](https://github.com/DRincs-Productions/nqtr/blob/db22fe9e7612d547ff25befcc444cf095348917d/src/classes/quest/StageStoredClass.ts#L55)

Check if the flag and goals are completed.
You can force the completion of the stage by setting the completed property to true.

##### Example

```ts
export default class Stage extends StageStoredClass {
	override get completed(): boolean {
		if (super.completed) {
			return true;
		}
		if (this.flags.length > 0) {
			if (!this.flags.every((flag) => storage.getFlag(flag.flag))) {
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

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Implementation of

`StageBaseInternalInterface.completed`

***

### deltaDateRequired

#### Get Signature

> **get** **deltaDateRequired**(): `number`

Defined in: [src/classes/quest/StageStoredClass.ts:122](https://github.com/DRincs-Productions/nqtr/blob/db22fe9e7612d547ff25befcc444cf095348917d/src/classes/quest/StageStoredClass.ts#L122)

The number of day/date required to start the stage.

##### Returns

`number`

#### Implementation of

`StageBaseInternalInterface.deltaDateRequired`

***

### onEnd

#### Get Signature

> **get** **onEnd**(): [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`StageInterface`](../interfaces/StageInterface.md)\> \| `undefined`

Defined in: [src/classes/quest/StageStoredClass.ts:48](https://github.com/DRincs-Productions/nqtr/blob/db22fe9e7612d547ff25befcc444cf095348917d/src/classes/quest/StageStoredClass.ts#L48)

The function that will be called when the stage ends.

##### Returns

[`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`StageInterface`](../interfaces/StageInterface.md)\> \| `undefined`

#### Implementation of

`StageBaseInternalInterface.onEnd`

***

### onStart

#### Get Signature

> **get** **onStart**(): [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`StageInterface`](../interfaces/StageInterface.md)\> \| `undefined`

Defined in: [src/classes/quest/StageStoredClass.ts:43](https://github.com/DRincs-Productions/nqtr/blob/db22fe9e7612d547ff25befcc444cf095348917d/src/classes/quest/StageStoredClass.ts#L43)

The function that will be called when the stage starts.

##### Returns

[`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`StageInterface`](../interfaces/StageInterface.md)\> \| `undefined`

#### Implementation of

`StageBaseInternalInterface.onStart`

***

### questsRequired

#### Get Signature

> **get** **questsRequired**(): [`QuestsRequiredType`](../type-aliases/QuestsRequiredType.md)[]

Defined in: [src/classes/quest/StageStoredClass.ts:127](https://github.com/DRincs-Productions/nqtr/blob/db22fe9e7612d547ff25befcc444cf095348917d/src/classes/quest/StageStoredClass.ts#L127)

The list of quests required to start the stage.

##### Returns

[`QuestsRequiredType`](../type-aliases/QuestsRequiredType.md)[]

#### Implementation of

`StageBaseInternalInterface.questsRequired`

***

### startDate

#### Get Signature

> **get** **startDate**(): `number` \| `undefined`

Defined in: [src/classes/quest/StageStoredClass.ts:73](https://github.com/DRincs-Productions/nqtr/blob/db22fe9e7612d547ff25befcc444cf095348917d/src/classes/quest/StageStoredClass.ts#L73)

The date when the stage starts.

##### Returns

`number` \| `undefined`

#### Implementation of

`StageBaseInternalInterface.startDate`

***

### started

#### Get Signature

> **get** **started**(): `boolean`

Defined in: [src/classes/quest/StageStoredClass.ts:59](https://github.com/DRincs-Productions/nqtr/blob/db22fe9e7612d547ff25befcc444cf095348917d/src/classes/quest/StageStoredClass.ts#L59)

If the stage is started.

##### Returns

`boolean`

#### Set Signature

> **set** **started**(`value`): `void`

Defined in: [src/classes/quest/StageStoredClass.ts:62](https://github.com/DRincs-Productions/nqtr/blob/db22fe9e7612d547ff25befcc444cf095348917d/src/classes/quest/StageStoredClass.ts#L62)

If the stage is started.

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Implementation of

`StageBaseInternalInterface.started`

## Methods

### getStorageProperty()

> `protected` **getStorageProperty**\<`T`\>(`propertyName`, `idToUse?`): `T` \| `undefined`

Defined in: node\_modules/@drincs/pixi-vn/dist/StoredClassModel-uMifeNzV.d.ts:56

Get a property from the storage.

#### Type Parameters

##### T

`T` = `StorageElementType`

#### Parameters

##### propertyName

`string`

The name of the property to get.

##### idToUse?

`string`

The id of the instance to get the property.

#### Returns

`T` \| `undefined`

The value of the property. If the property is not found, returns undefined.

#### Default

```ts
this.id
```

#### Inherited from

`StoredClassModel.getStorageProperty`

***

### inizialize()

> **inizialize**(): `void`

Defined in: [src/classes/quest/StageStoredClass.ts:103](https://github.com/DRincs-Productions/nqtr/blob/db22fe9e7612d547ff25befcc444cf095348917d/src/classes/quest/StageStoredClass.ts#L103)

#### Returns

`void`

***

### migrateOldStorage()

> `protected` **migrateOldStorage**(`oldCategoryId?`): `void`

Defined in: node\_modules/@drincs/pixi-vn/dist/StoredClassModel-uMifeNzV.d.ts:37

#### Parameters

##### oldCategoryId?

`string`

#### Returns

`void`

#### Inherited from

`StoredClassModel.migrateOldStorage`

***

### setStorageProperty()

> `protected` **setStorageProperty**\<`T`\>(`propertyName`, `value`): `void`

Defined in: node\_modules/@drincs/pixi-vn/dist/StoredClassModel-uMifeNzV.d.ts:49

Update a property in the storage.

#### Type Parameters

##### T

`T`

The type of the value to set. (Deprecated, it is not necessary to specify the type of the value, it will be inferred from the value)

#### Parameters

##### propertyName

`string`

The name of the property to set.

##### value

`StorageElementType`

The value to set. If is undefined, the property will be removed from the storage.

#### Returns

`void`

#### Inherited from

`StoredClassModel.setStorageProperty`

***

### start()

> **start**(`props`): `Promise`\<`void`\>

Defined in: [src/classes/quest/StageStoredClass.ts:110](https://github.com/DRincs-Productions/nqtr/blob/db22fe9e7612d547ff25befcc444cf095348917d/src/classes/quest/StageStoredClass.ts#L110)

The function that will be called when the stage starts.

#### Parameters

##### props

[`OnRunProps`](../interfaces/OnRunProps.md)

#### Returns

`Promise`\<`void`\>

#### Implementation of

`StageBaseInternalInterface.start`
