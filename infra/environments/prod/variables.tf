variable "project" {
  type    = string
  default = "health-app"
}
variable "db_name" {
  type    = string
  default = "health_prod"
}
variable "db_username" {
  type    = string
  default = "dbadmin"
}
variable "db_password" {
  type      = string
  sensitive = true
}
variable "jwt_secret" {
  type      = string
  sensitive = true
}
variable "ami_id" {
  type = string
}
variable "alert_email" {
  type = string
}
