variable "role_name" {
  description = "Nome da IAM Role utilizada pelo GitHub Actions."
  type        = string
}

variable "github_repository" {
  description = "Repositório GitHub autorizado a assumir a IAM Role."
  type        = string

  validation {
    condition     = can(regex("^[^/]+/[^/]+$", var.github_repository))
    error_message = "github_repository deve estar no formato owner/repository."
  }
}

variable "github_oidc_sub" {
  description = "Subject claim do GitHub OIDC autorizado a assumir a IAM Role."
  type        = string
}

variable "tags" {
  description = "Tags adicionais da IAM Role!!!"
  type        = map(string)
  default     = {}
}