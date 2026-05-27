package models

// Product schema model specification rules
type Product struct {
	ID          uint   `json:"id" gorm:"primaryKey"`
	Title       string `json:"title" gorm:"type:varchar(255);not null"`
	Price       string `json:"price" gorm:"type:varchar(50);not null"`
	Tag         string `json:"tag" gorm:"type:varchar(100);not null"`
	Stock       int    `json:"stock" gorm:"type:integer;default:0"`
	Description string `json:"desc" gorm:"type:text"`
}