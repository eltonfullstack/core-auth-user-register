resource "aws_lambda_function" "lambda" {
  function_name    = var.project_name
  filename         = data.archive_file.lambda_file.output_path
  runtime          = "nodejs22.x"
  handler          = "index.handler"
  source_code_hash = data.archive_file.lambda_file.output_base64sha256
  role             = aws_iam_role.lambda_role.arn
  // layers  
  timeout     = var.lambda_timeout
  memory_size = var.lambda_memory_size

  /* vpc_config {
        subnet_ids = var.vpc_subnet_ids
        security_group_ids = var.vpc_security_group_ids
    } */
  environment {
    variables = {
      NODE_ENV = var.NODE_ENV
    }
  }
  depends_on = [
    aws_iam_role.lambda_role
  ]
}

resource "aws_iam_role" "lambda_role" {
  name               = var.project_name
  assume_role_policy = data.aws_iam_policy_document.lambda_assume_policy_doc.json
}

resource "aws_iam_role_policy_attachment" "lambda_role_basic_execution_policy_attachment" {
  role       = aws_iam_role.lambda_role.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

resource "aws_cloudwatch_log_group" "lambda" {
  name              = "/aws/lambda/${var.function_name}"
  retention_in_days = var.cloudwatch_log_retention
}

/* resource "aws_iam_role_policy_attachment" "lambda_role_vpc_policy_attachment" {
    role = aws_iam_role.lambda_role.name
    policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaVPCAccessExecutionRole"
} */

/* resource "aws_cloudwatch_log_group" "lambda_cloudwatch" {
    name = "/aws/lambda/${aws_lambda_function.lambda.function_name}"
    retention_in_days = var.cloudwatch_log_retention
} */