# Time Management

Time management means a set of features that allows you to introduce the concept of time into the game and the possibility of managing it in a more or less complex way.

In particular, it was designed to allow the player to introduce 3 types of time management:

* Realistic: by default the time division is realistic, i.e. 24 hours a day, 7 days a week, 4 weeks a month, 12 months a year.
* Time slots: Time is divided into time slots, for example morning, afternoon, evening, night.
* Custom: the time is divided in a personalized way, you can decide how to divide the time.

## Usage

All functions are contained in the `TimeManager` static class.

It is very important to set the time settings before using the nqtr library, otherwise the default settings will be used.

### Set time settings

To set the time settings you need to set `TimeManager.settings`.

For example, to set the time settings for a realistic time management:

```ts
TimeManager.settings = {
    defaultTimeSpent: 1,
    maxDayHours: 24,
    minDayHours: 0,
    timeSlots: [
        { name: "Morning", startHour: 5 },
        { name: "Afternoon", startHour: 12 },
        { name: "Evening", startHour: 18 },
        { name: "Night", startHour: 22 }
    ],
    weekDaysNames: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    weekendStartDay: 6, // Saturday
}
```

For example, to set the time settings for a time slot time management:

```ts
TimeManager.settings = {
    defaultTimeSpent: 6,
    maxDayHours: 24,
    minDayHours: 0,
    timeSlots: [
        { name: "Morning", startHour: 0 },
        { name: "Afternoon", startHour: 6 },
        { name: "Evening", startHour: 18 },
        { name: "Night", startHour: 0 }
    ],
    weekDaysNames: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    weekendStartDay: 6, // Saturday
}
```

For example, to set the time settings for a custom time management (for example, school time management):

```ts
TimeManager.settings = {
    defaultTimeSpent: 1,
    maxDayHours: 14,
    minDayHours: 8,
    weekDaysNames: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    weekendStartDay: 6, // since weekendStartDay > weekLength, the weekend doesn't exist
    weekLength: 5,
}
```
