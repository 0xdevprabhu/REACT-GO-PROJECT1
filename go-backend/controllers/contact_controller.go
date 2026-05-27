package controllers

import (
	"net/http"
	"github.com/gin-gonic/gin"
	"gopkg.in/gomail.v2"
)

// Request input framework match dynamic data payload mapping structure
type ContactFormPayload struct {
	ClientName    string `json:"clientName" binding:"required"`
	ClientEmail   string `json:"clientEmail" binding:"required"`
	ClientMessage string `json:"clientMessage" binding:"required"`
}

// SendContactMail handles SMTP logic mapping Google App Passwords
func SendContactMail(c *gin.Context) {
	var payload ContactFormPayload

	// React-la irundhu vara JSON request payload body parameters-ah check panrom
	if err := c.ShouldBindJSON(&payload); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid form input parameters mapping data"})
		return
	}

	// ==========================================================================
	// CORE SMTP SMTP MAIL CONFIGURATION (PHPMAILER EQUIVALENT IN GO)
	// ==========================================================================
	m := gomail.NewMessage()
	
	// 1. Inga unga official Gmail address identity setup erukanum
	m.SetHeader("From", "prabhu23lakshmi@gmail.com")
	
	// 2. Yaarku mail pogaanum? (Unga inbox address-e kuduthukalam)
	m.SetHeader("To", "prabhu23lakshmi@gmail.com")
	
	// 3. Mail Subject Content Text line configuration
	m.SetHeader("Subject", "🚀 New MyBrand Store Node Transmission From: " + payload.ClientName)
	
	// 4. Mail Body Section - HTML code formatted template mapping data loops payload
	m.SetBody("text/html", `
		<h3>New Contact Form submission payload data received:</h3>
		<p><b>Sender Name:</b> `+ payload.ClientName +`</p>
		<p><b>Sender Endpoint Email:</b> `+ payload.ClientEmail +`</p>
		<br/>
		<p><b>Transmission Message Details:</b></p>
		<p>`+ payload.ClientMessage +`</p>
	`)

	// 5. Setup Google SMTP Dialer link connections parameters setup
	// ⚠️ NOTE: "YOUR_16_DIGIT_APP_PASSWORD" line-la unga Google 16-character space code-ah gaps illama podunga
	d := gomail.NewDialer("smtp.gmail.com", 587, "prabhu23lakshmi@gmail.com", "nuos ybbd wtza asia")

	// 6. Execute server data packet dispatch trigger lines
	if err := d.DialAndSend(m); err != nil {
		consoleLog := err.Error()
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to dispatch email matrix: " + consoleLog})
		return
	}

	// 200 Success status return packet
	c.JSON(http.StatusOK, gin.H{"message": "✅ Mail transmitted completely to enterprise console dashboards!"})
}