package controllers

import (
	"go-backend/config"
	"go-backend/models"
	"net/http"
	"github.com/gin-gonic/gin"
)

// GetAllProducts fetches data from PostgreSQL matrix structure
func GetAllProducts(c *gin.Context) {
	var productInventoryList []models.Product

	// Database operations loop check: SELECT * FROM products queries conversion execute panrom
	result := config.DB.Find(&productInventoryList)
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to parse records from engine standard storage layer"})
		return
	}

	// 200 OK Response bundle with elements arrays setup payload
	c.JSON(http.StatusOK, productInventoryList)
}