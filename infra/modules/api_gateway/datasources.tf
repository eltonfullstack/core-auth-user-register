data "aws_iam_policy_document" "api_gateway_policy_doc" {
    statement {
        actions = ["execute-api:Invoke"]
        principals {
            type = "*"
            identifiers = ["*"]
        }
        resources = ["execute-api:/${var.stage_name}/${var.http_method}/"]
    }
}