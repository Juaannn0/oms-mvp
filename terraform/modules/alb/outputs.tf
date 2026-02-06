# =============================================================================
# Outputs del módulo ALB
# =============================================================================

output "alb_id" {
  description = "ID del Application Load Balancer"
  value       = aws_lb.main.id
}

output "alb_arn" {
  description = "ARN del ALB"
  value       = aws_lb.main.arn
}

output "alb_dns_name" {
  description = "DNS name del ALB (para Ansible y usuarios)"
  value       = aws_lb.main.dns_name
}

output "alb_zone_id" {
  description = "Zone ID del ALB (para Route53 si se usa)"
  value       = aws_lb.main.zone_id
}

output "backend_target_group_arn" {
  description = "ARN del target group Backend (para registrar targets)"
  value       = aws_lb_target_group.backend.arn
}

output "frontend_target_group_arn" {
  description = "ARN del target group Frontend (para registrar targets)"
  value       = aws_lb_target_group.frontend.arn
}

output "backend_target_group_name" {
  description = "Nombre del target group Backend"
  value       = aws_lb_target_group.backend.name
}

output "frontend_target_group_name" {
  description = "Nombre del target group Frontend"
  value       = aws_lb_target_group.frontend.name
}
