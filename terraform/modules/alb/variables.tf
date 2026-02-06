# =============================================================================
# Variables del módulo ALB
# =============================================================================

variable "vpc_id" {
  description = "ID de la VPC"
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

variable "public_subnet_ids" {
  description = "IDs de subnets públicas para el ALB"
  type        = list(string)
}

variable "alb_security_group_id" {
  description = "Security Group del ALB"
  type        = string
}

variable "backend_port" {
  description = "Puerto del Backend (target group)"
  type        = number
  default     = 3000
}

variable "frontend_port" {
  description = "Puerto del Frontend (target group)"
  type        = number
  default     = 80
}

variable "backend_health_check_path" {
  description = "Path para health check del Backend"
  type        = string
  default     = "/api/health"
}

variable "frontend_health_check_path" {
  description = "Path para health check del Frontend"
  type        = string
  default     = "/"
}

variable "tags" {
  description = "Tags comunes"
  type        = map(string)
  default     = {}
}
