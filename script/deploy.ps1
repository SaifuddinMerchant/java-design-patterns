$ErrorActionPreference = 'Stop'

Get-Command npm, aws -ErrorAction Stop | Out-Null
Push-Location (Split-Path -Parent $PSScriptRoot)
try {
    npm run build
    if ($LASTEXITCODE -ne 0) { throw 'Production build failed.' }

    aws s3 sync ./dist/ s3://java-design-pattern/ --no-cli-pager
    if ($LASTEXITCODE -ne 0) { throw 'S3 upload failed.' }

    aws cloudfront create-invalidation --distribution-id E4KYZGJAXY20 --paths '/*' --no-cli-pager
    if ($LASTEXITCODE -ne 0) { throw 'CloudFront invalidation failed.' }
}
finally {
    Pop-Location
}
