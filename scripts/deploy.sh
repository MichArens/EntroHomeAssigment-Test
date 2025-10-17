#!/bin/bash

# Deployment script for production
echo "Starting deployment..."

# AWS Configuration
export AWS_ACCESS_KEY_ID="AKIAI44QH8DHBDEPLOYX"
export AWS_DEFAULT_REGION="us-east-1"

# Build application
echo "Building application..."
npm run build

# Deploy to cloud
echo "Deploying to AWS..."
# aws s3 sync ./dist s3://prod-bucket

echo "Deployment complete!"

