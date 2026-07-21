package database

import (
	"context"
	"fmt"
	"os"
	"path/filepath"
	"runtime"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
)

func RunMigrations(db *pgxpool.Pool) error {
	if db == nil {
		return fmt.Errorf("database pool is nil")
	}

	for _, fileName := range []string{"001_initial_schema.sql", "002_nominee_nomination_fields.sql"} {
		sql, err := loadMigrationSQL(fileName)
		if err != nil {
			return err
		}

		ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
		if _, err := db.Exec(ctx, sql); err != nil {
			cancel()
			return fmt.Errorf("executing migration %s: %w", fileName, err)
		}
		cancel()
	}

	return nil
}

func loadMigrationSQL(fileName string) (string, error) {
	paths := migrationSearchPaths(fileName)

	for _, path := range paths {
		contents, err := os.ReadFile(path)
		if err == nil {
			return string(contents), nil
		}

		if !os.IsNotExist(err) {
			return "", fmt.Errorf("reading migration %s from %s: %w", fileName, path, err)
		}
	}

	return "", fmt.Errorf("migration file %s not found in any expected location", fileName)
}

func migrationSearchPaths(fileName string) []string {
	paths := []string{
		filepath.Join("migrations", fileName),
		filepath.Join("..", "migrations", fileName),
		filepath.Join("..", "..", "migrations", fileName),
		filepath.Join("backend", "migrations", fileName),
	}

	if executablePath, err := os.Executable(); err == nil {
		executableDir := filepath.Dir(executablePath)
		paths = append([]string{
			filepath.Join(executableDir, "migrations", fileName),
			filepath.Join(filepath.Dir(executableDir), "migrations", fileName),
		}, paths...)
	}

	if _, currentFile, _, ok := runtime.Caller(0); ok {
		packageDir := filepath.Dir(currentFile)
		paths = append([]string{
			filepath.Join(packageDir, "..", "..", "migrations", fileName),
		}, paths...)
	}

	return uniquePaths(paths)
}

func uniquePaths(paths []string) []string {
	seen := make(map[string]struct{}, len(paths))
	result := make([]string, 0, len(paths))

	for _, path := range paths {
		cleanPath := filepath.Clean(path)
		if _, exists := seen[cleanPath]; exists {
			continue
		}
		seen[cleanPath] = struct{}{}
		result = append(result, cleanPath)
	}

	return result
}
