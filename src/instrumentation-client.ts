if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
  void import("@sentry/nextjs").then((Sentry) =>
    Sentry.init({
      dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
      beforeSend(event) {
        delete event.user;
        delete event.request;
        return event;
      },
    }),
  );
}
