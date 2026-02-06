# =============================================================================
# Outputs del módulo Security Groups
# =============================================================================

output "alb_security_group_id" {
  description = "ID del Security Group del ALB"
  value       = aws_security_group.alb.id
}

output "bastion_security_group_id" {
  description = "ID del Security Group del Bastion"
  value       = aws_security_group.bastion.id
}

output "backend_security_group_id" {
  description = "ID del Security Group del Backend"
  value       = aws_security_group.backend.id
}

output "frontend_security_group_id" {
  description = "ID del Security Group del Frontend"
  value       = aws_security_group.frontend.id
}

output "rds_security_group_id" {
  description = "ID del Security Group de RDS"
  value       = aws_security_group.rds.id
}
