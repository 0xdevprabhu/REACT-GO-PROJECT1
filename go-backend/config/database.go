package config

import (
	"fmt"
	"log"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

// DB engine global pointer-ah variable declare panrom
var DB *gorm.DB

func ConnectDatabase() {
	// ⚠️ Inga YOUR_POSTGRES_PASSWORD-la pgAdmin-la neenga set panna local system password-ah podunga
	// dbname=my_app_db nu pgAdmin-la create panna exact table space peru irukanum
	// ⚠️ Inga YOUR_POSTGRES_PASSWORD idhula pgAdmin open panna neenga podura login password-ah podunga
	dsn := "host=localhost user=postgres password=postgres123 dbname=go-pro1 port=5433 sslmode=disable TimeZone=Asia/Kolkata"
	
	database, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("❌ Database connection schema config breakdown: ", err)
	}

	fmt.Println("✅ PostgreSQL Core Data Engine Connected Successfully!")
	DB = database
}