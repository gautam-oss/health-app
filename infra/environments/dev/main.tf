terraform {
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 5.0" }
  }
  backend "s3" {
    bucket         = "tf-state-dev-208179291544"
    key            = "dev/terraform.tfstate"
    region         = "ap-south-1"
    dynamodb_table = "tf-locks-dev"
    encrypt        = true
    profile        = "dev"
  }
}

provider "aws" {
  region  = "ap-south-1"
  profile = "dev"
}

module "networking" {
  source               = "../../modules/networking"
  project              = var.project
  env                  = "dev"
  vpc_cidr             = "10.1.0.0/16"
  public_subnet_cidrs  = ["10.1.1.0/24", "10.1.2.0/24"]
  private_subnet_cidrs = ["10.1.10.0/24", "10.1.11.0/24"]
  availability_zones   = ["ap-south-1a", "ap-south-1b"]
  app_port             = 8080
}

module "frontend" {
  source     = "../../modules/frontend"
  project    = var.project
  env        = "dev"
  enable_cdn = false
}

module "loadbalancer" {
  source            = "../../modules/loadbalancer"
  project           = var.project
  env               = "dev"
  alb_sg_id         = module.networking.alb_sg_id
  public_subnet_ids = module.networking.public_subnet_ids
  vpc_id            = module.networking.vpc_id
  app_port          = 8080
}

module "database" {
  source            = "../../modules/database"
  project           = var.project
  env               = "dev"
  subnet_ids        = module.networking.private_subnet_ids
  security_group_id = module.networking.rds_sg_id
  instance_class    = "db.t3.micro"
  storage           = 20
  db_name           = var.db_name
  db_username       = var.db_username
  db_password       = var.db_password
}

module "compute" {
  source            = "../../modules/compute"
  project           = var.project
  env               = "dev"
  ami_id            = var.ami_id
  instance_type     = "t3.micro"
  security_group_id = module.networking.compute_sg_id
  subnet_ids        = module.networking.private_subnet_ids
  asg_desired       = 1
  asg_min           = 1
  asg_max           = 1
  database_url      = "postgresql://${var.db_username}:${var.db_password}@${module.database.db_address}:5432/${var.db_name}"
  secret_key        = var.jwt_secret
  repo_url          = "https://github.com/gautam-oss/health-app.git"
  target_group_arn  = module.loadbalancer.target_group_arn
}
