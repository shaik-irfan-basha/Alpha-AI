@echo off
echo ===================================================
echo   ALPHA AI - FORCE REDEPLOY (Clean Deployment)
echo ===================================================
echo.
echo This will force a complete redeployment of all functions
echo to ensure the new API key is properly loaded.
echo.

echo [1/4] Verifying Supabase login...
call npx supabase login --no-browser

echo.
echo [2/4] Setting OpenRouter API Key (force update)...
call npx supabase secrets set OPENROUTER_API_KEY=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 --project-ref xmtszojxlomobclrniuk

echo.
echo [3/4] Force redeploying Jarvis Query Function...
call npx supabase functions deploy app_845ce27aff_jarvis_query --project-ref xmtszojxlomobclrniuk --no-verify-jwt

echo.
echo [4/4] Force redeploying OpenRouter Proxy Function...
call npx supabase functions deploy app_845ce27aff_openrouter_proxy --project-ref xmtszojxlomobclrniuk --no-verify-jwt

echo.
echo ===================================================
echo      DEPLOYMENT COMPLETE
echo ===================================================
echo.
echo IMPORTANT: Wait 30 seconds before testing to allow
echo            the changes to propagate fully.
echo.
pause
