#!/bin/bash

# Environment setup script
echo "Setting up environment variables..."

# AWS Configuration
export AWS_ACCESS_KEY_ID="AKIAZYX9W8V7U6SETUPKX"
export AWS_DEFAULT_REGION="us-east-1"

# Application
export NODE_ENV="production"
export PORT="8080"

# Database
export DB_HOST="prod-db.company.com"
export DB_PORT="5432"

echo "Environment setup complete!"
echo "Run 'npm start' to start the application"

