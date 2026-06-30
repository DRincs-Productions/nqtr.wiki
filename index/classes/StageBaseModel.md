[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / StageBaseModel

# Class: StageBaseModel

Defined in: [src/classes/quest/StageBaseModel.ts:6](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageBaseModel.ts#L6)

## Extends

- [`StageStoredClass`](StageStoredClass.md)

## Constructors

### Constructor

> **new StageBaseModel**(`id`, `props`): `StageBaseModel`

Defined in: [src/classes/quest/StageBaseModel.ts:7](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageBaseModel.ts#L7)

#### Parameters

##### id

`string`

##### props

[`StageProps`](../interfaces/StageProps.md)

#### Returns

`StageBaseModel`

#### Overrides

[`StageStoredClass`](StageStoredClass.md).[`constructor`](StageStoredClass.md#constructor)

## Properties

### id

> `readonly` **id**: `string`

Defined in: node\_modules/@drincs/pixi-vn/dist/StoredClassModel-uMifeNzV.d.ts:41

Is id of the stored class. is unique for this class.

#### Inherited from

[`StageStoredClass`](StageStoredClass.md).[`id`](StageStoredClass.md#id)

## Accessors

### adviceDescription

#### Get Signature

> **get** **adviceDescription**(): `string`

Defined in: [src/classes/quest/StageBaseModel.ts:43](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageBaseModel.ts#L43)

The advice description of the stage.

##### Returns

`string`

***

### canStart

#### Get Signature

> **get** **canStart**(): `boolean`

Defined in: [src/classes/quest/StageBaseModel.ts:94](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageBaseModel.ts#L94)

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

#### Overrides

[`StageStoredClass`](StageStoredClass.md).[`canStart`](StageStoredClass.md#canstart)

***

### completed

#### Get Signature

> **get** **completed**(): `boolean`

Defined in: [src/classes/quest/StageBaseModel.ts:79](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageBaseModel.ts#L79)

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

Defined in: [src/classes/quest/StageBaseModel.ts:91](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageBaseModel.ts#L91)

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

#### Overrides

[`StageStoredClass`](StageStoredClass.md).[`completed`](StageStoredClass.md#completed)

***

### deltaDateRequired

#### Get Signature

> **get** **deltaDateRequired**(): `number`

Defined in: [src/classes/quest/StageStoredClass.ts:122](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageStoredClass.ts#L122)

The number of day/date required to start the stage.

##### Returns

`number`

#### Inherited from

[`StageStoredClass`](StageStoredClass.md).[`deltaDateRequired`](StageStoredClass.md#deltadaterequired)

***

### description

#### Get Signature

> **get** **description**(): `string`

Defined in: [src/classes/quest/StageBaseModel.ts:35](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageBaseModel.ts#L35)

The description of the stage.

##### Returns

`string`

***

### flags

#### Get Signature

> **get** **flags**(): `StageFlags`[]

Defined in: [src/classes/quest/StageBaseModel.ts:59](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageBaseModel.ts#L59)

The list of flags that the player must complete to finish the stage.

##### Returns

`StageFlags`[]

***

### flagsRequired

#### Get Signature

> **get** **flagsRequired**(): `StageFlags`[]

Defined in: [src/classes/quest/StageBaseModel.ts:67](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageBaseModel.ts#L67)

The list of flags required to start the stage.

##### Returns

`StageFlags`[]

***

### image

#### Get Signature

> **get** **image**(): `string` \| `undefined`

Defined in: [src/classes/quest/StageBaseModel.ts:51](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageBaseModel.ts#L51)

The image of the stage.

##### Returns

`string` \| `undefined`

***

### name

#### Get Signature

> **get** **name**(): `string`

Defined in: [src/classes/quest/StageBaseModel.ts:27](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageBaseModel.ts#L27)

The name of the stage.

##### Returns

`string`

***

### onEnd

#### Get Signature

> **get** **onEnd**(): [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`StageInterface`](../interfaces/StageInterface.md)\> \| `undefined`

Defined in: [src/classes/quest/StageStoredClass.ts:48](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageStoredClass.ts#L48)

The function that will be called when the stage ends.

##### Returns

[`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`StageInterface`](../interfaces/StageInterface.md)\> \| `undefined`

#### Inherited from

[`StageStoredClass`](StageStoredClass.md).[`onEnd`](StageStoredClass.md#onend)

***

### onStart

#### Get Signature

> **get** **onStart**(): [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`StageInterface`](../interfaces/StageInterface.md)\> \| `undefined`

Defined in: [src/classes/quest/StageStoredClass.ts:43](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageStoredClass.ts#L43)

The function that will be called when the stage starts.

##### Returns

[`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`StageInterface`](../interfaces/StageInterface.md)\> \| `undefined`

#### Inherited from

[`StageStoredClass`](StageStoredClass.md).[`onStart`](StageStoredClass.md#onstart)

***

### questsRequired

#### Get Signature

> **get** **questsRequired**(): [`QuestsRequiredType`](../type-aliases/QuestsRequiredType.md)[]

Defined in: [src/classes/quest/StageStoredClass.ts:127](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageStoredClass.ts#L127)

The list of quests required to start the stage.

##### Returns

[`QuestsRequiredType`](../type-aliases/QuestsRequiredType.md)[]

#### Inherited from

[`StageStoredClass`](StageStoredClass.md).[`questsRequired`](StageStoredClass.md#questsrequired)

***

### requestDescriptionToStart

#### Get Signature

> **get** **requestDescriptionToStart**(): `string`

Defined in: [src/classes/quest/StageBaseModel.ts:75](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageBaseModel.ts#L75)

The description of the request to start the stage.

##### Returns

`string`

***

### startDate

#### Get Signature

> **get** **startDate**(): `number` \| `undefined`

Defined in: [src/classes/quest/StageStoredClass.ts:73](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageStoredClass.ts#L73)

The date when the stage starts.

##### Returns

`number` \| `undefined`

#### Inherited from

[`StageStoredClass`](StageStoredClass.md).[`startDate`](StageStoredClass.md#startdate)

***

### started

#### Get Signature

> **get** **started**(): `boolean`

Defined in: [src/classes/quest/StageStoredClass.ts:59](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageStoredClass.ts#L59)

If the stage is started.

##### Returns

`boolean`

#### Set Signature

> **set** **started**(`value`): `void`

Defined in: [src/classes/quest/StageStoredClass.ts:62](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageStoredClass.ts#L62)

If the stage is started.

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`StageStoredClass`](StageStoredClass.md).[`started`](StageStoredClass.md#started)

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

[`StageStoredClass`](StageStoredClass.md).[`getStorageProperty`](StageStoredClass.md#getstorageproperty)

***

### inizialize()

> **inizialize**(): `void`

Defined in: [src/classes/quest/StageStoredClass.ts:103](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageStoredClass.ts#L103)

#### Returns

`void`

#### Inherited from

[`StageStoredClass`](StageStoredClass.md).[`inizialize`](StageStoredClass.md#inizialize)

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

[`StageStoredClass`](StageStoredClass.md).[`migrateOldStorage`](StageStoredClass.md#migrateoldstorage)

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

[`StageStoredClass`](StageStoredClass.md).[`setStorageProperty`](StageStoredClass.md#setstorageproperty)

***

### start()

> **start**(`props`): `Promise`\<`void`\>

Defined in: [src/classes/quest/StageStoredClass.ts:110](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageStoredClass.ts#L110)

The function that will be called when the stage starts.

#### Parameters

##### props

[`OnRunProps`](../interfaces/OnRunProps.md)

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`StageStoredClass`](StageStoredClass.md).[`start`](StageStoredClass.md#start)
