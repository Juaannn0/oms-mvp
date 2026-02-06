# =============================================================================
# Variables del módulo Security Groups
# =============================================================================

variable "vpc_id" {
  description = "ID de la VPC donde crear los security groups"
  type        = string
}

variable "project_name" {
  description = "Nombre del proyecto"
  type        = string
}

variable "environment" {
  description = "Entorno (qa, prod)"
  type        = string
}

variable "alb_ingress_cidrs" {
  description = "CIDRs permitidos para acceder al ALB (HTTP/HTTPS)"
  type        = list(string)
  default     = ["0.0.0.0/0"]
}

variable "bastion_ssh_cidrs" {
  description = "CIDRs permitidos para SSH al Bastion (ej: IP oficina, VPN)"
  type        = list(string)
}

variable "backend_app_port" {
  description = "Puerto de la aplicación Backend (API)"
  type        = number
  default     = 3000
}

variable "frontend_app_port" {
  description = "Puerto de la aplicación Frontend"
  type        = number
  default     = 80
}

variable "rds_port" {
  description = "Puerto de MySQL en RDS"
  type        = number
  default     = 3306
}

variable "tags" {
  description = "Tags comunes"
  type        = map(string)
  default     = {}
}
