package main

import (
	"fmt"
	"log"
	"os"
	"strconv"
	"time"

	"github.com/gofiber/fiber/v2"
	"github.com/golang-jwt/jwt/v4"
	"gorm.io/gorm/logger"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"

	"github.com/joho/godotenv"
)

const (
	host         = "localhost"
	port         = 5432
	databaseName = "mydatabase"
	username     = "myuser"
	password     = "mypassword"
)

func authRequired(c *fiber.Ctx) error {
	cookie := c.Cookies("jwt")

	jwtSecretKey := os.Getenv("JWT_SECRET")
	if jwtSecretKey == "" {
		return c.SendStatus(fiber.StatusUnauthorized)
	}

	token, err := jwt.ParseWithClaims(cookie, jwt.MapClaims{}, func(token *jwt.Token) (interface{}, error) {
		return []byte(jwtSecretKey), nil
	})

	if err != nil || !token.Valid {
		return c.SendStatus(fiber.StatusUnauthorized)
	}

	/* claim := token.Claims.(jwt.MapClaims)
	fmt.Println(claim["user_id"]) */
	
	return c.Next()
}

func main() {

	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, using environment variables")
	}

	dsn := fmt.Sprintf("host=%s port=%d user=%s password=%s dbname=%s sslmode=disable", host, port, username, password, databaseName)

	newLogger := logger.New(
		log.New(os.Stdout, "\r\n", log.LstdFlags), // io writer
		logger.Config{
			SlowThreshold: time.Second, // Slow SQL threshold
			LogLevel:      logger.Info, // Log level
			Colorful:      true,        // Disable color
		},
	)

	db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{
		Logger: newLogger,
	})

	if err != nil {
		panic("Failed to connect database")
	}

	fmt.Println("Connect Successful")

	//จุดระวังมัน Auto เพิ่มแต่ไม่ Auto ลบ
	if err := db.AutoMigrate(&Book{}, &User{}); err != nil {
		log.Fatal(err)
	}

	//------------------ทดลองใช้ CRUD by Automigrate

	/* newBook := &Book{
		Name: "HelloWorld",
		Author:      "Me",
		Description: "Lorem",
		Price:       200,
	}

	createBook(db, newBook)

	currentBook := getBook(db,2)
	fmt.Println(currentBook)

	currentBook.Name = "New Hello"
	currentBook.Price = 999

	updateBook(db, currentBook)

	//deleteBook(db,1) //ใช้หลักการ soft Delete

	currentBook = searchBook(db, "HelloWorld")
	fmt.Println(currentBook)

	manyBook := searchBooks(db, "HelloWorld")
	fmt.Println(manyBook) */

	// --------------------------------fiber/Handler---------------------------------

	app := fiber.New()

	//---------middleware
	app.Use("/books", authRequired)

	app.Get("/books", func(c *fiber.Ctx) error {
		books, err := getBooks(db)
		if err != nil {
			return c.SendStatus(fiber.StatusInternalServerError)
		}

		return c.JSON(books)
	})

	app.Get("/books/:id", func(c *fiber.Ctx) error {
		ID, err := strconv.Atoi(c.Params("id"))

		if err != nil || ID <= 0 {
			return c.SendStatus(fiber.StatusBadRequest)
		}
		bookId := uint(ID)

		book, err := getBook(db, bookId)

		if err != nil {
			return c.SendStatus(fiber.StatusNotFound)
		}
		return c.JSON(book)
	})

	app.Post("/books", func(c *fiber.Ctx) error {
		book := new(Book)

		if err := c.BodyParser(&book); err != nil {
			return c.SendStatus(fiber.StatusBadRequest)
		}

		if err := createBook(db, book); err != nil {
			return c.SendStatus(fiber.StatusBadRequest)
		}

		return c.JSON(fiber.Map{
			"message": "Create Book Successful",
		})
	})

	app.Put("/books/:id", func(c *fiber.Ctx) error {

		ID, err := strconv.Atoi(c.Params("id"))
		if err != nil || ID <= 0 {
			return c.SendStatus(fiber.StatusBadRequest)
		}

		book := new(Book)
		if err := c.BodyParser(&book); err != nil {
			return c.SendStatus(fiber.StatusBadRequest)
		}
		book.ID = uint(ID)

		if err := updateBook(db, book); err != nil {
			return c.SendStatus(fiber.StatusBadRequest)
		}

		return c.JSON(fiber.Map{
			"message": "Update Book Successful",
		})
	})

	app.Delete("/books/:id", func(c *fiber.Ctx) error {
		ID, err := strconv.Atoi(c.Params("id"))

		if err != nil || ID <= 0 {
			return c.SendStatus(fiber.StatusBadRequest)
		}
		bookId := uint(ID)

		if err := deleteBook(db, bookId); err != nil {
			return c.SendStatus(fiber.StatusBadRequest)
		}

		return c.JSON(fiber.Map{
			"message": "Delete Book Successful",
		})
	})

	//------------------User API

	app.Post("/register", func(c *fiber.Ctx) error {
		user := new(User)

		if err := c.BodyParser(user); err != nil {
			return c.SendStatus(fiber.StatusBadRequest)
		}

		if err := createUser(db, user); err != nil {
			return c.SendStatus(fiber.StatusBadRequest)
		}

		return c.JSON(fiber.Map{
			"message": "Register Successful",
		})
	})

	app.Post("/login", func(c *fiber.Ctx) error {
		lgUser := new(User)

		if err := c.BodyParser(lgUser); err != nil {
			return c.SendStatus(fiber.StatusBadRequest)
		}

		token, err := loginUser(db, lgUser)
		if err != nil {
			return c.SendStatus(fiber.StatusUnauthorized)
		}
		
		c.Cookie(&fiber.Cookie{
		Name: "jwt",
		Value: token,
		Expires: time.Now().Add(time.Hour * 72),
		HTTPOnly: true,
		})

		return c.JSON(fiber.Map{
			"message": "Login successful!",
		})
	})

	if err := app.Listen(":8080"); err != nil {
		log.Fatal(err)
	}

}
