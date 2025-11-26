-- SQL Server 2022 script to create tables for Health Analysis App
-- Run this script in SQL Server Management Studio or use sqlcmd command

-- Create database if not exists
IF NOT EXISTS (SELECT 1 FROM sys.databases WHERE name = 'HealthAnalysisDB')
BEGIN
    CREATE DATABASE HealthAnalysisDB;
END
GO

USE HealthAnalysisDB;
GO

-- Create Users table
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'users')
BEGIN
    CREATE TABLE [dbo].[users] (
        [id] INT PRIMARY KEY IDENTITY(1,1),
        [email] VARCHAR(255) NOT NULL UNIQUE,
        [password_hash] VARCHAR(255) NOT NULL,
        [full_name] VARCHAR(255),
        [gender] VARCHAR(50),
        [age] INT,
        [height] FLOAT,
        [weight] FLOAT,
        [activity_level] VARCHAR(50),
        [goal] VARCHAR(50),
        [avatar_url] VARCHAR(500),
        [created_at] DATETIME2 DEFAULT GETUTCDATE(),
        [updated_at] DATETIME2 DEFAULT GETUTCDATE()
    );
    CREATE NONCLUSTERED INDEX [idx_users_email] ON [dbo].[users]([email]);
END
GO

-- Create BMI History table
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'bmi_history')
BEGIN
    CREATE TABLE [dbo].[bmi_history] (
        [id] INT PRIMARY KEY IDENTITY(1,1),
        [user_id] INT NOT NULL,
        [bmi] FLOAT NOT NULL,
        [category] VARCHAR(50),
        [bmr] FLOAT,
        [tdee] FLOAT,
        [created_at] DATETIME2 DEFAULT GETUTCDATE(),
        CONSTRAINT [fk_bmi_history_user] FOREIGN KEY ([user_id]) 
            REFERENCES [dbo].[users]([id]) ON DELETE CASCADE
    );
    CREATE NONCLUSTERED INDEX [idx_bmi_history_user_id] ON [dbo].[bmi_history]([user_id]);
END
GO

-- Create Advice History table
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'advice_history')
BEGIN
    CREATE TABLE [dbo].[advice_history] (
        [id] INT PRIMARY KEY IDENTITY(1,1),
        [user_id] INT NOT NULL,
        [bmi] FLOAT NOT NULL,
        [goal] VARCHAR(50),
        [advice_text] VARCHAR(MAX),
        [created_at] DATETIME2 DEFAULT GETUTCDATE(),
        CONSTRAINT [fk_advice_history_user] FOREIGN KEY ([user_id]) 
            REFERENCES [dbo].[users]([id]) ON DELETE CASCADE
    );
    CREATE NONCLUSTERED INDEX [idx_advice_history_user_id] ON [dbo].[advice_history]([user_id]);
END
GO

-- Create Food History table
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'food_history')
BEGIN
    CREATE TABLE [dbo].[food_history] (
        [id] INT PRIMARY KEY IDENTITY(1,1),
        [user_id] INT NOT NULL,
        [image_url] VARCHAR(500),
        [food_name] VARCHAR(255),
        [calories] FLOAT,
        [created_at] DATETIME2 DEFAULT GETUTCDATE(),
        CONSTRAINT [fk_food_history_user] FOREIGN KEY ([user_id]) 
            REFERENCES [dbo].[users]([id]) ON DELETE CASCADE
    );
    CREATE NONCLUSTERED INDEX [idx_food_history_user_id] ON [dbo].[food_history]([user_id]);
END
GO

-- Create Sessions table
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'sessions')
BEGIN
    CREATE TABLE [dbo].[sessions] (
        [id] INT PRIMARY KEY IDENTITY(1,1),
        [user_id] INT NOT NULL,
        [token] VARCHAR(MAX),
        [created_at] DATETIME2 DEFAULT GETUTCDATE(),
        [expires_at] DATETIME2,
        CONSTRAINT [fk_sessions_user] FOREIGN KEY ([user_id]) 
            REFERENCES [dbo].[users]([id]) ON DELETE CASCADE
    );
    CREATE NONCLUSTERED INDEX [idx_sessions_user_id] ON [dbo].[sessions]([user_id]);
END
GO

PRINT N'All tables created successfully for SQL Server 2022!';
