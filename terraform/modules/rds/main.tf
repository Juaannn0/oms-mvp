# =============================================================================
# Módulo RDS - MySQL en subnets privadas
# =============================================================================
# Instancia MySQL accesible solo desde Backend (y Bastion para troubleshooting).
# Sin datos sensibles en código: usuario/contraseña vía variables o Secrets Manager.
# =============================================================================

# -----------------------------------------------------------------------------
# DB Subnet Group (requerido por RDS en VPC)
# -----------------------------------------------------------------------------
resource "aws_db_subnet_group" "main" {
  name        = "${var.project_name}-${var.environment}-db-subnet"
  description = "Subnet group para RDS ${var.project_name}-${var.environment}"
  subnet_ids  = var.private_subnet_ids

  tags = merge(var.tags, {
    Name = "${var.project_name}-${var.environment}-db-subnet"
  })
}

# -----------------------------------------------------------------------------
# Parameter Group (opcional, para tuning MySQL)
# -----------------------------------------------------------------------------
resource "aws_db_parameter_group" "main" {
  name   = "${var.project_name}-${var.environment}-mysql-params"
  family = var.mysql_family

  tags = merge(var.tags, {
    Name = "${var.project_name}-${var.environment}-mysql-params"
  })
}

# -----------------------------------------------------------------------------
# RDS MySQL
# -----------------------------------------------------------------------------
resource "aws_db_instance" "main" {
  identifier     = "${var.project_name}-${var.environment}-mysql"
  engine         = "mysql"
  engine_version = var.mysql_engine_version

  instance_class    = var.db_instance_class
  allocated_storage = var.allocated_storage

  db_name  = var.db_name
  username = var.db_username
  password = var.db_password

  db_subnet_group_name   = aws_db_subnet_group.main.name
  vpc_security_group_ids = [var.rds_security_group_id]
  multi_az               = var.environment == "prod"
  publicly_accessible    = false

  backup_retention_period = var.environment == "prod" ? 7 : 1
  backup_window           = "03:00-04:00"
  maintenance_window      = "sun:04:00-sun:05:00"

  skip_final_snapshot       = var.environment != "prod"
  final_snapshot_identifier = var.environment == "prod" ? "${var.project_name}-${var.environment}-final" : null

  parameter_group_name = aws_db_parameter_group.main.name

  tags = merge(var.tags, {
    Name = "${var.project_name}-${var.environment}-mysql"
  })
}
