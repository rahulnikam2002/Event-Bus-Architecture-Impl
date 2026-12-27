# Simple RxJS Event Bus Demo

## Run it

```bash
npm install
npm run dev
```

## The whole concept

**Create the bus** (`src/eventBus.ts`):

```ts
import { Subject } from "rxjs";
export const eventBus = new Subject<{ type: "CART_UPDATED"; count: number }>();
```

**Publish an event:**

```ts
eventBus.next({ type: "CART_UPDATED", count: 1 });
```

**Subscribe to events:**

```ts
const subscription = eventBus.subscribe((event) => {
  if (event.type === "CART_UPDATED") console.log(event.count);
});

// Stop listening
subscription.unsubscribe();
```

- `Subject`: an RxJS object that can publish values and be subscribed to.
- `subscribe()`: listen for events.
- `next()`: publish an event.
- `unsubscribe()`: stop listening.

Redux and Zustand manage state. An RxJS Subject can be used as a lightweight communication channel. Each microfrontend can keep its own state.

**Architecture note:** this demo imports one shared Subject in one browser runtime. Independently bundled microfrontends must use the same shared instance (for example, exposed by the shell/container). Separate Subject instances do not communicate. This is an in-memory demo, not a durable message broker; new subscribers do not receive old events.
# Event-Bus-Architecture-Impl
