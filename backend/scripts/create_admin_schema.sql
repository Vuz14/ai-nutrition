-- SQL Server Schema for HealthAI Admin System
-- This script creates all tables needed for the admin panel

-- Check if database exists
IF NOT EXISTS (SELECT 1 FROM sys.databases WHERE name = 'HealthAnalysisDB')
BEGIN
    CREATE DATABASE HealthAnalysisDB
END
GO

USE HealthAnalysisDB
GO

-- Users Table
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'users')
BEGIN
    CREATE TABLE users (
        id INT PRIMARY KEY IDENTITY(1,1),
        email NVARCHAR(255) UNIQUE NOT NULL,
        password_hash NVARCHAR(255) NOT NULL,
        full_name NVARCHAR(255),
        gender NVARCHAR(50),
        age INT,
        height FLOAT,
        weight FLOAT,
        activity_level NVARCHAR(50),
        goal NVARCHAR(50),
        avatar_url NVARCHAR(500),
        is_admin BIT DEFAULT 0,
        created_at DATETIME DEFAULT GETUTCDATE(),
        updated_at DATETIME DEFAULT GETUTCDATE()
    )
    CREATE INDEX idx_users_email ON users(email)
    CREATE INDEX idx_users_created_at ON users(created_at)
END
GO

-- Admin Accounts Table
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'admin_accounts')
BEGIN
    CREATE TABLE admin_accounts (
        id INT PRIMARY KEY IDENTITY(1,1),
        username NVARCHAR(100) UNIQUE NOT NULL,
        password_hash NVARCHAR(255) NOT NULL,
        email NVARCHAR(255) UNIQUE,
        full_name NVARCHAR(255),
        role NVARCHAR(50) DEFAULT 'admin',
        is_active BIT DEFAULT 1,
        last_login DATETIME,
        created_at DATETIME DEFAULT GETUTCDATE(),
        updated_at DATETIME DEFAULT GETUTCDATE()
    )
    CREATE INDEX idx_admin_username ON admin_accounts(username)
END
GO

-- BMI History Table
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'bmi_history')
BEGIN
    CREATE TABLE bmi_history (
        id INT PRIMARY KEY IDENTITY(1,1),
        user_id INT NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
        bmi FLOAT NOT NULL,
        category NVARCHAR(50),
        bmr FLOAT,
        tdee FLOAT,
        created_at DATETIME DEFAULT GETUTCDATE()
    )
    CREATE INDEX idx_bmi_user_id ON bmi_history(user_id)
    CREATE INDEX idx_bmi_created_at ON bmi_history(created_at)
END
GO

-- Advice History Table (Nutrition Plans)
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'advice_history')
BEGIN
    CREATE TABLE advice_history (
        id INT PRIMARY KEY IDENTITY(1,1),
        user_id INT NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
        bmi FLOAT,
        category NVARCHAR(50),
        age INT,
        gender NVARCHAR(50),
        height FLOAT,
        weight FLOAT,
        activity_level NVARCHAR(50),
        goal NVARCHAR(50),
        advice_text NVARCHAR(MAX),
        meal_plan NVARCHAR(MAX),
        workout_plan NVARCHAR(MAX),
        health_analysis NVARCHAR(MAX),
        recommended_calories FLOAT,
        is_edited BIT DEFAULT 0,
        edited_at DATETIME,
        created_at DATETIME DEFAULT GETUTCDATE()
    )
    CREATE INDEX idx_advice_user_id ON advice_history(user_id)
    CREATE INDEX idx_advice_created_at ON advice_history(created_at)
END
GO

-- Notifications Table
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'notifications')
BEGIN
    CREATE TABLE notifications (
        id INT PRIMARY KEY IDENTITY(1,1),
        type NVARCHAR(50) NOT NULL,
        title NVARCHAR(255) NOT NULL,
        message NVARCHAR(MAX),
        related_user_id INT FOREIGN KEY REFERENCES users(id) ON DELETE SET NULL,
        related_nutrition_id INT FOREIGN KEY REFERENCES advice_history(id) ON DELETE SET NULL,
        is_read BIT DEFAULT 0,
        created_at DATETIME DEFAULT GETUTCDATE(),
        read_at DATETIME
    )
    CREATE INDEX idx_notif_type ON notifications(type)
    CREATE INDEX idx_notif_created_at ON notifications(created_at)
    CREATE INDEX idx_notif_read ON notifications(is_read)
END
GO

-- Food History Table
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'food_history')
BEGIN
    CREATE TABLE food_history (
        id INT PRIMARY KEY IDENTITY(1,1),
        user_id INT NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
        image_url NVARCHAR(500),
        food_name NVARCHAR(255),
        calories FLOAT,
        created_at DATETIME DEFAULT GETUTCDATE()
    )
    CREATE INDEX idx_food_user_id ON food_history(user_id)
    CREATE INDEX idx_food_created_at ON food_history(created_at)
END
GO

-- Sessions Table
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'sessions')
BEGIN
    CREATE TABLE sessions (
        id INT PRIMARY KEY IDENTITY(1,1),
        user_id INT NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
        token NVARCHAR(MAX),
        created_at DATETIME DEFAULT GETUTCDATE(),
        expires_at DATETIME
    )
    CREATE INDEX idx_session_user_id ON sessions(user_id)
    CREATE INDEX idx_session_expires ON sessions(expires_at)
END
GO

-- Daily Meals Table
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'daily_meals')
BEGIN
    CREATE TABLE daily_meals (
        id INT PRIMARY KEY IDENTITY(1,1),
        user_id INT NOT NULL FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE,
        date NVARCHAR(10) NOT NULL,
        food_name NVARCHAR(255),
        calories FLOAT,
        protein FLOAT DEFAULT 0,
        carbs FLOAT DEFAULT 0,
        fat FLOAT DEFAULT 0,
        quantity FLOAT,
        unit NVARCHAR(50),
        created_at DATETIME DEFAULT GETUTCDATE(),
        updated_at DATETIME DEFAULT GETUTCDATE()
    )
    CREATE INDEX idx_meal_user_id ON daily_meals(user_id)
    CREATE INDEX idx_meal_date ON daily_meals(date)
END
GO

-- Insert default admin account
IF NOT EXISTS (SELECT 1 FROM admin_accounts WHERE username = 'admin')
BEGIN
    INSERT INTO admin_accounts (username, password_hash, email, full_name, role, is_active)
    VALUES (
        'admin',
        '$2b$12$eImiTXuWVxfaHNYY0iDa2OPST9/PgBkqquzi.Ue5D0dS7.UCgH8Gu',
        'admin@healthai.com',
        'System Administrator',
        'admin',
        1
    )
END
GO

PRINT 'SQL Server schema created successfully!'
