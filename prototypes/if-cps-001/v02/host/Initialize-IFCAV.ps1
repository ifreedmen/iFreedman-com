<#
IF-CAV-001: optional one-time logical 500 GB vault initialization on authorized Windows host.
DRY RUN BY DEFAULT. No repartition, formatting, quota enforcement, network exposure or deletion.
Example preview: powershell -NoProfile -File .\Initialize-IFCAV.ps1 -VaultRoot 'D:\ifreedmen-creative-vault'
Example apply:   powershell -NoProfile -File .\Initialize-IFCAV.ps1 -VaultRoot 'D:\ifreedmen-creative-vault' -Apply
#>
[CmdletBinding()]
param([Parameter(Mandatory=$true)][string]$VaultRoot,[switch]$Apply)
$ErrorActionPreference='Stop'
$budgetBytes = [long]500000000000
$minimumFreeAfter = [long]16106127360
$names = @(
  '00-governance','01-brand-identities','02-master-templates','03-product-mockups',
  '04-photography','05-video-animation','06-audio','07-websites-nexter',
  '08-social-media','09-business-stationery','10-commercial-products',
  '11-research-and-trends','12-licensing-and-ip','13-generated-output',
  '14-recovery','15-temporary-processing')
$full=[System.IO.Path]::GetFullPath($VaultRoot)
$root=[System.IO.Path]::GetPathRoot($full)
if($full.TrimEnd('\') -eq $root.TrimEnd('\')){throw 'Refusing drive-root installation'}
if(-not $root -or $root -notmatch '^[A-Z]:\\$'){throw 'An ordinary local drive-letter path is required'}
$letter=$root.Substring(0,1)
if($letter.ToUpperInvariant() -eq $env:SystemDrive.Substring(0,1).ToUpperInvariant()){
 throw 'System drive rejected. Select a healthy non-system data volume; no override in this script.'
}
$vol=Get-Volume -DriveLetter $letter -ErrorAction Stop
if($vol.HealthStatus -ne 'Healthy'){throw "Volume health is $($vol.HealthStatus); do not allocate"}
if($vol.FileSystem -ne 'NTFS'){throw 'Vault requires NTFS for predictable Windows path semantics'}
if(-not $vol.Size -or -not $vol.SizeRemaining){throw 'Cannot establish reliable volume capacity'}
$used=[long]($vol.Size-$vol.SizeRemaining)
$future=[long]($used+$budgetBytes)
$futureRatio=$future/[double]$vol.Size
if(($vol.SizeRemaining-$budgetBytes) -lt $minimumFreeAfter){throw 'Insufficient free capacity to plan 500 GB while retaining 15 GiB'}
if($futureRatio -gt 0.50){throw ('Fails ≤50% nominal storage utilization gate (projected {0:P1}); choose a different drive or revise budget after evidence-based review' -f $futureRatio)}
$report=[ordered]@{protocol='IF-CAV-001';mode=$(if($Apply){'CREATE_DIRECTORIES'}else{'DRY_RUN'});target=$full;health=$vol.HealthStatus;volumeBytes=[long]$vol.Size;freeBytes=[long]$vol.SizeRemaining;logicalBudgetBytes=$budgetBytes;projectedUtilization=$futureRatio;physicalSpaceReserved=$false;quotaEnforced=$false;backupVerified=$false;automaticDeletionEnabled=$false;categories=$names}
$report|ConvertTo-Json -Depth 5
if(-not $Apply){Write-Output 'DRY_RUN only. Rerun with -Apply to create directories. No 500 GB physical reservation will occur.';exit 0}
if(Test-Path -LiteralPath $full){throw 'Target exists; refusing to overwrite or reuse without separate reconciliation'}
New-Item -ItemType Directory -Path $full -Force | Out-Null
foreach($name in $names){New-Item -ItemType Directory -Path (Join-Path $full $name) | Out-Null}
$report['mode']='INITIALIZED';$report['createdUtc']=[DateTime]::UtcNow.ToString('o')
$manifest=Join-Path $full '00-governance\vault-manifest.json'
$report|ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $manifest -Encoding UTF8
Write-Output ('CREATED logical vault at '+$full)
Write-Output ('Manifest: '+$manifest)
Write-Output 'No physical quota enforced; do not assume this is a separate backup or safe to delete originals.'
