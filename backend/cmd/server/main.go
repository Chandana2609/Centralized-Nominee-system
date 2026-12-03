package main

import (
	"log"
	"net/http"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/jadalachandana/centralized-nominee-system/backend/internal/config"
	"github.com/jadalachandana/centralized-nominee-system/backend/internal/database"
	"github.com/jadalachandana/centralized-nominee-system/backend/internal/routes"
)

func main() {
	// Load application settings before starting any external connections.
	cfg, err := config.Load()
	if err != nil {
		log.Fatalf("failed to load configuration: %v", err)
	}
	log.Println("Config loaded")
	// Establish the PostgreSQL connection so the API can serve requests safely.
	db, err := database.Connect(cfg)
	if err != nil {
		log.Fatalf("failed to connect to database: %v", err)
	}
	defer db.Close()
	log.Println("Database connected")
	if err := database.RunMigrations(db); err != nil {
		log.Fatalf("migration failed: %v", err)
	}
	log.Println("Migrations done")
	// Create the Gin engine and register all HTTP routes.
	router := gin.Default()
	router.Use(cors.New(cors.Config{
		AllowOrigins: []string{
			"http://localhost:3000",
			"https://main.d1n8pnljtfqe0a.amplifyapp.com",
		},
		AllowMethods: []string{
			"GET",
			"POST",
			"PUT",
			"DELETE",
			"OPTIONS",
		},
		AllowHeaders: []string{
			"Origin",
			"Content-Type",
			"Authorization",
		},
		ExposeHeaders: []string{
			"Content-Length",
		},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))
	routes.Register(router, db, cfg)
	log.Println("Routes registered")

	server := &http.Server{
		Addr:    ":8080",
		Handler: router,
	}
	log.Println("Starting server on :8105")
	log.Println(">>> ABOUT TO START SERVER <<<")
	// Start the HTTP server and stop immediately if it cannot bind or serve.
	if err := server.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		log.Fatalf("server startup failed: %v", err)
	}
}
