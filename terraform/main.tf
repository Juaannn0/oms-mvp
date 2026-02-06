# =============================================================================
# OMS MVP - Infraestructura AWS (Terraform)
# =============================================================================
# Orquesta los módulos VPC, Security Groups, EC2, ALB y RDS.
# Uso: terraform plan|apply -var-file=envs/qa/terraform.tfvars
#      terraform plan|apply -var-file=envs/prod/terraform.tfvars
# =============================================================================

terraform {
  required_version = ">= 1.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region

  default_tags {
    tags = merge(var.tags, {
      Project     = var.project_name
      Environment = var.environment
      ManagedBy   = "terraform"
    })
  }
}

# -----------------------------------------------------------------------------
# Tags locales (naming consistente)
# -----------------------------------------------------------------------------
locals {
  common_tags = merge(var.tags, {
    Project     = var.project_name
    Environment = var.environment
  })
}

# -----------------------------------------------------------------------------
# Módulo VPC
# -----------------------------------------------------------------------------
module "vpc" {
  source = "./modules/vpc"

  project_name          = var.project_name
  environment           = var.environment
  vpc_cidr              = var.vpc_cidr
  public_subnet_cidrs   = var.public_subnet_cidrs
  private_subnet_cidrs  = var.private_subnet_cidrs
  availability_zones    = var.availability_zones
  tags                  = local.common_tags
}

# -----------------------------------------------------------------------------
# Módulo Security Groups (depende de VPC)
# -----------------------------------------------------------------------------
module "security_groups" {
  source = "./modules/security_groups"

  vpc_id               = module.vpc.vpc_id
  project_name         = var.project_name
  environment          = var.environment
  bastion_ssh_cidrs    = var.bastion_ssh_cidrs
  tags                 = local.common_tags
}

# -----------------------------------------------------------------------------
# Módulo EC2 (Bastion, Backend, Frontend)
# -----------------------------------------------------------------------------
module "ec2" {
  source = "./modules/ec2"

  project_name                = var.project_name
  environment                 = var.environment
  public_subnet_ids           = module.vpc.public_subnet_ids
  private_subnet_ids          = module.vpc.private_subnet_ids
  bastion_security_group_id   = module.security_groups.bastion_security_group_id
  backend_security_group_id   = module.security_groups.backend_security_group_id
  frontend_security_group_id  = module.security_groups.frontend_security_group_id
  ssh_key_name                = var.ssh_key_name
  bastion_instance_type       = var.bastion_instance_type
  backend_instance_type       = var.backend_instance_type
  frontend_instance_type      = var.frontend_instance_type
  tags                        = local.common_tags
}

# -----------------------------------------------------------------------------
# Módulo ALB
# -----------------------------------------------------------------------------
module "alb" {
  source = "./modules/alb"

  vpc_id                        = module.vpc.vpc_id
  project_name                  = var.project_name
  environment                   = var.environment
  public_subnet_ids             = module.vpc.public_subnet_ids
  alb_security_group_id         = module.security_groups.alb_security_group_id
  backend_health_check_path    = var.backend_health_check_path
  tags                          = local.common_tags
}

# -----------------------------------------------------------------------------
# Registro de targets en el ALB (Backend y Frontend EC2)
# -----------------------------------------------------------------------------
resource "aws_lb_target_group_attachment" "backend" {
  target_group_arn = module.alb.backend_target_group_arn
  target_id        = module.ec2.backend_instance_id
  port             = 3000
}

resource "aws_lb_target_group_attachment" "frontend" {
  target_group_arn = module.alb.frontend_target_group_arn
  target_id        = module.ec2.frontend_instance_id
  port             = 80
}

# -----------------------------------------------------------------------------
# Módulo RDS (MySQL en subnets privadas)
# -----------------------------------------------------------------------------
module "rds" {
  source = "./modules/rds"

  project_name           = var.project_name
  environment            = var.environment
  private_subnet_ids     = module.vpc.private_subnet_ids
  rds_security_group_id  = module.security_groups.rds_security_group_id
  db_instance_class      = var.db_instance_class
  db_name                = var.db_name
  db_username            = var.db_username
  db_password            = var.db_password
  tags                   = local.common_tags
}
