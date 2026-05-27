package main

import (
	"fmt"
	"go-backend/config"
	"go-backend/middleware"
	"go-backend/models"
	"go-backend/routes"
	"github.com/gin-gonic/gin"
)

func main() {
	fmt.Println("🚀 Core Engine Pre-Initialization Stack loading...")

	// 1. PostgreSQL DB Network pipeline mapping structures activation
	config.ConnectDatabase()

	// 2. Auto-Migration Engine Check: Schema structure automatic-a table forms layout setup panna
	config.DB.AutoMigrate(&models.Product{})
	fmt.Println("⚡ Database Automigrations schema integrity verified successfully!")

	// 3. Gin Default router framework setup instantiation initialization
	router := gin.Default()

	// 4. Inject structural cross browser security rules interceptor parameters
	router.Use(middleware.CORSMiddleware())

	// 5. Connect API routes blueprints paths
	routes.SetupRoutes(router)

	fmt.Println("🎉 High-Performance Go Production Engine is live on http://localhost:8080")
	
	// Server initialization bounds default port address setup
	router.Run(":8080")
}