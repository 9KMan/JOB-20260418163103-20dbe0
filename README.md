# Healthcare MVP - AI + React + Supabase on AWS

Production-ready deployment infrastructure for Healthcare Management System MVP.

## Architecture

- **Frontend**: React app containerized with Docker, deployed on ECS Fargate
- **Backend/Database**: Supabase (managed PostgreSQL + Auth + Realtime)
- **AI**: OpenAI API integration
- **CDN/Security**: CloudFront + AWS WAF
- **Infrastructure as Code**: AWS CloudFormation

## Repository Structure

```
├── .github/
│   └── workflows/
│       └── deploy.yml          # CI/CD pipeline
├── aws/
│   └── templates/
│       ├── ecs-fargate.yml      # ECS Fargate infrastructure
│       ├── vpc.yml              # VPC networking
│       └── iam-roles.yml        # IAM permissions
├── Dockerfile                   # React app container
├── docker-compose.yml           # Local development
└── README.md
```

## Quick Start

### Local Development

```bash
docker-compose up
```

### Deploy to AWS

1. Configure AWS credentials
2. Update `aws/config.sh` with your account details
3. Run deployment scripts

## Environment Variables

See `.env.example` for required configuration.

## Security

- AWS WAF for DDoS and SQL injection protection
- IAM roles with least privilege
- Secrets stored in AWS Secrets Manager
- SSL/TLS encryption in transit
