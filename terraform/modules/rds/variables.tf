# =============================================================================
# Variables del módulo RDS
# =============================================================================

variable "project_name" {
  description = "Nombre del proyecto"
  type        = string
}

variable "environment" {
  description = "Entorno (qa, prod)"
  type        = string
}

variable "private_subnet_ids" {
  description = "IDs de subnets privadas para RDS"
  type        = list(string)
}

variable "rds_security_group_id" {
  description = "Security Group de RDS"
  type        = string
}

variable "db_instance_class" {
  description = "Clase de instancia RDS (ej: db.t3.micro)"
  type        = string
}

variable "allocated_storage" {
  description = "Almacenamiento en GB"
  type        = number
  default     = 20
}

variable "db_name" {
  description = "Nombre de la base de datos inicial"
  type        = string
}

variable "db_username" {
  description = "Usuario maestro (no hardcodear en prod; usar SSM/Secrets)"
  type        = string
}

variable "db_password" {
  description = "Contraseña maestro (usar variable de entorno o TF_VAR en prod)"
  type        = string
  sensitive   = true
}

variable "mysql_engine_version" {
  description = "Versión de MySQL (ej: 8.0)"
  type        = string
  default     = "8.0"
}

variable "mysql_family" {
  description = "Familia del parameter group (ej: mysql8.0)"
  type        = string
  default     = "mysql8.0"
}

variable "tags" {
  description = "Tags comunes"
  type        = map(string)
  default     = {}
}
