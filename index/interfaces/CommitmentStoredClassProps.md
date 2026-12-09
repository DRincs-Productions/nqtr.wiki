[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / CommitmentStoredClassProps

# Interface: CommitmentStoredClassProps

Defined in: [src/classes/activity/CommitmentStoredClass.ts:15](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/CommitmentStoredClass.ts#L15)

## Properties

### dateScheduling?

> `optional` **dateScheduling?**: [`DateSchedulingInterface`](DateSchedulingInterface.md)

Defined in: [src/classes/activity/CommitmentStoredClass.ts:33](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/CommitmentStoredClass.ts#L33)

Used to schedule what date it will be added and removed.

***

### executionType?

> `optional` **executionType?**: [`ExecutionType`](../type-aliases/ExecutionType.md)

Defined in: [src/classes/activity/CommitmentStoredClass.ts:20](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/CommitmentStoredClass.ts#L20)

Execution type. If is "automatic" the onRun() runned automatically when the palayer is in the room. If is "interaction" the player must interact with the character to run the onRun() function.
If you set "automatic" remember to remove the commitment when it is no longer needed, because otherwise it repeats itself every time.

***

### priority?

> `optional` **priority?**: `number`

Defined in: [src/classes/activity/CommitmentStoredClass.ts:25](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/CommitmentStoredClass.ts#L25)

The priority. The higher the number, the higher the priority.
To ensure that a character is not in 2 places at the same time, if there are 2 or more valid commits at the same time and with the same character, the one with the highest priority will be chosen.

***

### timeSlot?

> `optional` **timeSlot?**: [`TimeSchedulingInterface`](TimeSchedulingInterface.md)

Defined in: [src/classes/activity/CommitmentStoredClass.ts:29](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/CommitmentStoredClass.ts#L29)

Time slot in which activity/commitment will be active.
