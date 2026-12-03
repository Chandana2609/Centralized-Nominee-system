package service

import (
	"context"
	"errors"
	"time"

	"github.com/jackc/pgx/v5"

	"github.com/jadalachandana/centralized-nominee-system/backend/internal/config"
	"github.com/jadalachandana/centralized-nominee-system/backend/internal/model"
	"github.com/jadalachandana/centralized-nominee-system/backend/internal/repository"
	"github.com/jadalachandana/centralized-nominee-system/backend/internal/utils"
)

type AuthService struct {
	userRepo *repository.UserRepository
	cfg      *config.Config
}

func NewAuthService(userRepo *repository.UserRepository, cfg *config.Config) *AuthService {
	return &AuthService{
		userRepo: userRepo,
		cfg:      cfg,
	}
}

func (s *AuthService) Register(ctx context.Context, user *model.User, password string) error {

	_, err := s.userRepo.GetUserByEmail(ctx, user.Email)
	if err == nil {
		return errors.New("email already registered")
	}

	if !errors.Is(err, pgx.ErrNoRows) {
		return err
	}

	hashedPassword, err := utils.HashPassword(password)
	if err != nil {
		return err
	}

	user.PasswordHash = hashedPassword

	return s.userRepo.CreateUser(ctx, user)
}

func (s *AuthService) Login(ctx context.Context, email, password string) (string, error) {

	user, err := s.userRepo.GetUserByEmail(ctx, email)
	if err != nil {
		return "", errors.New("invalid email or password")
	}

	if err := utils.CheckPassword(password, user.PasswordHash); err != nil {
		return "", errors.New("invalid email or password")
	}

	expiry, err := time.ParseDuration(s.cfg.JWTExpiry)
	if err != nil {
		return "", err
	}

	token, err := utils.GenerateJWT(
		user.ID.String(),
		user.Email,
		s.cfg.JWTSecret,
		expiry,
	)

	if err != nil {
		return "", err
	}

	return token, nil
}