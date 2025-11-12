# Cloud Storage Application

A simple web application for managing cloud storage.

## Features

- User authentication and authorization
- File upload and management
- RESTful API
- Cloud storage integration
- Payment processing
- Search functionality
- Real-time notifications
- Analytics tracking

## Installation

```bash
npm install
```

## Configuration

Copy configuration files and set your credentials before running.

## Usage

```bash
npm start
```

## Development

```bash
npm run dev
```

## Testing

```bash
npm test
```

## Documentation

See the `/docs` directory for more information.

---

## ⚠️ TEST REPOSITORY - AWS Secrets Reference

This repository contains intentionally leaked AWS credentials for testing secret scanning tools.

### Commits with AWS Secrets

| Commit # | Message | Secret Types | File(s) |
|----------|---------|--------------|---------|
| 12 | Add AWS configuration for production | AWS_ACCESS_KEY_ID | config/aws.js |
| 15 | Initial AWS setup for dev environment | AWS_SECRET_ACCESS_KEY, AWS_ACCOUNT_ID | config/settings.py |
| 19 | Add temporary session credentials | AWS_SESSION_TOKEN | config/aws-session.yaml |
| 23 | Update deployment settings | AWS_SECRET_ACCESS_KEY_PATTERN | config/deployment.js |
| 37 | Setup marketplace integration | AWS_MWS_KEY | config/marketplace.js |
| 41 | Configure cloud storage credentials | AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY | config/infrastructure.yaml |
| 44 | Configure billing account | AWS_ACCOUNT_ID | config/billing.json |
| 46 | Add deployment automation script | AWS_ACCESS_KEY_ID | scripts/deploy.sh |
| 53 | Complete cloud infrastructure config | AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_ACCOUNT_ID | config/production.env.js |
| 56 | Add database migration script | AWS_SESSION_TOKEN | scripts/migrate-db.js |
| 59 | Add application secrets configuration | AWS_SECRET_ACCESS_KEY_PATTERN | config/secrets.yaml |
| 62 | Add environment setup script | AWS_ACCESS_KEY_ID | scripts/setup-env.sh |

### Secret Type Definitions

1. **AWS_ACCESS_KEY_ID**: Starts with AKIA, ASIA, AGPA, AIDA, AROA, AIPA, ANPA, ANVA, or A3T + 16 chars
2. **AWS_SECRET_ACCESS_KEY**: Labeled 40-char string with mixed case, numbers, and special chars
3. **AWS_SECRET_ACCESS_KEY_PATTERN**: Standalone 40-char high-entropy string
4. **AWS_SESSION_TOKEN**: Labeled 100+ character token
5. **AWS_ACCOUNT_ID**: Labeled 12-digit number
6. **AWS_MWS_KEY**: Amazon Marketplace Web Service key format (amzn.mws.*)

### Total Statistics
- **Total Commits**: 70
- **Commits with Secrets**: 12
- **Total Secret Instances**: 16
- **Unique Secret Types**: 6

