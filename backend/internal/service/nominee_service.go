package service

import (
	"context"
	"time"

	"github.com/google/uuid"

	"github.com/jadalachandana/centralized-nominee-system/backend/internal/model"
	"github.com/jadalachandana/centralized-nominee-system/backend/internal/repository"
)

type NomineeService struct {
	nomineeRepo *repository.NomineeRepository
}

func NewNomineeService(nomineeRepo *repository.NomineeRepository) *NomineeService {
	return &NomineeService{
		nomineeRepo: nomineeRepo,
	}
}

func (s *NomineeService) CreateNominee(
	ctx context.Context,
	userID string,
	nominee *model.Nominee,
) error {

	uid, err := uuid.Parse(userID)
	if err != nil {
		return err
	}

	nominee.UserID = uid

	return s.nomineeRepo.CreateNominee(ctx, nominee)
}

func (s *NomineeService) GetMyNominees(
	ctx context.Context,
	userID string,
) ([]model.Nominee, error) {

	return s.nomineeRepo.GetNomineesByUserID(ctx, userID)
}

func (s *NomineeService) UpdateNominee(
	ctx context.Context,
	userID string,
	nominee *model.Nominee,
) error {

	uid, err := uuid.Parse(userID)
	if err != nil {
		return err
	}

	nominee.UserID = uid

	return s.nomineeRepo.UpdateNominee(ctx, nominee)
}

func (s *NomineeService) DeleteNominee(
	ctx context.Context,
	userID string,
	nomineeID string,
) error {

	_, err := uuid.Parse(userID)
	if err != nil {
		return err
	}

	return s.nomineeRepo.DeleteNominee(
		ctx,
		nomineeID,
		userID,
	)
}

// Helper for parsing DOB from DTOs.
func ParseDOB(value string) (time.Time, error) {
	if value == "" {
		return time.Time{}, nil
	}

	return time.Parse("2006-01-02", value)
}