package routes

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/jadalachandana/centralized-nominee-system/backend/internal/config"
	"github.com/jadalachandana/centralized-nominee-system/backend/internal/handler"
	"github.com/jadalachandana/centralized-nominee-system/backend/internal/middleware"
	"github.com/jadalachandana/centralized-nominee-system/backend/internal/repository"
	"github.com/jadalachandana/centralized-nominee-system/backend/internal/service"
)

func Register(router *gin.Engine, db *pgxpool.Pool, cfg *config.Config) {

	// Repositories
	userRepo := repository.NewUserRepository(db)
	nomineeRepo := repository.NewNomineeRepository(db)

	// Services
	authService := service.NewAuthService(userRepo, cfg)
	nomineeService := service.NewNomineeService(nomineeRepo)

	// Handlers
	authHandler := handler.NewAuthHandler(authService)
	nomineeHandler := handler.NewNomineeHandler(nomineeService)

	// Health Check
	router.GET("/health", func(ctx *gin.Context) {
		ctx.JSON(http.StatusOK, gin.H{
			"status":  "ok",
			"message": "SecureNominee backend is running",
		})
	})

	// Public Routes
	router.POST("/register", authHandler.Register)
	router.POST("/login", authHandler.Login)

	// Protected Routes
	protected := router.Group("/")
	protected.Use(middleware.AuthMiddleware(cfg))
	{
		protected.POST("/nominees", nomineeHandler.CreateNominee)
		protected.GET("/nominees", nomineeHandler.GetNominees)
		protected.PUT("/nominees/:id", nomineeHandler.UpdateNominee)
		protected.DELETE("/nominees/:id", nomineeHandler.DeleteNominee)
	}
}