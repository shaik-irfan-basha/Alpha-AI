@echo off
echo ===================================================
echo   ALPHA AI - SIMPLE REDEPLOY
echo ===================================================
echo.

echo [1/3] Setting API Key...
call npx supabase secrets set OPENROUTER_API_KEY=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 --project-ref xmtszojxlomobclrniuk

echo.
echo [2/3] Deploying Jarvis Function...
call npx supabase functions deploy app_845ce27aff_jarvis_query --project-ref xmtszojxlomobclrniuk

echo.
echo [3/3] Deploying Proxy Function...
call npx supabase functions deploy app_845ce27aff_openrouter_proxy --project-ref xmtszojxlomobclrniuk

echo.
echo ===================================================
echo      DONE - Wait 30 seconds then test
echo ===================================================
pause
