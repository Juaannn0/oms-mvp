# =============================================================================
# Outputs - Para integración con Ansible (inventory dinámico y variables)
# =============================================================================
# Ejemplo uso: terraform output -json > inventory.json
# Ansible puede consumir estos valores para SSH vía Bastion y variables de app.
# =============================================================================

# -----------------------------------------------------------------------------
# Red
# -----------------------------------------------------------------------------
output "vpc_id" {
  description = "ID de la VPC"
  value       = module.vpc.vpc_id
}

# -----------------------------------------------------------------------------
# Load Balancer (punto de entrada de la aplicación)
# -----------------------------------------------------------------------------
output "alb_dns_name" {
  description = "DNS del ALB - URL base de la aplicación"
  value       = module.alb.alb_dns_name
}

output "alb_url" {
  description = "URL HTTP del ALB (para Ansible y usuarios)"
  value       = "http://${module.alb.alb_dns_name}"
}

# -----------------------------------------------------------------------------
# Bastion (acceso SSH para Ansible)
# -----------------------------------------------------------------------------
output "bastion_public_ip" {
  description = "IP pública del Bastion - Host de salto para Ansible"
  value       = module.ec2.bastion_public_ip
}

output "bastion_private_ip" {
  description = "IP privada del Bastion"
  value       = module.ec2.bastion_private_ip
}

# -----------------------------------------------------------------------------
# Backend y Frontend (IPs privadas; Ansible usa Bastion como proxy)
# -----------------------------------------------------------------------------
output "backend_private_ip" {
  description = "IP privada del Backend (target ALB y conexión Ansible)"
  value       = module.ec2.backend_private_ip
}

output "frontend_private_ip" {
  description = "IP privada del Frontend"
  value       = module.ec2.frontend_private_ip
}

# -----------------------------------------------------------------------------
# RDS (conexión desde Backend; Ansible puede usar para configurar .env)
# -----------------------------------------------------------------------------
output "rds_endpoint" {
  description = "Endpoint MySQL (host:puerto) para Backend y Ansible"
  value       = module.rds.rds_endpoint
}

output "rds_address" {
  description = "Hostname del RDS"
  value       = module.rds.rds_address
}

# -----------------------------------------------------------------------------
# Bloque para Ansible - Inventory dinámico y variables
# -----------------------------------------------------------------------------
output "ansible_inventory" {
  description = "Estructura sugerida para inventory dinámico de Ansible"
  value = {
    bastion = {
      hosts = {
        bastion = {
          ansible_host = module.ec2.bastion_public_ip
          ansible_user = "ec2-user"
        }
      }
    }
    backend = {
      hosts = {
        backend = {
          ansible_host    = module.ec2.backend_private_ip
          ansible_user    = "ec2-user"
          ansible_ssh_common_args = "-o ProxyCommand='ssh -W %h:%p ec2-user@${module.ec2.bastion_public_ip}'"
        }
      }
      vars = {
        db_host     = module.rds.rds_address
        db_port     = module.rds.rds_port
        db_name     = module.rds.db_name
        alb_dns     = module.alb.alb_dns_name
      }
    }
    frontend = {
      hosts = {
        frontend = {
          ansible_host    = module.ec2.frontend_private_ip
          ansible_user    = "ec2-user"
          ansible_ssh_common_args = "-o ProxyCommand='ssh -W %h:%p ec2-user@${module.ec2.bastion_public_ip}'"
        }
      }
      vars = {
        api_url = "http://${module.alb.alb_dns_name}/api"
      }
    }
  }
}
