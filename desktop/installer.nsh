; Wine's PowerShell stub returns success for every query, including "exit 1".
; Keep electron-builder's normal check on Windows. The custom hook disables
; its automatic inclusion of GetProcessInfo and the pid variable.
!include "getProcessInfo.nsh"
Var pid

!macro customCheckAppRunning
  System::Call 'kernel32::GetModuleHandleW(w "ntdll.dll") p.r0'
  System::Call 'kernel32::GetProcAddress(p r0, m "wine_get_version") p.r0'
  ${If} $0 == 0
    !insertmacro IS_POWERSHELL_AVAILABLE
    !insertmacro _CHECK_APP_RUNNING
  ${Else}
    ; Check for the executable itself and let the user close it safely.
    a2CheckProcess:
      ${nsProcess::FindProcess} "${APP_EXECUTABLE_FILENAME}" $R0
      ${nsProcess::Unload}
      ${If} $R0 == 0
        MessageBox MB_RETRYCANCEL|MB_ICONEXCLAMATION "$(appCannotBeClosed)" /SD IDCANCEL IDRETRY a2CheckProcess
        SetErrorLevel 2
        Quit
      ${EndIf}
  ${EndIf}
!macroend
