# ---------- Build Stage ----------
FROM golang:1.25 AS builder

WORKDIR /app

# Copy dependency files
COPY go.mod go.sum ./

# Download dependencies
RUN go mod download

# Copy source code
COPY . .

# Build the backend binary
RUN CGO_ENABLED=0 GOOS=linux go build -o server ./cmd/server

# ---------- Runtime Stage ----------
FROM alpine:latest

WORKDIR /app

# Install certificates
RUN apk --no-cache add ca-certificates

# Copy binary
COPY --from=builder /app/server .

# Copy SQL migration files
COPY --from=builder /app/migrations ./migrations

RUN chmod +x server

EXPOSE 8080

CMD ["./server"]