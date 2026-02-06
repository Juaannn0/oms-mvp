# =============================================================================
# Outputs del módulo RDS - Para Backend y Ansible
# =============================================================================

output "rds_endpoint" {
  description = "Endpoint de conexión MySQL (host:puerto) para Backend y Ansible"
  value       = aws_db_instance.main.endpoint
}

output "rds_address" {
  description = "Hostname del RDS (sin puerto)"
  value       = aws_db_instance.main.address
}

output "rds_port" {
  description = "Puerto del RDS"
  value       = aws_db_instance.main.port
}

output "rds_id" {
  description = "Identificador del RDS"
  value       = aws_db_instance.main.id
}

output "db_name" {
  description = "Nombre de la base de datos"
  value       = aws_db_instance.main.db_name
}
