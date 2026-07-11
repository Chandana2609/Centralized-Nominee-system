package model

import (
	"time"

	"github.com/google/uuid"
)

type Nominee struct {
	ID           uuid.UUID `db:"id" json:"id"`
	UserID       uuid.UUID `db:"user_id" json:"user_id"`
	NomineeName  string    `db:"nominee_name" json:"nominee_name"`
	Relationship string    `db:"relationship" json:"relationship"`
	DOB          time.Time `db:"dob" json:"dob"`
	Phone        string    `db:"phone" json:"phone"`
	Email        string    `db:"email" json:"email"`
	Address      string    `db:"address" json:"address"`
	CreatedAt    time.Time `db:"created_at" json:"created_at"`
	UpdatedAt    time.Time `db:"updated_at" json:"updated_at"`
}
