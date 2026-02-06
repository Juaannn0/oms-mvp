# =============================================================================
# Módulo EC2 - Bastion Host, Backend y Frontend
# =============================================================================
# Instancias sin provisioners: solo infraestructura. Ansible hará configuración
# y despliegue posteriormente vía Bastion (SSH).
# =============================================================================

# AMI Amazon Linux 2 (para todas las instancias EC2)
data "aws_ami" "amazon_linux_2" {
  most_recent = true
  owners      = ["amazon"]

  filter {
    name   = "name"
    values = ["amzn2-ami-hvm-*-x86_64-gp2"]
  }

  filter {
    name   = "state"
    values = ["available"]
  }
}

# -----------------------------------------------------------------------------
# Bastion Host - En subnet pública, punto de entrada SSH para Ansible
# -----------------------------------------------------------------------------
resource "aws_instance" "bastion" {
  ami                    = data.aws_ami.amazon_linux_2.id
  instance_type          = var.bastion_instance_type
  key_name               = var.ssh_key_name
  subnet_id              = var.public_subnet_ids[0]
  vpc_security_group_ids = [var.bastion_security_group_id]

  # Sin user_data: Ansible configurará lo necesario más adelante
  user_data = null

  tags = merge(var.tags, {
    Name = "${var.project_name}-${var.environment}-bastion"
    Role = "bastion"
  })
}

# -----------------------------------------------------------------------------
# Backend (API) - En subnet privada, accesible solo vía ALB y SSH vía Bastion
# -----------------------------------------------------------------------------
resource "aws_instance" "backend" {
  ami                    = data.aws_ami.amazon_linux_2.id
  instance_type          = var.backend_instance_type
  key_name               = var.ssh_key_name
  subnet_id              = var.private_subnet_ids[0]
  vpc_security_group_ids = [var.backend_security_group_id]

  tags = merge(var.tags, {
    Name = "${var.project_name}-${var.environment}-backend"
    Role = "backend"
  })
}

# -----------------------------------------------------------------------------
# Frontend - En subnet privada, accesible vía ALB y SSH vía Bastion
# -----------------------------------------------------------------------------
resource "aws_instance" "frontend" {
  ami                    = data.aws_ami.amazon_linux_2.id
  instance_type          = var.frontend_instance_type
  key_name               = var.ssh_key_name
  subnet_id              = var.private_subnet_ids[0]
  vpc_security_group_ids = [var.frontend_security_group_id]

  tags = merge(var.tags, {
    Name = "${var.project_name}-${var.environment}-frontend"
    Role = "frontend"
  })
}
