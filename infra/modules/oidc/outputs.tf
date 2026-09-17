output "role_name" {
  description = "Nome da IAM Role do GitHub Actions."
  value       = aws_iam_role.github_actions.name
}

output "role_arn" {
  description = "ARN da IAM Role do GitHub Actions."
  value       = aws_iam_role.github_actions.arn
}

output "oidc_provider_arn" {
  description = "ARN do GitHub OIDC Provider utilizado pela Role."
  value       = data.aws_iam_openid_connect_provider.github.arn
}