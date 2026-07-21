package dto

type CreateNomineeRequest struct {
	NomineeName     string `json:"nominee_name" binding:"required"`
	Relationship    string `json:"relationship" binding:"required"`
	DOB             string `json:"dob"`
	Phone           string `json:"phone"`
	Email           string `json:"email"`
	Address         string `json:"address"`
	NomineeType     string `json:"nominee_type" binding:"required"`
	ShareAllocation int    `json:"share_allocation" binding:"required"`
}

type UpdateNomineeRequest struct {
	NomineeName     string `json:"nominee_name" binding:"required"`
	Relationship    string `json:"relationship" binding:"required"`
	DOB             string `json:"dob"`
	Phone           string `json:"phone"`
	Email           string `json:"email"`
	Address         string `json:"address"`
	NomineeType     string `json:"nominee_type" binding:"required"`
	ShareAllocation int    `json:"share_allocation" binding:"required"`
}
