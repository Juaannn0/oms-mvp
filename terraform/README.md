# OMS MVP - Infraestructura AWS (Terraform)

Infraestructura como código para el proyecto OMS MVP. Solo crea recursos en AWS; la configuración y el despliegue de la aplicación se harán con **Ansible** más adelante.

---

## Diagrama de arquitectura (textual)

```
                    Internet
                        │
                        ▼
              ┌─────────────────┐
              │ Internet        │
              │ Gateway         │
              └────────┬────────┘
                       │
         ┌─────────────┼─────────────┐
         │      VPC (10.0.0.0/16)   │
         │                           │
         │  ┌─────────────────────┐ │
         │  │ Subnets PÚBLICAS     │ │
         │  │ 10.0.1.0/24 (AZa)    │ │
         │  │ 10.0.2.0/24 (AZb)    │ │
         │  │                      │ │
         │  │  ┌──────────────┐   │ │
         │  │  │ ALB          │   │ │     HTTP/HTTPS
         │  │  │ :80 → /api   │   │ │◄────────────────── Usuarios
         │  │  │      → /*    │   │ │
         │  │  └──────┬───────┘   │ │
         │  │         │           │ │
         │  │  ┌──────┴───────┐   │ │
         │  │  │ Bastion Host │   │ │     SSH (Ansible)
         │  │  │ (SSH :22)    │   │ │◄────────────────── Admins
         │  │  └──────────────┘   │ │
         │  └──────────┬──────────┘ │
         │             │            │
         │             │ NAT GW     │
         │  ┌──────────▼──────────┐ │
         │  │ Subnets PRIVADAS    │ │
         │  │ 10.0.10.0/24 (AZa)  │ │
         │  │ 10.0.11.0/24 (AZb)  │ │
         │  │                     │ │
         │  │  ┌──────────────┐  │ │
         │  │  │ Backend EC2  │  │ │◄── ALB (path /api)
         │  │  │ (API :3000)  │  │ │
         │  │  └──────┬───────┘  │ │
         │  │         │          │ │
         │  │  ┌──────┴───────┐  │ │
         │  │  │ Frontend EC2 │  │ │◄── ALB (path /*)
         │  │  │ (Web :80)    │  │ │
         │  │  └──────────────┘  │ │
         │  │         │          │ │
         │  │  ┌──────┴───────┐  │ │
         │  │  │ RDS MySQL    │  │ │◄── Solo Backend
         │  │  │ :3306        │  │ │
         │  │  └──────────────┘  │ │
         │  └─────────────────────┘ │
         └───────────────────────────┘
```

**Flujos:**
- **Usuario** → ALB (HTTP) → regla `/api/*` → Backend EC2; regla default → Frontend EC2.
- **Ansible** → SSH a Bastion → desde Bastion SSH a Backend/Frontend (y opcionalmente a RDS vía Bastion para troubleshooting).
- **Backend** → RDS MySQL en subnet privada (puerto 3306).

---

## Estructura del proyecto

```
terraform/
├── modules/
│   ├── vpc/              # VPC, subnets, IGW, NAT, route tables
│   ├── security_groups/  # SGs para ALB, Bastion, Backend, Frontend, RDS
│   ├── ec2/              # Bastion, Backend, Frontend (sin provisioners)
│   ├── alb/              # ALB, target groups, listener y reglas por path
│   └── rds/              # RDS MySQL en subnets privadas
├── envs/
│   ├── qa/
│   │   ├── terraform.tfvars
│   │   └── terraform.tfvars.example
│   └── prod/
│       ├── terraform.tfvars
│       └── terraform.tfvars.example
├── main.tf               # Orquestación y registro de targets en ALB
├── variables.tf
├── outputs.tf           # IPs, ALB DNS, RDS endpoint, bloque para Ansible
├── backend.tf.example   # Ejemplo de backend S3 (opcional)
├── .gitignore
└── README.md
```

---

## Descripción de módulos

| Módulo | Responsabilidad |
|--------|------------------|
| **vpc** | VPC con DNS; subnets públicas (ALB, Bastion) y privadas (Backend, Frontend, RDS); Internet Gateway; NAT Gateway en una AZ; route tables para público (0.0.0.0/0 → IGW) y privado (0.0.0.0/0 → NAT). |
| **security_groups** | ALB: 80/443 desde CIDRs configurables. Bastion: 22 desde `bastion_ssh_cidrs`. Backend: puerto app desde ALB, 22 desde Bastion. Frontend: puerto app desde ALB, 22 desde Bastion. RDS: 3306 desde Backend y Bastion. |
| **ec2** | Tres instancias Amazon Linux 2: Bastion en subnet pública; Backend y Frontend en subnet privada. Sin user_data ni provisioners; clave SSH por variable. |
| **alb** | ALB en subnets públicas; dos target groups (Backend, Frontend); listener HTTP :80 con default → Frontend y regla prioridad 100 para `/api` → Backend. Los attachments de targets se hacen en `main.tf` raíz. |
| **rds** | DB subnet group en subnets privadas; RDS MySQL; Multi-AZ solo en prod; backups y ventana de mantenimiento configurables. |

