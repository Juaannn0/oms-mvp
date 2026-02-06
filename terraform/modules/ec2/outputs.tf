# =============================================================================
# Outputs del módulo EC2 - Preparados para Ansible (inventory dinámico)
# =============================================================================

output "bastion_instance_id" {
  description = "ID de la instancia Bastion"
  value       = aws_instance.bastion.id
}

output "bastion_public_ip" {
  description = "IP pública del Bastion (punto de entrada SSH para Ansible)"
  value       = aws_instance.bastion.public_ip
}

output "bastion_private_ip" {
  description = "IP privada del Bastion"
  value       = aws_instance.bastion.private_ip
}

output "backend_instance_id" {
  description = "ID de la instancia Backend"
  value       = aws_instance.backend.id
}

output "backend_private_ip" {
  description = "IP privada del Backend (para ALB target group y Ansible)"
  value       = aws_instance.backend.private_ip
}

output "frontend_instance_id" {
  description = "ID de la instancia Frontend"
  value       = aws_instance.frontend.id
}

output "frontend_private_ip" {
  description = "IP privada del Frontend (para ALB target group y Ansible)"
  value       = aws_instance.frontend.private_ip
}

# Agrupados para inventario Ansible
output "instances" {
  description = "Mapa de instancias (ansible_host = bastion para backend/frontend)"
  value = {
    bastion = {
      id          = aws_instance.bastion.id
      public_ip   = aws_instance.bastion.public_ip
      private_ip  = aws_instance.bastion.private_ip
      ansible_host = aws_instance.bastion.public_ip
    }
    backend = {
      id           = aws_instance.backend.id
      private_ip   = aws_instance.backend.private_ip
      ansible_host = aws_instance.bastion.public_ip # Proxy via Bastion
    }
    frontend = {
      id           = aws_instance.frontend.id
      private_ip   = aws_instance.frontend.private_ip
      ansible_host = aws_instance.bastion.public_ip
    }
  }
}
