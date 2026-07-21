package model

import (
	"time"

	"github.com/google/uuid"
)

type Nominee struct {
	ID              uuid.UUID `db:"id" json:"id"`
	UserID          uuid.UUID `db:"user_id" json:"user_id"`
	NomineeName     string    `db:"nominee_name" json:"nomineeName"`
Relationship    string    `db:"relationship" json:"relationship"`
DOB             time.Time `db:"dob" json:"dob"`
Phone           string    `db:"phone" json:"phone"`
Email           string    `db:"email" json:"email"`
Address         string    `db:"address" json:"address"`
NomineeType     string    `db:"nominee_type" json:"nomineeType"`
ShareAllocation int       `db:"share_allocation" json:"shareAllocation"`
CreatedAt       time.Time `db:"created_at" json:"createdAt"`
UpdatedAt       time.Time `db:"updated_at" json:"updatedAt"`
}
