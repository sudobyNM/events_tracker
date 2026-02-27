# USAGE

## Install

```
git clone git@github.com:sudobyNM/events_tracker.git    //clone the repo
cd events_tracker/
node events_tracker.js   //run js file
```

# DOCUMENTATION

## Implementation

simple JavaScript object (or a Map) to store the items. Instead of just saving the data, we save the timestamp of when the item was added. This way, we can easily check if an item is still valid.

EDGE CASES:

1. If the same item is added multiple times, we can update the timestamp to the most recent one.
2. A "Create" event arrives for an item you already deleted handled (current.type === 'deleted').
