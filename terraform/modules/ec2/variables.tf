# =============================================================================
# Variables del módulo EC2
# =============================================================================

variable "project_name" {
  description = "Nombre del proyecto"
  type        = string
}

variable "environment" {
  description = "Entorno (qa, prod)"
  type        = string
}

variable "public_subnet_ids" {
  description = "IDs de subnets públicas (Bastion en la primera)"
  type        = list(string)
}

variable "private_subnet_ids" {
  description = "IDs de subnets privadas (Backend/Frontend en la primera)"
  type        = list(string)
}

variable "bastion_security_group_id" {
  description = "Security Group del Bastion"
  type        = string
}

variable "backend_security_group_id" {
  description = "Security Group del Backend"
  type        = string
}

variable "frontend_security_group_id" {
  description = "Security Group del Frontend"
  type        = string
}

variable "ssh_key_name" {
  description = "Nombre del key pair SSH existente en AWS (para Ansible)"
  type        = string
}

variable "bastion_instance_type" {
  description = "Tipo de instancia para Bastion"
  type        = string
  default     = "t3.micro"
}

variable "backend_instance_type" {
  description = "Tipo de instancia para Backend"
  type        = string
}

variable "frontend_instance_type" {
  description = "Tipo de instancia para Frontend"
  type        = string
}

variable "tags" {
  description = "Tags comunes"
  type        = map(string)
  default     = {}
}
