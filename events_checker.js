function createEventProcessor() {
  const events = new Map();

  return {
    process(event) {
      const { id, timestamp, type } = event;
      const current = events.get(id);

      // ignore event if it's older than the current one
      if (current && timestamp <= current.ts) return;

      // ignore item is already deleted
      if (current?.type === "deleted") return;

      // Otherwise, update the event info
      events.set(id, { type, ts: timestamp });
    },

    getActiveItems() {
      // return IDs of items that are not deleted
      return Array.from(events.entries())
        .filter(([, data]) => data.type !== "deleted")
        .map(([id]) => id);
    },
  };
}

// usage:
const processor = createEventProcessor();
processor.process({ id: 1, timestamp: 1000, type: "created" });
processor.process({ id: 1, timestamp: 900, type: "updated" }); // Ignored (older)
processor.process({ id: 1, timestamp: 1100, type: "updated" }); // Updated
processor.process({ id: 2, timestamp: 1200, type: "created" });
processor.process({ id: 1, timestamp: 1300, type: "deleted" }); // Deleted

// Output [2], because item 1 is deleted
console.log(processor.getActiveItems());
