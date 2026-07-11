package config

import (
	"fmt"
	"os"
	"strings"

	"github.com/joho/godotenv"
)

// Config holds the database settings required by the backend.
type Config struct {
	DBHost     string
	DBPort     string
	DBName     string
	DBUser     string
	DBPassword string

	JWTSecret string
	JWTExpiry string
}

// Load reads configuration from a .env file when present and falls back to
// environment variables when it is not available.
func Load() (*Config, error) {
	// Ignore the error when .env is missing so production environments can rely on env vars.
	_ = godotenv.Load()

	cfg := &Config{
		DBHost:     strings.TrimSpace(os.Getenv("DB_HOST")),
		DBPort:     strings.TrimSpace(os.Getenv("DB_PORT")),
		DBName:     strings.TrimSpace(os.Getenv("DB_NAME")),
		DBUser:     strings.TrimSpace(os.Getenv("DB_USER")),
		DBPassword: strings.TrimSpace(os.Getenv("DB_PASSWORD")),

		JWTSecret: strings.TrimSpace(os.Getenv("JWT_SECRET")),
		JWTExpiry: strings.TrimSpace(os.Getenv("JWT_EXPIRY")),
	}

	if err := validateRequired("DB_HOST", cfg.DBHost); err != nil {
		return nil, err
	}
	if err := validateRequired("DB_PORT", cfg.DBPort); err != nil {
		return nil, err
	}
	if err := validateRequired("DB_NAME", cfg.DBName); err != nil {
		return nil, err
	}
	if err := validateRequired("DB_USER", cfg.DBUser); err != nil {
		return nil, err
	}
	if err := validateRequired("DB_PASSWORD", cfg.DBPassword); err != nil {
		return nil, err
	}
	if err := validateRequired("JWT_SECRET", cfg.JWTSecret); err != nil {
		return nil, err
	}
	if err := validateRequired("JWT_EXPIRY", cfg.JWTExpiry); err != nil {
		return nil, err
	}
	return cfg, nil
}

func validateRequired(name, value string) error {
	if value == "" {
		return fmt.Errorf("missing required database configuration value: %s", name)
	}

	return nil
}
