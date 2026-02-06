# =============================================================================
# Variables del módulo VPC
# =============================================================================

variable "project_name" {
  description = "Nombre del proyecto (usado en nombres de recursos)"
  type        = string
}

variable "environment" {
  description = "Entorno (qa, prod)"
  type        = string
}

variable "vpc_cidr" {
  description = "CIDR block de la VPC"
  type        = string
}

variable "public_subnet_cidrs" {
  description = "Lista de CIDRs para subnets públicas (una por AZ)"
  type        = list(string)
}

variable "private_subnet_cidrs" {
  description = "Lista de CIDRs para subnets privadas (una por AZ)"
  type        = list(string)
}

variable "availability_zones" {
  description = "Lista de Availability Zones a usar"
  type        = list(string)
}

variable "tags" {
  description = "Tags comunes para todos los recursos"
  type        = map(string)
  default     = {}
}
