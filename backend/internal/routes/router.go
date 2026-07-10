package routes

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/jackc/pgx/v5/pgxpool"
)

// Register wires application routes onto the supplied Gin engine.
func Register(router *gin.Engine, db *pgxpool.Pool) {
	// Keep the database pool in the signature for future route handlers.
	_ = db

	router.GET("/health", func(ctx *gin.Context) {
		ctx.JSON(http.StatusOK, gin.H{
			"status":  "ok",
			"message": "SecureNominee backend is running",
		})
	})
}
