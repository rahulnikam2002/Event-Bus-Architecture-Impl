import { Subject } from "rxjs";

export type AppEvents = {
  type: "CART_UPDATE";
  count: number;
};

const subject = new Subject<AppEvents>();

export const eventBus = {
  emit(event: AppEvents) {
    subject.next(event);
  },
  on(type: AppEvents["type"], listner: (event: AppEvents) => void) {
    const subscription = subject.subscribe((event) => {
      if (event.type === type) {
        listner(event);
      }
    });
    return () => subscription.unsubscribe();
  },
};
