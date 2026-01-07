@echo off
echo ===================================================
echo   ALPHA AI - Multi-Provider API Configuration
echo ===================================================
echo.
echo Setting up API keys for multiple providers...
echo.

echo [1/5] Logging in to Supabase...
call npx supabase login

echo.
echo [2/5] Setting Gemini API Key...
call npx supabase secrets set GEMINI_API_KEY=YOUR_GEMINI_KEY --project-ref xmtszojxlomobclrniuk

echo.
echo [3/5] Setting OpenAI API Key...
call npx supabase secrets set OPENAI_API_KEY=YOUR_OPENAI_KEY --project-ref xmtszojxlomobclrniuk

echo.
echo [4/5] Setting Groq API Key...
call npx supabase secrets set GROQ_API_KEY=YOUR_GROQ_KEY --project-ref xmtszojxlomobclrniuk

echo.
echo [5/5] Setting DeepSeek API Key...
call npx supabase secrets set DEEPSEEK_API_KEY=YOUR_DEEPSEEK_KEY --project-ref xmtszojxlomobclrniuk

echo.
echo [6/6] Keeping OpenRouter for remaining models...
echo OpenRouter API Key already configured.

echo.
echo ===================================================
echo      API Keys Configured Successfully!
echo ===================================================
echo.
echo Next: Redeploying Edge Functions with multi-provider support...
echo.
pause

echo.
echo Deploying updated functions...
call npx supabase functions deploy app_845ce27aff_openrouter_proxy --project-ref xmtszojxlomobclrniuk
call npx supabase functions deploy app_845ce27aff_jarvis_query --project-ref xmtszojxlomobclrniuk

echo.
echo ===================================================
echo      Setup Complete!
echo ===================================================
echo.
echo Your app now uses:
echo - Google Gemini API for Gemini models
echo - OpenAI API for GPT models  
echo - Groq API for Llama models
echo - DeepSeek API for DeepSeek models
echo - OpenRouter for all other models
echo.
echo Benefits:
echo - Faster responses (direct APIs)
echo - Lower costs (no OpenRouter markup)
echo - Better reliability
echo.
pause