---

## Uso

### Prerrequisitos

- Terraform >= 1.0
- AWS CLI configurado (o variables de entorno `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`)
- Key pair creado en AWS (nombre indicado en `ssh_key_name` en tfvars)
- Contraseña RDS: `export TF_VAR_db_password="..."` (no poner en tfvars en repo)

### QA

```bash
cd terraform
terraform init
terraform plan -var-file=envs/qa/terraform.tfvars
# Revisar plan; si todo correcto:
terraform apply -var-file=envs/qa/terraform.tfvars
```

### Prod

```bash
terraform plan -var-file=envs/prod/terraform.tfvars
terraform apply -var-file=envs/prod/terraform.tfvars
```

Para separar estado entre entornos, usar backend S3 con `key` distinto (p. ej. `qa/terraform.tfstate` y `prod/terraform.tfstate`). Ver `backend.tf.example`.

---

## Outputs y Ansible

Los outputs exponen todo lo necesario para que Ansible se conecte por SSH vía Bastion y use ALB/RDS en variables.

### Outputs principales

- `alb_dns_name` / `alb_url`: URL base de la aplicación.
- `bastion_public_ip`: Host de salto SSH para Ansible.
- `backend_private_ip`, `frontend_private_ip`: Hosts detrás del Bastion.
- `rds_endpoint` / `rds_address`: Conexión MySQL para Backend y para configurar `.env`.

### Cómo consumir desde Ansible (ejemplo)

**1. Inventory dinámico (ejemplo con script que usa `terraform output -json`):**

```yaml
# inventory/oms_qa.yml (generado o escrito a mano con outputs)
all:
  children:
    bastion:
      hosts:
        bastion:
          ansible_host: "{{ bastion_public_ip }}"   # valor de terraform output bastion_public_ip
          ansible_user: ec2-user
    backend:
      hosts:
        backend:
          ansible_host: "{{ backend_private_ip }}"
          ansible_user: ec2-user
          ansible_ssh_common_args: '-o ProxyCommand="ssh -W %h:%p -i ~/.ssh/oms-mvp-qa.pem ec2-user@{{ bastion_public_ip }}"'
      vars:
        db_host: "{{ rds_address }}"
        db_port: "{{ rds_port }}"
        api_base_url: "http://{{ alb_dns_name }}/api"
    frontend:
      hosts:
        frontend:
          ansible_host: "{{ frontend_private_ip }}"
          ansible_user: ec2-user
          ansible_ssh_common_args: '-o ProxyCommand="ssh -W %h:%p -i ~/.ssh/oms-mvp-qa.pem ec2-user@{{ bastion_public_ip }}"'
      vars:
        api_url: "http://{{ alb_dns_name }}/api"
```

**2. Obtener variables desde Terraform:**

```bash
# Guardar outputs en JSON para que Ansible los use como vars
terraform output -json > outputs.json
# O por variable:
export BASTION_IP=$(terraform output -raw bastion_public_ip)
export RDS_ENDPOINT=$(terraform output -raw rds_endpoint)
export ALB_DNS=$(terraform output -raw alb_dns_name)
```

**3. Ejemplo de playbook (solo estructura; sin despliegue aún):**

```yaml
# playbook.yml (futuro)
- name: Configure Backend
  hosts: backend
  vars:
    db_host: "{{ lookup('env', 'RDS_ADDRESS') }}"  # o desde inventory
  tasks:
    - name: Ensure app dir exists
      file:
        path: /opt/oms-backend
        state: directory
    # Más adelante: copiar código, instalar Node, configurar .env con rds_endpoint, etc.
```

Así, Terraform entrega **inventory** (IPs, Bastion) y **variables** (ALB DNS, RDS endpoint); Ansible solo usa SSH vía Bastion y no instala nada en esta fase.

---

## Buenas prácticas aplicadas

- Naming por entorno: `project_name-environment-recurso`.
- Tags en todos los recursos (Project, Environment, ManagedBy).
- Security Groups con mínimo privilegio (origen por SG o CIDR).
- Nada hardcodeado: región, tipos de instancia, CIDRs y contraseña en variables/tfvars/env.
- Módulos reutilizables; estado separable por entorno con backend S3.
- Outputs pensados para Ansible (inventory dinámico y variables).

---

## Notas

- No se instala software en las instancias ni se copia código; eso queda para Ansible.
- El key pair (`ssh_key_name`) debe existir en la región correspondiente antes del `apply`.
- En producción, restringir `bastion_ssh_cidrs` y usar secretos (p. ej. AWS Secrets Manager) para `db_password`.
- Health check del Backend en el ALB usa por defecto `/api/health`; si tu API no lo tiene, ajustar `backend_health_check_path` en el módulo ALB o en variables.
