package repository

import (
	"context"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/jadalachandana/centralized-nominee-system/backend/internal/model"
)

type UserRepository struct {
	db *pgxpool.Pool
}

func NewUserRepository(db *pgxpool.Pool) *UserRepository {
	return &UserRepository{
		db: db,
	}
}

func (r *UserRepository) CreateUser(ctx context.Context, user *model.User) error {
	query := `
	INSERT INTO users (
		full_name,
		email,
		password_hash,
		phone
	)
	VALUES ($1, $2, $3, $4)
	RETURNING id, created_at, updated_at;
	`

	return r.db.QueryRow(
		ctx,
		query,
		user.FullName,
		user.Email,
		user.PasswordHash,
		user.Phone,
	).Scan(
		&user.ID,
		&user.CreatedAt,
		&user.UpdatedAt,
	)
}

func (r *UserRepository) GetUserByEmail(ctx context.Context, email string) (*model.User, error) {
	query := `
	SELECT
		id,
		full_name,
		email,
		password_hash,
		phone,
		created_at,
		updated_at
	FROM users
	WHERE email = $1;
	`

	user := &model.User{}

	err := r.db.QueryRow(ctx, query, email).Scan(
		&user.ID,
		&user.FullName,
		&user.Email,
		&user.PasswordHash,
		&user.Phone,
		&user.CreatedAt,
		&user.UpdatedAt,
	)

	if err != nil {
		return nil, err
	}

	return user, nil
}

func (r *UserRepository) GetUserByID(ctx context.Context, id string) (*model.User, error) {
	query := `
	SELECT
		id,
		full_name,
		email,
		password_hash,
		phone,
		created_at,
		updated_at
	FROM users
	WHERE id = $1;
	`

	user := &model.User{}

	err := r.db.QueryRow(ctx, query, id).Scan(
		&user.ID,
		&user.FullName,
		&user.Email,
		&user.PasswordHash,
		&user.Phone,
		&user.CreatedAt,
		&user.UpdatedAt,
	)

	if err != nil {
		return nil, err
	}

	return user, nil
}