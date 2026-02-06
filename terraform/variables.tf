# =============================================================================
# Variables globales - OMS MVP Infrastructure
# =============================================================================
# Valores por entorno en: envs/qa/terraform.tfvars y envs/prod/terraform.tfvars
# =============================================================================

# -----------------------------------------------------------------------------
# Entorno y proyecto
# -----------------------------------------------------------------------------
variable "environment" {
  description = "Entorno de despliegue: qa | prod"
  type        = string
}

variable "project_name" {
  description = "Nombre del proyecto (naming de recursos)"
  type        = string
  default     = "oms-mvp"
}

# -----------------------------------------------------------------------------
# Región AWS
# -----------------------------------------------------------------------------
variable "aws_region" {
  description = "Región AWS"
  type        = string
}

# -----------------------------------------------------------------------------
# VPC y redes
# -----------------------------------------------------------------------------
variable "vpc_cidr" {
  description = "CIDR block de la VPC"
  type        = string
}

variable "public_subnet_cidrs" {
  description = "CIDRs de subnets públicas (una por AZ)"
  type        = list(string)
}

variable "private_subnet_cidrs" {
  description = "CIDRs de subnets privadas (una por AZ)"
  type        = list(string)
}

variable "availability_zones" {
  description = "Availability Zones (debe coincidir en número con subnets)"
  type        = list(string)
}

# -----------------------------------------------------------------------------
# EC2
# -----------------------------------------------------------------------------
variable "ssh_key_name" {
  description = "Nombre del key pair SSH en AWS (para Bastion, Backend, Frontend y Ansible)"
  type        = string
}

variable "bastion_instance_type" {
  description = "Tipo de instancia Bastion"
  type        = string
  default     = "t3.micro"
}

variable "backend_instance_type" {
  description = "Tipo de instancia Backend"
  type        = string
}

variable "frontend_instance_type" {
  description = "Tipo de instancia Frontend"
  type        = string
}

# -----------------------------------------------------------------------------
# Security Groups - CIDRs permitidos
# -----------------------------------------------------------------------------
variable "bastion_ssh_cidrs" {
  description = "CIDRs desde los que se permite SSH al Bastion (ej: IP oficina, VPN)"
  type        = list(string)
}

# -----------------------------------------------------------------------------
# RDS
# -----------------------------------------------------------------------------
variable "db_instance_class" {
  description = "Clase de instancia RDS (ej: db.t3.micro)"
  type        = string
}

variable "db_name" {
  description = "Nombre de la base de datos MySQL"
  type        = string
}

variable "db_username" {
  description = "Usuario maestro RDS"
  type        = string
}

variable "db_password" {
  description = "Contraseña maestro RDS (usar TF_VAR_db_password o backend seguro)"
  type        = string
  sensitive   = true
}

# -----------------------------------------------------------------------------
# ALB (opcionales, tienen default en el módulo)
# -----------------------------------------------------------------------------
variable "backend_health_check_path" {
  description = "Path para health check del Backend en el ALB"
  type        = string
  default     = "/api/health"
}

# -----------------------------------------------------------------------------
# Tags comunes
# -----------------------------------------------------------------------------
variable "tags" {
  description = "Tags aplicados a todos los recursos"
  type        = map(string)
  default     = {}
}
