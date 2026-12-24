variable "location" {
  description = "Azure region for deployment"
  type        = string
  default     = "centralindia"
}

variable "project_name" {
  description = "Prefix for naming Azure resources"
  type        = string
  default     = "poonam3tier"
}

variable "sql_admin_username" {
  description = "Admin username for Azure SQL Server"
  type        = string
  default     = "sqladminuser"
}