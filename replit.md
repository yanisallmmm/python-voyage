# Etudex - Advanced Travel Agency Platform

## Overview

Etudex is a comprehensive full-stack travel agency platform specifically designed for student travel services with enterprise-level client management capabilities. The platform combines a responsive frontend with a robust Express.js backend, PostgreSQL database, and advanced features including WhatsApp chatbot integration, individual client folders, automated billing, and real-time analytics. The system provides a complete CRM solution for travel agencies to manage client relationships, process bookings, generate documentation, and track business metrics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend uses a **multi-page static architecture** built with vanilla web technologies:

- **Static HTML Structure**: Separate HTML files for each major section (index, destinations, services, testimonials, contact, auth, profile, admin) enabling better SEO and navigation
- **Centralized Styling**: Single CSS file (`style.css`) using CSS custom properties for consistent theming across all pages
- **Unified JavaScript**: Single `script.js` file handling all interactive functionality with page detection and conditional initialization
- **Responsive Design**: Mobile-first approach using Flexbox and CSS Grid with smooth animations and hover effects
- **Authentication Flow**: Client-side authentication with JWT tokens, role-based access control, and session management via localStorage

### Backend Architecture
The backend implements a **RESTful API architecture** using Express.js:

- **Express.js Server**: Main server running on port 3001 with comprehensive API endpoints for all application features
- **PostgreSQL Database**: Primary data storage using connection pooling for user management, client data, messages, files, and analytics
- **File Management System**: Multer-based file upload system with individual client folders and ZIP export capabilities
- **Authentication System**: JWT-based authentication with bcrypt password hashing and role-based access control
- **PDF Generation**: Automated invoice and document generation using jsPDF library
- **Email Integration**: Nodemailer for automated email notifications and communication

### Data Storage Solutions
The application uses **PostgreSQL as the primary database** with the following schema approach:

- **User Management**: Users table with encrypted passwords, roles, and approval status
- **Client Relationship Management**: Comprehensive client tracking with status, contact information, and service history
- **Message Storage**: WhatsApp chatbot integration with message logging and automated response configuration
- **File Management**: Database-tracked file uploads with metadata and organized folder structure
- **Analytics Data**: Revenue tracking, client statistics, and service usage metrics

### Authentication and Authorization
The system implements **JWT-based authentication** with multiple access levels:

- **Client Authentication**: Standard user login with profile management and booking capabilities
- **Admin Authentication**: Elevated privileges for client management, analytics access, and system configuration
- **API Protection**: Middleware-based route protection with token validation
- **Role-Based Access**: Different permission levels for various system features

## External Dependencies

### Core Runtime Dependencies
- **Express.js**: Web application framework for API development and routing
- **PostgreSQL (pg)**: Database connectivity and query execution
- **bcrypt**: Password hashing and security
- **jsonwebtoken**: JWT token generation and validation
- **cors**: Cross-origin resource sharing configuration
- **dotenv**: Environment variable management

### File Processing and Communication
- **multer**: Multipart file upload handling and storage
- **archiver**: ZIP file creation for client folder exports
- **nodemailer**: Email service integration for automated communications
- **axios**: HTTP client for external API integrations
- **form-data**: Form data handling for file uploads

### Document Generation and Frontend Enhancement
- **jsPDF**: PDF document generation for invoices and reports
- **html2canvas**: HTML to canvas conversion for document generation
- **uuid**: Unique identifier generation for files and records

### Development and Deployment
- **Google Fonts**: Poppins font family for consistent typography
- **CSS Custom Properties**: Native CSS variables for theming
- **Environment Variables**: Configuration management for database connections and API keys