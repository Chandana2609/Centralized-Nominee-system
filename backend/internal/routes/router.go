package routes

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/jadalachandana/SecureNominee/backend/internal/config"
	"github.com/jadalachandana/SecureNominee/backend/internal/handler"
	"github.com/jadalachandana/SecureNominee/backend/internal/repository"
	"github.com/jadalachandana/SecureNominee/backend/internal/service"
)

func Register(router *gin.Engine, db *pgxpool.Pool, cfg *config.Config) {

	userRepo := repository.NewUserRepository(db)

	authService := service.NewAuthService(userRepo, cfg)

	authHandler := handler.NewAuthHandler(authService)

	router.GET("/health", func(ctx *gin.Context) {
		ctx.JSON(http.StatusOK, gin.H{
			"status":  "ok",
			"message": "SecureNominee backend is running",
		})
	})

	router.POST("/register", authHandler.Register)

	router.POST("/login", authHandler.Login)
}