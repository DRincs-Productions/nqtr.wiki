[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / ActivityBaseModel

# Class: ActivityBaseModel

Defined in: [src/classes/activity/ActivityBaseModel.ts:31](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/activity/ActivityBaseModel.ts#L31)

The activity model. It is used to create an activity.

## Example

```tsx
export const nap = new ActivityModel("nap",
    (_, event) => {
        if (event) {
            event.navigate("/game")
            callLabelWithGoNavigationCallBack(napLabel, event)
        }
        else {
            console.error("Event is undefined")
        }
    },
    {
        name: "Nap",
        timeSlot: {
            from: 5,
            to: 23,
        },
        icon: "https://icon.jpg",
    }
)
```

## Extends

- [`ActivityStoredClass`](ActivityStoredClass.md)\<[`ActivityInterface`](../interfaces/ActivityInterface.md)\>

## Constructors

### Constructor

> **new ActivityBaseModel**(`id`, `onRun`, `props`): `ActivityBaseModel`

Defined in: [src/classes/activity/ActivityBaseModel.ts:37](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/activity/ActivityBaseModel.ts#L37)

#### Parameters

##### id

`string`

The activity id, that must be unique.

##### onRun

[`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`ActivityInterface`](../interfaces/ActivityInterface.md)\>

The function that is called when the activity is runned. Have 2 parameters: the runned activity and the yourParams object, that is an object with the parameters that you want to pass to the onRun function.

##### props

[`ActivityProps`](../interfaces/ActivityProps.md)

The activity properties.

#### Returns

`ActivityBaseModel`

#### Overrides

[`ActivityStoredClass`](ActivityStoredClass.md).[`constructor`](ActivityStoredClass.md#constructor)

## Properties

### \_onRun

> `protected` `readonly` **\_onRun**: [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`ActivityInterface`](../interfaces/ActivityInterface.md)\>

Defined in: [src/classes/activity/ActivityStoredClass.ts:19](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/activity/ActivityStoredClass.ts#L19)

#### Inherited from

[`ActivityStoredClass`](ActivityStoredClass.md).[`_onRun`](ActivityStoredClass.md#_onrun)

***

### id

> `readonly` **id**: `string`

Defined in: node\_modules/@drincs/pixi-vn/dist/StoredClassModel-uMifeNzV.d.ts:41

Is id of the stored class. is unique for this class.

#### Inherited from

[`ActivityStoredClass`](ActivityStoredClass.md).[`id`](ActivityStoredClass.md#id)

## Accessors

### dateScheduling

#### Get Signature

> **get** **dateScheduling**(): [`DateSchedulingInterface`](../interfaces/DateSchedulingInterface.md) \| `undefined`

Defined in: [src/classes/activity/ActivityStoredClass.ts:34](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/activity/ActivityStoredClass.ts#L34)

Used to schedule what date it will be added and removed.

##### Returns

[`DateSchedulingInterface`](../interfaces/DateSchedulingInterface.md) \| `undefined`

#### Inherited from

[`ActivityStoredClass`](ActivityStoredClass.md).[`dateScheduling`](ActivityStoredClass.md#datescheduling)

***

### disabled

#### Get Signature

> **get** **disabled**(): `boolean`

Defined in: [src/classes/activity/ActivityBaseModel.ts:63](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/activity/ActivityBaseModel.ts#L63)

Whether is disabled. If it is a string, it is a Pixi'VN flag name.

##### Returns

`boolean`

#### Set Signature

> **set** **disabled**(`value`): `void`

Defined in: [src/classes/activity/ActivityBaseModel.ts:70](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/activity/ActivityBaseModel.ts#L70)

##### Parameters

###### value

`string` \| `boolean`

##### Returns

`void`

***

### expired

#### Get Signature

> **get** **expired**(): `boolean`

Defined in: [src/classes/activity/ActivityStoredClass.ts:48](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/activity/ActivityStoredClass.ts#L48)

Whether the activity/commitment is a deadline, so it will then be removed or hidden.

It **depends only on the date**, not the time. So if you set { dateScheduling: { from: 0, to: 3 }, timeSlot { from: 10, to: 20 } } the activity/commitment hidden or deleted on date 3 at 0.

##### Returns

`boolean`

#### Inherited from

[`ActivityStoredClass`](ActivityStoredClass.md).[`expired`](ActivityStoredClass.md#expired)

***

### hidden

#### Get Signature

> **get** **hidden**(): `boolean`

Defined in: [src/classes/activity/ActivityBaseModel.ts:78](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/activity/ActivityBaseModel.ts#L78)

Whether is hidden. If it is a string, it is a Pixi'VN flag name.

##### Returns

`boolean`

#### Set Signature

> **set** **hidden**(`value`): `void`

Defined in: [src/classes/activity/ActivityBaseModel.ts:85](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/activity/ActivityBaseModel.ts#L85)

##### Parameters

###### value

`string` \| `boolean`

##### Returns

`void`

***

### icon

#### Get Signature

> **get** **icon**(): `string` \| `undefined`

Defined in: [src/classes/activity/ActivityBaseModel.ts:93](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/activity/ActivityBaseModel.ts#L93)

The icon of the activity.

##### Returns

`string` \| `undefined`

***

### name

#### Get Signature

> **get** **name**(): `string`

Defined in: [src/classes/activity/ActivityBaseModel.ts:52](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/activity/ActivityBaseModel.ts#L52)

The name of the activity.

##### Returns

`string`

#### Set Signature

> **set** **name**(`value`): `void`

Defined in: [src/classes/activity/ActivityBaseModel.ts:55](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/activity/ActivityBaseModel.ts#L55)

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### run

#### Get Signature

> **get** **run**(): [`OnRunAsyncFunction`](../type-aliases/OnRunAsyncFunction.md)

Defined in: [src/classes/activity/ActivityStoredClass.ts:41](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/activity/ActivityStoredClass.ts#L41)

The function that is called when the activity/commitment is runned.

##### Returns

[`OnRunAsyncFunction`](../type-aliases/OnRunAsyncFunction.md)

#### Inherited from

[`ActivityStoredClass`](ActivityStoredClass.md).[`run`](ActivityStoredClass.md#run)

***

### timeSlot

#### Get Signature

> **get** **timeSlot**(): [`TimeSchedulingInterface`](../interfaces/TimeSchedulingInterface.md) \| [`TimeSchedulingInterface`](../interfaces/TimeSchedulingInterface.md)[] \| `undefined`

Defined in: [src/classes/activity/ActivityStoredClass.ts:29](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/activity/ActivityStoredClass.ts#L29)

Time slot in which activity/commitment will be active.

##### Returns

[`TimeSchedulingInterface`](../interfaces/TimeSchedulingInterface.md) \| [`TimeSchedulingInterface`](../interfaces/TimeSchedulingInterface.md)[] \| `undefined`

#### Inherited from

[`ActivityStoredClass`](ActivityStoredClass.md).[`timeSlot`](ActivityStoredClass.md#timeslot)

## Methods

### addTempHistoryItem()

> `protected` **addTempHistoryItem**(): `Promise`\<`void`\>

Defined in: [src/classes/activity/ActivityStoredClass.ts:38](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/activity/ActivityStoredClass.ts#L38)

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`ActivityStoredClass`](ActivityStoredClass.md).[`addTempHistoryItem`](ActivityStoredClass.md#addtemphistoryitem)

***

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

[`ActivityStoredClass`](ActivityStoredClass.md).[`getStorageProperty`](ActivityStoredClass.md#getstorageproperty)

***

### isActive()

> **isActive**(`options?`): `boolean`

Defined in: [src/classes/activity/ActivityStoredClass.ts:55](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/activity/ActivityStoredClass.ts#L55)

Whether the activity/commitment is active, so it will be shown in the routine and can be runned.

#### Parameters

##### options?

[`ActiveScheduling`](../interfaces/ActiveScheduling.md) = `{}`

The options to check if the activity/commitment is active.

#### Returns

`boolean`

#### Inherited from

[`ActivityStoredClass`](ActivityStoredClass.md).[`isActive`](ActivityStoredClass.md#isactive)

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

[`ActivityStoredClass`](ActivityStoredClass.md).[`migrateOldStorage`](ActivityStoredClass.md#migrateoldstorage)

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

[`ActivityStoredClass`](ActivityStoredClass.md).[`setStorageProperty`](ActivityStoredClass.md#setstorageproperty)
