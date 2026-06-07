variable "project" {
  type    = string
  default = "health-app"
}
variable "db_name" {
  type    = string
  default = "health_dev"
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
  type    = string
  default = "ami-0685bcc683dadb6b9"
}
