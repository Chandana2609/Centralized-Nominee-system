package handler

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"

	"github.com/jadalachandana/centralized-nominee-system/backend/internal/dto"
	"github.com/jadalachandana/centralized-nominee-system/backend/internal/model"
	"github.com/jadalachandana/centralized-nominee-system/backend/internal/service"
)

type NomineeHandler struct {
	nomineeService *service.NomineeService
}

func NewNomineeHandler(nomineeService *service.NomineeService) *NomineeHandler {
	return &NomineeHandler{
		nomineeService: nomineeService,
	}
}

func (h *NomineeHandler) CreateNominee(c *gin.Context) {
	var req dto.CreateNomineeRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": err.Error(),
		})
		return
	}

	userID := c.GetString("userID")

	dob, err := service.ParseDOB(req.DOB)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "invalid date format, expected YYYY-MM-DD",
		})
		return
	}

	nominee := &model.Nominee{
		NomineeName:     req.NomineeName,
		Relationship:    req.Relationship,
		DOB:             dob,
		Phone:           req.Phone,
		Email:           req.Email,
		Address:         req.Address,
		NomineeType:     req.NomineeType,
		ShareAllocation: req.ShareAllocation,
	}

	if err := h.nomineeService.CreateNominee(c.Request.Context(), userID, nominee); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"message": "Nominee created successfully",
		"nominee": nominee,
	})
}

func (h *NomineeHandler) GetNominees(c *gin.Context) {
	userID := c.GetString("userID")

	nominees, err := h.nomineeService.GetMyNominees(c.Request.Context(), userID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": err.Error(),
		})
		return
	}

	if nominees == nil {
    nominees = []model.Nominee{}
}

	c.JSON(http.StatusOK, gin.H{
		"nominees": nominees,
	})
}

func (h *NomineeHandler) UpdateNominee(c *gin.Context) {
	var req dto.UpdateNomineeRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": err.Error(),
		})
		return
	}

	userID := c.GetString("userID")
	nomineeID := c.Param("id")

	id, err := uuid.Parse(nomineeID)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "invalid nominee id",
		})
		return
	}

	dob, err := service.ParseDOB(req.DOB)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "invalid date format, expected YYYY-MM-DD",
		})
		return
	}

	nominee := &model.Nominee{
		ID:              id,
		NomineeName:     req.NomineeName,
		Relationship:    req.Relationship,
		DOB:             dob,
		Phone:           req.Phone,
		Email:           req.Email,
		Address:         req.Address,
		NomineeType:     req.NomineeType,
		ShareAllocation: req.ShareAllocation,
	}

	if err := h.nomineeService.UpdateNominee(c.Request.Context(), userID, nominee); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Nominee updated successfully",
	})
}

func (h *NomineeHandler) DeleteNominee(c *gin.Context) {
	userID := c.GetString("userID")
	nomineeID := c.Param("id")

	if err := h.nomineeService.DeleteNominee(c.Request.Context(), userID, nomineeID); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Nominee deleted successfully",
	})
}
