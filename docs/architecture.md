# System Architecture

```text
Frontend (Next.js)
        |
        v
Backend API (GoLang)
        |
--------------------------------
|              |              |
PostgreSQL    Redis       RabbitMQ
(Database)    (Cache)     (Async Queue)
```

## Components

- Next.js → frontend dashboard/UI
- Go backend → handles APIs and business logic
- PostgreSQL → stores users, nominees, partners
- Redis → caching and OTP/session storage
- RabbitMQ → async task queue for notifications and background jobs
