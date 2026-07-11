package main

import (
	"log"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/jadalachandana/SecureNominee/backend/internal/config"
	"github.com/jadalachandana/SecureNominee/backend/internal/database"
	"github.com/jadalachandana/SecureNominee/backend/internal/routes"
)

func main() {
	// Load application settings before starting any external connections.
	cfg, err := config.Load()
	if err != nil {
		log.Fatalf("failed to load configuration: %v", err)
	}

	// Establish the PostgreSQL connection so the API can serve requests safely.
	db, err := database.Connect(cfg)
	if err != nil {
		log.Fatalf("failed to connect to database: %v", err)
	}
	defer db.Close()

	if err := database.RunMigrations(db); err != nil {
		log.Fatalf("migration failed: %v", err)
	}

	// Create the Gin engine and register all HTTP routes.
	router := gin.Default()
	routes.Register(router, db, cfg)

	server := &http.Server{
		Addr:    ":8080",
		Handler: router,
	}

	// Start the HTTP server and stop immediately if it cannot bind or serve.
	if err := server.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		log.Fatalf("server startup failed: %v", err)
	}
}
