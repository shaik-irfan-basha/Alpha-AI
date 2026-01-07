@echo off
TITLE ALPHA AI - Fix API Keys
COLOR 0A

echo ===================================================
echo   ALPHA AI - Setting ALL API Keys (FIXED)
echo ===================================================
echo.
echo This will set up ALL your API keys correctly...
echo.

echo [1/6] Logging in to Supabase...
call npx supabase login

echo.
echo [2/6] Setting Google Gemini API Key...
call npx supabase secrets set GEMINI_API_KEY=YOUR_GEMINI_KEY --project-ref xmtszojxlomobclrniuk

echo.
echo [3/6] Setting OpenAI API Key (for GPT models)...
call npx supabase secrets set OPENAI_API_KEY=YOUR_OPENAI_KEY --project-ref xmtszojxlomobclrniuk

echo.
echo [4/6] Setting Groq API Key (for Llama models)...
call npx supabase secrets set GROQ_API_KEY=YOUR_GROQ_KEY --project-ref xmtszojxlomobclrniuk

echo.
echo [5/6] Setting DeepSeek API Key...
call npx supabase secrets set DEEPSEEK_API_KEY=YOUR_DEEPSEEK_KEY --project-ref xmtszojxlomobclrniuk

echo.
echo [6/6] Setting OpenRouter Keys (COMBINED - comma-separated)...
call npx supabase secrets set OPENROUTER_API_KEY=YOUR_OPENROUTER_KEY_1,YOUR_OPENROUTER_KEY_2,YOUR_OPENROUTER_KEY_3 --project-ref xmtszojxlomobclrniuk

echo.
echo ===================================================
echo      All API Keys Configured Successfully!
echo ===================================================
echo.
echo Your models will use:
echo   - GPT models     -> OpenAI API
echo   - Gemini models  -> Google Gemini API  
echo   - Llama models   -> Groq API (ultra-fast)
echo   - DeepSeek       -> DeepSeek API
echo   - Others         -> OpenRouter (4 keys rotating)
echo.
pause
