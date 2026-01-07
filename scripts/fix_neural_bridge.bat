@echo off
echo ===================================================
echo      ALPHA AI - NEURAL BRIDGE REPAIR TOOL
echo ===================================================
echo.
echo [1/3] Setting OpenRouter API Key...
call npx supabase secrets set OPENROUTER_API_KEY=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 --project-ref xmtszojxlomobclrniuk

echo.
echo [2/3] Redeploying Jarvis Query Function...
call npx supabase functions deploy app_845ce27aff_jarvis_query --no-verify-jwt --project-ref xmtszojxlomobclrniuk

echo.
echo [3/3] Redeploying OpenRouter Proxy Function...
call npx supabase functions deploy app_845ce27aff_openrouter_proxy --no-verify-jwt --project-ref xmtszojxlomobclrniuk

echo.
echo ===================================================
echo      REPAIR COMPLETE
echo ===================================================
echo.
echo Please restart your application test the chat now.
pause
