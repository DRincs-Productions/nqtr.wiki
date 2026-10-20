[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / RoomBaseModelProps

# Interface: RoomBaseModelProps

Defined in: [src/interface/navigation/RoomBaseModelProps.ts:8](https://github.com/DRincs-Productions/nqtr/blob/2a388160e173dbee4577b96ebd63be923d890899/src/interface/navigation/RoomBaseModelProps.ts#L8)

## Properties

### activities?

> `optional` **activities?**: (`string` \| [`ActivityInterface`](ActivityInterface.md))[]

Defined in: [src/interface/navigation/RoomBaseModelProps.ts:23](https://github.com/DRincs-Productions/nqtr/blob/2a388160e173dbee4577b96ebd63be923d890899/src/interface/navigation/RoomBaseModelProps.ts#L23)

The activities that are available in this room.

#### Default

```ts
[]
```

***

### disabled?

> `optional` **disabled?**: `string` \| `boolean`

Defined in: [src/interface/navigation/RoomBaseModelProps.ts:33](https://github.com/DRincs-Productions/nqtr/blob/2a388160e173dbee4577b96ebd63be923d890899/src/interface/navigation/RoomBaseModelProps.ts#L33)

Whether is disabled. You can also pass a Pixi'VN flag name.

#### Default

```ts
false
```

***

### hidden?

> `optional` **hidden?**: `string` \| `boolean`

Defined in: [src/interface/navigation/RoomBaseModelProps.ts:38](https://github.com/DRincs-Productions/nqtr/blob/2a388160e173dbee4577b96ebd63be923d890899/src/interface/navigation/RoomBaseModelProps.ts#L38)

Whether is hidden. You can also pass a Pixi'VN flag name.

#### Default

```ts
false
```

***

### icon?

> `optional` **icon?**: `string`

Defined in: [src/interface/navigation/RoomBaseModelProps.ts:43](https://github.com/DRincs-Productions/nqtr/blob/2a388160e173dbee4577b96ebd63be923d890899/src/interface/navigation/RoomBaseModelProps.ts#L43)

The icon of the room.

#### Default

```ts
undefined
```

***

### image?

> `optional` **image?**: `string`

Defined in: [src/interface/navigation/RoomBaseModelProps.ts:18](https://github.com/DRincs-Productions/nqtr/blob/2a388160e173dbee4577b96ebd63be923d890899/src/interface/navigation/RoomBaseModelProps.ts#L18)

The image of the room.

#### Default

```ts
undefined
```

***

### name?

> `optional` **name?**: `string`

Defined in: [src/interface/navigation/RoomBaseModelProps.ts:13](https://github.com/DRincs-Productions/nqtr/blob/2a388160e173dbee4577b96ebd63be923d890899/src/interface/navigation/RoomBaseModelProps.ts#L13)

The name

#### Default

```ts
""
```

***

### routine?

> `optional` **routine?**: (`string` \| [`CommitmentInterface`](CommitmentInterface.md))[]

Defined in: [src/interface/navigation/RoomBaseModelProps.ts:28](https://github.com/DRincs-Productions/nqtr/blob/2a388160e173dbee4577b96ebd63be923d890899/src/interface/navigation/RoomBaseModelProps.ts#L28)

The routine of the room, it is an array of commitments that are executed in the room. You can also add commitments during the game session, but this property is useful to set the initial routine of the room.

#### Default

```ts
undefined
```
