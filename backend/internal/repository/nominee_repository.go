package repository

import (
	"context"

	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/jadalachandana/centralized-nominee-system/backend/internal/model"
)

type NomineeRepository struct {
	db *pgxpool.Pool
}

func NewNomineeRepository(db *pgxpool.Pool) *NomineeRepository {
	return &NomineeRepository{
		db: db,
	}
}

// CreateNominee inserts a new nominee.
func (r *NomineeRepository) CreateNominee(ctx context.Context, nominee *model.Nominee) error {
	query := `
	INSERT INTO nominees (
		user_id,
		nominee_name,
		relationship,
		dob,
		phone,
		email,
		address,
		nominee_type,
		share_allocation
	)
	VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
	RETURNING id, created_at, updated_at;
	`

	return r.db.QueryRow(
		ctx,
		query,
		nominee.UserID,
		nominee.NomineeName,
		nominee.Relationship,
		nominee.DOB,
		nominee.Phone,
		nominee.Email,
		nominee.Address,
		nominee.NomineeType,
		nominee.ShareAllocation,
	).Scan(
		&nominee.ID,
		&nominee.CreatedAt,
		&nominee.UpdatedAt,
	)
}

// GetNomineeByID fetches a nominee by its ID.
func (r *NomineeRepository) GetNomineeByID(ctx context.Context, nomineeID string) (*model.Nominee, error) {
	query := `
	SELECT
		id,
		user_id,
		nominee_name,
		relationship,
		dob,
		phone,
		email,
		address,
		nominee_type,
		share_allocation,
		created_at,
		updated_at
	FROM nominees
	WHERE id = $1;
	`

	nominee := &model.Nominee{}

	err := r.db.QueryRow(ctx, query, nomineeID).Scan(
		&nominee.ID,
		&nominee.UserID,
		&nominee.NomineeName,
		&nominee.Relationship,
		&nominee.DOB,
		&nominee.Phone,
		&nominee.Email,
		&nominee.Address,
		&nominee.NomineeType,
		&nominee.ShareAllocation,
		&nominee.CreatedAt,
		&nominee.UpdatedAt,
	)

	if err != nil {
		return nil, err
	}

	return nominee, nil
}

// GetNomineesByUserID returns all nominees belonging to a user.
func (r *NomineeRepository) GetNomineesByUserID(ctx context.Context, userID string) ([]model.Nominee, error) {
	query := `
	SELECT
		id,
		user_id,
		nominee_name,
		relationship,
		dob,
		phone,
		email,
		address,
		nominee_type,
		share_allocation,
		created_at,
		updated_at
	FROM nominees
	WHERE user_id = $1
	ORDER BY created_at DESC;
	`

	rows, err := r.db.Query(ctx, query, userID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var nominees []model.Nominee

	for rows.Next() {
		var nominee model.Nominee

		err := rows.Scan(
			&nominee.ID,
			&nominee.UserID,
			&nominee.NomineeName,
			&nominee.Relationship,
			&nominee.DOB,
			&nominee.Phone,
			&nominee.Email,
			&nominee.Address,
			&nominee.NomineeType,
			&nominee.ShareAllocation,
			&nominee.CreatedAt,
			&nominee.UpdatedAt,
		)

		if err != nil {
			return nil, err
		}

		nominees = append(nominees, nominee)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return nominees, nil
}

// UpdateNominee updates nominee details.
func (r *NomineeRepository) UpdateNominee(ctx context.Context, nominee *model.Nominee) error {
	query := `
	UPDATE nominees
	SET
		nominee_name = $1,
		relationship = $2,
		dob = $3,
		phone = $4,
		email = $5,
		address = $6,
		nominee_type = $7,
		share_allocation = $8
	WHERE id = $9
	  AND user_id = $10
	RETURNING updated_at;
	`

	return r.db.QueryRow(
		ctx,
		query,
		nominee.NomineeName,
		nominee.Relationship,
		nominee.DOB,
		nominee.Phone,
		nominee.Email,
		nominee.Address,
		nominee.NomineeType,
		nominee.ShareAllocation,
		nominee.ID,
		nominee.UserID,
	).Scan(
		&nominee.UpdatedAt,
	)
}

// DeleteNominee deletes a nominee belonging to the given user.
func (r *NomineeRepository) DeleteNominee(ctx context.Context, nomineeID string, userID string) error {
	query := `
	DELETE FROM nominees
	WHERE id = $1
	  AND user_id = $2;
	`

	_, err := r.db.Exec(
		ctx,
		query,
		nomineeID,
		userID,
	)

	return err
}
