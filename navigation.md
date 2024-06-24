# Navigation

For implementing the navigation, you need create [rooms](#rooms), [loocations](#locations) and [maps](#maps).

The navigation system is designed in the following way:

* The player is placed in a room
* To be reachable, each room must be connected to a location and a map
* The player, from the current room, can move to another room at the same location.
* For move in another location the player need to use the map.

## Rooms

The rooms are the places where the player can interact. The rooms are part of a location.
For creating a room, you need to create a new instance of the `RoomBaseModel` class and add it into a game rooms dictionary, when the game is initialized.

For create a new instance of `RoomBaseModel` you need to pass:

* `id`: the room id.
* `location`: the [location instance](#locations).
* `props`: the room properties. The properties are:
  * `name`: the room name.
  * `renderImage`: the room image. It can be a string, an `JSX.Element`, [`GraphicItemInterface`](/graphic-item-interface.md) or a [`Pixi'VN Canvas Item`](https://pixi-vn.web.app/advanced/canvas-elements.html). Or an object to manage multiple image types. For example to have a image based on time.
  * `defaultActivities`: the activities that are available in this room.
  * `disabled`: whether is disabled. You can also pass a [Pixi'VN flag name](https://pixi-vn.web.app/start/flags.html).
  * `hidden`: whether is hidden. You can also pass a [Pixi'VN flag name](https://pixi-vn.web.app/start/flags.html).
  * `renderIcon`: the room icon. It can be a string, an `JSX.Element`, [`GraphicItemInterface`](/graphic-item-interface.md) or a [`Pixi'VN Canvas Item`](https://pixi-vn.web.app/advanced/canvas-elements.html). Or a function to manage multiple icon types. For example to have a icon based on time.
  * `isEntrance`: whether is an entrance room, so when the player enters in the location, it will be the first room to be shown.

```typescript
export const mcRoom = new RoomBaseModel('mc_room', home, {
    name: "MC room",
    renderImage: 'https://images.com/myroom.webp',
    defaultActivities: [sleepActivity, studyActivity],
})

saveRoom([mcRoom, bathroom, lounge]);
```

### Room activities

The room have 2 types of activities:

* `defaultActivities`: This list can't edited in runtime, but only by code (the room properties).
* `activities`: This list can be edited in runtime. You can add or remove activities with the `addActivity()` and `removeActivity()` functions.

### Room routines

You can use `getRoutine()` to get the current room routine.

## Locations

The locations are the collection of rooms. The locations are part of a map.
For creating a location, you need to create a new instance of the `LocationBaseModel` class.

For create a new instance of `LocationBaseModel` you need to pass:

* `id`: the location id.
* `map`: the [map instance](#maps).
* `props`: the location properties. The properties are:
  * `name`: the location name.
  * `disabled`: whether is disabled. You can also pass a [Pixi'VN flag name](https://pixi-vn.web.app/start/flags.html).
  * `hidden`: whether is hidden. You can also pass a [Pixi'VN flag name](https://pixi-vn.web.app/start/flags.html).
  * `renderIcon`: the location icon. It can be a string, an `JSX.Element`, [`GraphicItemInterface`](/graphic-item-interface.md) or a [`Pixi'VN Canvas Item`](https://pixi-vn.web.app/advanced/canvas-elements.html). Or a function to manage multiple icon types. For example to have a icon based on time.

```typescript
const home = new LocationBaseModel('home', map, {
    name: "Home",
    renderIcon: 'https://images.com/homeicon.webp',
})

export const mcRoom = new RoomBaseModel('mc_room', home, {
    name: "MC room",
    renderImage: 'https://images.com/myroom.webp',
    defaultActivities: [sleepActivity, studyActivity],
})

saveRoom([mcRoom, bathroom, lounge]);
```

## Maps
