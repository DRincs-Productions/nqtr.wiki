[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / ActivityProps

# Interface: ActivityProps

Defined in: [src/interface/activity/ActivityProps.ts:4](https://github.com/DRincs-Productions/nqtr/blob/5bce310b07634c8f3edf8b008ddb3d5002a5e00d/src/interface/activity/ActivityProps.ts#L4)

## Properties

### dateScheduling?

> `optional` **dateScheduling?**: [`DateSchedulingInterface`](DateSchedulingInterface.md)

Defined in: [src/interface/activity/ActivityProps.ts:17](https://github.com/DRincs-Productions/nqtr/blob/5bce310b07634c8f3edf8b008ddb3d5002a5e00d/src/interface/activity/ActivityProps.ts#L17)

Used to schedule what date it will be added and removed.

***

### disabled?

> `optional` **disabled?**: `string` \| `boolean`

Defined in: [src/interface/activity/ActivityProps.ts:22](https://github.com/DRincs-Productions/nqtr/blob/5bce310b07634c8f3edf8b008ddb3d5002a5e00d/src/interface/activity/ActivityProps.ts#L22)

Whether is disabled. You can also pass a Pixi'VN flag name.

#### Default

```ts
false
```

***

### hidden?

> `optional` **hidden?**: `string` \| `boolean`

Defined in: [src/interface/activity/ActivityProps.ts:27](https://github.com/DRincs-Productions/nqtr/blob/5bce310b07634c8f3edf8b008ddb3d5002a5e00d/src/interface/activity/ActivityProps.ts#L27)

Whether is hidden. You can also pass a Pixi'VN flag name.

#### Default

```ts
false
```

***

### name?

> `optional` **name?**: `string`

Defined in: [src/interface/activity/ActivityProps.ts:9](https://github.com/DRincs-Productions/nqtr/blob/5bce310b07634c8f3edf8b008ddb3d5002a5e00d/src/interface/activity/ActivityProps.ts#L9)

The name

#### Default

```ts
""
```

***

### renderIcon?

> `optional` **renderIcon?**: `string`

Defined in: [src/interface/activity/ActivityProps.ts:32](https://github.com/DRincs-Productions/nqtr/blob/5bce310b07634c8f3edf8b008ddb3d5002a5e00d/src/interface/activity/ActivityProps.ts#L32)

The icon of the activity.

#### Default

```ts
undefined
```

***

### timeSlot?

> `optional` **timeSlot?**: [`TimeSchedulingInterface`](TimeSchedulingInterface.md)

Defined in: [src/interface/activity/ActivityProps.ts:13](https://github.com/DRincs-Productions/nqtr/blob/5bce310b07634c8f3edf8b008ddb3d5002a5e00d/src/interface/activity/ActivityProps.ts#L13)

Time slot in which activity/commitment will be active.
