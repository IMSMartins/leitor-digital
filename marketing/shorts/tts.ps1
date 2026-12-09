# Gera um WAV por cena com a voz pt-BR do Windows (Microsoft Maria).
# Uso: powershell -File scripts/tts.ps1 -Json social/shorts.json -Out social/shorts/audio
param([string]$Json, [string]$Out, [string]$Only = "")
Add-Type -AssemblyName System.Speech
New-Item -ItemType Directory -Force $Out | Out-Null
$shorts = Get-Content $Json -Raw -Encoding UTF8 | ConvertFrom-Json
$s = New-Object System.Speech.Synthesis.SpeechSynthesizer
$s.SelectVoice('Microsoft Maria Desktop')
$s.Rate = 1
$ids = if ($Only) { $Only -split "," } else { @() }
foreach ($sh in $shorts) {
  if ($ids.Count -and -not ($ids -contains $sh.id)) { continue }
  $i = 0
  foreach ($sc in $sh.scenes) {
    $f = Join-Path $Out ("{0}-{1}.wav" -f $sh.id, $i)
    $s.SetOutputToWaveFile($f)
    $s.Speak($sc.say)
    $s.SetOutputToNull()
    $i++
  }
}
$s.Dispose()
Write-Output "ok"
