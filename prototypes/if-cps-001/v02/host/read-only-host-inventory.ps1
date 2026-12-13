# Host diagnostic, no elevated privileges or mutation. User runs on their PC if desired.
$ErrorActionPreference='Continue'
Write-Output 'IF-CAV-001 READ-ONLY HOST PREFLIGHT'
Get-Date -Format o
Get-Volume | Select-Object DriveLetter,FileSystemLabel,FileSystem,Size,SizeRemaining,HealthStatus | Format-Table -AutoSize
Get-PhysicalDisk | Select-Object FriendlyName,MediaType,Size,HealthStatus,OperationalStatus | Format-Table -AutoSize
Get-VM -ErrorAction SilentlyContinue | Select-Object Name,State,MemoryAssigned | Format-Table -AutoSize
$software='Local','WordPress','Nexter','XAMPP','Laragon'
Get-ChildItem 'C:\Program Files','C:\Program Files (x86)','C:\Users\Public' -Directory -ErrorAction SilentlyContinue | Where-Object { $n=$_.Name; $software | Where-Object { $n -match $_ } } | Select-Object FullName
Write-Output 'NO changes or allocations performed.'
