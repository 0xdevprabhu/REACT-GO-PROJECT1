package routes

import (
	"go-backend/controllers"
	"github.com/gin-gonic/gin"
)

func SetupRoutes(router *gin.Engine) {
	// API Base Route Endpoint lines assignment grouping controls
	api := router.Group("/api")
	{
		// React fetch panra HTTP Route method mapping lines: localhost:8080/api/products
		api.GET("/products", controllers.GetAllProducts)
		api.POST("/contact", controllers.SendContactMail)
	}
}